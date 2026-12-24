import Letters from "@/components/ui/letters";

interface PageTitleProps {
  first: string;
  second?: string;
  intro: string;
}

export default function PageTitle({ first, second, intro }: PageTitleProps) {
  return (
    <section className="page-title">
      <h1 className="display">
        <span className="sr-only">{second ? `${first} ${second}` : first}</span>
        <span aria-hidden="true">
          <Letters text={first} delay={0.05} />
        </span>{" "}
        {second && (
          <span className="indent" aria-hidden="true">
            <Letters text={second} delay={0.3} />
          </span>
        )}
      </h1>
      <p className="intro">{intro}</p>
    </section>
  );
}
