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

/** Método DM: Definir va con la D y las otras cuatro etapas con las puntas de la M. */
const etapas = [
  { title: "Definir", text: "Acordamos el reto, el alcance y las prioridades." },
  { title: "Modelar", text: "Ves la solución antes de construirla." },
  { title: "Materializar", text: "La desarrollo por avances y la pongo en marcha." },
  { title: "Medir", text: "Comprobamos si resolvió el reto." },
  { title: "Mejorar", text: "La ajustamos y vamos por el siguiente." },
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
        first="Software e IA"
        second="a tu medida"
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
        <p className="intro">Método DM: cinco etapas que vuelven a empezar con cada reto.</p>
        <div className="metodo">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path fillRule="evenodd" d="M4.5 0H12C18.5 0 20.5 12 20.5 30V70C20.5 88 18.5 100 12 100H4.5ZM11 18V82H12C13.8 82 14.2 78 14.2 70V30C14.2 22 13.8 18 12 18Z" />
            <path d="M34.25 100V0H43L62.5 66 82 0H90.75V100H84.25V36.5L65.5 100H59.5L40.75 36.5V100Z" />
          </svg>
          <ol>
            {etapas.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cream section" id="tecnologias" style={{ paddingBottom: 0 }}>
        <h2 className="title">Tecnologías</h2>
        <p className="intro">Elijo la herramienta según el proyecto, no al revés.</p>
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
