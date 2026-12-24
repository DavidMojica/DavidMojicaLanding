import { Metadata } from "next";
import PageClient from "./page.client";
import { profile } from "../profile";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Círculo, sistemas internos de Laproff, trabajos para clientes y proyectos personales de David Mojica.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Proyectos",
    description: "Círculo, sistemas internos de Laproff, trabajos para clientes y proyectos personales de David Mojica.",
    url: `${profile.website}/projects`,
    siteName: "David Mojica",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/david-mojica.jpg", alt: "David Mojica Vergara" }],
  },
};

export default function Page() { return <PageClient />; }
