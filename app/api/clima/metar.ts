export interface Observation {
  temp: number;
  /** Nubes y lluvia, de 0 a 1. */
  clouds: number;
  rain: number;
  thunder: boolean;
  fog: boolean;
}

const COVER: Record<string, number> = { FEW: 0.2, SCT: 0.4, BKN: 0.8, OVC: 1, VV: 1 };

/**
 * Lee un METAR, el reporte que publica cada aeropuerto con lo que mide en ese momento.
 * Ejemplo: "METAR SKMD 251800Z 04009KT 9999 -RA SCT040 29/17 Q1019".
 */
export function parseMetar(raw: string): Observation | null {
  // Después de estas palabras vienen pronósticos y notas, no lo que está pasando
  const tokens = raw.split(/\s(?:NOSIG|TEMPO|BECMG|RMK)\b/)[0].trim().split(/\s+/);
  const heat = tokens.map((t) => /^(M?)(\d{2})\/(?:M?\d{2})?$/.exec(t)).find(Boolean);
  if (!heat) return null;
  const seen: Observation = { temp: +heat[2] * (heat[1] ? -1 : 1), clouds: 0.05, rain: 0, thunder: false, fog: false };
  for (const t of tokens) {
    const layer = /^(FEW|SCT|BKN|OVC|VV)(?:\d{3}|\/\/\/)/.exec(t);
    if (layer) seen.clouds = Math.max(seen.clouds, COVER[layer[1]]);
    // Fenómenos sobre el aeropuerto; los que empiezan por VC están en los alrededores
    const sky = /^([+-]?)(MI|BC|PR|SH|TS|FZ)?((?:DZ|RA|GR|GS|SN|PL|UP)*)(FG)?$/.exec(t);
    if (!sky) continue;
    const [, force, kind, falls, fog] = sky;
    if (falls) seen.rain = Math.max(seen.rain, force === "+" ? 1 : force === "-" || falls === "DZ" ? 0.35 : 0.65);
    if (kind === "TS") seen.thunder = true;
    if (fog && kind !== "MI" && kind !== "BC") seen.fog = true;
  }
  if (seen.rain || seen.thunder) seen.clouds = Math.max(seen.clouds, 0.6);
  return seen;
}
