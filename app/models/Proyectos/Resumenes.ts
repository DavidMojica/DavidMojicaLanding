import type { HelixProject } from "@/components/ui/helix-ribbon-hero";

/** Etiqueta y frase corta de cada proyecto (por id) para las tarjetas. */
export const resumenes: Record<number, { tipo: string; frase: string }> = {
  0: { tipo: "Gestión de pedidos", frase: "Cada pedido bajo control, de la venta a la entrega." },
  1: { tipo: "Sector salud", frase: "El historial de cada atención psicológica del municipio, en un solo lugar." },
  2: { tipo: "Inmobiliaria", frase: "Inmuebles para comprar, vender o arrendar, publicados por dueños y agentes." },
  3: { tipo: "Tienda en línea", frase: "El catálogo de la tienda, siempre abierto." },
  4: { tipo: "Astronomía", frase: "El cielo en tu pantalla, con datos de la NASA." },
  5: { tipo: "Aplicación móvil", frase: "El cielo de SkyHub, en tu celular." },
  7: { tipo: "Arduino", frase: "Detecta al peatón y le da paso." },
  8: { tipo: "Bot de Discord", frase: "Un juego de palabras para Discord, en tres idiomas." },
  9: { tipo: "IA aplicada", frase: "IA que convierte cada llamada en datos sobre la experiencia del cliente." },
  10: { tipo: "Portal empresarial", frase: "Finanzas, compras, nómina y calidad en un solo portal de más de 40 módulos." },
  11: { tipo: "Automatización contable", frase: "80 % menos tiempo en el proceso de compras." },
  12: { tipo: "IA documental", frase: "Concilia facturas y movimientos de 3 bancos con IA, y señala cada diferencia." },
  13: { tipo: "Obras y negociación", frase: "Negociación con proveedores asistida por IA y respaldada por el historial de compras." },
  14: { tipo: "Gemelo digital", frase: "Una oficina en 3D con un asistente que cuenta en qué avanza ingeniería y qué la frena." },
  15: { tipo: "Producto propio", frase: "Quién pagó y quién falta, en cada suscripción compartida." },
};

/** Portada de cada proyecto (por id) en /public/covers: "nombre.webp" en la paleta del sitio y "nombre-color.webp" a color. */
export const portadas: Record<number, string> = {
  0: "ducaplast",
  1: "salud-mental",
  2: "arriendofinca",
  3: "davida-store",
  4: "skyhub",
  5: "astroid",
  7: "semaforo",
  8: "jumble",
  9: "ia-llamadas",
  10: "laproff360",
  15: "circulo",
};

/** Dirección de cada proyecto (por id): /projects/nombre. Con portada, es el nombre de su archivo. */
export const slugs: Record<number, string> = {
  ...portadas,
  11: "compras-sap",
  12: "legalizacion-gastos",
  13: "cotizador-obras",
  14: "oficina-ia",
};

/** Portadas de la cinta de la portada. Las seis primeras caen en la cuadrícula. */
export const cinta: HelixProject[] = [
  { title: "Círculo", cover: "circulo", id: 15 },
  { title: "Laproff360", cover: "laproff360", id: 10 },
  { title: "Ducaplast", cover: "ducaplast", id: 0 },
  { title: "Análisis de llamadas", cover: "ia-llamadas", id: 9 },
  { title: "ArriendoFinca", cover: "arriendofinca", id: 2 },
  { title: "Atención psicológica", cover: "salud-mental", id: 1 },
  { title: "Davida Store", cover: "davida-store", id: 3 },
  { title: "SkyHub", cover: "skyhub", id: 4 },
  { title: "Astroid", cover: "astroid", id: 5 },
  { title: "Jumble", cover: "jumble", id: 8 },
  { title: "Semáforo inteligente", cover: "semaforo", id: 7 },
];
