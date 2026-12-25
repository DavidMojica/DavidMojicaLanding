"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import PixelMedellin from "@/components/ui/pixel-medellin";
import { CLEAR, Moment, Weather, describe, isDark, momentAt, paletteFor, readOverride } from "@/components/ui/medellin-sky";
import "../medellin.css";

const MetrocableGame = dynamic(() => import("@/components/ui/metrocable-game"), { ssr: false });

/** La ciudad del footer con la hora y el clima reales de Medellín, y el minijuego que esconde. */
export default function LiveMedellin() {
  const scene = useRef<HTMLDivElement>(null);
  const [moment, setMoment] = useState<Moment | null>(null);
  const [game, setGame] = useState<{ challenge: number | null; origin: DOMRect | null } | null>(null);
  const [hint, setHint] = useState("");

  useEffect(() => {
    const forced = readOverride(location.search);
    let weather: Weather = forced.weather ?? CLEAR;
    const refresh = () => setMoment(momentAt(Date.now(), weather, forced.hour));
    const load = async () => {
      if (forced.weather) return;
      try {
        const res = await fetch("/api/clima");
        if (res.ok) weather = await res.json();
      } catch {
        // Sin clima se muestra solo la hora
      }
      refresh();
    };
    refresh();
    load();
    const clock = setInterval(refresh, 60e3);
    const sky = setInterval(load, 10 * 60e3);

    const openFromLink = () => {
      if (location.hash !== "#metrocable") return;
      const reto = Number(new URLSearchParams(location.search).get("reto"));
      setGame({ challenge: Number.isInteger(reto) && reto > 0 && reto < 1000 ? reto : null, origin: null });
    };
    openFromLink();
    addEventListener("hashchange", openFromLink);
    return () => {
      clearInterval(clock);
      clearInterval(sky);
      removeEventListener("hashchange", openFromLink);
    };
  }, []);

  const play = () => {
    setHint("");
    setGame({ challenge: null, origin: scene.current!.getBoundingClientRect() });
  };
  const close = () => {
    setGame(null);
    // Quita el reto de la dirección para que recargar no abra el juego otra vez
    if (location.hash === "#metrocable") history.replaceState(history.state, "", location.pathname);
  };
  const now = moment && describe(moment);

  return (
    <div ref={scene} className="footer-scene">
      {moment && (
        <PixelMedellin
          className="medellin-city"
          moment={moment}
          onCabin={play}
          onHover={(over) => setHint(over ? "Súbete y manéjala" : "")}
          onCity={() => setHint("Ahora toca una cabina")}
        />
      )}
      {now && (
        <p className={isDark(paletteFor(moment)) ? "medellin-now is-dark" : "medellin-now"}>
          <span>Medellín, {now.time}</span>
          <span aria-live="polite">{hint || now.weather}</span>
        </p>
      )}
      <button type="button" className="btn medellin-play" onClick={play}>Manejar el metrocable</button>
      {game && moment && <MetrocableGame moment={moment} {...game} onClose={close} />}
    </div>
  );
}
