/**
 * Portada a pantalla completa de cada proyecto (por id), con sus colores originales.
 * Repite la composición de su portada 3:2, para que al abrirse parezca la misma
 * pieza que crece. Los proyectos sin entrada abren con su nombre sobre rojo.
 */
export interface Apertura {
  /** Dónde va el título respecto a la imagen. "encima": la imagen llena toda la pantalla. "logo": la imagen ya es el título. */
  forma: "abajo" | "arriba" | "lado" | "encima" | "logo";
  /** La imagen se ve completa e inclinada sobre el fondo, en vez de llenar su espacio. */
  suelta?: boolean;
  /** Archivo de /public/aperturas y su tamaño real. */
  imagen: { src: string; width: number; height: number };
  /** Parte de la imagen que se conserva al recortarla (object-position). */
  foco?: string;
  /** Color detrás de la imagen y de la franja del título. */
  fondo: string;
  franja?: string;
  texto: string;
  /** Renglones del título en celular; en computador van juntos, salvo que se diga `apilado`. */
  titulo: string[];
  apilado?: boolean;
  fuente?: "inter";
  /** Ancho del título, en em, en una línea y en su renglón más largo: con él ocupa todo el ancho sin cortarse. */
  ancho: [junto: number, renglon: number];
}

const TINTA = "#17100e";
const CREMA = "#f7f3ee";
const imagen = (nombre: string, width: number, height: number) => ({ src: `/aperturas/${nombre}.webp`, width, height });

export const aperturas: Record<number, Apertura> = {
  0: { forma: "abajo", suelta: true, imagen: imagen("ducaplast", 1050, 1311), fondo: "#0b4fae", texto: "#fff", titulo: ["Ducaplast"], ancho: [4.09, 4.09] },
  1: { forma: "abajo", imagen: imagen("salud-mental", 1600, 574), fondo: "#4a16c8", franja: "#fff", texto: TINTA, titulo: ["Atención", "psicológica"], apilado: true, ancho: [4.62, 4.62] },
  2: { forma: "abajo", imagen: imagen("arriendofinca", 1920, 1119), foco: "50% 100%", fondo: "#4a381b", franja: "#fff", texto: TINTA, titulo: ["ArriendoFinca"], ancho: [5.57, 5.57] },
  3: { forma: "abajo", imagen: imagen("davida-store", 1555, 940), foco: "50% 0", fondo: "#000", texto: CREMA, titulo: ["Davida", "Store"], ancho: [5.04, 2.6] },
  4: { forma: "encima", imagen: imagen("skyhub", 1920, 1047), foco: "48% 0", fondo: "#1b0f45", texto: CREMA, titulo: ["SkyHub"], ancho: [2.8, 2.8] },
  5: { forma: "lado", suelta: true, imagen: imagen("astroid", 361, 596), fondo: "#8d8fd6", franja: TINTA, texto: CREMA, titulo: ["Astroid"], fuente: "inter", ancho: [3.11, 3.11] },
  7: { forma: "abajo", imagen: imagen("semaforo", 924, 686), foco: "50% 60%", fondo: "#333", franja: "#fff", texto: TINTA, titulo: ["Semáforo", "inteligente"], ancho: [8.44, 4.3] },
  8: { forma: "logo", imagen: imagen("jumble", 1731, 375), fondo: "#000", texto: CREMA, titulo: [], ancho: [1, 1] },
  9: { forma: "lado", imagen: imagen("ia-llamadas", 1685, 770), foco: "62% 60%", fondo: "#fff", franja: CREMA, texto: TINTA, titulo: ["Análisis", "de", "llamadas"], apilado: true, fuente: "inter", ancho: [3.86, 3.86] },
  10: { forma: "abajo", suelta: true, imagen: imagen("laproff360", 1600, 954), fondo: "#0a8f9c", franja: "#fff", texto: TINTA, titulo: ["Laproff360"], ancho: [4.55, 4.55] },
  15: { forma: "arriba", imagen: imagen("circulo", 1440, 1020), foco: "50% 14%", fondo: "#eef1f6", franja: CREMA, texto: TINTA, titulo: ["Círculo"], fuente: "inter", ancho: [3.03, 3.03] },
};

/** Atributo `sizes` de la imagen. Al recortarse puede quedar más ancha que la pantalla: en celular manda su alto. */
export const medidas = ({ imagen: { width, height } }: Apertura) => `max(100vw, ${Math.round((width / height) * 65)}vh)`;
