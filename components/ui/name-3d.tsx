"use client";
/**
 * El nombre en letras con volumen que se agarran, se lanzan y rebotan.
 * Mientras carga la escena, o si el navegador no tiene WebGL, queda el nombre plano.
 */
import { useEffect, useRef, useState } from "react";
import type { NameScene } from "./name-3d-scene";

export default function Name3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<NameScene | null>(null);
  const [canvasKey, setCanvasKey] = useState(0);
  const [ready, setReady] = useState(false);
  const [loose, setLoose] = useState(false);

  useEffect(() => {
    const stage = stageRef.current!;
    const canvas = stage.querySelector("canvas")!;
    let live = true;
    const lost = (e: Event) => {
      // el navegador soltó la tarjeta gráfica: vuelve el nombre plano y se arma otra escena
      e.preventDefault();
      setReady(false);
      setLoose(false);
      setCanvasKey((key) => key + 1);
    };
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        import("./name-3d-scene")
          .then(({ createNameScene }) => {
            if (!live) return;
            sceneRef.current = createNameScene(canvas, stage, { onLoose: setLoose });
            canvas.addEventListener("webglcontextlost", lost);
            setReady(true);
          })
          .catch(() => {
            // sin WebGL o sin red queda el nombre plano
          });
      },
      { rootMargin: "1200px 0px" },
    );
    near.observe(stage);
    return () => {
      live = false;
      near.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [canvasKey]);

  return (
    <section className={ready ? "name-3d is-ready" : "name-3d"} aria-label="David Mojica en 3D">
      <div ref={stageRef} className="name-3d-stage">
        <p className="name-3d-flat anton" aria-hidden="true">
          <span>David</span>
          <span>Mojica</span>
        </p>
        <canvas key={canvasKey} aria-hidden="true" />
      </div>
      <div className="name-3d-bar">
        <p className="label">
          <span className="for-mouse">Agarra una letra y lánzala</span>
          <span className="for-touch">{loose ? "Agarra una letra y lánzala" : "Toca una letra"}</span>
        </p>
        <button type="button" className="text-link label" onClick={() => (loose ? sceneRef.current?.tidy() : sceneRef.current?.release())}>
          {loose ? "Ordenar" : "Soltar todas"}
        </button>
      </div>
    </section>
  );
}
