import { Metadata } from "next";
import PageClient from "./page.client";
import { profile } from "../profile";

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

export default function Page() { return <PageClient />; }
