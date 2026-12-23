import Link from "next/link";
import SplitHeading from "@/components/ui/split-heading";
import { profile } from "../profile";

export default function CallToAction() {
  return (
    <section className="cream section cta">
      <SplitHeading first="¿Tienes una" second="idea?" />
      <div className="actions">
        <Link className="btn" href="/contact">Hablemos</Link>
        <a className="text-link label" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
    </section>
  );
}
