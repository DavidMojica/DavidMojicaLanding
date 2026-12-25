/**
 * Motor del minijuego: una cabina del metrocable recorre Medellín durante un
 * minuto. Mantener presionado la sube, soltar la baja. Recoge pasajeros en las
 * terrazas y esquiva gallinazos y cometas.
 */
import { CREAM, INK, Moment, RED, dith, litShare, makeLayer, makeSky, paletteFor, rng } from "./medellin-sky";

export const ROUND_SECONDS = 60;
export const FLOWER_POINTS = 5;
export const HIT_POINTS = 2;

type Mode = "demo" | "ready" | "play" | "over";
interface Rider { x: number; flower: boolean; taken: boolean; k: number }
interface Roof { x: number; w: number; y: number; tone: number; k: number; riders: Rider[] }
interface Hazard { kind: "bird" | "kite"; x: number; y: number; k: number; hit: boolean }
interface Pop { x: number; y: number; t: number; text: string; sum: number; good: boolean; roof?: Roof }

export interface GameEvents {
  onScore: (score: number) => void;
  onTime: (seconds: number) => void;
  onStart: () => void;
  onEnd: (score: number) => void;
}

const PERSON = [
  [".XXX..X", ".XXX..X", "..X..XX", "XXXXXX.", "XXXXX..", "X.XXX..", "X.XXX..", "..XXX..", ".XX.XX.", ".XX.XX.", ".XX.XX."],
  [".XXX...", ".XXX...", "..X....", "XXXXXXX", "XXXXX.X", "X.XXX..", "X.XXX..", "..XXX..", ".XX.XX.", ".XX.XX.", ".XX.XX."],
];
const BIRD = [
  ["XXX...........XXX", ".XXXX.......XXXX.", "..XXXXX...XXXXX..", "....XXXXXXXXX....", "......XXXXXXX....", ".......XXXXXRX...", "........XXX......"],
  [".................", ".......XXX.......", "....XXXXXXXXXRX..", "..XXXXXXXXXXXXX..", ".XXXXX.....XXXXX.", "XXXX.........XXXX", "XX.............XX"],
];
const KITE = ["....X....", "...XRX...", "..XRXRX..", ".XRRXRRX.", "XXXXXXXXX", ".XRRXRRX.", "..XRXRX..", "...XRX...", "....X...."];
const FLOWER = ["..R.O..", ".ORRRO.", "RRORORR", ".RRXRR.", "ROROROR", ".ORRRO.", "..O.R.."];
const DIGITS: Record<string, string[]> = {
  "+": ["...", ".X.", "XXX", ".X.", "..."],
  "-": ["...", "...", "XXX", "...", "..."],
  "1": [".X.", "XX.", ".X.", ".X.", "XXX"],
  "2": ["XX.", "..X", ".X.", "X..", "XXX"],
  "3": ["XX.", "..X", ".X.", "..X", "XX."],
  "5": ["XXX", "X..", "XX.", "..X", "XX."],
};

/** Dibujo con un borde de un píxel, para que se distinga sobre cualquier fondo. */
function sprite(rows: string[], fill: string, edge: string) {
  const w = rows[0].length;
  const L = makeLayer(w + 2, rows.length + 2);
  const each = (f: (x: number, y: number, c: string) => void) => rows.forEach((row, y) => [...row].forEach((c, x) => c !== "." && f(x + 1, y + 1, c)));
  each((x, y) => {
    L.r(x - 1, y, 3, 1, edge);
    L.r(x, y - 1, 1, 3, edge);
  });
  each((x, y, c) => L.r(x, y, 1, 1, c === "R" ? RED : c === "O" ? "#f3a896" : fill));
  return L.c;
}

