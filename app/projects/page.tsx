import SplitHeading from "@/components/ui/split-heading";
import CallToAction from "../components/CallToAction";
import PageTitle from "../components/PageTitle";
import ProjectCover from "../components/ProjectCover";
import ProjectLink from "../components/ProjectLink";
import { ProyectosAll } from "../models/Proyectos/Instances";
import Proyecto from "../models/Proyectos/Proyecto";
import { portadas, resumenes } from "../models/Proyectos/Resumenes";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Proyectos de software",
  description: "Proyectos de David Mojica: Círculo, sistemas internos de Laproff, trabajos para clientes y proyectos personales.",
  path: "/projects",
});

const porId = (...ids: number[]) => ProyectosAll.filter((p) => ids.includes(p.id));
const [circulo] = porId(15);
const [laproff360] = porId(10);
const internos = porId(9, 11, 12, 13, 14);
const clientes = porId(0, 1, 2, 3);
const otros = porId(4, 5, 7, 8);

/** Al cerrar un proyecto se vuelve a su tarjeta por este id. */
const abrir = (p: Proyecto) => ({ id: `proyecto-${p.id}`, proyecto: p.id });

function ProjectCard({ proyecto }: { proyecto: Proyecto }) {
  const { tipo, frase } = resumenes[proyecto.id];
  return (
    <ProjectLink className="card" {...abrir(proyecto)}>
      <ProjectCover cover={portadas[proyecto.id]} name={proyecto.getName} sizes="(max-width: 560px) 100vw, 50vw" abre />
      <span className="caption label">
        <span>{tipo}</span>
        <span>{proyecto.anio}</span>
      </span>
      <span className="card-title anton">{proyecto.getName}</span>
      <span className="card-text">{frase}</span>
    </ProjectLink>
  );
}

export default function Page() {
  return (
    <>
      <PageTitle
        first="Retos"
        second="resueltos"
        intro="Para empresas, entidades públicas y algunos proyectos propios."
      />

      <section style={{ padding: "0 var(--g) clamp(80px,10vw,150px)" }}>
        <ProjectLink className="card card-featured" {...abrir(circulo)}>
          <ProjectCover cover={portadas[circulo.id]} name={circulo.getName} sizes="(max-width: 719px) 100vw, 66vw" priority abre />
          <span>
            <span className="label">{resumenes[circulo.id].tipo}</span>
            <span className="card-title anton">{circulo.getName}</span>
            <span className="card-text">{resumenes[circulo.id].frase}</span>
            <span className="text-link label">Ver proyecto</span>
          </span>
        </ProjectLink>
      </section>

      <section className="cream section">
        <h2 className="title">En Laproff</h2>
        <p className="intro">Sistemas internos de un laboratorio farmacéutico. El código y los datos son privados.</p>
        <div className="laproff">
          <ProjectCard proyecto={laproff360} />
          <div className="laproff-rows">
            {internos.map((p) => (
              <ProjectLink key={p.id} className="card" {...abrir(p)}>
                <span className="card-title anton">{p.getName}</span>
                <span className="card-text">{resumenes[p.id].frase}</span>
              </ProjectLink>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SplitHeading first="Para" second="clientes" />
        <div className="project-grid">
          {clientes.map((p) => <ProjectCard key={p.id} proyecto={p} />)}
        </div>
      </section>

      <section className="cream section" style={{ paddingBottom: 0 }}>
        <SplitHeading first="Otros" second="proyectos" />
        <p className="intro">Ideas que quise probar.</p>
        <div className="project-grid">
          {otros.map((p) => <ProjectCard key={p.id} proyecto={p} />)}
        </div>
      </section>
      <CallToAction />
    </>
  );
}
