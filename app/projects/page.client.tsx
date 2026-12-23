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

const porId = (...ids: number[]) => ProyectosAll.filter((p) => ids.includes(Number(p.id)));
const [circulo] = porId(15);
const [laproff360] = porId(10);
const internos = porId(11, 12, 13, 14);
const independientes = ProyectosAll.filter((p) => Number(p.id) < 10);

/** "06/24" pasa a "2024"; las fechas en texto no llevan año. */
const anio = (p: Proyecto) => (/^\d\d\/\d\d$/.test(p.getDate) ? "20" + p.getDate.slice(3) : "");

interface CardProps {
  proyecto: Proyecto;
  onOpen: (proyecto: Proyecto) => void;
}

function Cover({ proyecto, sizes, priority }: { proyecto: Proyecto; sizes: string; priority?: boolean }) {
  const vertical = VERTICALES.includes(Number(proyecto.id));
  return (
    <span className={vertical ? "shot shot-contain" : "shot"}>
      <Image src={proyecto.getImage} alt={`Captura de ${proyecto.getName}`} fill sizes={sizes} priority={priority} />
    </span>
  );
}

function ProjectCard({ proyecto, onOpen }: CardProps) {
  const { tipo, frase } = resumenes[String(proyecto.id)];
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
        first="Proyectos"
        second="reales"
        image="/ribbon/skyhub.webp"
        intro="Software empresarial, integraciones SAP e IA aplicada. Los casos internos describen mi aporte sin publicar código ni datos de la operación."
      />

      <section style={{ padding: "0 var(--g) clamp(80px,10vw,150px)" }}>
        <button type="button" className="card card-featured" id={`proyecto-${circulo.id}`} onClick={() => setSelected(circulo)}>
          <Cover proyecto={circulo} sizes="(max-width: 719px) 100vw, 66vw" priority />
          <span>
            <span className="label">{resumenes[String(circulo.id)].tipo}</span>
            <span className="card-title anton">{circulo.getName}</span>
            <span className="card-text">{resumenes[String(circulo.id)].frase}</span>
            <span className="text-link label">Ver proyecto</span>
          </span>
        </button>
      </section>

      <section className="cream section">
        <h2 className="title">En Laproff</h2>
        <p className="intro">Sistemas internos que he construido como desarrollador de la empresa.</p>
        <div className="laproff">
          <ProjectCard proyecto={laproff360} onOpen={setSelected} />
          <div className="laproff-rows">
            {internos.map((p) => (
              <button key={p.id} type="button" className="card" id={`proyecto-${p.id}`} onClick={() => setSelected(p)}>
                <span className="card-title anton">{p.getName}</span>
                <span className="card-text">{resumenes[String(p.id)].frase}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SplitHeading first="Por mi" second="cuenta" />
        <div className="project-grid">
          {independientes.map((p) => (
            <ProjectCard key={p.id} proyecto={p} onOpen={setSelected} />
          ))}
        </div>
      </section>
      <CallToAction />
      <ProjectDialog proyecto={selected} onClose={() => setSelected(null)} />
    </>
  );
}
