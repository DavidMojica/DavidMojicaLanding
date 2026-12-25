"use client";
import { useState } from "react";
import { flushSync } from "react-dom";
import ProjectCover from "./ProjectCover";
import ProjectLink from "./ProjectLink";

interface NextProjectProps {
  id: number;
  name: string;
  frase: string;
  cover?: string;
}

/**
 * Enlace al siguiente proyecto. Su portada solo se ofrece para crecer al elegirla:
 * si lo hiciera siempre, React la emparejaría con la de la página anterior.
 */
export default function NextProject({ id, name, frase, cover }: NextProjectProps) {
  const [abre, setAbre] = useState(false);

  return (
    <ProjectLink className="card siguiente" proyecto={id} onClick={() => flushSync(() => setAbre(true))}>
      <span>
        <span className="label">Siguiente proyecto</span>
        <span className="card-title anton">{name}</span>
        <span className="card-text">{frase}</span>
      </span>
      {cover && <ProjectCover cover={cover} name={name} sizes="(max-width: 719px) 100vw, 50vw" abre={abre} />}
    </ProjectLink>
  );
}
