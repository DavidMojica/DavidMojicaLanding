import Link from "next/link";
import SplitHeading from "@/components/ui/split-heading";
import { profile } from "../profile";

export default function CallToAction() {
  return (
    <section className="cream section cta">
      <SplitHeading first="¿Qué vas a" second="mejorar?" />
      <p className="intro">Cuéntame qué proceso quieres mejorar, qué sistema quieres conectar o qué idea quieres construir.</p>
      <div className="actions">
        <Link className="btn" href="/contact">Hablemos</Link>
        <a className="text-link label" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
    </section>
  );
}
