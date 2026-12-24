"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { bordes, frenar, golpear, rebotar, VELOCIDAD, type Pared, type Pelota } from "@/lib/fisica";

type Textos = { frenar: string; sacar: string; golpes: string; ayuda: string; ayudaTactil: string };
const RADIO_PALETA = 44;

function dibujarPaleta(c: CanvasRenderingContext2D, x: number, y: number, giro: number, cara: string, agujero: string) {
  c.save();
  c.translate(x, y); c.rotate(giro);
  c.fillStyle = cara;
  c.beginPath(); c.roundRect(-7, 40, 14, 52, 6); c.fill();
  c.beginPath(); c.moveTo(-26, 26); c.lineTo(-7, 58); c.lineTo(7, 58); c.lineTo(26, 26); c.fill();
  c.beginPath(); c.ellipse(0, 0, 39, RADIO_PALETA, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = agujero;
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
    if (Math.abs(i) + Math.abs(j) > 3) continue;
    c.beginPath(); c.arc(i * 11, j * 12, 2.6, 0, Math.PI * 2); c.fill();
  }
  c.beginPath(); c.moveTo(0, 38); c.lineTo(-7, 47); c.lineTo(7, 47); c.fill();
  c.restore();
}

function dibujarPelota(c: CanvasRenderingContext2D, p: Pelota, altura: number, giro: number, color: string, costura: string) {
  const r = p.r * (1 + altura * 0.35);
  c.fillStyle = "rgb(0 10 40 / .28)";
  c.beginPath(); c.ellipse(p.x + 4 + altura * 16, p.y + 6 + altura * 22, p.r, p.r * 0.92, 0, 0, Math.PI * 2); c.fill();
  c.save();
  c.translate(p.x, p.y); c.rotate(giro);
  c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2);
  c.fillStyle = color; c.fill(); c.clip();
  c.strokeStyle = costura; c.lineWidth = r * 0.17;
  for (const lado of [-1, 1]) { c.beginPath(); c.arc(lado * r * 1.25, 0, r * 0.95, 0, Math.PI * 2); c.stroke(); }
  c.restore();
}

