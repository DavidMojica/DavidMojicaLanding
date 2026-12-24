import { Metadata } from "next";
import { profile } from "./profile";
import Image from "next/image";
import Link from "next/link";
import HelixRibbonHero from "@/components/ui/helix-ribbon-hero";
import SplitHeading from "@/components/ui/split-heading";
import CallToAction from "./components/CallToAction";
import { cinta } from "./models/Proyectos/Resumenes";
import { ProyectosAll } from "./models/Proyectos/Instances";

const recorrido = [
  { year: "2023", title: "Desarrollo independiente", text: "Sistemas de pedidos, atención en salud y finca raíz para empresas y entidades públicas." },
  { year: "2024", title: "Laproff", text: "Me uno al laboratorio farmacéutico, donde hoy desarrollo su portal interno, integraciones con SAP e IA." },
  { year: "2025", title: "Ingeniería de Software", text: "Comienzo la carrera en el Politécnico Grancolombiano, después de graduarme como tecnólogo en el Pascual Bravo." },
];

/** Resumen de los servicios con un ejemplo real; el detalle está en /services. */
const resumenServicios = [
  { title: "Software empresarial", text: "A la medida de tus necesidades.", image: "/ribbon/ducaplast.webp", example: "Un portal que reúne finanzas, compras, nómina y calidad en más de 40 módulos.", project: 10 },
  { title: "Integraciones SAP", text: "Tus procesos conectados con SAP Business One.", image: "/ribbon/laproff360.webp", example: "Compras y contabilidad automatizadas en SAP. El proceso de compras redujo su tiempo en un 80 %.", project: 11 },
  { title: "IA aplicada", text: "Para resolver problemas que cruzan varias áreas.", image: "/ribbon/ia-llamadas.webp", example: "Un motor de negociación que compara ofertas y respalda cada contraoferta con el historial de compras.", project: 13 },
  { title: "Sistemas conectados", text: "Tus herramientas trabajando como un solo sistema.", image: "/ribbon/skyhub.webp", example: "Los movimientos de 3 bancos se concilian con las facturas para apoyar el cierre contable.", project: 12 },
  { title: "Reportes y tableros", text: "Información clara para decidir a tiempo.", image: "/ribbon/alkosto.webp", example: "Una oficina en 3D que muestra en qué trabaja un equipo de ingeniería y qué está bloqueado.", project: 14 },
  { title: "Modernización y soporte", text: "Sistemas antiguos llevados a la web y siempre al día.", image: "/ribbon/laproff360.webp", example: "Aplicaciones de Windows convertidas en una plataforma web, con entregas cada semana.", project: 10 },
];

const logos = [
  { name: "ArriendoFinca", src: "/logos/arriendofinca.webp" },
  { name: "Alcaldía de Bello", src: "/logos/bello.webp" },
  { name: "Davida Store", src: "/logos/davida-store.webp" },
  { name: "Inversiones Ducaplast", src: "/logos/ducaplast.webp" },
  { name: "Gobernación de Antioquia", src: "/logos/gobernacion-antioquia.webp" },
  { name: "Laproff", src: "/logos/laproff.webp" },
];

export const metadata: Metadata = {
  title: "Desarrollo de software e inteligencia artificial",
  description: "Aplicaciones a la medida, integraciones con SAP Business One e inteligencia artificial para personas, negocios y empresas.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Desarrollo de software e inteligencia artificial",
    description: "Aplicaciones a la medida, integraciones con SAP Business One e inteligencia artificial para personas, negocios y empresas.",
    url: `${profile.website}`,
    siteName: "David Mojica",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/david-mojica.jpg", alt: "David Mojica Vergara" }],
  },
};

export default function Page() {
  return (
    <>
      <HelixRibbonHero
        greeting="Soy David"
        name="Mojica"
        portrait="/david-mojica.jpg"
        label="Soy David Mojica, desarrollador de software"
        count={<>Desarrollador<br />de software</>}
        bio="Llevo 3 años logrando que el software y la IA aplicada resuelvan problemas transversales en las compañías, desde compras y finanzas hasta ingeniería."
        projects={cinta}
        projectsHref="/projects"
        actions={
          <>
            <Link className="btn" href="/services">Ver servicios</Link>
            <a className="text-link label" href={profile.cv} download>Descargar CV</a>
          </>
        }
      />
      <div className="see-all">
        <Link className="text-link label" href="/projects">Ver los {ProyectosAll.length} proyectos</Link>
      </div>

      <section className="cream section" id="servicios">
        <SplitHeading first="Lo que" second="hago" />
        <div className="service-list">
          {resumenServicios.map(({ title, text, image, example, project }) => (
            <div key={title} className="service">
              <h3>
                <i style={{ backgroundImage: `url(${image})` }} aria-hidden="true" />
                {title}
              </h3>
              <div>
                <p>{text}</p>
                <details name="ejemplo-servicio">
                  <summary className="label">Ver ejemplo<span className="sr-only"> de {title}</span></summary>
                  <p>{example}</p>
                  <Link className="text-link label" href={`/projects#proyecto-${project}`}>Ver el proyecto</Link>
                </details>
              </div>
            </div>
          ))}
        </div>
        <div className="actions" style={{ marginTop: 44 }}>
          <Link className="btn" href="/services">Ver cada servicio en detalle</Link>
        </div>
      </section>

      <section className="section" id="recorrido">
        <SplitHeading first="Mi" second="recorrido" />
        <p className="intro">
          Empecé creando aplicaciones por mi cuenta y hoy desarrollo sistemas empresariales. Me interesa que un proceso tome menos tiempo y que siempre se sepa en qué va.
        </p>
        <div className="timeline">
          {recorrido.map(({ year, title, text }) => (
            <div key={year}>
              <span className="anton">{year}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cream logos section" style={{ paddingBottom: 0 }}>
        <h2 className="label" style={{ fontFamily: "inherit", fontWeight: 700 }}>Empresas y entidades con las que he trabajado</h2>
        <ul>
          {logos.map(({ name, src }) => (
            <li key={name}><Image src={src} alt={name} width={400} height={160} unoptimized /></li>
          ))}
        </ul>
      </section>
      <CallToAction />
    </>
  );
}
