import { Metadata } from "next";
import PageClient from "./page.client";
import { profile } from "../profile";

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

export default function Page() { return <PageClient />; }
