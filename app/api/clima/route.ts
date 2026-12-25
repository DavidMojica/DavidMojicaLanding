import { profile } from "../../profile";
import { Observation, parseMetar } from "./metar";

/**
 * Clima actual de Medellín. Primero, lo que mide el aeropuerto Olaya Herrera,
 * dentro de la ciudad (NOAA lo publica cada hora). Si no hay un reporte
 * reciente, el pronóstico de MET Norway (datos CC BY 4.0).
 */
const STATION = "https://aviationweather.gov/api/data/metar?ids=SKMD&format=json&hours=2";
const FORECAST = "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=6.2442&lon=-75.5812&altitude=1500";
// Ambos servicios piden identificar la aplicación, y MET Norway pide además un contacto: solo el sitio publicado da su dirección
const APP = "pixel-medellin/1.0";
const SITE = process.env.VERCEL_ENV === "production" ? profile.website : "(preview)";
const MAX_AGE = 2 * 3600e3;

const read = async (url: string, agent: string, revalidate: number) => {
  const res = await fetch(url, { headers: { "User-Agent": agent }, next: { revalidate }, signal: AbortSignal.timeout(6000) });
  if (res.status !== 200) throw new Error(`${new URL(url).host} respondió ${res.status}`);
  return res.json();
};

async function observed(): Promise<Observation> {
  const reports: { rawOb: string; reportTime: string }[] = await read(STATION, APP, 300);
  const time = (r: { reportTime: string }) => Date.parse(r.reportTime);
  const latest = reports.sort((a, b) => time(b) - time(a))[0];
  const seen = latest && Date.now() - time(latest) < MAX_AGE ? parseMetar(latest.rawOb) : null;
  if (!seen) throw new Error("SKMD no tiene un reporte reciente");
  return seen;
}

async function forecast(): Promise<Observation> {
  const { properties } = await read(FORECAST, `${APP} ${SITE}`, 1800);
  // La serie trae una entrada por hora: vale la última que ya empezó
  const series: { time: string; data: any }[] = properties.timeseries;
  const { data } = series.filter((s) => Date.parse(s.time) <= Date.now()).pop() ?? series[0];
  const code: string = data.next_1_hours?.summary.symbol_code ?? "";
  // Es lluvia esperada en la próxima hora: unas décimas de milímetro no significan que esté lloviendo
  const mm: number = data.next_1_hours?.details.precipitation_amount ?? 0;
  return {
    temp: Math.round(data.instant.details.air_temperature),
    clouds: data.instant.details.cloud_area_fraction / 100,
    rain: mm < 0.5 ? 0 : mm < 1.5 ? 0.35 : mm < 5 ? 0.65 : 1,
    thunder: mm >= 0.5 && code.includes("thunder"),
    fog: code.startsWith("fog"),
  };
}

export async function GET() {
  for (const source of [observed, forecast]) {
    try {
      return Response.json(await source(), { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=300" } });
    } catch (error) {
      console.error("No se pudo leer el clima", error);
    }
  }
  return Response.json({ error: "Clima no disponible" }, { status: 502, headers: { "Cache-Control": "no-store" } });
}
