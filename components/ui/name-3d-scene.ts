/**
 * Escena de "Nombre en 3D": letras con volumen y física propia.
 * Se carga aparte (three + cannon-es) solo cuando la sección está cerca.
 *
 * Medidas: 1 unidad = la altura de una mayúscula.
 * Una letra está "en casa" (quieta en su sitio, sin gravedad) hasta que la
 * agarran o la golpean; desde ahí cae, rebota y empuja a las demás.
 */
import * as THREE from "three";
import * as CANNON from "cannon-es";
import { WORDMARK_PATH } from "@/app/wordmark";

export interface NameScene {
  /** Suelta todas las letras. */
  release: () => void;
  /** Devuelve cada letra a su sitio. */
  tidy: () => void;
  dispose: () => void;
}

interface NameSceneOptions {
  /** Avisa cuando hay letras sueltas y cuando todas vuelven a casa. */
  onLoose: (loose: boolean) => void;
}

const CAP = 897.3;
const DEPTH = 0.26;
const FIRST_LINE = 5;
const FOV = 28;
const BACK = -0.6;
const FRONT = 0.85;
const GRAVITY = 11;
const STEP = 1 / 120;
const MAX_SPEED = 13;
const CREAM = 0xf7f3ee;
const INK = 0x17100e;

/** Piezas macizas de cada letra, en fracciones de su caja: cuatro esquinas o [x0, y0, x1, y1]. */
type Bar = [number, number, number, number];
/** Trazo inclinado: x abajo, x arriba y ancho. */
type Slant = [number, number, number];
const SOLID: Record<string, { bars?: Bar[]; slants?: Slant[] }> = {
  D: { bars: [[0, 0, 0.4, 1], [0.6, 0.06, 1, 0.94], [0.4, 0, 0.88, 0.17], [0.4, 0.83, 0.88, 1]] },
  A: { bars: [[0.3, 0.16, 0.7, 0.32]], slants: [[0.18, 0.36, 0.34], [0.82, 0.64, 0.34]] },
  V: { slants: [[0.36, 0.18, 0.34], [0.64, 0.82, 0.34]] },
  I: { bars: [[0, 0, 1, 1]] },
  M: { bars: [[0, 0, 0.23, 1], [0.77, 0, 1, 1]], slants: [[0.42, 0.24, 0.2], [0.58, 0.76, 0.2]] },
  O: { bars: [[0, 0.07, 0.4, 0.93], [0.6, 0.07, 1, 0.93], [0.12, 0, 0.88, 0.17], [0.12, 0.83, 0.88, 1]] },
  J: { bars: [[0.58, 0.07, 1, 1], [0, 0, 0.88, 0.17], [0, 0.17, 0.38, 0.36]] },
  C: { bars: [[0, 0.07, 0.4, 0.93], [0.12, 0, 0.88, 0.17], [0.12, 0.83, 0.88, 1], [0.6, 0.07, 1, 0.38], [0.6, 0.6, 1, 0.93]] },
};
const NAME = "DAVIDMOJICA";

interface Glyph {
  char: string;
  shape: THREE.Shape;
  /** Centro y ancho en unidades, medidos sobre el trazo completo. */
  x: number;
  width: number;
}

