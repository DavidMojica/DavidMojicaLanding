import Image from "next/image";

interface ProjectCoverProps {
  /** Archivo de /public/covers, sin extensión. */
  cover: string;
  name: string;
  sizes: string;
  priority?: boolean;
}

/**
 * Portada 3:2 de un proyecto en la paleta del sitio. Al pasar el cursor, o con
 * el foco del teclado, aparece encima la misma portada con los colores originales.
 */
export default function ProjectCover({ cover, name, sizes, priority }: ProjectCoverProps) {
  return (
    <span className="cover">
      <Image src={`/covers/${cover}.webp`} alt={`Portada de ${name}`} fill sizes={sizes} priority={priority} />
      <Image className="cover-color" src={`/covers/${cover}-color.webp`} alt="" fill sizes={sizes} />
    </span>
  );
}
