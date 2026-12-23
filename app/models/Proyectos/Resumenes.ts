import type { HelixProject } from "@/components/ui/helix-ribbon-hero";

/** Etiqueta y frase corta de cada proyecto (por id) para las tarjetas. */
export const resumenes: Record<string, { tipo: string; frase: string }> = {
  0: { tipo: "Ecommerce privado", frase: "Venta, empaque, facturación y despacho con trazabilidad por pedido." },
  1: { tipo: "Sector salud", frase: "Gestión de llamadas y citas de atención psicológica en Bello, Antioquia." },
  2: { tipo: "Inmobiliaria", frase: "Publicación y búsqueda de propiedades para comprar o alquilar." },
  3: { tipo: "Tienda en línea", frase: "Página de presentación y catálogo de una tienda de artículos varios." },
  4: { tipo: "Astronomía", frase: "Información de objetos celestes con datos de la NASA y otras fuentes." },
  5: { tipo: "Aplicación móvil", frase: "Objetos celestes en el celular, con datos de la NASA." },
  6: { tipo: "Power BI", frase: "Utilidad y márgenes de 2019 a 2021 con filtros interactivos." },
  7: { tipo: "Arduino", frase: "Detecta a un peatón cercano e inicia el cambio de luces." },
  8: { tipo: "Bot de Discord", frase: "Un juego de palabras en español, inglés o portugués." },
  9: { tipo: "IA aplicada", frase: "Transcribe llamadas, detecta sentimientos y califica la experiencia del cliente." },
  10: { tipo: "Portal empresarial", frase: "Finanzas, compras, nómina y calidad en un solo portal." },
  11: { tipo: "Automatización contable", frase: "Solicitudes, órdenes y aprobaciones conectadas con SAP Business One." },
  12: { tipo: "IA documental", frase: "Lee facturas y concilia los movimientos diarios de 3 bancos." },
  13: { tipo: "Obras y negociación", frase: "Compara ofertas y negocia con el historial de compras a la vista." },
  14: { tipo: "Gemelo digital", frase: "Una oficina 3D que muestra en qué trabaja el equipo de ingeniería." },
  15: { tipo: "Producto propio", frase: "Muestra quién pagó y quién falta cada mes en una suscripción compartida." },
};

/** Capturas de la cinta de la portada. Las seis primeras caen en la cuadrícula. */
export const cinta: HelixProject[] = [
  { title: "Círculo", src: "/ribbon/circulo.webp" },
  { title: "Laproff360", src: "/ribbon/laproff360.webp" },
  { title: "Ducaplast", src: "/ribbon/ducaplast.webp" },
  { title: "IA Llamadas", src: "/ribbon/ia-llamadas.webp" },
  { title: "SkyHub", src: "/ribbon/skyhub.webp" },
  { title: "Salud Mental", src: "/ribbon/salud-mental.webp" },
  { title: "Davida Store", src: "/ribbon/davida-store.webp" },
  { title: "Dashboard Alkosto", src: "/ribbon/alkosto.webp" },
  { title: "Arriendofinca", src: "/ribbon/arriendofinca.webp" },
  { title: "Astroid", src: "/ribbon/astroid.webp" },
  { title: "Jumble", src: "/ribbon/jumble.webp" },
  { title: "Semáforo inteligente", src: "/ribbon/semaforo.webp" },
];
