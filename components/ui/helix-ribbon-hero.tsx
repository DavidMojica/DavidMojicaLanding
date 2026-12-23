"use client";
/**
 * Portada con cinta de proyectos: el nombre se abre al bajar, una cinta de
 * capturas enrollada en hélice cruza la pantalla y las seis primeras caen en
 * una cuadrícula.
 *
 * Adaptado de "Helix Ribbon Hero" de kedhareswer
 * (https://21st.dev/@kedhareswer/components/helix-ribbon-hero).
 * Con movimiento reducido no hay recorrido: portada fija y cuadrícula debajo.
 */
import { ReactNode, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Letters from "./letters";

export interface HelixProject {
  /** Captura en proporción 3:2. */
  src: string;
  title: string;
}

interface HelixRibbonHeroProps {
  /** Primera línea. En celular se oculta la primera palabra para agrandar el nombre. */
  greeting: string;
  /** Segunda línea. */
  name: string;
  /** Título completo para lectores de pantalla. */
  label: string;
  /** Foto vertical 4:5. Sin ella se muestra el espacio reservado. */
  portrait?: string;
  count: ReactNode;
  bio: string;
  actions: ReactNode;
  /** Hasta doce van en la cinta; las seis primeras llenan la cuadrícula. */
  projects: HelixProject[];
  projectsHref: string;
}

/** Caras por captura y capturas por vuelta de la hélice. */
const SLICES = 4;
const PER_TURN = 7;
const TILES = 6;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** 0 antes de a, 1 después de b, lineal entre ambos. */
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const px = (v: number) => v.toFixed(2) + "px";
const deg = (rad: number) => ((rad * 180) / Math.PI).toFixed(3) + "deg";
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);

function Tile({ project, index, href }: { project: HelixProject; index: number; href: string }) {
  return (
    <Link href={href}>
      <span className="thumb">
        <Image src={project.src} alt={`Captura de ${project.title}`} width={900} height={600} sizes="(max-width: 719px) 50vw, 33vw" />
      </span>
      <span className="caption label">
        <span>{project.title}</span>
        <span aria-hidden="true">{index + 1}/{TILES}</span>
      </span>
    </Link>
  );
}

