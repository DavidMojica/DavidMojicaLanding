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
  [{ id: 9, name: "Análisis de llamadas" }, { id: 14, name: "Oficina IA" }],
  [{ id: 10, name: "Laproff360" }],
];

/** Método DM: la D abre la primera etapa y la M, las otras cuatro. */
const metodo = [
  { letra: "D", title: "Definir", text: "Entendemos el negocio, aclaramos el reto y fijamos los objetivos." },
  { letra: "M", title: "Modelar", text: "Diseñamos y visualizamos la solución antes de construirla." },
  { title: "Materializar", text: "Desarrollamos, validamos e implementamos por avances." },
  { title: "Medir", text: "Evaluamos el desempeño y el valor generado." },
  { title: "Mejorar", text: "Optimizamos la solución y encontramos nuevas oportunidades." },
];

export const metadata: Metadata = {
  title: "Servicios",
  description: "Software empresarial, integraciones con SAP Business One, IA aplicada, gemelos digitales, realidad virtual y aumentada, y analítica con IA.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Servicios",
    description: "Software empresarial, integraciones con SAP Business One, IA aplicada, gemelos digitales, realidad virtual y aumentada, y analítica con IA.",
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
        intro="Tú pones el reto, yo pongo la tecnología."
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

      <section className="section metodo" id="como-trabajo">
        <div className="metodo-head">
          <SplitHeading first="El método" second="DM" />
          <div>
            <p className="anton metodo-lema">De la idea<br />al impacto</p>
            <p className="intro">Una metodología para convertir necesidades empresariales en software que funciona, se mide y evoluciona.</p>
          </div>
        </div>
        <ol>
          {metodo.map(({ letra, title, text }) => (
            <li key={title}>
              {letra && <span className="anton" aria-hidden="true">{letra}</span>}
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="metodo-ciclo"><span>Y volvemos a definir</span></p>
        <p className="metodo-cierre">
          No se trata solo de desarrollar software. <strong className="anton">Se trata de generar valor a través de él</strong>
        </p>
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
