"use client";
import Image from "next/image";
import { useId, useState, ViewTransition, type CSSProperties } from "react";
import type { Vista } from "@/contenido/proyectos";
import type { Idioma } from "@/contenido/textos";

export function Vistas({ slug, vistas, idioma, titulo, prioridad }: { slug: string; vistas: Vista[]; idioma: Idioma; titulo: string; prioridad?: boolean }) {
  const [activa, setActiva] = useState(0);
  const id = useId();
  return (
    <div className="vistas">
      <ViewTransition name={`captura-${slug}`} share="morfar" default="none">
        <div className="escenario">
          {vistas.map((v, i) => (
            <Image key={i} id={`${id}-${i}`} src={v.imagen} alt={v.alt[idioma]} aria-hidden={i !== activa} data-activa={i === activa}
              data-alta={v.imagen.height > v.imagen.width || undefined} placeholder="blur" sizes="(max-width: 900px) 190vw, 1300px" style={v.foco ? { "--foco": v.foco } as CSSProperties : undefined}
              priority={prioridad && i === 0} />
          ))}
        </div>
      </ViewTransition>
      <div className="selector" role="group" aria-label={titulo}>
        {vistas.map((v, i) => (
          <button key={i} type="button" aria-pressed={i === activa} aria-controls={`${id}-${i}`} onClick={() => setActiva(i)}>{v.nombre[idioma]}</button>
        ))}
      </div>
    </div>
  );
}
