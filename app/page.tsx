import { Metadata } from "next";
import HomeClient from "./page.client";
import { profile } from "./profile";

export const metadata: Metadata = {
  title: "Desarrollo de software e inteligencia artificial",
  description: "Desarrollo de aplicaciones, integración de plataformas y automatización de procesos con inteligencia artificial. Tecnología según las necesidades de cada proyecto.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Desarrollo de software e inteligencia artificial",
    description: "Desarrollo de aplicaciones, integración de plataformas y automatización de procesos con inteligencia artificial. Tecnología según las necesidades de cada proyecto.",
    url: `${profile.website}`,
    siteName: "David Mojica",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/photo_temp.jpg", alt: "David Mojica Vergara" }],
  },
};

export default function Page() { return <HomeClient />; }
