"use client";
import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/services" },
  { label: "Proyectos", href: "/projects" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="site-header">
      <Link href="/">David Mojica</Link>
      <nav aria-label="Principal">
        {links.map(({ label, href }, i) => (
          <Fragment key={href}>
            {i > 0 && <span aria-hidden="true">/</span>}
            <Link href={href} aria-current={current(href)}>
              {label}
            </Link>
          </Fragment>
        ))}
      </nav>
      <Link href="/contact" aria-current={current("/contact")}>
        Hablemos
      </Link>
    </header>
  );
}
