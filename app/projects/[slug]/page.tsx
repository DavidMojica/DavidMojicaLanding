import Image from "next/image";
import CallToAction from "../../components/CallToAction";
import NextProject from "../../components/NextProject";
import ProjectOpening from "../../components/ProjectOpening";
import { ProyectosAll } from "../../models/Proyectos/Instances";
import { portadas, resumenes, slugs } from "../../models/Proyectos/Resumenes";
import { pageMetadata } from "../../seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const external = { target: "_blank", rel: "noopener noreferrer" };
const indice = (slug: string) => ProyectosAll.findIndex((p) => slugs[p.id] === slug);

export const dynamicParams = false;
export const generateStaticParams = () => ProyectosAll.map((p) => ({ slug: slugs[p.id] }));

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const proyecto = ProyectosAll[indice(slug)];
  const { tipo, frase } = resumenes[proyecto.id];
  return pageMetadata({ title: proyecto.getName, description: `${proyecto.getName}, ${tipo}. ${frase}`, path: `/projects/${slug}` });
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const i = indice(slug);
  const proyecto = ProyectosAll[i];
  const siguiente = ProyectosAll[(i + 1) % ProyectosAll.length];

  return (
    <>
      <ProjectOpening proyecto={proyecto} />

      <section className="cream section detalle" id="detalle">
        <p className="detalle-frase anton">{resumenes[proyecto.id].frase}</p>
        <div className="detalle-cuerpo">
          <div className="detalle-texto">{proyecto.getDescription}</div>
          <div>
            <dl>
              <dt>Desarrollado con</dt>
              <dd>{proyecto.getMadeWith}</dd>
              <dt>Fecha</dt>
              <dd>{proyecto.getDate.replace(/^(\d\d)\/(\d\d)$/, "$1 / 20$2")}</dd>
            </dl>
            <div className="actions">
              {proyecto.checkPreview && <a className="btn" href={proyecto.getPreview} {...external}>{proyecto.getPreview?.includes("wokwi.com") ? "Abrir simulador" : "Visitar"}</a>}
              {proyecto.checkSourceCode && <a className="text-link label" href={proyecto.getSourceCode} {...external}>Código fuente</a>}
              {proyecto.checkDownlodeable && <a className="text-link label" href={proyecto.getDownloadLink} download>Descargar</a>}
            </div>
          </div>
        </div>
        {proyecto.getImages.length > 0 && (
          <div className="detalle-galeria">
            {proyecto.getImages.map((src, n) => (
              <Image key={src} src={src} alt={`Captura ${n + 1} de ${proyecto.getName}`} width={1600} height={900} sizes="100vw" />
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <NextProject
          id={siguiente.id}
          name={siguiente.getName}
          frase={resumenes[siguiente.id].frase}
          cover={portadas[siguiente.id]}
        />
      </section>
      <CallToAction />
    </>
  );
}