/** Cancha con la pelota en juego. Todo lo que tenga data-pared adentro la hace rebotar. */
export function Cancha({ textos, children, className = "", id }: { textos: Textos; children: ReactNode; className?: string; id?: string }) {
  const seccion = useRef<HTMLElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const [jugando, setJugando] = useState(false);
  const [golpes, setGolpes] = useState(0);
  const pelota = useRef<Pelota | null>(null);

  useEffect(() => { setJugando(!matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  useEffect(() => {
    const s = seccion.current!, cv = lienzo.current!, c = cv.getContext("2d")!;
    let ancho = 0, alto = 0, paredes: (Pared & { el: HTMLElement })[] = [];
    let cuadro = 0, antes = 0, visible = false, fase = 0, giro = 0, ultimoGolpe = 0;
    const mano = { x: 0, y: 0, px: 0, py: 0, v: 0, activa: false, hasta: Infinity, giro: 0.5 };
    let colores = { pelota: "", costura: "", cara: "", agujero: "" };

    const medir = () => {
      const m = s.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
      ancho = m.width; alto = m.height;
      cv.width = ancho * dpr; cv.height = alto * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
      paredes = [...s.querySelectorAll<HTMLElement>("[data-pared]")].map((el) => {
        const r = el.getBoundingClientRect();
        // Las letras tienen aire arriba y abajo: se recorta para que el golpe se vea sobre la tinta.
        const aire = el.dataset.pared === "letra" ? r.height * 0.14 : 0;
        return { el, x: r.x - m.x, y: r.y - m.y + aire, ancho: r.width, alto: r.height - aire * 2 };
      });
      const r = ancho < 700 ? 13 : 17;
      pelota.current ??= { x: ancho * 0.82, y: alto * 0.3, vx: -VELOCIDAD * 0.75, vy: VELOCIDAD * 0.66, r };
      pelota.current.r = r;
      bordes(pelota.current, ancho, alto);
      pintar();
    };
    const leerColores = () => {
      const e = getComputedStyle(s), v = (n: string) => e.getPropertyValue(n).trim();
      // light-dark() no se resuelve en variables: se lee desde propiedades reales.
      colores = { pelota: v("--pelota"), costura: v("--costura"), cara: v("--linea-fuerte"), agujero: e.backgroundColor };
    };
    const pintar = () => {
      const p = pelota.current!;
      c.clearRect(0, 0, ancho, alto);
      if (mano.activa) dibujarPaleta(c, mano.x, mano.y, mano.giro, colores.cara, colores.agujero);
      dibujarPelota(c, p, Math.abs(Math.sin(fase)), giro, colores.pelota, colores.costura);
    };
    const paso = (t: number) => {
      const dt = Math.min((t - antes) / 1000, 1 / 30); antes = t;
      const p = pelota.current!;
      const vel = dt ? Math.hypot(mano.x - mano.px, mano.y - mano.py) / dt : 0;
      mano.v = mano.v * 0.6 + vel * 0.4;
      mano.giro += (0.5 + Math.max(-0.7, Math.min(0.7, (mano.x - mano.px) * 0.05)) - mano.giro) * 0.18;
      mano.px = mano.x; mano.py = mano.y;
      if (t > mano.hasta) mano.activa = false;

      p.x += p.vx * dt; p.y += p.vy * dt;
      fase += dt * 3.4; giro += (p.vx * dt) / 60;
      for (const w of paredes) {
        const n = rebotar(p, w);
        if (n && w.el.dataset.pared === "letra") {
          w.el.animate(
            [{ transform: "none" }, { transform: `translate(${-n[0] * 14}px, ${-n[1] * 14}px) rotate(${n[0] * -4}deg)`, offset: 0.18 }, { transform: "none" }],
            { duration: 620, easing: "cubic-bezier(.16,1,.3,1)" },
          );
        }
      }
      if (mano.activa && t - ultimoGolpe > 180 && golpear(p, mano.x, mano.y, RADIO_PALETA, mano.v)) {
        ultimoGolpe = t; fase = 0; setGolpes((g) => g + 1);
      }
      bordes(p, ancho, alto); frenar(p, dt);
      pintar();
      cuadro = requestAnimationFrame(paso);
    };
    const andar = () => {
      cancelAnimationFrame(cuadro);
      if (visible && jugando) { antes = performance.now(); cuadro = requestAnimationFrame(paso); }
    };
    const ubicar = (e: PointerEvent) => {
      const m = s.getBoundingClientRect();
      mano.x = e.clientX - m.x; mano.y = e.clientY - m.y;
      if (!mano.activa) { mano.px = mano.x; mano.py = mano.y; }
      mano.activa = true; mano.hasta = e.pointerType === "mouse" ? Infinity : performance.now() + 700;
    };
    const tocar = (e: PointerEvent) => {
      if ((e.target as Element).closest("a, button")) return;
      ubicar(e);
      const p = pelota.current!, dx = mano.x - p.x, dy = mano.y - p.y, d = Math.hypot(dx, dy);
      // Con el dedo es difícil acertarle: si el toque cae lejos, la pelota sale hacia ahí.
      if (e.pointerType === "mouse" || d < RADIO_PALETA + p.r) return;
      p.vx = (dx / d) * 760; p.vy = (dy / d) * 760; ultimoGolpe = performance.now();
      setGolpes((g) => g + 1);
    };
    const mover = (e: PointerEvent) => { if (e.pointerType === "mouse") ubicar(e); };
    const salir = () => { mano.activa = false; };

    leerColores(); medir();
    const tamano = new ResizeObserver(medir); tamano.observe(s);
    const vista = new IntersectionObserver(([e]) => { visible = e.isIntersecting; andar(); }); vista.observe(s);
    // Marca si la cancha está justo debajo de la barra, que ahí se vuelve transparente.
    const barra = new IntersectionObserver(([e]) => s.toggleAttribute("data-bajo-barra", e.isIntersecting), { rootMargin: "-30px 0px -99% 0px" }); barra.observe(s);
    const tema = new MutationObserver(() => { leerColores(); pintar(); }); tema.observe(document.documentElement, { attributeFilter: ["data-tema"] });
    const sistema = matchMedia("(prefers-color-scheme: dark)");
    const cambioSistema = () => { leerColores(); pintar(); };
    sistema.addEventListener("change", cambioSistema);
    document.fonts.ready.then(medir);
    if (jugando) { s.addEventListener("pointermove", mover); s.addEventListener("pointerdown", tocar); s.addEventListener("pointerleave", salir); }
    return () => {
      cancelAnimationFrame(cuadro); tamano.disconnect(); vista.disconnect(); barra.disconnect(); tema.disconnect();
      sistema.removeEventListener("change", cambioSistema);
      s.removeEventListener("pointermove", mover); s.removeEventListener("pointerdown", tocar); s.removeEventListener("pointerleave", salir);
    };
  }, [jugando]);

  return (
    <section ref={seccion} id={id} className={`cancha ${className}`} data-bajo-barra={className === "portada" ? "" : undefined}>
      <div className="lineas" aria-hidden="true"><i /><i /><i /><i /></div>
      <i className="techo" data-pared aria-hidden="true" />
      <canvas ref={lienzo} aria-hidden="true" />
      {children}
      <div className="marcador">
        <p aria-hidden="true">
          {golpes ? <>{textos.golpes} <b>{golpes}</b></> : <><span className="con-mouse">{textos.ayuda}</span><span className="con-dedo">{textos.ayudaTactil}</span></>}
        </p>
        <button type="button" data-pared onClick={() => setJugando(!jugando)}>{jugando ? textos.frenar : textos.sacar}</button>
      </div>
    </section>
  );
}
