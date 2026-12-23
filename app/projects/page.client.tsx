"use client";
import { useState } from "react";
import Image from "next/image";
import SplitHeading from "@/components/ui/split-heading";
import CallToAction from "../components/CallToAction";
import PageTitle from "../components/PageTitle";
import ProjectDialog from "../components/ProjectDialog";
import { ProyectosAll } from "../models/Proyectos/Instances";
import Proyecto from "../models/Proyectos/Proyecto";
import { resumenes } from "../models/Proyectos/Resumenes";

/** Capturas verticales: se muestran completas en lugar de recortadas. */
const VERTICALES = [5, 8];

const porId = (...ids: number[]) => ProyectosAll.filter((p) => ids.includes(p.id));
const [circulo] = porId(15);
const [laproff360] = porId(10);
const internos = porId(9, 11, 12, 13, 14);
const clientes = porId(0, 1, 2, 3);
const curiosidad = porId(4, 5, 6, 7, 8);

/** "06/24" pasa a "2024"; las fechas en texto no llevan año. */
const anio = (p: Proyecto) => (/^\d\d\/\d\d$/.test(p.getDate) ? "20" + p.getDate.slice(3) : "");

interface CardProps {
  proyecto: Proyecto;
  onOpen: (proyecto: Proyecto) => void;
}

function Cover({ proyecto, sizes, priority }: { proyecto: Proyecto; sizes: string; priority?: boolean }) {
  const vertical = VERTICALES.includes(proyecto.id);
  return (
    <span className={vertical ? "shot shot-contain" : "shot"}>
      <Image src={proyecto.getImage} alt={`Captura de ${proyecto.getName}`} fill sizes={sizes} priority={priority} />
    </span>
  );
}

function ProjectCard({ proyecto, onOpen }: CardProps) {
  const { tipo, frase } = resumenes[proyecto.id];
  return (
    <button type="button" className="card" id={`proyecto-${proyecto.id}`} onClick={() => onOpen(proyecto)}>
      <Cover proyecto={proyecto} sizes="(max-width: 560px) 100vw, 50vw" />
      <span className="caption label">
        <span>{tipo}</span>
        <span>{anio(proyecto)}</span>
      </span>
      <span className="card-title anton">{proyecto.getName}</span>
      <span className="card-text">{frase}</span>
    </button>
  );
}

export default function PageClient() {
  const [selected, setSelected] = useState<Proyecto | null>(null);

  return (
    <>
      <PageTitle
        first="Lo que he"
        second="construido"
        image="/ribbon/skyhub.webp"
        intro="Un producto propio, sistemas internos de una empresa, trabajos para clientes y proyectos que hice por curiosidad."
      />

      <section style={{ padding: "0 var(--g) clamp(80px,10vw,150px)" }}>
        <button type="button" className="card card-featured" id={`proyecto-${circulo.id}`} onClick={() => setSelected(circulo)}>
          <Cover proyecto={circulo} sizes="(max-width: 719px) 100vw, 66vw" priority />
          <span>
            <span className="label">{resumenes[circulo.id].tipo}</span>
            <span className="card-title anton">{circulo.getName}</span>
            <span className="card-text">{resumenes[circulo.id].frase}</span>
            <span className="text-link label">Ver proyecto</span>
          </span>
        </button>
      </section>

      <section className="cream section">
        <h2 className="title">En Laproff</h2>
        <p className="intro">Sistemas internos del laboratorio farmacéutico donde trabajo. Cuento qué hice, sin publicar código ni datos de la empresa.</p>
        <div className="laproff">
          <ProjectCard proyecto={laproff360} onOpen={setSelected} />
          <div className="laproff-rows">
            {internos.map((p) => (
              <button key={p.id} type="button" className="card" id={`proyecto-${p.id}`} onClick={() => setSelected(p)}>
                <span className="card-title anton">{p.getName}</span>
                <span className="card-text">{resumenes[p.id].frase}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SplitHeading first="Para" second="clientes" />
        <div className="project-grid">
          {clientes.map((p) => (
            <ProjectCard key={p.id} proyecto={p} onOpen={setSelected} />
          ))}
        </div>
      </section>

      <section className="cream section" style={{ paddingBottom: 0 }}>
        <SplitHeading first="Por" second="curiosidad" />
        <p className="intro">Proyectos que hice para aprender o probar una idea.</p>
        <div className="project-grid">
          {curiosidad.map((p) => (
            <ProjectCard key={p.id} proyecto={p} onOpen={setSelected} />
          ))}
        </div>
      </section>
      <CallToAction />
      <ProjectDialog proyecto={selected} onClose={() => setSelected(null)} />
    </>
  );
}
