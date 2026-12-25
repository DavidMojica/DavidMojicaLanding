"use client";
/**
 * Medellín en pixel art para la parte superior del footer: montañas, barrios en
 * la ladera, el Coltejer, el metro y el metrocable. Sigue la hora y el clima
 * reales de la ciudad. Las ventanas se encienden cerca del cursor, un clic
 * enciende toda la ciudad y una cabina del metrocable abre el minijuego. Se
 * dibuja en un lienzo a baja resolución y se escala sin suavizar; con
 * movimiento reducido queda quieta.
 */
import { useEffect, useRef } from "react";
import { CREAM, INK, Layer, Moment, Palette, RED, dith, litShare, makeFade, makeLayer, makeSky, paletteFor, rng } from "./medellin-sky";

/** Ventana: colores apagada y encendida, brillo actual (v) y azar propio (k). */
interface Lamp {
  x: number;
  y: number;
  w: number;
  h: number;
  off: string;
  on: string;
  v: number;
  k: number;
  front?: boolean;
  hold?: number;
}
interface Tower {
  x: number;
  g: number;
  y: number;
}
interface Cable {
  a: Tower;
  b: Tower;
  sag: number;
}
interface SceneOptions {
  moment: Moment;
  /** Clic en una cabina. */
  onCabin: () => void;
  /** El cursor entra o sale de una cabina. */
  onHover: (over: boolean) => void;
  /** Clic en cualquier otra parte de la ciudad. */
  onCity: () => void;
}

