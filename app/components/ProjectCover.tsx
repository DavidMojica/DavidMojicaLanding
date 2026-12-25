import { ViewTransition } from "react";
import Image from "next/image";

interface ProjectCoverProps {
  /** Archivo de /public/covers, sin extensión. */
  cover: string;
  name: string;
  sizes: string;
  priority?: boolean;
  /** Al abrir el proyecto, esta portada crece hasta llenar la pantalla. Solo una por proyecto en cada página. */
  abre?: boolean;
}

/** Clase de la animación según el enlace: solo se mueve al abrir o cerrar un proyecto. */
export const crece = { abrir: "portada", cerrar: "portada", default: "none" };

/**
 * Portada 3:2 de un proyecto en la paleta del sitio. Al pasar el cursor, o con
 * el foco del teclado, aparece encima la misma portada con los colores originales.
 */
export default function ProjectCover({ cover, name, sizes, priority, abre }: ProjectCoverProps) {
  return (
    <ViewTransition name={abre ? `portada-${cover}` : undefined} share={crece} default="none">
      <span className="cover">
        <Image src={`/covers/${cover}.webp`} alt={`Portada de ${name}`} fill sizes={sizes} priority={priority} />
        <Image className="cover-color" src={`/covers/${cover}-color.webp`} alt="" fill sizes={sizes} />
      </span>
    </ViewTransition>
  );
}
