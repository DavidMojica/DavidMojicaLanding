/**
 * Hora, clima y cielo de Medellín. Lo comparten la ciudad del footer y el
 * minijuego del metrocable, para que siempre muestren el mismo momento.
 */
export interface Weather {
  temp: number | null;
  /** Nubes y lluvia, de 0 a 1. */
  clouds: number;
  rain: number;
  thunder: boolean;
  fog: boolean;
}
export interface Moment {
  /** Hora de Medellín con decimales: 18.5 son las 6:30 p. m. */
  hour: number;
  /** Altura del sol en grados; negativa cuando ya se ocultó. */
  sun: number;
  /** De 0 (día) a 1 (noche cerrada). */
  night: number;
  /** Fase de la luna: 0 nueva, 0.5 llena. */
  moon: number;
  weather: Weather;
}

export const INK = "#17100e";
export const CREAM = "#f7f3ee";
export const RED = "#dd1008";
export const CLEAR: Weather = { temp: null, clouds: 0.35, rain: 0, thunder: false, fog: false };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const PRESETS: Record<string, Partial<Weather>> = {
  despejado: { clouds: 0.05 },
  nublado: { clouds: 0.95 },
  llovizna: { clouds: 0.8, rain: 0.35 },
  lluvia: { clouds: 0.95, rain: 0.75 },
  tormenta: { clouds: 1, rain: 1, thunder: true },
  niebla: { clouds: 0.7, fog: true },
};

/** Permite ver otros momentos con ?hora=19:30&clima=lluvia */
export function readOverride(search: string) {
  const q = new URLSearchParams(search);
  const h = /^(\d{1,2})(?::(\d{2}))?$/.exec(q.get("hora") ?? "");
  const hour = h && +h[1] < 24 && +(h[2] ?? 0) < 60 ? +h[1] + +(h[2] ?? 0) / 60 : null;
  const preset = PRESETS[q.get("clima") ?? ""];
  return { hour, weather: preset ? { ...CLEAR, ...preset } : null };
}

/** Momento actual en Medellín (UTC-5 todo el año), con la altura real del sol. */
export function momentAt(ms: number, weather: Weather, forcedHour: number | null = null): Moment {
  const local = new Date(ms - 5 * 3600e3);
  const hour = forcedHour ?? local.getUTCHours() + local.getUTCMinutes() / 60;
  const day = (Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) - Date.UTC(local.getUTCFullYear(), 0, 0)) / 864e5;
  const b = (2 * Math.PI * (day - 81)) / 364;
  const equation = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const solar = hour + (4 * (-75.5812 + 75) + equation) / 60;
  const rad = Math.PI / 180;
  const dec = 23.44 * Math.sin(b) * rad;
  const lat = 6.2442 * rad;
  const sun = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos((solar - 12) * 15 * rad)) / rad;
  const moon = (((ms - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588) % 1 + 1) % 1;
  return { hour, sun, night: clamp((1 - sun) / 8), moon, weather };
}

const DAY = {
  sky0: CREAM, sky1: CREAM, cloud: "#eadfd5", far: "#f3c6bc", farD: "#efb3a7", mid: "#e8776b", midD: "#dd5a4d",
  hill: RED, hillD: "#c60e06", deep: "#a90c05", dark: "#6b0a06", ink: INK, wall: CREAM, line: INK,
};
export type Palette = typeof DAY;
const DUSK: Palette = {
  sky0: "#ea6a5b", sky1: "#ffe3cd", cloud: "#f9b9a6", far: "#d9756a", farD: "#c96257", mid: "#b8362c", midD: "#a3271e",
  hill: RED, hillD: "#c60e06", deep: "#8f0a04", dark: "#5a0905", ink: INK, wall: "#f8dccd", line: INK,
};
const NIGHT: Palette = {
  sky0: "#120c0b", sky1: "#33130f", cloud: "#3b2420", far: "#4a1813", farD: "#3d120e", mid: "#5f110b", midD: "#4c0c07",
  hill: "#8f0a04", hillD: "#7a0803", deep: "#4a0703", dark: "#2f0604", ink: "#120b0a", wall: "#7c4a42", line: "#c9a89f",
};
const mix = (a: string, b: string, t: number) => {
  const n = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16);
  return "#" + [1, 3, 5].map((i) => Math.round(n(a, i) + (n(b, i) - n(a, i)) * t).toString(16).padStart(2, "0")).join("");
};
const blend = (a: Palette, b: Palette, t: number) =>
  Object.fromEntries((Object.keys(a) as (keyof Palette)[]).map((k) => [k, mix(a[k], b[k], t)])) as Palette;

