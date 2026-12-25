"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/** Vuelve a la tarjeta del proyecto en /projects, con la × o con Escape. */
export default function CloseProject({ href }: { href: string }) {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Con el minijuego del pie abierto, Escape solo lo cierra a él.
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) router.push(href, { transitionTypes: ["cerrar"] });
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [href, router]);

  return (
    <Link className="apertura-cerrar" href={href} transitionTypes={["cerrar"]} aria-label="Cerrar y volver a los proyectos">
      <span aria-hidden="true">×</span>
    </Link>
  );
}
