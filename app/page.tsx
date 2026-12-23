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
  { year: "2023", title: "Desarrollo independiente", text: "Aplicaciones para empresas y entidades de distintos sectores." },
  { year: "2024", title: "Laproff", text: "Desarrollo sistemas empresariales, integraciones con SAP e inteligencia artificial." },
  { year: "2025", title: "Ingeniería de Software", text: "Estudio en el Politécnico Grancolombiano. Soy tecnólogo de la Institución Universitaria Pascual Bravo." },
];

/** Resumen de los servicios; el detalle está en /services. */
const resumenServicios = [
  { title: "Software empresarial", text: "Aplicaciones web y PWA para gestionar procesos.", image: "/ribbon/ducaplast.webp" },
  { title: "Integraciones SAP", text: "Compras, pagos y conciliaciones en SAP Business One.", image: "/ribbon/laproff360.webp" },
  { title: "IA aplicada", text: "Extracción de documentos, búsqueda y asistentes.", image: "/ribbon/ia-llamadas.webp" },
  { title: "APIs e integraciones", text: "Microsoft Graph, Teams, Alfresco y otros sistemas.", image: "/ribbon/skyhub.webp" },
  { title: "Datos y trazabilidad", text: "Reportes y tableros para apoyar decisiones.", image: "/ribbon/alkosto.webp" },
  { title: "Evolución y calidad", text: "Migraciones, pruebas, CI/CD y mantenimiento.", image: "/ribbon/laproff360.webp" },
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
  description: "Desarrollo de aplicaciones, integración de plataformas y automatización de procesos con inteligencia artificial. Tecnología según las necesidades de cada proyecto.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Desarrollo de software e inteligencia artificial",
    description: "Desarrollo de aplicaciones, integración de plataformas y automatización de procesos con inteligencia artificial. Tecnología según las necesidades de cada proyecto.",
    url: `${profile.website}`,
    siteName: "David Mojica",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/photo_temp.jpg", alt: "David Mojica Vergara" }],
  },
};

export default function Page() {
  return (
    <>
      <HelixRibbonHero
        greeting="Soy David"
        name="Mojica"
        label="Soy David Mojica, desarrollador de software"
        count={<>Desarrollador<br />de software</>}
        bio="Creo aplicaciones, integro plataformas y automatizo procesos con inteligencia artificial."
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

      <section className="cream section" id="recorrido">
        <SplitHeading first="Mi" second="recorrido" />
        <p className="intro">
          Mi enfoque es automatizar procesos y mejorar su trazabilidad. También acompaño a nuevos desarrolladores en el stack y las prácticas del equipo.
        </p>
        <div className="timeline">
          {recorrido.map(({ year, title, text }) => (
            <div key={year}>
              <span className="anton" style={{ color: "var(--r)" }}>{year}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SplitHeading first="Lo que hago" second="por ti" />
        <div className="service-list">
          {resumenServicios.map(({ title, text, image }) => (
            <Link key={title} href="/services">
              <h3>
                <i style={{ backgroundImage: `url(${image})` }} aria-hidden="true" />
                {title}
              </h3>
              <p>{text}</p>
            </Link>
          ))}
        </div>
        <div className="actions" style={{ marginTop: 44 }}>
          <Link className="btn" href="/services">Conocer los servicios</Link>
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
