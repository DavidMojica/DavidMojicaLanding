import { Metadata } from "next";
import { profile } from "../profile";
import PageTitle from "../components/PageTitle";
import FormContactMe from "../forms/ContactMe/FormContactMe";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacta a David Mojica para conversar sobre software empresarial, integraciones SAP e IA aplicada.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contacto",
    description: "Contacta a David Mojica para conversar sobre software empresarial, integraciones SAP e IA aplicada.",
    url: `${profile.website}/contact`,
    siteName: "David Mojica",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/david-mojica.jpg", alt: "David Mojica Vergara" }],
  },
};

export default function Page() {
  return (
    <>
      <PageTitle first="Cuéntame" second="tu reto" intro="No tienes que traer todo definido. Para eso está el Método DM." />
      <section className="cream section contact">
        <div>
          <h2 style={{ fontSize: "clamp(50px,6.6vw,104px)" }}>Tres datos para empezar</h2>
          <ul className="prompts">
            <li>Qué quieres lograr.</li>
            <li>Cómo lo haces hoy.</li>
            <li>Para cuándo lo necesitas.</li>
          </ul>
          <p className="label">También me encuentras en</p>
          <ul>
            <li><a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
            <li><a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
            <li style={{ paddingTop: 10, fontWeight: 500 }}>{profile.location}</li>
          </ul>
        </div>
        <FormContactMe />
      </section>
    </>
  );
}