export default function HelixRibbonHero(props: HelixRibbonHeroProps) {
  const { greeting, name, label, portrait, count, bio, actions, projects, projectsHref } = props;
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const screwRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLParagraphElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const [lead, ...rest] = greeting.split(" ");
  // La cola de la cinta sale de última mientras cae la cuadrícula, por eso va al revés.
  const ribbon = projects.slice(0, 12).reverse();
  const tiles = projects.slice(0, TILES);

  useEffect(() => {
    const root = rootRef.current!;
    const stage = stageRef.current!;
    const view = viewRef.current!;
    const group = groupRef.current!;
    const screw = screwRef.current!;
    const line1 = line1Ref.current!;
    const leadEl = leadRef.current!;
    const line2 = line2Ref.current!;
    const port = portraitRef.current!;
    const countEl = countRef.current!;
    const foot = footRef.current!;
    const slices = Array.from(screw.children) as HTMLElement[];
    const cards = Array.from(gridRef.current!.children) as HTMLElement[];
    const cardCount = slices.length / (2 * SLICES);
    const calm = matchMedia("(prefers-reduced-motion: reduce)");

    const L = {
      W: 0, H: 0, g: 0, ch: 0, R: 0, dTheta: (Math.PI * 2) / PER_TURN, pitch: 0, persp: 0, z: 0, scale: 1,
      cols: 3, top: 0, tw: 0, th: 0, gridH: 0, slot: [] as { x: number; y: number }[],
    };
    const at = { line1: { x: 0, y: 0 }, line2: { x: 0, y: 0 }, port: { x: 0, y: 0 } };
    const shade = new Float32Array(slices.length).fill(-1);
    let progress = 0;

    // ---- medidas: se rehacen al cambiar el tamaño ----
    const layout = () => {
      root.classList.toggle("is-scrolling", !calm.matches);
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (!W || !H) return;
      const mobile = W < 720;
      const g = parseFloat(getComputedStyle(foot).paddingLeft) || 24;
      Object.assign(L, { W, H, g });

      // hélice
      const U = Math.max(Math.min(W, H * 1.6), H * 0.62);
      const cw = U * 0.4;
      L.ch = cw / 1.5;
      L.R = cw / L.dTheta;
      L.pitch = L.ch * 1.34;
      L.persp = U * 1.05;
      view.style.perspective = px(L.persp);
      const sw = 2 * L.R * Math.sin(L.dTheta / SLICES / 2);
      const dy = (L.pitch * (L.dTheta / SLICES)) / (Math.PI * 2);
      const skew = Math.atan2(dy, sw);
      slices.forEach((el, k) => {
        // dos caras por corte: la de atrás va girada para que nunca se vea el texto al revés
        const back = k % 2;
        const j = Math.floor(k / 2) % SLICES;
        const a = Math.floor(k / (2 * SLICES)) * L.dTheta + (j + 0.5) * (L.dTheta / SLICES);
        const y = -(L.pitch * a) / (Math.PI * 2);
        // 1px de solape a cada lado oculta la línea entre cortes
        el.style.width = px(sw + 2);
        el.style.height = px(L.ch);
        el.style.backgroundSize = `${px(sw * SLICES)} ${px(L.ch)}`;
        el.style.backgroundPosition = `${px(1 - (back ? SLICES - 1 - j : j) * sw)} 0px`;
        el.style.transform =
          `rotateY(${deg(a)}) translate3d(${px(-sw / 2 - 1)},${px(y - L.ch / 2 + dy / 2)},${px(L.R)}) skewY(${deg(-skew)})` +
          (back ? ` translateX(${px(sw + 2)}) rotateY(180deg)` : "");
      });

      // titular: se mide a 100px y se ajusta. Va un poco detrás del frente de la
      // cinta y se agranda lo que la perspectiva le quita.
      L.z = -L.R * 0.45;
      const s = (L.scale = L.persp / (L.persp - L.z));
      line1.style.fontSize = line2.style.fontSize = "100px";
      leadEl.style.display = mobile ? "none" : "";
      const w1 = line1.offsetWidth / 100;
      const w2 = line2.offsetWidth / 100;
      const indent = leadEl.offsetWidth / 100;
      // altura de mayúsculas y línea base de Anton, como fracción del tamaño
      const cap = 0.86;
      const base = 0.925;
      const portW = cap * 0.8;
      const gap = 0.06;
      const leading = cap * 0.1;
      const blockW = Math.max(w1 + gap + portW, indent + w2);
      const blockH = cap * 2 + leading;
      const f = Math.min(((mobile ? 0.9 : 0.86) * W) / blockW, ((mobile ? 0.44 : 0.54) * H) / blockH);
      const capH = cap * f;
      const left = -(blockW * f) / 2 + (mobile ? 0 : W * 0.015);
      const top = H * (mobile ? -0.07 : -0.045) - (blockH * f) / 2;
      const placeLine = (el: HTMLElement, x: number, capTop: number) => {
        el.style.fontSize = px(f / s);
        return { x: x / s, y: (capTop - base * f + capH) / s };
      };
      at.line1 = placeLine(line1, left, top);
      at.line2 = placeLine(line2, left + indent * f, top + capH + leading * f);
      at.port = { x: (left + (w1 + gap) * f) / s, y: top / s };
      port.style.width = px((portW * f) / s);
      port.style.height = px(capH / s);
      const bottom = top + capH * 2 + leading * f;
      countEl.style.left = px(W / 2 + left);
      countEl.style.top = px(H / 2 + bottom + (mobile ? 18 : -countEl.offsetHeight));
      countEl.style.width = mobile ? "" : px(indent * f - 14);

      // cuadrícula
      const gx = mobile ? 12 : Math.round(g * 0.9);
      const gy = mobile ? 20 : Math.round(g * 1.1);
      const captionH = mobile ? 34 : 24;
      const header = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
      L.cols = mobile ? 2 : 3;
      L.top = header + (mobile ? 14 : g * 0.4);
      const rows = Math.ceil(cards.length / L.cols);
      const available = H - L.top - g;
      L.tw = Math.min((W - 2 * g - (L.cols - 1) * gx) / L.cols, ((available - (rows - 1) * gy) / rows - captionH) * 1.5);
      L.th = L.tw / 1.5;
      L.gridH = rows * (L.th + captionH) + (rows - 1) * gy;
      const x0 = (W - (L.cols * L.tw + (L.cols - 1) * gx)) / 2;
      L.slot = cards.map((_, i) => ({ x: x0 + (i % L.cols) * (L.tw + gx), y: Math.floor(i / L.cols) * (L.th + captionH + gy) }));
      if (calm.matches) progress = 0;
      draw(true);
      root.classList.add("is-ready");
    };

    // ---- cada cuadro ----
    const draw = (force = false) => {
      const p = progress;
      const { W, H, scale } = L;
      if (!W) return;

      const split = easeInOut(seg(p, 0.08, 0.36));
      const shift = (split * W * 0.98) / scale;
      const setHead = (el: HTMLElement, { x, y }: { x: number; y: number }, dx: number) => {
        el.style.transform = `translate3d(${px(x + dx)},${px(y)},${px(L.z)})`;
        el.style.opacity = split >= 1 ? "0" : "1";
      };
      setHead(line1, at.line1, shift);
      setHead(port, at.port, shift);
      setHead(line2, at.line2, -shift);

      const bioOut = seg(p, 0, 0.06);
      foot.style.opacity = String(1 - bioOut);
      foot.style.transform = `translateY(${px(bioOut * 40)})`;
      foot.style.visibility = bioOut >= 1 ? "hidden" : "";
      const countOut = seg(p, 0.08, 0.16);
      countEl.style.opacity = String(1 - countOut);
      countEl.style.transform = `translateX(${px(-countOut * 30)})`;

      const h = seg(p, 0.02, 0.66);
      if (h <= 0 || h >= 1) {
        group.style.visibility = "hidden";
      } else {
        group.style.visibility = "visible";
        const span = (L.pitch * ((cardCount - 1) * L.dTheta)) / (Math.PI * 2);
        const reach = H / 2 + span / 2 + L.ch * 1.6;
        const rise = reach - (easeSine(h) * 0.35 + h * 0.65) * 2 * reach;
        const phi = -0.85 * Math.PI + h * 2.1 * Math.PI;
        const screwY = -(L.pitch * phi) / (Math.PI * 2);
        group.style.transform = `translate3d(${px(-W * 0.04)},${px(rise + span / 2 - screwY)},${px(-L.R)}) rotateZ(-17deg) rotateX(-9deg)`;
        screw.style.transform = `rotateY(${deg(phi)}) translateY(${px(screwY)})`;
        slices.forEach((el, k) => {
          const a = Math.floor(k / (2 * SLICES)) * L.dTheta + ((Math.floor(k / 2) % SLICES) + 0.5) * (L.dTheta / SLICES) + phi;
          const facing = k % 2 ? -Math.cos(a) : Math.cos(a);
          if (facing < -0.05) return;
          const light = 0.66 + 0.34 * Math.max(0, facing);
          if (force || Math.abs(light - shade[k]) > 0.015) {
            shade[k] = light;
            el.style.filter = `brightness(${light.toFixed(3)})`;
          }
        });
      }

      const baseY = L.top + (H - L.top - L.g - L.gridH) / 2;
      cards.forEach((el, i) => {
        const start = 0.54 + i * 0.026;
        const u = easeOut(seg(p, start, start + 0.13));
        el.style.visibility = u > 0 ? "visible" : "hidden";
        if (u <= 0) return;
        const k = 1 - u;
        const w = L.tw * (1 + 0.4 * k);
        const height = L.th * (1 + 0.4 * k);
        const col = i % L.cols;
        const x = L.slot[i].x - (w - L.tw) / 2;
        const y = baseY + L.slot[i].y;
        // cada tarjeta llega por su lado para no cruzarse con las que ya cayeron
        let fromX = x;
        let fromY = y;
        if (i >= L.cols) fromY = H + height * 0.1;
        else if (col === 0) fromX = -w * 1.05;
        else if (col === L.cols - 1) fromX = W + w * 0.05;
        else fromY = -height * 1.05;
        const image = el.firstElementChild as HTMLElement;
        const caption = el.lastElementChild as HTMLElement;
        el.style.width = image.style.width = px(w);
        image.style.height = px(height);
        el.style.transform = `translate(${px(x + (fromX - x) * k)},${px(y + (fromY - y) * k)}) perspective(${px(L.persp)}) rotateX(${(k * 16).toFixed(2)}deg)`;
        caption.style.opacity = String(seg(u, 0.8, 1));
      });
    };

    // ---- desplazamiento: el bucle duerme cuando la portada no se ve ----
    const target = () => {
      if (calm.matches) return 0;
      const box = root.getBoundingClientRect();
      const run = box.height - stage.offsetHeight;
      return run > 0 ? clamp01(-box.top / run) : 0;
    };
    let live = true;
    let started = false;
    let visible = false;
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const goal = target();
      const delta = goal - progress;
      if (delta) {
        progress = Math.abs(delta) < 0.00005 ? goal : progress + delta * (1 - Math.exp(-dt / 110));
        draw();
      }
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(root);
    const ro = new ResizeObserver(layout);
    const start = () => {
      if (!live || started) return;
      started = true;
      layout();
      progress = target();
      draw(true);
      ro.observe(stage);
      calm.addEventListener("change", layout);
    };
    // Se mide cuando cargan las fuentes, o a los 2,5 s sin ellas.
    const family = (el: HTMLElement) => getComputedStyle(el).fontFamily.split(",")[0];
    Promise.all([document.fonts.load(`400 100px ${family(line1)}`), document.fonts.load(`700 13px ${family(countEl)}`)]).then(start, start);
    const timer = window.setTimeout(start, 2500);

    return () => {
      live = visible = false;
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      calm.removeEventListener("change", layout);
    };
  }, [greeting, name, projects]);

  return (
    <>
      <section ref={rootRef} className="hero" aria-label="Presentación">
        <div ref={stageRef} className="hero-stage">
          <div ref={viewRef} className="hero-view">
            <div className="hero-scene">
              <h1 ref={line1Ref} className="hero-line" aria-label={label}>
                <span ref={leadRef}>
                  <Letters text={lead + " "} delay={0.08} />
                </span>
                <Letters text={rest.join(" ")} delay={0.26} />
              </h1>
              <div ref={portraitRef} className="hero-portrait" aria-hidden={portrait ? undefined : true}>
                {portrait ? (
                  <Image src={portrait} alt="David Mojica" fill sizes="30vw" priority style={{ objectFit: "cover" }} />
                ) : (
                  <>
                    <svg viewBox="0 0 80 100" preserveAspectRatio="xMidYMax slice">
                      <circle cx="40" cy="42" r="17" fill="currentColor" />
                      <path d="M8 100C8 76 22 66 40 66S72 76 72 100Z" fill="currentColor" />
                    </svg>
                    <span className="label">Tu foto</span>
                  </>
                )}
              </div>
              <div ref={line2Ref} className="hero-line anton" aria-hidden="true">
                <Letters text={name} delay={0.3} />
              </div>
              <div ref={groupRef} className="hero-group" aria-hidden="true">
                <div ref={screwRef} className="hero-screw">
                  {ribbon.flatMap((project) =>
                    Array.from({ length: SLICES * 2 }, (_, j) => (
                      <div key={`${project.src}-${j}`} className="hero-slice" style={{ backgroundImage: `url(${project.src})` }} />
                    )),
                  )}
                </div>
              </div>
            </div>
          </div>
          <p ref={countRef} className="hero-count label">{count}</p>
          <div ref={gridRef} className="hero-grid">
            {tiles.map((project, i) => (
              <Tile key={project.src} project={project} index={i} href={projectsHref} />
            ))}
          </div>
          <div ref={footRef} className="hero-foot">
            <p>{bio}</p>
            <div className="actions">{actions}</div>
          </div>
        </div>
      </section>
      <div className="hero-static">
        {tiles.map((project, i) => (
          <Tile key={project.src} project={project} index={i} href={projectsHref} />
        ))}
      </div>
    </>
  );
}