/** Colores de la ciudad según el sol y las nubes, dentro de la gama roja, crema y tinta. */
export function paletteFor(m: Moment): Palette {
  const p = m.sun >= 4 ? blend(DUSK, DAY, clamp((m.sun - 4) / 9)) : blend(NIGHT, DUSK, clamp((m.sun + 8) / 6));
  p.line = m.night > 0.6 ? NIGHT.line : INK;
  const grey = clamp(Math.max(m.weather.rain * 0.9, (m.weather.clouds - 0.6) * 1.2, m.weather.fog ? 0.6 : 0));
  const veil = m.night > 0.6 ? "#241815" : m.night > 0.2 ? "#b88a80" : "#d8ccc4";
  p.sky0 = mix(p.sky0, veil, grey * 0.9);
  p.sky1 = mix(p.sky1, veil, grey * 0.65);
  p.cloud = mix(p.cloud, m.night > 0.6 ? "#4a322d" : m.night > 0.2 ? "#8d5a51" : "#b5a59c", grey * 0.85);
  return p;
}
/** El cielo está oscuro: el texto encima va en crema. */
export const isDark = (p: Palette) => [1, 3, 5].reduce((s, i) => s + parseInt(p.sky0.slice(i, i + 2), 16), 0) < 330;

/** Porción de ventanas encendidas: pocas de día, muchas al anochecer, menos de madrugada. */
export function litShare(m: Moment) {
  const h = m.hour;
  const late = h >= 17 && h < 22 ? 0.72 : h >= 22 ? 0.72 - (h - 22) * 0.16 : h < 4 ? 0.4 - h * 0.05 : 0.45;
  return 0.13 + (late - 0.13) * m.night;
}

export const rng = (s: number) => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const dith = (x: number, y: number, v: number) => v * 16 > BAYER[(y & 3) * 4 + (x & 3)];

export interface Layer {
  c: HTMLCanvasElement;
  r: (x: number, y: number, w: number, h: number, fill: string) => void;
}
export const makeLayer = (w: number, h: number): Layer => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  return {
    c,
    r: (x, y, w, h, f) => {
      g.fillStyle = f;
      g.fillRect(x | 0, y | 0, w | 0, h | 0);
    },
  };
};

/**
 * Fundido de la página crema al cielo, en franjas de color tramadas píxel a
 * píxel. De noche pasa por un rosa de atardecer para no saltar de claro a oscuro.
 */
export function makeFade(W: number, F: number, m: Moment, p: Palette) {
  const L = makeLayer(W, F);
  const tint = mix(mix(p.sky0, CREAM, 0.5), "#c9574c", m.night * 0.85);
  const steps = 14;
  const tones = Array.from({ length: steps + 1 }, (_, i) => {
    const v = i / steps;
    const alpha = Math.round(clamp(v / 0.6) * 255).toString(16).padStart(2, "0");
    return mix(tint, CREAM, clamp((v - 0.35) / 0.65)) + alpha;
  });
  for (let y = 0; y < F; y++) {
    const u = 1 - (y + 0.5) / F;
    const v = u * u * (3 - 2 * u) * steps;
    for (let x = 0; x < W; x++) L.r(x, y, 1, 1, tones[Math.min(steps, Math.floor(v) + (dith(x, y, v % 1) ? 1 : 0))]);
  }
  return L.c;
}

