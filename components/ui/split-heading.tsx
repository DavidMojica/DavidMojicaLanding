"use client";
import { ReactNode, useEffect, useRef } from "react";

interface SplitHeadingProps {
  first: ReactNode;
  second: ReactNode;
}

/** Titular de dos líneas que llegan desde lados opuestos y se encuentran al bajar. */
export default function SplitHeading({ first, second }: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = ref.current;
    if (!heading) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const lines = Array.from(heading.children) as HTMLElement[];
    let frame = 0;
    const place = () => {
      frame = 0;
      const progress = (innerHeight - heading.getBoundingClientRect().top) / (innerHeight * 0.62);
      const rest = calm.matches ? 0 : Math.pow(1 - Math.max(0, Math.min(1, progress)), 2);
      const shift = rest * document.documentElement.clientWidth * 0.42;
      lines.forEach((line, i) => {
        line.style.transform = shift ? `translateX(${(i ? -shift : shift).toFixed(1)}px)` : "none";
      });
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };
    place();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    calm.addEventListener("change", ask);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
      calm.removeEventListener("change", ask);
    };
  }, []);

  return (
    <h2 ref={ref} className="display">
      <span>{first}</span>{" "}
      <span className="indent">{second}</span>
    </h2>
  );
}
