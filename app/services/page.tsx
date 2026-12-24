import { Metadata } from "next";
import { profile } from "../profile";
import Link from "next/link";
import SplitHeading from "@/components/ui/split-heading";
import CallToAction from "../components/CallToAction";
import PageTitle from "../components/PageTitle";
import { capabilities, services } from "../profile";

/** Proyectos donde se ve cada servicio, en el orden de `services`; vacío si aún no hay uno. El id lleva a su tarjeta en /projects. */
const ejemplos = [
  [{ id: 10, name: "Laproff360" }, { id: 0, name: "Pedidos Ducaplast" }],
  [{ id: 11, name: "Compras SAP" }, { id: 13, name: "Cotizador" }],
  [{ id: 13, name: "Cotizador" }, { id: 12, name: "Legalización de gastos" }],
  [{ id: 14, name: "Oficina IA" }],
  [],
  [{ id: 10, name: "Laproff360" }, { id: 4, name: "SkyHub" }],
  [{ id: 6, name: "Tablero de utilidades" }, { id: 1, name: "Atención psicológica" }],
  [{ id: 10, name: "Laproff360" }],
];

const pasos = [
  { title: "Entender", text: "Revisamos cómo funciona hoy el proceso y qué debe mejorar." },
  { title: "Construir", text: "Desarrollo la solución y te muestro avances para ajustarla a tiempo." },
  { title: "Publicar", text: "La pruebo en computador y celular, y la pongo en funcionamiento." },
  { title: "Acompañar", text: "Capacito a quienes la van a usar y resuelvo sus dudas al comenzar." },
];

export const metadata: Metadata = {
  title: "Servicios",
  description: "Software empresarial, integraciones con SAP Business One, IA aplicada, gemelos digitales, realidad virtual y aumentada, y reportes.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Servicios",
    description: "Software empresarial, integraciones con SAP Business One, IA aplicada, gemelos digitales, realidad virtual y aumentada, y reportes.",
    url: `${profile.website}/services`,
    siteName: "David Mojica",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/david-mojica.jpg", alt: "David Mojica Vergara" }],
  },
};

export default function Page() {
  return (
    <>
      <PageTitle
        first="Software"
        second="a tu medida"
        image="/ribbon/laproff360.webp"
        intro="Soluciones completas para clientes y empresas, desde la idea hasta la puesta en marcha."
      />

      <section className="cream section service-detail" style={{ paddingTop: "clamp(40px,5vw,70px)" }}>
        {services.map((service, i) => (
          <div key={service.title}>
            <h2>{service.title}</h2>
            <div>
              <p>{service.message}</p>
              {ejemplos[i].length > 0 && (
                <div className="seen-in">
                  <span>{ejemplos[i].length > 1 ? "Proyectos" : "Proyecto"}</span>
                  {ejemplos[i].map(({ id, name }) => (
                    <Link key={id} className="text-link label" href={`/projects#proyecto-${id}`}>{name}</Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </section>

      <section className="section" id="como-trabajo">
        <SplitHeading first="Cómo" second="trabajo" />
        <ol className="steps">
          {pasos.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="cream section" id="tecnologias" style={{ paddingBottom: 0 }}>
        <h2 className="title">Tecnologías</h2>
        <p className="intro">Elijo las herramientas según lo que el proyecto necesita y lo fácil que será mantenerlo después.</p>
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
