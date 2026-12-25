import { profile } from "../../profile";

/**
 * Clima actual de Medellín, tomado de MET Norway (datos CC BY 4.0).
 * Se consulta desde el servidor y se guarda 30 minutos, como piden sus condiciones.
 */
const SOURCE = "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=6.2442&lon=-75.5812&altitude=1500";
// MET Norway pide que cada aplicación se identifique; solo el sitio publicado lo hace con su dirección.
const AGENT = process.env.VERCEL_ENV === "production" ? `pixel-medellin/1.0 ${profile.website}` : "pixel-medellin/1.0 (preview)";

export async function GET() {
  try {
    const res = await fetch(SOURCE, {
      headers: { "User-Agent": AGENT },
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`MET Norway respondió ${res.status}`);
    const { properties } = await res.json();
    const now = Date.now();
    // La serie trae una entrada por hora: vale la última que ya empezó
    const series: { time: string; data: any }[] = properties.timeseries;
    const { data } = series.filter((s) => Date.parse(s.time) <= now).pop() ?? series[0];
    const code: string = data.next_1_hours?.summary.symbol_code ?? data.next_6_hours?.summary.symbol_code ?? "";
    const falls = /rain|sleet|snow/.test(code);
    return Response.json(
      {
        temp: Math.round(data.instant.details.air_temperature),
        clouds: data.instant.details.cloud_area_fraction / 100,
        rain: !falls ? 0 : code.includes("light") ? 0.35 : code.includes("heavy") ? 1 : 0.65,
        thunder: code.includes("thunder"),
        fog: code.startsWith("fog"),
      },
      { headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=900" } },
    );
  } catch (error) {
    console.error("No se pudo leer el clima", error);
    return Response.json({ error: "Clima no disponible" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
