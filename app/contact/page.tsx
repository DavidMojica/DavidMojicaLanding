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
    images: [{ url: "/photo_temp.jpg", alt: "David Mojica Vergara" }],
  },
};

export default function Page() {
  return (
    <>
      <PageTitle first="Hablemos" intro="¿Tienes una idea o proyecto que te gustaría desarrollar? Cuéntame qué necesitas." />
      <section className="cream section contact">
        <div>
          <h2 style={{ fontSize: "clamp(50px,6.6vw,104px)" }}>Cuéntame de tu proyecto</h2>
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