function mountSkyline(host: HTMLElement, canvas: HTMLCanvasElement, options: SceneOptions) {
  const calmQuery = matchMedia("(prefers-reduced-motion: reduce)");
  const isStill = () => calmQuery.matches;
  let moment = options.moment,
    C: Palette = paletteFor(moment),
    sky: ReturnType<typeof makeSky>,
    // Filas de cielo por encima de la ciudad, donde la página se funde con ella
    T = 0,
    fade: HTMLCanvasElement,
    cabins: { x: number; y: number }[] = [],
    hover = false,
    armed = false;
  const ctx = canvas.getContext("2d")!;
  let W = 0,
    H = 0,
    P = 4,
    back: Layer,
    front: Layer,
    wins: Lamp[] = [],
    cables: Cable[] = [],
    towers: Tower[] = [],
    raf = 0,
    last = 0,
    visible = false,
    mx = -999,
    my = -999,
    wave: { x: number; y: number; t: number } | null = null,
    rail = 0;
  const t0 = performance.now();
  const layer = () => makeLayer(W, H);
  const ridge = (seed: number, base: number, amp: number, len: number) => {
    const a = seed * 1.7,
      b = seed * 3.1;
    return (x: number) =>
      Math.round(
        base -
          amp * (0.55 * Math.sin(x / len + a) + 0.3 * Math.sin((x / len) * 2.3 + b) + 0.15 * Math.sin((x / len) * 5.1 + a * b)),
      );
  };

  const house = (L: Layer, R: () => number, x: number, y: number, w: number, h: number, far = false) => {
    const walls = far ? [C.wall, C.deep, C.farD, C.hill] : [C.wall, C.dark, C.deep, C.far, C.mid, C.wall, C.dark],
      f = walls[(R() * walls.length) | 0],
      light = f === C.wall || f === C.far || f === C.farD;
    L.r(x, y, w, h, f);
    if (far) {
      if (R() < 0.6)
        wins.push({ x: x + 1, y: y + 1, w: 1, h: 1, off: light ? C.deep : C.dark, on: light && moment.night < 0.35 ? INK : CREAM, v: 0, k: R() });
      return;
    }
    L.r(x - 1, y - 1, w + 2, 1, R() < 0.5 ? C.ink : light ? C.deep : C.mid);
    L.r(x + w - 1, y, 1, h, light ? C.farD : C.ink);
    if (R() < 0.22) L.r(x + 1, y - 3, 2, 2, C.ink);
    for (let i = x + 1; i + 2 < x + w; i += 3)
      if (R() < 0.85)
        wins.push({
          x: i,
          y: y + 1,
          w: 2,
          h: 2,
          off: light ? C.deep : C.ink,
          on: light && moment.night < 0.35 ? INK : CREAM,
          v: 0,
          k: R(),
          front: true,
        });
    if (R() < 0.45) L.r(x + 1 + ((R() * (w - 3)) | 0), y + h - 2, 1, 2, light ? C.ink : C.mid);
  };

  const build = () => {
    const cw = host.clientWidth,
      pad = parseFloat(getComputedStyle(host).paddingTop) || 0,
      ch = host.clientHeight - pad;
    if (!cw || !ch) return false;
    P = cw < 720 ? 3 : cw > 1700 ? 5 : 4;
    W = Math.ceil(cw / P);
    H = Math.ceil(ch / P);
    canvas.width = W;
    T = Math.round(pad / P);
    canvas.height = H + T;
    wins = [];
    const R = rng(77),
      small = cw < 720;
    back = layer();
    front = layer();
    const mid = W * (small ? 0.5 : 0.53);
    const r1 = ridge(1.3, H * 0.4, H * 0.12, W / (small ? 5 : 9)),
      r2 = ridge(4.2, H * 0.55, H * 0.11, W / (small ? 4 : 7));
    for (let x = 0; x < W; x++) {
      const a = r1(x);
      back.r(x, a, 1, H - a, C.far);
      for (let y = a; y < H; y++) {
        const v = (y - a) / (H * 0.28);
        if (dith(x, y, v * 0.8) || (r1(x + 3) > a + 1 && y < a + 8 && dith(x, y, 0.45))) back.r(x, y, 1, 1, C.farD);
      }
    }
    for (let x = 0; x < W; x++) {
      const b = r2(x);
      back.r(x, b, 1, H - b, C.mid);
      for (let y = b; y < H; y++) {
        const v = (y - b) / (H * 0.3);
        if (dith(x, y, v) || (r2(x + 3) > b + 1 && y < b + 9 && dith(x, y, 0.5))) back.r(x, y, 1, 1, C.midD);
      }
    }
    for (let i = 0; i < W * 0.5; i++) {
      const x = (R() * W) | 0,
        y = r2(x) + 5 + ((R() * R() * H * 0.2) | 0);
      if (Math.sin(x / 19) > -0.35) house(back, R, x, y, 3, 2, true);
    }

    // Centro: edificios y el Coltejer con su aguja
    const floor = Math.round(H * 0.9),
      tw = Math.round(W * (small ? 0.42 : 0.24));
    rail = Math.round(H * 0.83);
    const block = (x: number, w: number, h: number, f: string) => {
      const y = floor - h;
      back.r(x, y, w, h, f);
      back.r(x + w - 1, y, 1, h, f === C.ink ? C.dark : C.ink);
      if (R() < 0.4) back.r(x + 2, y - 3, 1, 3, f);
      if (R() < 0.4) back.r(x + w - 5, y - 2, 3, 2, f);
      for (let yy = y + 2; yy < floor - 3; yy += 3)
        for (let xx = x + 1; xx < x + w - 2; xx += 2)
          if (R() < 0.62)
            wins.push({
              x: xx,
              y: yy,
              w: 1,
              h: f === C.deep ? 2 : 1,
              off: f === C.ink ? C.dark : f === C.deep ? C.dark : C.ink,
              on: CREAM,
              v: 0,
              k: R(),
            });
    };
    for (let x = mid - tw; x < mid + tw; ) {
      const w = 7 + ((R() * 9) | 0),
        d = 1 - Math.abs(x - mid) / tw;
      block(Math.round(x), w, Math.round(H * (0.13 + d * 0.2 + R() * 0.13)), [C.deep, C.dark, C.ink, C.deep][(R() * 4) | 0]);
      x += w + ((R() * 3) | 0) - 1;
    }
    back.r(0, floor, W, H - floor, C.hill);
    if (C.hill !== RED) for (let x = 0; x < W; x++) for (let k = floor; k < H; k++) if (dith(x, k, ((k - H * 0.7) / (H * 0.27)) * 1.05)) back.r(x, k, 1, 1, RED);
    const kx = Math.round(mid + (small ? 2 : 6)),
      kw = 13,
      kt = Math.round(H * 0.3),
      kh = floor - kt;
    back.r(kx - 1, kt + 14, kw + 2, kh - 14, C.wall);
    back.r(kx, kt + 14, kw, kh - 14, C.ink);
    for (let i = 0; i < 14; i++) {
      const w = Math.max(1, Math.round(kw * (i / 14))),
        x = kx + ((kw - w) >> 1);
      back.r(x - 1, kt + i, w + 2, 1, C.wall);
      back.r(x, kt + i, w, 1, C.ink);
    }
    back.r(kx + (kw >> 1), kt - 9, 1, 10, C.ink);
    back.r(kx + (kw >> 1) - 1, kt + 9, 3, 6, C.wall);
    back.r(kx + (kw >> 1), kt + 8, 1, 1, C.wall);
    for (let y = kt + 18; y < floor - 4; y += 3)
      for (let x = kx + 2; x < kx + kw - 2; x += 2) wins.push({ x, y, w: 1, h: 2, off: C.dark, on: CREAM, v: 0, k: R() });

    // Viaducto del metro
    back.r(0, rail, W, 2, C.ink);
    back.r(0, rail + 2, W, 1, C.dark);
    for (let x = 6; x < W; x += 22) back.r(x, rail + 3, 3, H - rail, C.ink);

    // Laderas con barrios
    const hill = (x: number) => {
      const u = x / W,
        l = Math.max(0, 1 - u / (small ? 0.5 : 0.44)),
        r = Math.max(0, (u - (small ? 0.6 : 0.64)) / (small ? 0.4 : 0.36)),
        s = (v: number) => v * v * (3 - 2 * v);
      return Math.round(H * (0.94 - s(l) * 0.52 - s(r) * 0.44) - 2 * Math.sin(x / 11) - 1.5 * Math.sin(x / 5.3));
    };
    for (let x = 0; x < W; x++) {
      const y = hill(x);
      front.r(x, y, 1, H - y, C.hill);
      if (R() < 0.35 && y < floor) front.r(x, y - 1, 1, 2, C.deep);
      for (let k = y + 1; k < H - 6; k++) if (dith(x, k, 0.32 * (1 - (k - y) / (H * 0.5)))) front.r(x, k, 1, 1, C.hillD);
      // De noche la ladera se oscurece, pero termina en el rojo plano del footer
      if (C.hill !== RED) for (let k = Math.max(y, Math.round(H * 0.7)); k < H; k++) if (dith(x, k, ((k - H * 0.7) / (H * 0.27)) * 1.05)) front.r(x, k, 1, 1, RED);
    }
    for (let y = Math.round(H * 0.38); y < H - 10; y += 6)
      for (let x = -3 + ((R() * 6) | 0); x < W; ) {
        const w = 6 + ((R() * 6) | 0),
          h = 5 + ((R() * 3) | 0),
          top = hill(x + w / 2),
          depth = (y - top) / (H * 0.5),
          fade = 1 - Math.max(0, (y - H * 0.72) / (H * 0.24));
        if (y - 1 > top && y - 3 > hill(x) && y - 3 > hill(x + w) && R() < (0.96 - depth * 0.35) * fade)
          house(front, R, x, y + ((R() * 3) | 0) - 1, w, h);
        x += w + 1 + ((R() * (R() < 0.2 ? 9 : 2)) | 0);
      }
    for (let i = 0; i < W / 9; i++) {
      const x = (R() * W) | 0,
        y = hill(x) + ((R() * H * 0.3) | 0);
      if (y < H - 12) {
        front.r(x, y - 3, 3, 3, C.dark);
        front.r(x + 1, y - 5, 1, 2, C.dark);
        front.r(x + 1, y, 1, 2, C.ink);
      }
    }
    // Las ventanas del centro que tapa la ladera no se dibujan
    wins = wins.filter((w) => w.front || w.y + w.h < hill(w.x) - 1);

    // Metrocable
    towers = (small ? [-0.06, 0.3, 0.72, 1.06] : [-0.03, 0.2, 0.43, 0.74, 1.03]).map((u) => {
      const x = Math.round(W * u),
        g = u > 0.35 && u < 0.7 ? floor : hill(Math.max(0, Math.min(W - 1, x)));
      return { x, g: Math.min(H, g + 8), y: Math.round(Math.min(g - H * 0.2, H * (u > 0.35 && u < 0.7 ? 0.36 : 0.5))) };
    });
    towers.forEach((t) => {
      if (t.y < 14) t.y = 14;
    });
    cables = towers.slice(1).map((b, i) => {
      const a = towers[i];
      return { a, b, sag: Math.abs(b.x - a.x) * 0.045 };
    });
    sky = makeSky(W, H, moment, C);
    fade = makeFade(W, T + Math.round(H * 0.09), moment, C);
    return true;
  };
  // Zona de clic de una cabina: al menos 24 px de pantalla alrededor
  const reach = () => Math.max(12, 24 / P);
  const cableY = (x: number) => {
    for (const { a, b, sag } of cables)
      if (x >= a.x && x <= b.x) {
        const u = (x - a.x) / (b.x - a.x);
        return a.y + (b.y - a.y) * u + sag * 4 * u * (1 - u);
      }
    return -50;
  };
  const r = (x: number, y: number, w: number, h: number, f: string) => {
    ctx.fillStyle = f;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };

  const paint = (now: number, dt: number) => {
    if (!W) return;
    const t = (now - t0) / 1000,
      calm = isStill();
    r(0, 0, W, T, C.sky0);
    ctx.save();
    ctx.translate(0, T);
    sky.back(ctx, calm ? 0 : t);
    // ventanas: se encienden cerca del cursor, con la onda del clic y de a pocas por su cuenta
    const rad = Math.max(26, W * 0.09),
      wr = wave ? ((now - wave.t) / 1000) * W * 0.75 : 0;
    if (wave && wr > W * 1.6) wave = null;
    const share = litShare(moment);
    const windows = (near: boolean) => {
      for (const w of wins) {
        if (!!w.front !== near) continue;
        let goal = 0;
        const d = Math.hypot(w.x - mx, w.y - my);
        if (d < rad) goal = d < rad * 0.6 || w.k > (d / rad - 0.6) * 2.5 ? 1 : 0;
        if (wave && Math.abs(Math.hypot(w.x - wave.x, w.y - wave.y) - wr) < 14) w.hold = now + 2600 + w.k * 5200;
        if ((w.hold ?? 0) > now || w.k < share + (calm ? 0 : 0.1 * Math.sin(t * 0.35 + w.k * 90))) goal = 1;
        w.v += (goal - w.v) * Math.min(1, dt * (goal ? 14 : 1.3 + w.k * 2));
        r(w.x, w.y, w.w, w.h, w.v > 0.5 ? w.on : w.off);
      }
    };
    ctx.drawImage(back.c, 0, 0);
    windows(false);
    // tren
    const len = 74,
      tr = calm ? W * 0.42 : ((t * 26) % (W * 1.5 + len)) - len;
    for (let i = 0; i < 3; i++) {
      const x = tr + i * 25;
      r(x, rail - 7, 24, 7, CREAM);
      r(x, rail - 2, 24, 1, RED);
      r(x, rail - 7, 24, 1, INK);
      for (let k = 0; k < 5; k++) r(x + 2 + k * 4.4, rail - 5, 3, 2, INK);
    }
    ctx.drawImage(front.c, 0, 0);
    windows(true);
    sky.mist(ctx, calm ? 0 : t);
    // cables, torres y cabinas
    ctx.fillStyle = C.line;
    for (let x = 0; x < W; x++) {
      const y = Math.round(cableY(x));
      ctx.fillRect(x, y, 1, 1);
      if (dith(x, 1, 0.5)) ctx.fillRect(x, y + 3, 1, 1);
    }
    for (const p of towers) {
      r(p.x - 1, p.y, 3, p.g - p.y, C.line);
      r(p.x - 5, p.y - 1, 11, 2, C.line);
      r(p.x - 4, p.y + 3, 9, 1, C.line);
      r(p.x - 6, p.y + 1, 2, 2, C.line);
      r(p.x + 5, p.y + 1, 2, 2, C.line);
    }
    cabins = [];
    const pane = moment.night > 0.5 ? "#f3a896" : INK;
    const sp = calm ? 0 : t * 9;
    for (let k = 0; k < 2; k++)
      for (let i = 0, gap = Math.max(58, W / (k ? 5.6 : 7)), n = Math.ceil((W + 40) / gap) + 1; i < n; i++) {
        const span = n * gap,
          q = ((((i * gap + (k ? gap * 0.5 : 0) + sp) % span) + span) % span) - 20,
          x = k ? W - q : q,
          y = cableY(x) + (k ? 3 : 0);
        if (y < 0) continue;
        cabins.push({ x, y: y + 8 });
        const near = Math.hypot(x - mx, y + 8 - my) < reach(),
          f = k ? RED : CREAM,
          sw = near && !calm ? Math.round(Math.sin(t * 9) * 1.4) : 0;
        r(x, y, 1, 4, C.line);
        r(x - 5 + sw, y + 4, 11, 9, INK);
        r(x - 4 + sw, y + 5, 9, 7, f);
        r(x - 3 + sw, y + 6, 3, 3, near ? "#f3c6bc" : pane);
        r(x + 1 + sw, y + 6, 3, 3, near ? "#f3c6bc" : pane);
        r(x - 4 + sw, y + 10, 9, 1, k ? CREAM : RED);
      }
    if (!calm) sky.front(ctx, t);
    ctx.restore();
    ctx.drawImage(fade, 0, 0);
  };
  const tick = (now: number) => {
    raf = 0;
    const dt = (now - last) / 1000;
    if (dt >= 1 / 32) {
      last = now;
      paint(now, Math.min(0.1, dt));
    }
    if (visible && !isStill()) raf = requestAnimationFrame(tick);
  };
  const wake = () => {
    if (visible && !raf && !isStill()) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  const again = () => {
    if (build()) {
      for (const w of wins) w.v = w.k < litShare(moment) ? 1 : 0;
      paint(performance.now(), isStill() ? 1 : 0.03);
      wake();
    }
  };
  const pos = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect();
    return [((e.clientX - b.left) / b.width) * W, ((e.clientY - b.top) / b.height) * (H + T) - T];
  };
  const onCabin = (x: number, y: number) => cabins.some((c) => Math.hypot(c.x - x, c.y - y) < reach());
  const setHover = (over: boolean) => {
    if (over === hover) return;
    hover = over;
    host.style.cursor = over ? "pointer" : "";
    options.onHover(over);
  };
  const move = (e: PointerEvent) => {
      const [x, y] = pos(e);
      if (!isStill()) [mx, my] = [x, y];
      if (e.pointerType === "mouse") setHover(onCabin(x, y));
    },
    leave = () => {
      mx = my = -999;
      setHover(false);
    },
    // La cabina se mueve: cuenta dónde estaba al presionar, y se abre al soltar para no confundirlo con un desplazamiento
    click = () => (armed ? options.onCabin() : options.onCity()),
    tap = (e: PointerEvent) => {
      const [x, y] = pos(e);
      armed = onCabin(x, y);
      if (isStill() || armed) return;
      wave = { x, y, t: performance.now() };
      if (e.pointerType !== "mouse") {
        mx = my = -999;
      }
    };
  let lw = 0;
  const ro = new ResizeObserver(() => {
    if (host.clientWidth !== lw) {
      lw = host.clientWidth;
      again();
    }
  });
  ro.observe(host);
  const io = new IntersectionObserver(
    (e) => {
      visible = e[e.length - 1].isIntersecting;
      wake();
    },
    { rootMargin: "80px" },
  );
  io.observe(host);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  host.addEventListener("pointerdown", tap);
  host.addEventListener("click", click);
  calmQuery.addEventListener("change", again);
  const destroy = () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", leave);
    host.removeEventListener("pointerdown", tap);
    host.removeEventListener("click", click);
    calmQuery.removeEventListener("change", again);
  };
  return {
    destroy,
    setMoment(next: Moment) {
      moment = next;
      C = paletteFor(next);
      if (W) again();
    },
  };
}

interface PixelMedellinProps extends SceneOptions {
  className?: string;
}

export default function PixelMedellin({ className, ...options }: PixelMedellinProps) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof mountSkyline>>(null);
  const latest = useRef(options);
  const { moment } = options;

  useEffect(() => {
    latest.current = options;
  });
  useEffect(() => {
    const mounted = mountSkyline(host.current!, canvas.current!, {
      moment: latest.current.moment,
      onCabin: () => latest.current.onCabin(),
      onHover: (over) => latest.current.onHover(over),
      onCity: () => latest.current.onCity(),
    });
    scene.current = mounted;
    return mounted.destroy;
  }, []);
  useEffect(() => scene.current?.setMoment(moment), [moment]);

  return (
    <div ref={host} className={className} aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
