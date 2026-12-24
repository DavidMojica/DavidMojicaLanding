import Link from "next/link";
import SplitHeading from "@/components/ui/split-heading";
import { profile } from "../profile";

export default function CallToAction() {
  return (
    <section className="cream section cta">
      <SplitHeading first="¿Cuál es" second="tu reto?" />
      <p className="intro">Puede ser una idea nueva, un proceso lento o un sistema que se quedó corto. Cuéntamelo y vemos cómo resolverlo.</p>
      <div className="actions">
        <Link className="btn" href="/contact">Hablemos</Link>
        <a className="text-link label" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
    </section>
  );
}
