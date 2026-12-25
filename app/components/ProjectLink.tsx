"use client";
import { ComponentProps } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { preload } from "react-dom";
import { aperturas, medidas } from "../models/Proyectos/Aperturas";
import { slugs } from "../models/Proyectos/Resumenes";

interface ProjectLinkProps extends Omit<ComponentProps<typeof Link>, "href" | "transitionTypes"> {
  proyecto: number;
}

/**
 * Enlace que abre la página de un proyecto (por id). Al acercarse el cursor, el
 * dedo o el foco pide su imagen de pantalla completa, para que ya esté al abrirse.
 */
export default function ProjectLink({ proyecto, ...props }: ProjectLinkProps) {
  const pedirImagen = () => {
    const apertura = aperturas[proyecto];
    if (!apertura) return;
    const { src, srcSet, sizes } = getImageProps({ ...apertura.imagen, alt: "", sizes: medidas(apertura) }).props;
    preload(src, { as: "image", imageSrcSet: srcSet, imageSizes: sizes });
  };

  return <Link {...props} href={`/projects/${slugs[proyecto]}`} transitionTypes={["abrir"]} onPointerEnter={pedirImagen} onFocus={pedirImagen} />;
}
