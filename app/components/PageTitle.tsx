import Image from "next/image";
import Letters from "@/components/ui/letters";

interface PageTitleProps {
  first: string;
  second?: string;
  /** Captura decorativa junto a la primera línea. */
  image?: string;
  intro: string;
}

export default function PageTitle({ first, second, image, intro }: PageTitleProps) {
  return (
    <section className="page-title">
      <h1 className="display" aria-label={second ? `${first} ${second}` : first}>
        <span>
          <Letters text={first} delay={0.05} />
          {image && <Image src={image} alt="" width={900} height={600} sizes="20vw" priority />}
        </span>{" "}
        {second && (
          <span className="indent">
            <Letters text={second} delay={0.3} />
          </span>
        )}
      </h1>
      <p className="intro">{intro}</p>
    </section>
  );
}
