"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Proyecto from "../models/Proyectos/Proyecto";
import { resumenes } from "../models/Proyectos/Resumenes";

interface ProjectDialogProps {
  proyecto: Proyecto | null;
  onClose: () => void;
}

const external = { target: "_blank", rel: "noopener noreferrer" };

/** Detalle de un proyecto. El <dialog> nativo atrapa el foco, cierra con Escape y devuelve el foco a la tarjeta. */
export default function ProjectDialog({ proyecto, onClose }: ProjectDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (proyecto) ref.current?.showModal();
  }, [proyecto]);

  if (!proyecto) return null;
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget && e.clientX < e.currentTarget.getBoundingClientRect().left) close();
      }}
    >
      <button type="button" className="dialog-close" onClick={close} aria-label="Cerrar">×</button>
      <div className="dialog-heading">
        <p>{resumenes[proyecto.id].tipo}</p>
        <h2 id="dialog-title">{proyecto.getName}</h2>
      </div>
      {proyecto.getImages.length > 0 && (
        <div className="dialog-gallery">
          {proyecto.getImages.map((src, i) => (
            <Image key={src} src={src} alt={`Captura ${i + 1} de ${proyecto.getName}`} width={1400} height={900} sizes="(max-width: 900px) 100vw, 820px" />
          ))}
        </div>
      )}
      <div className="dialog-body">
        <div>{proyecto.getDescription}</div>
        <dl>
          <dt>Desarrollado con</dt>
          <dd>{proyecto.getMadeWith}</dd>
          <dt>Fecha</dt>
          <dd>{proyecto.getDate.replace(/^(\d\d)\/(\d\d)$/, "$1 / 20$2")}</dd>
        </dl>
      </div>
      <div className="actions">
        {proyecto.checkPreview && <a className="btn" href={proyecto.getPreview} {...external}>{proyecto.getPreview?.includes("wokwi.com") ? "Abrir simulador" : "Visitar"}</a>}
        {proyecto.checkSourceCode && <a className="text-link label" href={proyecto.getSourceCode} {...external}>Código fuente</a>}
        {proyecto.checkDownlodeable && <a className="text-link label" href={proyecto.getDownloadLink} download>Descargar</a>}
      </div>
    </dialog>
  );
}
