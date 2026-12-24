import type { HelixProject } from "@/components/ui/helix-ribbon-hero";

/** Etiqueta y frase corta de cada proyecto (por id) para las tarjetas. */
export const resumenes: Record<number, { tipo: string; frase: string }> = {
  0: { tipo: "Gestión de pedidos", frase: "Cada pedido bajo control, de la venta a la entrega." },
  1: { tipo: "Sector salud", frase: "El historial de cada atención psicológica del municipio, en un solo lugar." },
  2: { tipo: "Inmobiliaria", frase: "Inmuebles para comprar, vender o arrendar, publicados por dueños y agentes." },
  3: { tipo: "Tienda en línea", frase: "El catálogo de la tienda, siempre abierto." },
  4: { tipo: "Astronomía", frase: "El cielo en tu pantalla, con datos de la NASA." },
  5: { tipo: "Aplicación móvil", frase: "El cielo de SkyHub, en tu celular." },
  6: { tipo: "Analítica de datos", frase: "Utilidad y márgenes en un tablero que responde a cada clic, con datos ficticios." },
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

/** Capturas de la cinta de la portada. Las seis primeras caen en la cuadrícula. */
export const cinta: HelixProject[] = [
  { title: "Círculo", src: "/ribbon/circulo.webp" },
  { title: "Laproff360", src: "/ribbon/laproff360.webp" },
  { title: "Ducaplast", src: "/ribbon/ducaplast.webp" },
  { title: "Análisis de llamadas", src: "/ribbon/ia-llamadas.webp" },
  { title: "ArriendoFinca", src: "/ribbon/arriendofinca.webp" },
  { title: "Atención psicológica", src: "/ribbon/salud-mental.webp" },
  { title: "Davida Store", src: "/ribbon/davida-store.webp" },
  { title: "Tablero de utilidades", src: "/ribbon/tablero.webp" },
  { title: "SkyHub", src: "/ribbon/skyhub.webp" },
  { title: "Astroid", src: "/ribbon/astroid.webp" },
  { title: "Jumble", src: "/ribbon/jumble.webp" },
  { title: "Semáforo inteligente", src: "/ribbon/semaforo.webp" },
];
