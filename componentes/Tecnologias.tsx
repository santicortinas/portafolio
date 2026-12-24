"use client";
import { useRef, useState, type PointerEvent } from "react";

const ALCANCE = 190;

export function Tecnologias({ lista, usado }: { lista: [string, string[], boolean][]; usado: string[] }) {
  const [elegida, setElegida] = useState(0);
  const grupo = useRef<HTMLDivElement>(null);
  function acercar(e: PointerEvent) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (const b of grupo.current!.children as HTMLCollectionOf<HTMLElement>) {
      // offset* no cambia con el zoom, así la lupa no tiembla.
      const m = grupo.current!.getBoundingClientRect();
      const d = Math.hypot(e.clientX - m.x - b.offsetLeft - b.offsetWidth / 2, (e.clientY - m.y - b.offsetTop - b.offsetHeight / 2) * 1.6);
      const cerca = Math.max(0, 1 - d / ALCANCE);
      b.style.setProperty("--zoom", String(1 + 0.42 * cerca * cerca * (3 - 2 * cerca)));
    }
  }
  function soltar() { for (const b of grupo.current!.children as HTMLCollectionOf<HTMLElement>) b.style.removeProperty("--zoom"); }
  return (
    <>
      <div className="tecnologias" ref={grupo} onPointerMove={acercar} onPointerLeave={soltar}>
        {lista.map(([nombre, , enProductos], i) => (
          <button key={nombre} type="button" data-propia={enProductos} aria-pressed={i === elegida} onClick={() => setElegida(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setElegida(i)} onFocus={() => setElegida(i)}>{nombre}</button>
        ))}
      </div>
      <p className="usado" aria-live="polite">
        <span key={elegida}>{usado[0]} <b>{lista[elegida][0]}</b> {usado[1]} {lista[elegida][1].join(", ")}.</span>
      </p>
    </>
  );
}
