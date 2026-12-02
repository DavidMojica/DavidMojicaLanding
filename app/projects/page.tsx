import { Metadata } from "next";
import PageClient from "./page.client";
import { profile } from "../profile";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Casos de Laproff360, automatización SAP, legalizaciones con IA, cotización y proyectos independientes de David Mojica.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Proyectos",
    description: "Casos de Laproff360, automatización SAP, legalizaciones con IA, cotización y proyectos independientes de David Mojica.",
    url: `${profile.website}/projects`,
    siteName: "David Mojica",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/photo_temp.jpg", alt: "David Mojica Vergara" }],
  },
};

export default function Page() { return <PageClient />; }
