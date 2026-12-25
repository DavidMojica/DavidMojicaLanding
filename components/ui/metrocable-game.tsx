"use client";
/** Minijuego del metrocable a pantalla completa. Se abre desde una cabina de la ciudad del footer. */
import { CSSProperties, KeyboardEvent, PointerEvent, useEffect, useRef, useState } from "react";
import { Moment, isDark, paletteFor } from "./medellin-sky";
import { FLOWER_POINTS, HIT_POINTS, ROUND_SECONDS, mountGame } from "./metrocable-engine";

interface MetrocableGameProps {
  moment: Moment;
  /** Puntaje que propone el enlace compartido. */
  challenge: number | null;
  /** Zona de la pantalla desde la que se abre. */
  origin: DOMRect | null;
  onClose: () => void;
}

const BEST = "metrocable-record";
const riders = (n: number) => `${n} ${n === 1 ? "pasajero" : "pasajeros"}`;
const readBest = () => {
  try {
    return Number(localStorage.getItem(BEST)) || 0;
  } catch {
    return 0;
  }
};

export default function MetrocableGame({ moment, challenge, origin, onClose }: MetrocableGameProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scoreText = useRef<HTMLElement>(null);
  const timeText = useRef<HTMLElement>(null);
  const game = useRef<ReturnType<typeof mountGame>>(null);
  const endedAt = useRef(-Infinity);
  const [phase, setPhase] = useState<"intro" | "ready" | "play" | "over">("intro");
  const [result, setResult] = useState({ score: 0, best: 0, record: false });
  const [best, setBest] = useState(readBest);
  const [shared, setShared] = useState("");
  const [now] = useState(moment);

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    el.querySelector<HTMLElement>(".metro-panel .btn")?.focus();
    if (origin && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const { top, bottom } = origin;
      el.animate([{ clipPath: `inset(${Math.max(0, top)}px 0 ${Math.max(0, innerHeight - bottom)}px 0)` }, { clipPath: "inset(0)" }], {
        duration: 520,
        easing: "cubic-bezier(.2,.75,.2,1)",
      });
    }
    const mounted = mountGame(stage.current!, canvas.current!, now, {
      onScore: (n) => {
        const b = scoreText.current!;
        if (b.textContent !== String(n)) b.textContent = String(n);
      },
      onTime: (n) => {
        const b = timeText.current!;
        if (b.textContent !== String(n)) b.textContent = String(n);
      },
      onStart: () => setPhase("play"),
      onEnd: (score) => {
        const previous = readBest();
        const top = Math.max(previous, score);
        try {
          localStorage.setItem(BEST, String(top));
        } catch {
          // Sin almacenamiento el récord dura solo esta visita
        }
        setBest((b) => Math.max(b, top));
        setResult({ score, best: top, record: score > previous });
        endedAt.current = performance.now();
        setPhase("over");
      },
    });
    game.current = mounted;
    return () => {
      mounted.destroy();
      el.close();
    };
  }, [now, origin]);

  const start = () => {
    // Al terminar, un toque que venía del juego no debe saltarse el resultado
    if (performance.now() - endedAt.current < 700) return;
    setShared("");
    setPhase("ready");
    game.current?.ready();
    stage.current?.focus();
  };
  const share = async () => {
    const text = `Llevé ${riders(result.score)} en el metrocable de Medellín. ¿Me ganas?`;
    const url = `${location.origin}/?reto=${result.score}#metrocable`;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share({ text, url });
      else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setShared("Copiado. Pégalo donde quieras.");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") setShared(url);
    }
  };
  const isLift = (e: KeyboardEvent) => [" ", "ArrowUp", "w", "W"].includes(e.key);
  const playing = phase === "ready" || phase === "play";
  const onKeyDown = (e: KeyboardEvent) => {
    if (!playing || !isLift(e) || (e.target as Element).closest("button")) return;
    e.preventDefault();
    if (!e.repeat) game.current?.press();
  };
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    game.current?.press();
  };
  const release = () => game.current?.release();
  const versus = challenge === null ? null : result.score > challenge ? `Superaste el reto de ${challenge}.` : result.score === challenge ? "Empataste el reto." : `El reto era ${challenge}. Te faltaron ${challenge - result.score}.`;

  return (
    <dialog
      ref={dialog}
      className="metro"
      aria-label="Minijuego del metrocable"
      style={{ "--hud": isDark(paletteFor(now)) ? "var(--c)" : "var(--k)" } as CSSProperties}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onKeyUp={(e) => isLift(e) && release()}
    >
      <div
        ref={stage}
        className="metro-stage"
        tabIndex={-1}
        onPointerDown={onPointerDown}
        onPointerUp={release}
        onPointerCancel={release}
        onContextMenu={(e) => e.preventDefault()}
      >
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="metro-hud" hidden={!playing}>
        <p><b className="anton" ref={scoreText}>0</b><span>pasajeros</span></p>
        <p><b className="anton" ref={timeText}>{ROUND_SECONDS}</b><span>segundos</span></p>
      </div>
      {phase === "ready" && <p className="metro-hint anton">Mantén presionado<br />para subir</p>}
      {phase === "intro" && (
        <div className="metro-panel">
          <h2>{challenge === null ? "Maneja el metrocable" : `Supera ${riders(challenge)}`}</h2>
          <ul>
            <li>Mantén presionado para subir y suelta para bajar.</li>
            <li>Recoge pasajeros en las terrazas. Un silletero vale {FLOWER_POINTS}.</li>
            <li>Esquiva gallinazos y cometas: cada golpe te quita {HIT_POINTS}.</li>
          </ul>
          <div className="actions">
            <button type="button" className="btn" onClick={start}>Arrancar</button>
            <span>{best ? `Tu récord: ${best}` : "Tienes un minuto"}</span>
          </div>
        </div>
      )}
      {phase === "over" && (
        <div className="metro-panel" role="status">
          <h2><b>{result.score}</b> {result.score === 1 ? "pasajero" : "pasajeros"}</h2>
          <p>{versus ?? (result.record ? "Es tu nuevo récord." : result.best ? `Tu récord: ${result.best}.` : "La próxima sale mejor.")}</p>
          <div className="actions">
            <button type="button" className="btn" onClick={start} autoFocus>Otra vuelta</button>
            {result.score > 0 && <button type="button" className="text-link label" onClick={share}>Retar a alguien</button>}
          </div>
          {shared && <p className="metro-shared">{shared}</p>}
        </div>
      )}
      <button type="button" className="metro-close" onClick={() => dialog.current?.close()} aria-label="Cerrar">×</button>
    </dialog>
  );
}
