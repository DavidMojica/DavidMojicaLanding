import { CSSProperties, ViewTransition } from "react";
import Image from "next/image";
import CloseProject from "./CloseProject";
import { crece } from "./ProjectCover";
import { aperturas, medidas } from "../models/Proyectos/Aperturas";
import Proyecto from "../models/Proyectos/Proyecto";
import { resumenes, slugs } from "../models/Proyectos/Resumenes";

/** Sin una portada de donde crecer, la página sube desde abajo y baja al cerrarse. */
const sube = { abrir: "apertura-sube", default: "none" };
const baja = { cerrar: "apertura-baja", default: "none" };

/** Portada a pantalla completa con la que abre la página de un proyecto. */
export default function ProjectOpening({ proyecto }: { proyecto: Proyecto }) {
  const { id, getName: nombre, anio } = proyecto;
  const apertura = aperturas[id];
  const clases = ["apertura", `apertura--${apertura?.forma ?? "sola"}`];
  if (apertura?.suelta) clases.push("is-suelta");
  if (apertura?.apilado) clases.push("is-apilado");
  if (apertura?.fuente) clases.push("is-inter");
  const estilo = apertura && {
    "--fondo": apertura.fondo,
    "--franja": apertura.franja ?? apertura.fondo,
    "--texto": apertura.texto,
    "--junto": apertura.ancho[0],
    "--renglon": apertura.ancho[1],
  } as CSSProperties;

  return (
    <ViewTransition name={`portada-${slugs[id]}`} share={crece} enter={sube} exit={baja} default="none">
      <header className={clases.join(" ")} style={estilo}>
        {apertura && (
          <div className="apertura-arte">
            <Image src={apertura.imagen.src} alt="" width={apertura.imagen.width} height={apertura.imagen.height} sizes={medidas(apertura)} preload style={{ objectPosition: apertura.foco }} />
          </div>
        )}
        <div className="apertura-franja">
          <h1>
            {apertura ? (
              <>
                <span className="sr-only">{nombre}</span>
                {apertura.titulo.map((renglon) => <span key={renglon} className="apertura-renglon" aria-hidden="true">{renglon} </span>)}
              </>
            ) : nombre}
          </h1>
          <p className="label">
            <span>{resumenes[id].tipo}</span>
            {anio && <span>{anio}</span>}
            <a href="#detalle">Ver el proyecto <span aria-hidden="true">↓</span></a>
          </p>
        </div>
        <CloseProject href={`/projects#proyecto-${id}`} />
      </header>
    </ViewTransition>
  );
}
