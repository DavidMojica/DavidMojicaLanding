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

/** Resumen de los servicios; el detalle está en /services. */
const resumenServicios = [
  { title: "Software empresarial", text: "Aplicaciones hechas para la forma en que trabajan tú y tu equipo.", image: "/ribbon/ducaplast.webp" },
  { title: "Integraciones SAP", text: "Compras, pagos y conciliaciones automáticas en SAP Business One.", image: "/ribbon/laproff360.webp" },
  { title: "IA aplicada", text: "Lectura de documentos, análisis de llamadas y asistentes.", image: "/ribbon/ia-llamadas.webp" },
  { title: "Sistemas conectados", text: "Tus programas comparten información sin digitarla dos veces.", image: "/ribbon/skyhub.webp" },
  { title: "Reportes y tableros", text: "Tus datos en un solo lugar, listos para consultar.", image: "/ribbon/alkosto.webp" },
  { title: "Modernización y soporte", text: "Paso a la web de sistemas antiguos y mantenimiento de los que ya usas.", image: "/ribbon/laproff360.webp" },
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
        bio="Creo aplicaciones, conecto los sistemas que ya usas y automatizo procesos, con inteligencia artificial donde aporta."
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
