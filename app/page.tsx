import { Metadata } from "next";
import { profile } from "./profile";
import Image from "next/image";
import Link from "next/link";
import HelixRibbonHero from "@/components/ui/helix-ribbon-hero";
import SplitHeading from "@/components/ui/split-heading";
import CallToAction from "./components/CallToAction";
import { cinta } from "./models/Proyectos/Resumenes";
import { ProyectosAll } from "./models/Proyectos/Instances";

/** Etapas que siguen activas: el año final es siempre el actual. */
const recorrido = [
  { since: "2024", title: "Laboratorio Profesional Farmacéutico (Laproff)", text: "Creé Laproff360, el portal que reúne finanzas, compras, nómina y calidad en más de 40 módulos. También integro SAP e IA aplicada en compras y contabilidad." },
  { since: "2023", title: "Desarrollo independiente", text: "Software a la medida para empresas y entidades públicas, y productos para particulares." },
];

// La página se regenera cada día para que el año actual no se quede viejo.
export const revalidate = 86400;

/** Resumen de los servicios; el detalle está en /services. */
const resumenServicios = [
  { title: "Software empresarial", text: "Aplicaciones web a la medida para gestionar tu empresa.",
    examples: ["Portal interno para empleados", "Gestión de pedidos e inventario", "Compras con aprobaciones por área", "Aplicación para equipos en campo"] },
  { title: "Integraciones SAP", text: "Conexión de SAP Business One con tus demás aplicaciones.",
    examples: ["Órdenes de compra creadas automáticamente", "Registro masivo de pagos recibidos", "Conciliación de cuentas", "Consulta de inventario desde otras aplicaciones"] },
  { title: "IA aplicada", text: "Asistentes, agentes y modelos integrados a tus procesos.",
    examples: ["Agente que prepara negociaciones con proveedores", "Asistente interno conectado a los datos de cada área", "Detección de diferencias antes del cierre contable", "Selección del modelo adecuado por precisión y costo"] },
  { title: "Gemelos digitales", text: "Réplicas virtuales de espacios, equipos y operaciones.",
    examples: ["Planta de producción con datos en vivo", "Bodega con la ubicación del inventario", "Oficina con el avance de cada equipo", "Simulación de cambios antes de aplicarlos"] },
  { title: "Realidad virtual y aumentada", text: "Experiencias inmersivas para explorar productos, espacios y procesos.",
    examples: ["Recorrido virtual por un inmueble o una planta", "Capacitación en tareas de riesgo", "Productos en 3D en el espacio del cliente", "Guía de mantenimiento sobre la máquina real"] },
  { title: "Sistemas conectados", text: "Integración de plataformas, bases de datos y servicios externos.",
    examples: ["Tienda en línea conectada con el inventario", "Movimientos bancarios en tu sistema contable", "Avisos y aprobaciones en Microsoft Teams", "Documentos sincronizados entre áreas"] },
  { title: "Tableros y analítica con IA", text: "Indicadores en tus aplicaciones y respuestas con IA sobre tus datos.",
    examples: ["Tablero de ventas y márgenes en tu aplicación", "Preguntas a tus datos en lenguaje natural", "Resumen diario generado con IA", "Alertas cuando un indicador cambia"] },
  { title: "Modernización y soporte", text: "Migración, actualización y mantenimiento de sistemas.",
    examples: ["Aplicación de Windows llevada a la web", "Hoja de Excel convertida en aplicación", "Migración de una base de datos antigua", "Corrección de fallas y mejoras continuas"] },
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
          {resumenServicios.map(({ title, text, examples }) => (
            <div key={title} className="service">
              <h3>{title}</h3>
              <p>{text}</p>
              <details name="ejemplos-servicio">
                <summary className="label">Ver ejemplos<span className="sr-only"> de {title}</span></summary>
                <ul>
                  {examples.map((example) => <li key={example}>{example}</li>)}
                </ul>
              </details>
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
          Cada año, un reto más grande por resolver.
        </p>
        <div className="timeline">
          {recorrido.map(({ since, title, text }) => (
            <div key={since}>
              <span className="anton years">
                <span>{since} –</span>
                <span>{new Date().getFullYear()}<small>(Hoy)</small></span>
              </span>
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
