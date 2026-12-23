import { Metadata } from "next";
import { profile } from "../profile";
import Link from "next/link";
import SplitHeading from "@/components/ui/split-heading";
import CallToAction from "../components/CallToAction";
import PageTitle from "../components/PageTitle";
import { capabilities, services } from "../profile";

/** Proyectos donde se ve cada servicio, en el orden de `services`. El id lleva a su tarjeta en /projects. */
const ejemplos = [
  [{ id: 10, name: "Laproff360" }, { id: 0, name: "Ducaplast" }],
  [{ id: 11, name: "Compras SAP" }, { id: 13, name: "Cotizador" }],
  [{ id: 12, name: "Legalizaciones" }, { id: 9, name: "IA Llamadas" }],
  [{ id: 10, name: "Laproff360" }, { id: 4, name: "SkyHub" }],
  [{ id: 6, name: "Dashboard Alkosto" }, { id: 1, name: "Salud Mental" }],
  [{ id: 10, name: "Laproff360" }, { id: 14, name: "Oficina IA" }],
];

const beneficios = [
  { title: "De 0 a 100", text: "Tus aplicaciones desde cero hasta su lanzamiento en internet." },
  { title: "Optimización", text: "Tus aplicaciones serán optimizadas para ser rápidas y eficientes." },
  { title: "Garantía", text: "Garantía temporal contra problemas de programación o bugs." },
  { title: "Adaptación", text: "Tus aplicaciones lucirán bien desde cualquier dispositivo." },
  { title: "Soporte", text: "Capacitación para los involucrados en el uso de la app." },
];

export const metadata: Metadata = {
  title: "Servicios",
  description: "Software empresarial, integraciones SAP Business One, IA aplicada, APIs y evolución de sistemas en producción.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Servicios",
    description: "Software empresarial, integraciones SAP Business One, IA aplicada, APIs y evolución de sistemas en producción.",
    url: `${profile.website}/services`,
    siteName: "David Mojica",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/photo_temp.jpg", alt: "David Mojica Vergara" }],
  },
};

export default function Page() {
  return (
    <>
      <PageTitle
        first="Software"
        second="a tu medida"
        image="/ribbon/laproff360.webp"
        intro="Aplicaciones, integraciones e inteligencia artificial, desde el modelado de datos hasta el despliegue."
      />

      <section className="cream section service-detail" style={{ paddingTop: "clamp(40px,5vw,70px)" }}>
        {services.map((service, i) => (
          <div key={service.title}>
            <h2>{service.title}</h2>
            <div>
              <p>{service.message}</p>
              <div className="seen-in">
                <span>Lo ves en</span>
                {ejemplos[i]?.map(({ id, name }) => (
                  <Link key={id} className="text-link label" href={`/projects#proyecto-${id}`}>{name}</Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="section" id="benefits">
        <SplitHeading first="En cada" second="servicio" />
        <div className="benefits">
          {beneficios.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cream section" id="tecnologias" style={{ paddingBottom: 0 }}>
        <h2 className="title">Tecnologías</h2>
        <p className="intro">El stack se elige según los procesos, las integraciones y las necesidades de mantenimiento de cada proyecto.</p>
        <dl className="tech">
          {capabilities.map(({ title, message }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{message}</dd>
            </div>
          ))}
        </dl>
      </section>
      <CallToAction />
    </>
  );
}
