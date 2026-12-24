import { Metadata } from "next";
import { profile, services } from "./profile";

const SITE_NAME = "David Mojica";

interface PageSeo {
  /** Va sin el nombre: se agrega al final, salvo en el inicio, que ya lo trae. */
  title: string;
  description: string;
  path: string;
}

/** Título, descripción, dirección oficial y vista al compartir de una página. */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const fullTitle = title.startsWith(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "es_CO",
      type: "website",
      images: [{ url: "/david-mojica-desarrollador.jpg", width: 1200, height: 630, alt: "David Mojica, desarrollador de software en Medellín" }],
    },
  };
}

/** Datos estructurados del inicio: le dicen a Google de quién es el sitio y cuáles son sus perfiles. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.website}/#website`,
      name: SITE_NAME,
      alternateName: [profile.name, "davidmojica.com"],
      url: `${profile.website}/`,
      inLanguage: "es",
      publisher: { "@id": `${profile.website}/#david-mojica` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${profile.website}/#profile`,
      url: `${profile.website}/`,
      isPartOf: { "@id": `${profile.website}/#website` },
      mainEntity: { "@id": `${profile.website}/#david-mojica` },
    },
    {
      "@type": "Person",
      "@id": `${profile.website}/#david-mojica`,
      name: SITE_NAME,
      alternateName: profile.name,
      url: `${profile.website}/`,
      image: `${profile.website}/david-mojica.jpg`,
      jobTitle: "Desarrollador de software",
      description: "Desarrollador de software en Medellín, Colombia: aplicaciones a la medida, integraciones con SAP Business One e IA aplicada.",
      address: { "@type": "PostalAddress", addressLocality: "Medellín", addressRegion: "Antioquia", addressCountry: "CO" },
      knowsAbout: services.map(({ title }) => title),
      sameAs: [profile.linkedin, profile.github],
    },
  ],
};