/** Separa el trazo del nombre en letras y les asigna sus huecos. */
function readGlyphs(): Glyph[] {
  const outlines = WORDMARK_PATH.split(/(?=M)/).map((contour) => {
    const path = new THREE.Path();
    let x = 0;
    let y = 0;
    for (const [, command, args] of contour.matchAll(/([MLHVQ])([^MLHVQZ]*)/g)) {
      const n = (args.match(/-?[\d.]+/g) ?? []).map((v) => Number(v) / CAP);
      const size = command === "Q" ? 4 : command === "H" || command === "V" ? 1 : 2;
      for (let i = 0; i + size <= n.length; i += size) {
        if (command === "H") x = n[i];
        else if (command === "V") y = -n[i];
        else if (command === "Q") {
          x = n[i + 2];
          y = -n[i + 3];
          path.quadraticCurveTo(n[i], -n[i + 1], x, y);
          continue;
        } else {
          x = n[i];
          y = -n[i + 1];
          // los pares que siguen a una M son líneas
          if (command === "M" && i === 0) {
            path.moveTo(x, y);
            continue;
          }
        }
        path.lineTo(x, y);
      }
    }
    const box = new THREE.Box2().setFromPoints(path.getPoints(6));
    return { path, box };
  });

  const letters: { shape: THREE.Shape; box: THREE.Box2 }[] = [];
  for (const { path, box } of outlines) {
    const parent = letters.find((letter) => letter.box.containsBox(box));
    if (parent) {
      parent.shape.holes.push(path);
    } else {
      const shape = new THREE.Shape();
      shape.curves = path.curves;
      shape.currentPoint.copy(path.currentPoint);
      letters.push({ shape, box });
    }
  }
  return letters.map(({ shape, box }, i) => ({
    char: NAME[i],
    shape,
    x: (box.min.x + box.max.x) / 2,
    width: box.max.x - box.min.x,
  }));
}

function addSolid(body: CANNON.Body, { char, width }: Glyph) {
  const { bars = [], slants = [] } = SOLID[char];
  for (const [x0, y0, x1, y1] of bars) {
    body.addShape(
      new CANNON.Box(new CANNON.Vec3(((x1 - x0) * width) / 2, (y1 - y0) / 2, DEPTH / 2)),
      new CANNON.Vec3(((x0 + x1) / 2 - 0.5) * width, (y0 + y1) / 2 - 0.5, 0),
    );
  }
  for (const [bottom, top, thick] of slants) {
    const lean = Math.atan((top - bottom) * width);
    const turn = new CANNON.Quaternion();
    turn.setFromEuler(0, 0, -lean);
    // un poco más corto que la letra para que las esquinas giradas no se salgan
    const half = (thick * width * Math.cos(lean)) / 2;
    const length = (1 - 2 * half * Math.sin(Math.abs(lean))) / Math.cos(lean);
    body.addShape(
      new CANNON.Box(new CANNON.Vec3(half, length / 2, DEPTH / 2)),
      new CANNON.Vec3(((bottom + top) / 2 - 0.5) * width, 0, 0),
      turn,
    );
  }
}

interface Letter {
  glyph: Glyph;
  mesh: THREE.Mesh;
  body: CANNON.Body;
  home: THREE.Vector3;
  loose: boolean;
  /** Cuánto pesa la inclinación de reposo; baja a 0 al soltarse. */
  lean: number;
  tiltX: number;
  tiltY: number;
  from: THREE.Vector3;
  fromTurn: THREE.Quaternion;
  move: { start: number; length: number } | null;
}

