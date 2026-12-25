"use client";
/**
 * Footer estándar de las aplicaciones de David, adaptado al portafolio.
 * Inspirado en "Wild Hunt Footer" de kedhareswer
 * (https://21st.dev/@kedhareswer/components/wild-hunt-footer).
 */
import { PointerEvent, useRef, useState } from "react";
import Link from "next/link";
import LiveMedellin from "./LiveMedellin";
import { profile } from "../profile";
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "../wordmark";

const TILES = Array.from({ length: 24 }, (_, i) => i);
const external = { target: "_blank", rel: "noopener noreferrer" };

export default function SiteFooter() {
  const reticle = useRef<SVGGElement>(null);
  const scan = useRef<HTMLDivElement>(null);
  const [hot, setHot] = useState(-1);

  // Solo con mouse y si la persona no pidió movimiento reducido
  const animated = (e: PointerEvent) =>
    e.pointerType === "mouse" && !matchMedia("(prefers-reduced-motion: reduce)").matches;

  const moveReticle = (e: PointerEvent<HTMLDivElement>) => {
    const g = reticle.current;
    if (!g || !animated(e)) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    g.style.opacity = "0.55";
    g.children[0].setAttribute("transform", `translate(0 ${y})`);
    g.children[1].setAttribute("transform", `translate(${x} 0)`);
    g.children[2].setAttribute("transform", `translate(${x} ${y})`);
  };
  const hideReticle = () => {
    if (reticle.current) reticle.current.style.opacity = "0";
  };
  const runScan = (e: PointerEvent<HTMLDivElement>) => {
    if (!animated(e) || (e.target as Element).closest("a")) return;
    scan.current?.animate([{ top: "0%", opacity: 0.9 }, { top: "100%", opacity: 0 }], { duration: 900, easing: "ease-out" });
  };
  const liftTile = (e: PointerEvent<SVGSVGElement>) => {
    if (!animated(e)) return;
    const box = e.currentTarget.getBoundingClientRect();
    setHot(Math.min(23, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * 24))));
  };

  return (
    <footer className="site-footer">
      <LiveMedellin />
      <div className="footer-post" onPointerMove={moveReticle} onPointerLeave={hideReticle} onPointerDown={runScan}>
        <svg className="footer-guides" aria-hidden="true">
          <g ref={reticle} className="footer-reticle" fill="none" stroke="#fff">
            <line x1="0" x2="100%" y1="0" y2="0" />
            <line x1="0" x2="0" y1="0" y2="100%" />
            <circle r="14" />
          </g>
        </svg>
        <div ref={scan} className="footer-scan" />
        <div className="footer-top gutter">
          <span style={{ alignSelf: "center" }}>Sistemas que se conectan.</span>
          <a href="#inicio">
            <span className="sweep">Volver arriba ↑</span>
          </a>
        </div>
        <div className="wordmark gutter">
          <svg viewBox={WORDMARK_VIEWBOX} role="img" aria-label="David Mojica" onPointerMove={liftTile} onPointerLeave={() => setHot(-1)}>
            <defs>
              {TILES.map((i) => (
                <clipPath key={i} id={`wordmark-${i}`}>
                  <rect x={-40 + i * 235} y="-900" width="242" height="1300" />
                </clipPath>
              ))}
              <path id="wordmark" d={WORDMARK_PATH} />
            </defs>
            {TILES.map((i) => (
              <g key={i} className={i === hot ? "wordmark-tile is-hot" : "wordmark-tile"}>
                <use href="#wordmark" clipPath={`url(#wordmark-${i})`} fill="#f7f3ee" />
              </g>
            ))}
            <rect x="0" y="-915" width="5520" height="935" fill="transparent" />
          </svg>
        </div>
        <div className="footer-links gutter">
          <nav aria-label="Explorar">
            <h2>Portafolio</h2>
            <Link href="/"><span className="sweep">Inicio</span></Link>
            <Link href="/services"><span className="sweep">Servicios</span></Link>
            <Link href="/projects"><span className="sweep">Proyectos</span></Link>
            <Link href="/contact"><span className="sweep">Contacto</span></Link>
          </nav>
          <nav aria-label="Otras aplicaciones">
            <h2>También por aquí</h2>
            <a href="https://circulo.clarani.com" {...external}>
              <span className="sweep">Círculo ↗</span>
              <small>Suscripciones compartidas</small>
            </a>
            <a href="https://clarani.com" {...external}>
              <span className="sweep">Clarani ↗</span>
              <small>Finanzas personales</small>
            </a>
          </nav>
          <nav aria-label="Redes">
            <h2>Hablemos</h2>
            <a href={profile.linkedin} {...external}><span className="sweep">LinkedIn ↗</span></a>
            <a href={profile.github} {...external}><span className="sweep">GitHub ↗</span></a>
            <a href={`mailto:${profile.email}`}><span className="sweep">{profile.email}</span></a>
          </nav>
        </div>
        <div className="footer-copy gutter">
          <span>© {new Date().getFullYear()} David Mojica</span>
          <span>Hecho en Medellín</span>
          <span>Clima: <a href="https://aviationweather.gov" {...external}><u>NOAA</u></a> y <a href="https://www.met.no/en" {...external}><u>MET Norway</u></a> (<a href="https://creativecommons.org/licenses/by/4.0/deed.es" {...external}><u>CC BY 4.0</u></a>)</span>
        </div>
      </div>
    </footer>
  );
}
