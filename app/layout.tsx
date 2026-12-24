import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./site.css";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { profile } from "./profile";
import { SpeedInsights } from "@vercel/speed-insights/next";

const anton = localFont({ src: "./fonts/Anton.woff2", weight: "400", variable: "--font-anton" });
const inter = localFont({ src: "./fonts/InterTight.woff2", weight: "100 900", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title:{
    default: 'David Mojica | Desarrollador de software en Medellín',
    template: '%s | David Mojica'
  },
  description:'David Mojica: aplicaciones a la medida, integraciones con SAP Business One e inteligencia artificial para personas, negocios y empresas.',
  twitter: {
    card: "summary_large_image"
  },
  alternates:{
    canonical: './',
  }
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${anton.variable} ${inter.variable} motion-safe:scroll-smooth`}>
      <body>
        <div className="site" id="inicio">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
        <SpeedInsights />
      </body>
    </html>
  );
}