export function createNameScene(canvas: HTMLCanvasElement, stage: HTMLElement, { onLoose }: NameSceneOptions): NameScene {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
  scene.add(new THREE.AmbientLight(0xffffff, Math.PI * 0.6));
  const sun = new THREE.DirectionalLight(0xffffff, Math.PI * 0.5);
  sun.position.set(-3, 6, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  // El rojo sigue plano: fondo y piso solo reciben sombra.
  const shadow = new THREE.ShadowMaterial({ color: 0x5c0300, opacity: 0.5 });
  const plane = new THREE.PlaneGeometry(1, 1);
  const wall = new THREE.Mesh(plane, shadow);
  const floor = new THREE.Mesh(plane, shadow);
  wall.receiveShadow = floor.receiveShadow = true;
  floor.rotation.x = -Math.PI / 2;
  scene.add(wall, floor);

  // ---- física ----
  const world = new CANNON.World({ allowSleep: true });
  world.broadphase = new CANNON.SAPBroadphase(world);
  (world.solver as CANNON.GSSolver).iterations = 14;
  world.defaultContactMaterial.friction = 0.35;
  world.defaultContactMaterial.restitution = 0.42;
  const limit = (rx: number, ry: number) => {
    const body = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
    body.quaternion.setFromEuler(rx, ry, 0);
    world.addBody(body);
    return body;
  };
  const half = Math.PI / 2;
  const limits = {
    floor: limit(-half, 0),
    ceiling: limit(half, 0),
    left: limit(0, half),
    right: limit(0, -half),
    back: limit(0, 0),
    front: limit(0, Math.PI),
  };

  const face = new THREE.MeshLambertMaterial({ color: CREAM });
  const side = new THREE.MeshLambertMaterial({ color: INK });
  const letters: Letter[] = readGlyphs().map((glyph) => {
    const geometry = new THREE.ExtrudeGeometry(glyph.shape, { depth: DEPTH, bevelEnabled: false, curveSegments: 8 });
    geometry.translate(-glyph.x, -0.5, -DEPTH / 2);
    const mesh = new THREE.Mesh(geometry, [face, side]);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    const body = new CANNON.Body({
      mass: 0.4 + glyph.width,
      linearDamping: 0.05,
      angularDamping: 0.18,
      sleepSpeedLimit: 0.16,
      sleepTimeLimit: 0.4,
    });
    addSolid(body, glyph);
    world.addBody(body);
    return {
      glyph, mesh, body, home: new THREE.Vector3(), loose: false, lean: 1, tiltX: 0, tiltY: 0,
      from: new THREE.Vector3(), fromTurn: new THREE.Quaternion(), move: null,
    };
  });

  const view = { w: 0, h: 0, W: 1, H: 1, D: 1 };
  const pointer = { x: 0, y: 0, inside: false };
  let grab: { id: number; letter: Letter; local: CANNON.Vec3; target: CANNON.Vec3 } | null = null;
  let tap: { id: number; letter: Letter; x: number; y: number } | null = null;
  let anyLoose = false;
  let dirty = true;

  const setLoose = (value: boolean) => {
    if (anyLoose === value) return;
    anyLoose = value;
    onLoose(value);
  };
  const free = (letter: Letter) => {
    if (letter.move) return;
    letter.loose = true;
    letter.body.wakeUp();
    setLoose(true);
  };
  const settle = (letter: Letter) => {
    const { body, home } = letter;
    letter.loose = false;
    letter.move = null;
    body.collisionResponse = true;
    body.position.set(home.x, home.y, home.z);
    body.previousPosition.copy(body.position);
    body.quaternion.set(0, 0, 0, 1);
    body.previousQuaternion.copy(body.quaternion);
    body.velocity.setZero();
    body.angularVelocity.setZero();
    body.sleep();
  };
  const settleAll = () => {
    grab = tap = null;
    canvas.style.cursor = "";
    letters.forEach((letter) => {
      settle(letter);
      letter.lean = 1;
    });
    setLoose(false);
    dirty = true;
  };
  /** Lleva la letra a casa desde donde está (o desde `from`), sin chocar por el camino. */
  const flyHome = (letter: Letter, delay: number, length: number) => {
    const { body } = letter;
    letter.from.copy(body.position as unknown as THREE.Vector3);
    letter.fromTurn.copy(body.quaternion as unknown as THREE.Quaternion);
    letter.loose = false;
    letter.move = { start: performance.now() + delay, length };
    body.collisionResponse = false;
    body.velocity.setZero();
    body.angularVelocity.setZero();
    body.sleep();
  };

  // ---- medidas ----
  const layout = () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h || (w === view.w && h === view.h)) return;
    const mobile = w < 720;
    const second = letters[FIRST_LINE].glyph;
    const last = letters[letters.length - 1].glyph;
    const indent = mobile ? 0 : 0.62;
    const lineGap = 0.1;
    const lineStart = [letters[0].glyph.x - letters[0].glyph.width / 2, second.x - second.width / 2];
    const width = indent + last.x + last.width / 2 - lineStart[1];
    const cap = Math.min(((mobile ? 0.9 : 0.84) * w) / width, (0.62 * h) / (2 + lineGap));
    const W = w / cap;
    const H = h / cap;
    const D = H / 2 / Math.tan((FOV * Math.PI) / 360);
    Object.assign(view, { w, h, W, H, D });

    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // la cara de la letra, no su centro, queda en la escala calculada
    camera.position.z = D + DEPTH / 2;
    camera.updateProjectionMatrix();

    letters.forEach(({ glyph, home }, i) => {
      const line = i < FIRST_LINE ? 0 : 1;
      home.set(-width / 2 + glyph.x - lineStart[line] + line * indent, (line ? -1 : 1) * (0.5 + lineGap / 2) + H * 0.02, 0);
    });

    // lo que se ve a cada profundidad: nada queda cortado por el borde
    const near = (z: number) => (camera.position.z - z) / D;
    const floorY = (-H / 2) * near(FRONT) + 0.12;
    const wallX = (W / 2) * near(FRONT) - 0.03;
    limits.floor.position.y = floorY;
    limits.ceiling.position.y = (H / 2) * near(0);
    limits.left.position.x = -wallX;
    limits.right.position.x = wallX;
    limits.back.position.z = BACK;
    limits.front.position.z = FRONT;
    Object.values(limits).forEach((body) => {
      body.aabbNeedsUpdate = true;
    });

    wall.position.z = BACK;
    wall.scale.set(W * 2, H * 3, 1);
    wall.position.y = floorY + H * 1.5;
    floor.position.set(0, floorY, BACK + 3);
    floor.scale.set(W * 2, 6, 1);
    const reach = Math.max(W, H) / 2 + 1;
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 0.5, far: 30 });
    sun.shadow.camera.updateProjectionMatrix();
    settleAll();
  };

  // ---- puntero ----
  const ray = new THREE.Raycaster();
  const spot = new THREE.Vector2();
  const aim = (clientX: number, clientY: number) => {
    const box = canvas.getBoundingClientRect();
    spot.set(((clientX - box.left) / box.width) * 2 - 1, 1 - ((clientY - box.top) / box.height) * 2);
    ray.setFromCamera(spot, camera);
  };
  /** Letra bajo el puntero. Con el dedo se acepta un margen, porque la I es angosta. */
  const pick = (x: number, y: number, slack: number) => {
    const around = slack ? [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]] : [[0, 0]];
    for (const [dx, dy] of around) {
      aim(x + dx * slack, y + dy * slack);
      const hit = ray.intersectObjects(letters.map(({ mesh }) => mesh), false)[0];
      const letter = hit && letters.find(({ mesh }) => mesh === hit.object);
      if (letter && !letter.move) return { letter, point: hit.point };
    }
    return null;
  };
  const drag = (e: PointerEvent) => {
    if (!grab) return;
    aim(e.clientX, e.clientY);
    const { origin, direction } = ray.ray;
    const t = (0.4 - origin.z) / direction.z;
    grab.target.set(origin.x + direction.x * t, origin.y + direction.y * t, 0.4);
  };
  const letGo = () => {
    if (!grab) return;
    grab.letter.body.angularDamping = 0.18;
    grab = null;
    canvas.style.cursor = "";
  };
  const down = (e: PointerEvent) => {
    if (grab || (e.pointerType === "mouse" && e.button !== 0)) return;
    const touch = e.pointerType === "touch";
    const hit = pick(e.clientX, e.clientY, touch ? 14 : 0);
    if (!hit) return;
    // Con todo en su sitio, el dedo puede estar bajando por la página: solo cuenta el toque.
    if (touch && !anyLoose) {
      tap = { id: e.pointerId, letter: hit.letter, x: e.clientX, y: e.clientY };
      return;
    }
    const { letter, point } = hit;
    free(letter);
    const local = new CANNON.Vec3();
    letter.body.pointToLocalFrame(new CANNON.Vec3(point.x, point.y, point.z), local);
    letter.body.angularDamping = 0.9;
    grab = { id: e.pointerId, letter, local, target: new CANNON.Vec3() };
    drag(e);
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
  };
  const move = (e: PointerEvent) => {
    if (grab) {
      if (e.pointerId === grab.id) drag(e);
      return;
    }
    if (e.pointerType !== "mouse") return;
    const box = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - box.left) / box.width - 0.5) * view.W;
    pointer.y = (0.5 - (e.clientY - box.top) / box.height) * view.H;
    pointer.inside = true;
    canvas.style.cursor = pick(e.clientX, e.clientY, 0) ? "grab" : "";
  };
  const up = (e: PointerEvent) => {
    if (grab?.id === e.pointerId) letGo();
    if (tap?.id === e.pointerId) {
      const { letter, x, y } = tap;
      tap = null;
      if (e.type === "pointerup" && Math.hypot(e.clientX - x, e.clientY - y) < 10) release(letter);
    }
  };
  const leave = () => {
    pointer.inside = false;
  };
  // Solo se bloquea el desplazamiento si el dedo cayó en una letra y ya hay letras sueltas.
  const touch = (e: TouchEvent) => {
    const finger = e.changedTouches[0];
    if (anyLoose && (grab || pick(finger.clientX, finger.clientY, 14))) e.preventDefault();
  };

  // ---- acciones ----
  const spread = (amount: number) => (Math.random() - 0.5) * 2 * amount;
  function release(first?: Letter) {
    letters.forEach((letter) => {
      if (letter.move) return;
      free(letter);
      const push = letter === first ? 1 : 0;
      letter.body.velocity.set(spread(1.6), push * 4.5 + Math.random() * 2, 0.5 + Math.random());
      letter.body.angularVelocity.set(spread(1.5), spread(1.5), spread(2 + push * 3));
    });
  }
  const tidy = () => {
    letGo();
    if (calm.matches) return settleAll();
    letters.forEach((letter, i) => flyHome(letter, i * 45, 750));
  };
  /** Entrada: las letras caen desde arriba, girando, hasta su sitio. */
  const enter = () => {
    letters.forEach((letter, i) => {
      const { body, home } = letter;
      body.position.set(home.x + spread(0.6), view.H / 2 + 1.2 + Math.random(), 0.4);
      body.quaternion.setFromEuler(spread(2.2), spread(2.2), spread(1.4));
      flyHome(letter, i * 60, 1050);
    });
  };

  // ---- cada cuadro ----
  const vel = new CANNON.Vec3();
  const arm = new CANNON.Vec3();
  const simulate = () => {
    for (const letter of letters) {
      const { body, home, loose } = letter;
      if (letter.move) continue;
      if (loose) {
        body.force.y -= GRAVITY * body.mass;
      } else if (body.sleepState !== CANNON.Body.SLEEPING && body.position.distanceTo(home as unknown as CANNON.Vec3) > 0.02) {
        // otra letra la sacó de su sitio
        free(letter);
      }
    }
    if (grab) {
      const { letter: { body }, local, target } = grab;
      body.wakeUp();
      body.vectorToWorldFrame(local, arm);
      body.getVelocityAtWorldPoint(body.position.vadd(arm), vel);
      const pull = target.vsub(body.position).vsub(arm).scale(16);
      if (pull.length() > MAX_SPEED) pull.scale(MAX_SPEED / pull.length(), pull);
      body.applyImpulse(pull.vsub(vel).scale(body.mass * 0.22), arm);
    }
    world.step(STEP);
    for (const { body } of letters) {
      const speed = body.velocity.length();
      if (speed > MAX_SPEED) body.velocity.scale(MAX_SPEED / speed, body.velocity);
      const spin = body.angularVelocity.length();
      if (spin > 14) body.angularVelocity.scale(14 / spin, body.angularVelocity);
    }
  };

  const still = new THREE.Quaternion();
  const tilt = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const place = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const next = new THREE.Quaternion();
  const easeOutBack = (t: number) => 1 + 1.9 * Math.pow(t - 1, 3) + 0.9 * Math.pow(t - 1, 2);
  let rest = 0;

  const frame = (now: number, dt: number) => {
    const awake = grab || letters.some(({ body, move: m }) => !m && body.sleepState !== CANNON.Body.SLEEPING);
    if (awake) {
      dirty = true;
      rest = Math.min(rest + dt, STEP * 6);
      while (rest >= STEP) {
        simulate();
        rest -= STEP;
      }
    }

    const box = stage.getBoundingClientRect();
    const scroll = calm.matches ? 0 : (box.top + box.height / 2) / innerHeight - 0.5;
    const ease = 1 - Math.exp(-dt / 0.12);
    for (const letter of letters) {
      const { body, mesh, home } = letter;
      if (letter.move) {
        dirty = true;
        const t = Math.max(0, Math.min(1, (now - letter.move.start) / letter.move.length));
        body.position.set(
          THREE.MathUtils.lerp(letter.from.x, home.x, easeOutBack(t)),
          THREE.MathUtils.lerp(letter.from.y, home.y, easeOutBack(t)),
          THREE.MathUtils.lerp(letter.from.z, home.z, t) + Math.sin(t * Math.PI) * 0.35,
        );
        turn.copy(letter.fromTurn).slerp(still, 1 - Math.pow(1 - t, 3));
        body.quaternion.set(turn.x, turn.y, turn.z, turn.w);
        body.previousPosition.copy(body.position);
        body.previousQuaternion.copy(body.quaternion);
        if (t >= 1) {
          settle(letter);
          if (!letters.some((other) => other.loose || other.move)) setLoose(false);
        }
      }
      // en casa, cada letra mira al mouse y se inclina con el desplazamiento
      const goalY = pointer.inside ? THREE.MathUtils.clamp((pointer.x - home.x) * 0.24, -0.6, 0.6) : -0.2;
      const goalX = pointer.inside ? THREE.MathUtils.clamp((home.y - pointer.y) * 0.2, -0.4, 0.4) : THREE.MathUtils.clamp(scroll * 0.9, -0.5, 0.5);
      const goalLean = letter.loose ? 0 : 1;
      const change = Math.abs(goalX - letter.tiltX) + Math.abs(goalY - letter.tiltY) + Math.abs(goalLean - letter.lean);
      if (change > 0.002) {
        dirty = true;
        letter.tiltX += (goalX - letter.tiltX) * ease;
        letter.tiltY += (goalY - letter.tiltY) * ease;
        letter.lean += (goalLean - letter.lean) * ease;
      }
      const mix = awake && !letter.move ? rest / STEP : 1;
      place.copy(body.previousPosition as unknown as THREE.Vector3).lerp(body.position as unknown as THREE.Vector3, mix);
      const { x, y, z, w } = body.quaternion;
      turn.copy(body.previousQuaternion as unknown as THREE.Quaternion).slerp(next.set(x, y, z, w), mix);
      mesh.position.copy(place);
      tilt.setFromEuler(euler.set(letter.tiltX * letter.lean, letter.tiltY * letter.lean, 0));
      mesh.quaternion.copy(turn).multiply(tilt);
    }
    if (dirty) renderer.render(scene, camera);
    dirty = false;
  };

  // ---- bucle: duerme cuando la sección no se ve ----
  let raf = 0;
  let last = 0;
  let entered = false;
  const loop = (now: number) => {
    frame(now, Math.min(0.05, (now - last) / 1000));
    last = now;
    raf = requestAnimationFrame(loop);
  };
  layout();
  const box = stage.getBoundingClientRect();
  if (calm.matches || (box.top < innerHeight * 0.6 && box.bottom > 0)) {
    // cargó tarde, con la sección ya a la vista: las letras aparecen puestas
    entered = true;
  } else {
    letters.forEach(({ mesh }) => (mesh.visible = false));
  }
  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[entries.length - 1];
      if (entry.isIntersecting && !raf) {
        last = performance.now();
        dirty = true;
        raf = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
        settleAll();
      }
      if (!entered && entry.intersectionRatio > 0.4) {
        entered = true;
        letters.forEach(({ mesh }) => (mesh.visible = true));
        enter();
      }
    },
    { threshold: [0, 0.45] },
  );
  io.observe(stage);
  const ro = new ResizeObserver(() => {
    layout();
    dirty = true;
    if (!raf) frame(performance.now(), 0);
  });
  ro.observe(stage);

  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("pointerleave", leave);
  canvas.addEventListener("touchstart", touch, { passive: false });

  return {
    release: () => release(),
    tidy,
    dispose: () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("touchstart", touch);
      letters.forEach(({ mesh }) => mesh.geometry.dispose());
      [face, side, shadow, plane].forEach((item) => item.dispose());
      sun.dispose();
      renderer.dispose();
    },
  };
}
