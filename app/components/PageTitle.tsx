import Letters from "@/components/ui/letters";

interface PageTitleProps {
  first: string;
  second?: string;
  intro: string;
}

export default function PageTitle({ first, second, intro }: PageTitleProps) {
  return (
    <section className="page-title">
      <h1 className="display" aria-label={second ? `${first} ${second}` : first}>
        <span>
          <Letters text={first} delay={0.05} />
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