export function mountGame(host: HTMLElement, canvas: HTMLCanvasElement, moment: Moment, events: GameEvents) {
  const ctx = canvas.getContext("2d")!;
  const C = paletteFor(moment);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const night = moment.night > 0.5;
  const lamps = litShare(moment);
  const figure = night ? CREAM : INK;
  const halo = night ? INK : CREAM;
  const person = PERSON.map((p) => sprite(p, figure, halo));
  const bird = BIRD.map((b) => sprite(b, night ? "#f3a896" : INK, halo));
  const kite = sprite(KITE, INK, CREAM);
  const flower = sprite(FLOWER, INK, halo);

  let W = 0,
    H = 0,
    P = 4,
    TW = 0,
    layers: { c: HTMLCanvasElement; f: number }[] = [],
    sky: ReturnType<typeof makeSky>,
    mode: Mode = "demo",
    raf = 0,
    last = 0,
    left = 0,
    clock = 0,
    time = 0,
    dist = 0,
    y = 0,
    vy = 0,
    hold = false,
    swing = 0,
    safeUntil = 0,
    score = 0,
    riders = 0,
    roofs: Roof[] = [],
    hazards: Hazard[] = [],
    pops: Pop[] = [],
    nextRoof = 0,
    R = rng((Math.random() * 1e9) | 0);

  const cx = () => Math.round(Math.min(W * 0.3, 110));
  const top = () => Math.max(12, Math.round(H * 0.1));
  const floor = () => H - 30;
  const lift = () => Math.max(90, Math.min(190, H * 0.6));
  const speed = () => Math.max(56, Math.min(96, W * 0.27)) * (mode === "play" ? 1 + (time / ROUND_SECONDS) * 0.35 : mode === "over" ? 0.25 : 0.8);

  /** Fondo que se repite sin costuras: los senos completan vueltas enteras en TW. */
  const build = () => {
    P = host.clientWidth < 720 ? 3 : host.clientWidth > 1700 ? 5 : 4;
    W = Math.ceil(host.clientWidth / P);
    H = Math.ceil(host.clientHeight / P);
    canvas.width = W;
    canvas.height = H;
    TW = Math.max(520, Math.round(W * 1.5));
    sky = makeSky(W, H, moment, C);
    const Q = rng(77);
    const ridge = (base: number, amp: number, n: number, a: number) => (x: number) => {
      const u = (x / TW) * 2 * Math.PI;
      return Math.round(base - amp * (0.55 * Math.sin(u * n + a) + 0.3 * Math.sin(u * (n * 2 + 1) + a * 2) + 0.15 * Math.sin(u * (n * 5 + 2) + a * 3)));
    };
    const mountain = (line: (x: number) => number, fill: string, shade: string, depth: number) => {
      const L = makeLayer(TW, H);
      for (let x = 0; x < TW; x++) {
        const a = line(x);
        L.r(x, a, 1, H - a, fill);
        for (let k = a; k < Math.min(H, a + H * depth * 1.2); k++)
          if (dith(x, k, ((k - a) / (H * depth)) * 0.9) || (line(x + 3) > a + 1 && k < a + 9 && dith(x, k, 0.45))) L.r(x, k, 1, 1, shade);
        L.r(x, Math.min(H, a + H * depth * 1.2), 1, H, shade);
      }
      return L;
    };
    const far = mountain(ridge(H * 0.42, H * 0.1, 2, 1.3), C.far, C.farD, 0.28);
    const mid = mountain(ridge(H * 0.56, H * 0.09, 3, 4.2), C.mid, C.midD, 0.3);

    // Centro: edificios, el Coltejer y el viaducto del metro
    const city = makeLayer(TW, H);
    const ground = Math.round(H * 0.84);
    const lit = (L: typeof city, x: number, yy: number, w: number, h: number, off: string) => L.r(x, yy, w, h, Q() < lamps ? CREAM : off);
    for (let x = 0; x < TW - 8; ) {
      const w = Math.min(TW - x, 9 + ((Q() * 10) | 0));
      const h = Math.round(H * (0.12 + Q() * 0.16 + 0.12 * Math.exp(-(((x - TW * 0.45) / (TW * 0.16)) ** 2))));
      const f = [C.deep, C.dark, C.deep][(Q() * 3) | 0];
      city.r(x, ground - h, w, H, f);
      city.r(x + w - 1, ground - h, 1, H, C.ink);
      if (Q() < 0.4) city.r(x + 2, ground - h - 3, 1, 3, f);
      for (let yy = ground - h + 2; yy < ground - 3; yy += 3) for (let xx = x + 1; xx < x + w - 2; xx += 2) if (Q() < 0.62) lit(city, xx, yy, 1, 1, f === C.dark ? C.deep : C.dark);
      x += w + ((Q() * 5) | 0);
    }
    const kx = Math.round(TW * 0.45),
      kt = Math.round(H * 0.38),
      edge = night ? C.line : CREAM;
    city.r(kx - 1, kt + 15, 17, H, edge);
    city.r(kx, kt + 15, 15, H, C.ink);
    for (let i = 0; i < 16; i++) {
      const w = Math.max(1, Math.round((15 * i) / 16));
      city.r(kx + ((15 - w) >> 1) - 1, kt + i, w + 2, 1, edge);
      city.r(kx + ((15 - w) >> 1), kt + i, w, 1, C.ink);
    }
    city.r(kx + 7, kt - 9, 1, 10, C.ink);
    for (let yy = kt + 19; yy < ground; yy += 3) for (let xx = kx + 2; xx < kx + 13; xx += 2) lit(city, xx, yy, 1, 2, C.dark);
    city.r(0, ground, TW, H, C.hillD);

    // Ladera con barrios
    const slope = makeLayer(TW, H);
    const hill = ridge(H * 0.84, H * 0.09, 2, 2.6);
    for (let x = 0; x < TW; x++) {
      const a = hill(x);
      slope.r(x, a, 1, H - a, C.hill);
      for (let k = a; k < H; k++) if (dith(x, k, 0.32 * (1 - (k - a) / (H * 0.4)))) slope.r(x, k, 1, 1, C.hillD);
    }
    for (let yy = Math.round(H * 0.72); yy < H; yy += 7)
      for (let x = 2; x < TW - 12; ) {
        const w = 7 + ((Q() * 6) | 0);
        if (yy - 2 > hill(x) && yy - 2 > hill(x + w) && Q() < 0.85) {
          const f = [C.wall, C.deep, C.dark, C.far, C.mid][(Q() * 5) | 0];
          const light = f === C.wall || f === C.far;
          slope.r(x, yy, w, 6, f);
          slope.r(x - 1, yy - 1, w + 2, 1, light ? C.deep : C.ink);
          for (let i = x + 1; i + 2 < x + w; i += 3) slope.r(i, yy + 1, 2, 2, night && Q() < lamps ? CREAM : light ? C.deep : C.ink);
        }
        x += w + 1 + ((Q() * 3) | 0);
      }
    layers = [
      { c: far.c, f: 0.05 },
      { c: mid.c, f: 0.12 },
      { c: city.c, f: 0.28 },
      { c: slope.c, f: 0.55 },
    ];
  };

  const reset = (to: Mode) => {
    mode = to;
    time = 0;
    dist = 0;
    y = H * 0.36;
    vy = 0;
    swing = 0;
    score = 0;
    riders = 0;
    left = ROUND_SECONDS;
    safeUntil = 0;
    roofs = [];
    hazards = [];
    pops = [];
    nextRoof = cx() + W * 0.35;
    R = rng((Math.random() * 1e9) | 0);
    events.onScore(0);
    events.onTime(ROUND_SECONDS);
  };

  /** Cada terraza queda a una altura que la cabina alcanza a tiempo desde la anterior. */
  const spawn = () => {
    while (nextRoof < dist + W + 60) {
      const progress = time / ROUND_SECONDS;
      const prev = roofs[roofs.length - 1];
      const gap = speed() * (1.35 - progress * 0.3) + R() * 14;
      const reachable = Math.min(H * 0.34, lift() * 0.55 * (gap / speed()));
      const min = top() + 32,
        max = floor() + 6;
      const from = prev?.y ?? H * 0.62;
      const roofY = Math.round(Math.max(min, Math.min(max, from + (R() * 2 - 1) * reachable)));
      const flowered = R() < 0.11;
      const count = flowered ? 1 : 1 + ((R() * 3) | 0);
      const w = Math.max(20, count * 12 + 6 + ((R() * 6) | 0));
      const roof: Roof = {
        x: nextRoof,
        w,
        y: roofY,
        tone: (R() * 3) | 0,
        k: (R() * 1e6) | 0,
        riders: Array.from({ length: count }, (_, i) => ({ x: Math.round(((i + 0.5) * w) / count) - 4, flower: flowered, taken: false, k: R() })),
      };
      if (prev && nextRoof > dist + W && R() < 0.3 + progress * 0.4) {
        const route = (prev.y + roofY) / 2 - 24;
        const block = R() < 0.3 && Math.abs(prev.y - roofY) < reachable * 0.45;
        const away = 32 + R() * 26;
        const place = block ? route : route - away > top() ? route - away : route + away;
        hazards.push({
          kind: R() < 0.6 ? "bird" : "kite",
          x: (prev.x + prev.w + nextRoof) / 2,
          y: Math.max(top(), Math.min(floor() - 12, place)),
          k: R() * 6,
          hit: false,
        });
      }
      roofs.push(roof);
      nextRoof += Math.max(gap, w + 14);
    }
    roofs = roofs.filter((o) => o.x + o.w > dist - 40);
    hazards = hazards.filter((o) => o.x > dist - 40);
  };
  const hazardAt = (o: Hazard) => ({
    x: o.x - dist + (o.kind === "kite" ? Math.sin(clock * 1.6 + o.k) * 4 : 0),
    y: o.y + Math.sin(clock * (o.kind === "bird" ? 2.4 : 1.3) + o.k) * 4,
  });

  const step = (dt: number) => {
    clock += dt;
    if (mode === "play") {
      time += dt;
      left = Math.max(0, ROUND_SECONDS - time);
      events.onTime(Math.ceil(left));
    }
    dist += speed() * dt;
    if (mode === "demo" || mode === "ready") {
      y += (H * 0.36 + Math.sin(clock * 1.1) * 7 - y) * Math.min(1, dt * 3);
      vy = Math.cos(clock * 1.1) * 7;
    } else if (mode === "over") {
      y += (H * 0.3 - y) * Math.min(1, dt * 1.5);
      vy *= 0.95;
    } else {
      const max = lift();
      vy += (hold ? -1 : 1) * max * 3.4 * dt;
      vy = Math.max(-max, Math.min(max * 0.95, vy));
      y += vy * dt;
      if (y < top()) [y, vy] = [top(), Math.max(0, vy)];
      if (y > floor() - 4) [y, vy] = [floor() - 4, Math.min(0, vy)];
    }
    swing += ((-vy / 60) * 2 - swing) * Math.min(1, dt * 7);
    if (mode === "demo" || mode === "over") {
      roofs = roofs.filter((o) => o.x + o.w > dist - 40);
      hazards = hazards.filter((o) => o.x > dist - 40);
      return;
    }
    spawn();
    if (mode !== "play") {
      // Antes de arrancar no se llega a la primera terraza
      const ahead = roofs[0] && roofs[0].x - dist - cx();
      if (ahead < W * 0.4) for (const o of [...roofs, ...hazards]) o.x += speed() * dt;
      if (ahead < W * 0.4) nextRoof += speed() * dt;
      return;
    }
    const x = cx();
    for (const roof of roofs)
      for (const p of roof.riders) {
        const px = roof.x + p.x - dist;
        if (p.taken || px > x + 14 || px + 7 < x - 14 || roof.y < y + 2 || roof.y - 13 > y + 28) continue;
        p.taken = true;
        const n = p.flower ? FLOWER_POINTS : 1;
        score += n;
        riders++;
        // Los pasajeros de una misma terraza se suman en un solo letrero
        const same = pops.find((o) => o.roof === roof);
        if (same) same.text = `+${++same.sum}`;
        else pops.push({ x: px + 6, y: roof.y - 18, t: clock, text: `+${n}`, sum: n, good: true, roof });
        events.onScore(score);
      }
    if (clock > safeUntil)
      for (const o of hazards) {
        const at = hazardAt(o);
        const half = o.kind === "bird" ? 6 : 4;
        if (o.hit || Math.abs(at.x - x) > 9 + half - 1 || Math.abs(at.y - (y + 14)) > 8 + 3) continue;
        o.hit = true;
        safeUntil = clock + 1.3;
        score = Math.max(0, score - HIT_POINTS);
        vy = Math.sign(y + 14 - at.y || 1) * lift() * 0.5;
        swing = -6;
        pops.push({ x, y: y - 6, t: clock, text: `-${HIT_POINTS}`, sum: 0, good: false });
        events.onScore(score);
        break;
      }
    if (left <= 0) {
      mode = "over";
      hold = false;
      events.onEnd(score);
    }
  };

  const r = (x: number, yy: number, w: number, h: number, f: string) => {
    ctx.fillStyle = f;
    ctx.fillRect(Math.round(x), Math.round(yy), w, h);
  };
  const text = (s: string, x: number, yy: number, f: string) =>
    [...s].forEach((c, i) => DIGITS[c].forEach((row, j) => [...row].forEach((d, k) => d === "X" && r(x + i * 8 + k * 2, yy + j * 2, 2, 2, f))));

  const paint = () => {
    const x = cx();
    sky.back(ctx, clock, dist * 0.02);
    layers.forEach((l, i) => {
      const off = Math.floor((dist * l.f) % TW);
      ctx.drawImage(l.c, -off, 0);
      if (TW - off < W) ctx.drawImage(l.c, TW - off, 0);
      if (i !== 2) return;
      // Metro sobre su viaducto, entre el centro y la ladera
      const rail = Math.round(H * 0.76);
      r(0, rail, W, 2, C.line);
      for (let p = -Math.floor((dist * 0.36) % 26); p < W; p += 26) r(p, rail + 2, 3, H, C.ink);
      const tr = ((clock * 34) % (W * 1.7 + 90)) - 90;
      for (let k = 0; k < 3; k++) {
        r(tr + k * 29, rail - 8, 28, 8, CREAM);
        r(tr + k * 29, rail - 2, 28, 1, RED);
        for (let n = 0; n < 5; n++) r(tr + k * 29 + 2 + n * 5, rail - 6, 4, 3, INK);
      }
    });
    sky.mist(ctx, clock, speed());
    // Terrazas
    for (const o of roofs) {
      const ox = Math.round(o.x - dist);
      if (ox > W || ox + o.w < 0) continue;
      const f = [C.wall, C.dark, C.deep][o.tone];
      const light = o.tone === 0;
      r(ox - 1, o.y - 1, o.w + 2, H, C.ink);
      r(ox, o.y + 2, o.w, H, f);
      r(ox - 3, o.y - 1, o.w + 6, 3, C.ink);
      r(ox - 2, o.y, o.w + 4, 1, CREAM);
      for (let yy = o.y + 6, j = 0; yy < H; yy += 7, j++)
        for (let xx = 3, i = 0; xx + 3 < o.w; xx += 6, i++) {
          const k = Math.abs(Math.sin((o.k % 1000) + i * 12.9898 + j * 78.233) * 43758.5453) % 1;
          r(ox + xx, yy, 3, 4, k < lamps ? (light && !night ? INK : CREAM) : light ? C.deep : C.ink);
        }
      for (const p of o.riders) {
        if (p.taken) continue;
        const px = ox + p.x;
        if (p.flower) ctx.drawImage(flower, px - 5, o.y - 17);
        ctx.drawImage(person[Math.sin(clock * 7 + p.k * 9) > 0 ? 0 : 1], px - 1, o.y - 13);
      }
    }
    // Cable: pasa por la cabina
    ctx.fillStyle = C.line;
    for (let i = 0, prev = -1; i < W; i++) {
      const u = i < x ? (x - i) / (x + 24) : (i - x) / (W - x + 60);
      const yy = Math.round(y + (H * (i < x ? 0.2 : 0.06) - y) * Math.pow(u, 1.25));
      // Une cada columna con la anterior para que el cable no se corte al inclinarse
      const from = prev < 0 ? yy : Math.min(yy, prev < yy ? prev + 1 : prev - 1);
      ctx.fillRect(i, from, 1, prev < 0 ? 1 : Math.max(1, Math.abs(yy - prev)));
      prev = yy;
    }
    for (const o of hazards) {
      const at = hazardAt(o);
      if (at.x > W + 20) continue;
      if (o.kind === "bird") ctx.drawImage(bird[Math.sin(clock * 9 + o.k) > 0 ? 0 : 1], Math.round(at.x) - 9, Math.round(at.y) - 4);
      else {
        for (let i = 0; i < 15; i++) r(at.x + 1 + Math.sin(i * 0.8 + clock * 5) * 2, at.y + 5 + i, 1, 1, i % 4 < 2 ? RED : CREAM);
        ctx.drawImage(kite, Math.round(at.x) - 5, Math.round(at.y) - 5);
      }
    }
    // Cabina
    if (clock > safeUntil || (clock * 12) % 2 < 1.2) {
      const s = calm ? 0 : Math.round(swing);
      const bx = x - 9 + s;
      r(x - 3, y - 2, 7, 3, C.line);
      for (let i = 0; i < 6; i++) r(x + (s * i) / 6, y + i, 1, 1, C.line);
      r(bx - 1, y + 5, 21, 17, halo);
      r(bx, y + 6, 19, 15, INK);
      r(bx + 1, y + 7, 17, 13, CREAM);
      const glass = night ? "#f3a896" : INK;
      r(bx + 2, y + 8, 7, 6, glass);
      r(bx + 10, y + 8, 7, 6, glass);
      for (let i = 0; i < Math.min(4, riders); i++) {
        const hx = bx + [3, 12, 6, 15][i];
        r(hx, y + 10, 2, 2, night ? INK : CREAM);
        r(hx - 1, y + 12, 4, 2, night ? INK : RED);
      }
      r(bx + 1, y + 16, 17, 2, RED);
    }
    pops = pops.filter((p) => clock - p.t < 0.8);
    for (const p of pops) {
      const yy = p.y - (clock - p.t) * 22;
      for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) text(p.text, p.x + a, yy + b, p.good ? halo : CREAM);
      text(p.text, p.x, yy, p.good ? figure : RED);
    }
    sky.front(ctx, clock, speed());
  };

  const tick = (now: number) => {
    // Pasos cortos y fijos: la partida corre igual en cualquier pantalla
    let dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    for (; dt > 0; dt -= 1 / 60) step(Math.min(dt, 1 / 60));
    paint();
    raf = requestAnimationFrame(tick);
  };
  const run = () => {
    cancelAnimationFrame(raf);
    if (document.hidden || !W) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const press = () => {
    if (mode !== "ready" && mode !== "play") return;
    hold = true;
    if (mode === "ready") {
      mode = "play";
      events.onStart();
    }
  };
  const release = () => {
    hold = false;
  };
  const onVisibility = () => {
    release();
    run();
  };

  let size = "";
  const ro = new ResizeObserver(() => {
    const next = `${host.clientWidth}x${host.clientHeight}`;
    if (next === size || !host.clientWidth || !host.clientHeight) return;
    const first = !size;
    const before = H;
    size = next;
    build();
    if (first) {
      reset("demo");
      run();
    } else {
      // Al girar el teléfono o cambiar la ventana, todo conserva su altura relativa
      const k = H / before;
      y *= k;
      for (const o of [...roofs, ...hazards]) o.y = Math.round(o.y * k);
    }
    paint();
  });
  ro.observe(host);
  document.addEventListener("visibilitychange", onVisibility);
  addEventListener("blur", release);

  return {
    press,
    release,
    ready: () => reset("ready"),
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      removeEventListener("blur", release);
    },
  };
}