/** Cielo de fondo y lluvia de adelante para un lienzo de W × H píxeles. */
export function makeSky(W: number, H: number, m: Moment, p: Palette) {
  const base = makeLayer(W, H);
  const R = rng(311);
  const low = H * 0.62;
  for (let y = 0; y < H; y++) {
    base.r(0, y, W, 1, p.sky0);
    const v = clamp(y / low) * 1.05;
    if (p.sky0 !== p.sky1) for (let x = 0; x < W; x++) if (dith(x, y, v)) base.r(x, y, 1, 1, p.sky1);
  }
  const { clouds, rain, thunder, fog } = m.weather;
  const clear = 1 - clamp(clouds * 0.9);

  // El sol cruza de izquierda a derecha entre las 6 y las 18; la luna, entre las 18 y las 6
  const lamp = (u: number, size: number) => ({ x: Math.round(W * (0.1 + 0.8 * u)), y: Math.round(H * (0.4 - 0.27 * Math.sin(Math.PI * u))), size });
  if (m.sun > -4 && rain < 0.5 && clouds < 0.92) {
    const s = lamp(clamp((m.hour - 6) / 12), Math.round(Math.max(7, Math.min(W, H) * 0.055)));
    const low = m.sun < 14;
    for (let y = -s.size; y <= s.size; y++)
      for (let x = -s.size; x <= s.size; x++)
        if (x * x + y * y <= s.size * s.size + 1) base.r(s.x + x, s.y + y, 1, 1, low ? RED : "#f0a596");
  }
  const stars: { x: number; y: number; k: number }[] = [];
  if (m.night > 0.55) {
    for (let i = 0, n = Math.round((W * H * 0.0022 + 12) * clear); i < n; i++) stars.push({ x: (R() * W) | 0, y: (R() * H * 0.42) | 0, k: R() });
    if (clouds < 0.92 && rain < 0.5) {
      const s = lamp(((m.hour + 6) % 24) / 12, Math.round(Math.max(6, Math.min(W, H) * 0.045)));
      const lit = Math.cos(2 * Math.PI * m.moon);
      for (let y = -s.size; y <= s.size; y++) {
        const half = Math.sqrt(s.size * s.size - y * y);
        for (let x = -s.size; x <= s.size; x++) {
          if (Math.abs(x) > half) continue;
          const on = m.moon < 0.5 ? x > half * lit : x < -half * lit;
          base.r(s.x + x, s.y + y, 1, 1, on ? CREAM : "#4a2a25");
        }
      }
    }
  }
  const n = Math.round((2 + clouds * 9) * Math.max(0.55, W / 330));
  const drift = Array.from({ length: n }, (_, i) => ({
    x: ((i + R() * 0.7) / n) * (W + 60),
    y: 5 + R() * H * (0.16 + clouds * 0.1),
    w: (16 + R() * 26) * (1 + clouds * 0.7),
    s: 0.6 + R() * 0.9 + rain,
  }));
  const drops = Array.from({ length: Math.round(W * H * 0.0042 * rain) }, () => ({ x: R() * (W + 40), y: R() * H, s: 0.8 + R() * 0.5 }));

  return {
    back(ctx: CanvasRenderingContext2D, t: number, shift = 0) {
      ctx.drawImage(base.c, 0, 0);
      ctx.fillStyle = CREAM;
      for (const s of stars) if (Math.sin(t * (0.5 + s.k) + s.k * 60) > -0.72) ctx.fillRect(s.x, s.y, 1, 1);
      if (thunder) {
        // Un rayo breve cada nueve segundos, sin destello de pantalla completa
        const beat = Math.floor(t / 9);
        if (t > 2 && t % 9 < 0.24) {
          const q = rng(beat * 97 + 5);
          let x = W * (0.12 + q() * 0.76);
          ctx.fillStyle = m.night > 0.4 ? CREAM : INK;
          for (let y = 0; y < H * 0.46; y += 3) {
            ctx.fillRect(Math.round(x), y, 2, 3);
            x += (q() - 0.5) * 7;
          }
        }
      }
      ctx.fillStyle = p.cloud;
      for (const c of drift) {
        const span = W + 110;
        const x = Math.round(((((c.x + t * c.s - shift) % span) + span) % span) - 55);
        const y = Math.round(c.y);
        const w = Math.round(c.w);
        ctx.fillRect(x, y, w, 3);
        ctx.fillRect(x + 4, y - 2, w >> 1, 2);
        ctx.fillRect(x - 4, y + 3, Math.round(w * 0.8), clouds > 0.6 ? 2 : 1);
      }
    },
    mist(ctx: CanvasRenderingContext2D, t: number, speed = 0) {
      if (fog) {
        ctx.fillStyle = m.night > 0.5 ? "#4a322d" : "#e6dcd5";
        for (let y = Math.round(H * 0.34); y < H * 0.66; y++) {
          const v = 0.42 * Math.sin((Math.PI * (y - H * 0.34)) / (H * 0.32));
          const off = Math.round(t * (2 + speed * 0.1)) + ((y >> 3) & 1) * 2;
          for (let x = 0; x < W; x++) if (dith(x + off, y, v + 0.12 * Math.sin((x + off) / 23 + (y >> 2)))) ctx.fillRect(x, y, 1, 1);
        }
      }
    },
    front(ctx: CanvasRenderingContext2D, t: number, speed = 0) {
      if (!drops.length) return;
      ctx.fillStyle = m.night > 0.4 ? "#b7a29b" : "#8a7067";
      const wide = W + 40;
      for (const d of drops) {
        const y = (d.y + t * 150 * d.s) % (H + 8);
        const x = (((d.x - t * (34 + speed) * d.s) % wide) + wide) % wide;
        ctx.fillRect(Math.round(x) + 1, Math.round(y) - 5, 1, 2);
        ctx.fillRect(Math.round(x), Math.round(y) - 3, 1, 3);
      }
    },
  };
}

const clock = new Intl.DateTimeFormat("es-CO", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
export function describe(m: Moment) {
  const w = m.weather;
  const day = m.sun > 0;
  const time = clock.format(Math.round(m.hour * 60) * 60e3);
  const state = w.thunder ? "tormenta" : w.rain > 0.5 ? "lluvia" : w.rain ? "llovizna" : w.fog ? "niebla" : w.clouds > 0.7 ? "nublado" : w.clouds > 0.3 ? (day ? "sol y nubes" : "algunas nubes") : day ? "soleado" : "despejado";
  return { time, weather: w === CLEAR ? null : w.temp === null ? state[0].toUpperCase() + state.slice(1) : `${w.temp}°, ${state}` };
}
