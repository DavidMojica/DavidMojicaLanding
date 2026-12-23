import type { HelixProject } from "@/components/ui/helix-ribbon-hero";

/** Etiqueta y frase corta de cada proyecto (por id) para las tarjetas. */
export const resumenes: Record<number, { tipo: string; frase: string }> = {
  0: { tipo: "Gestión de pedidos", frase: "Sigue cada pedido desde la venta hasta la entrega, con menos papel y menos tiempo de operación." },
  1: { tipo: "Sector salud", frase: "Registro de llamadas y citas para la Secretaría de Salud del municipio." },
  2: { tipo: "Inmobiliaria", frase: "Plataforma donde particulares y agentes publican inmuebles para vender o arrendar." },
  3: { tipo: "Tienda en línea", frase: "Página y catálogo en línea de una tienda de artículos varios." },
  4: { tipo: "Astronomía", frase: "Planetas, asteroides y otros objetos del cielo, con datos de la NASA." },
  5: { tipo: "Aplicación móvil", frase: "La misma idea de SkyHub, en una aplicación para celular." },
  6: { tipo: "Power BI", frase: "Ejemplo en Power BI de utilidad y márgenes, con datos ficticios." },
  7: { tipo: "Arduino", frase: "Un circuito con Arduino que detecta a un peatón y cambia las luces." },
  8: { tipo: "Bot de Discord", frase: "Un bot de Discord para jugar a formar palabras en español, inglés o portugués." },
  9: { tipo: "IA aplicada", frase: "Transcribe llamadas, detecta sentimientos y califica la experiencia del cliente." },
  10: { tipo: "Portal empresarial", frase: "Más de 40 módulos de finanzas, compras, nómina y calidad en un solo portal." },
  11: { tipo: "Automatización contable", frase: "El proceso de compras redujo su tiempo en un 80 %, según la Dirección de Compras." },
  12: { tipo: "IA documental", frase: "Lee las facturas de la tarjeta de crédito y las cruza con los movimientos de 3 bancos." },
  13: { tipo: "Obras y negociación", frase: "Compara ofertas de proveedores y respalda cada negociación con el historial de compras." },
  14: { tipo: "Gemelo digital", frase: "Una oficina en 3D que muestra en qué trabaja el equipo de ingeniería y qué está bloqueado." },
  15: { tipo: "Producto propio", frase: "Para grupos que comparten una suscripción: muestra quién pagó y quién falta cada mes." },
};

/** Capturas de la cinta de la portada. Las seis primeras caen en la cuadrícula. */
export const cinta: HelixProject[] = [
  { title: "Círculo", src: "/ribbon/circulo.webp" },
  { title: "Laproff360", src: "/ribbon/laproff360.webp" },
  { title: "Ducaplast", src: "/ribbon/ducaplast.webp" },
  { title: "Análisis de llamadas", src: "/ribbon/ia-llamadas.webp" },
  { title: "ArriendoFinca", src: "/ribbon/arriendofinca.webp" },
  { title: "Atención psicológica", src: "/ribbon/salud-mental.webp" },
  { title: "Davida Store", src: "/ribbon/davida-store.webp" },
  { title: "Tablero de utilidades", src: "/ribbon/alkosto.webp" },
  { title: "SkyHub", src: "/ribbon/skyhub.webp" },
  { title: "Astroid", src: "/ribbon/astroid.webp" },
  { title: "Jumble", src: "/ribbon/jumble.webp" },
  { title: "Semáforo inteligente", src: "/ribbon/semaforo.webp" },
];
