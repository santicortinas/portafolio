import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Vistas } from "@/componentes/Vistas";
import { proyectos } from "@/contenido/proyectos";
import { esIdioma, textos } from "@/contenido/textos";

type Props = { params: Promise<{ idioma: string; slug: string }> };

export const generateStaticParams = () => proyectos.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma, slug } = await params;
  const p = proyectos.find((x) => x.slug === slug);
  if (!p || !esIdioma(idioma)) return {};
  const ruta = `proyectos/${slug}`;
  return {
    title: p.nombre, description: p.titular[idioma],
    alternates: { canonical: `/${idioma}/${ruta}`, languages: { es: `/es/${ruta}`, en: `/en/${ruta}` } },
    openGraph: { title: p.nombre, description: p.titular[idioma], images: [p.vistas[0].imagen.src] },
  };
}

export default async function PaginaProyecto({ params }: Props) {
  const { idioma, slug } = await params;
  const i = proyectos.findIndex((x) => x.slug === slug);
  if (i < 0 || !esIdioma(idioma)) notFound();
  const t = textos[idioma], p = proyectos[i], otro = proyectos[(i + 1) % proyectos.length];
  return (
    <article className="detalle">
      <Link className="volver" href={`/${idioma}#proyectos`}>{t.detalle.volver}</Link>
      <header>
        <ViewTransition name={`nombre-${p.slug}`} share="morfar" default="none"><h1>{p.nombre}</h1></ViewTransition>
        <div>
          <p className="titular">{p.titular[idioma]}</p>
          <div className="acciones">
            <a className="boton principal" href={p.demo} target="_blank" rel="noopener">{t.proyectos.probar}</a>
            <a className="boton" href={p.codigo} target="_blank" rel="noopener">{t.proyectos.codigo}</a>
          </div>
        </div>
      </header>
      <Vistas slug={p.slug} vistas={p.vistas} idioma={idioma} titulo={`${t.proyectos.vistas} ${p.nombre}`} prioridad />
      <p className="nota">{p.aviso[idioma]}</p>
      <section className="problema"><h2>{t.detalle.problema}</h2><p>{p.problema[idioma]}</p></section>
      <section className="decisiones">
        <h2>{t.detalle.decisiones}</h2>
        <dl>{p.decisiones.map((d) => <div key={d.titulo.es}><dt>{d.titulo[idioma]}</dt><dd>{d.texto[idioma]}</dd></div>)}</dl>
      </section>
      <section className="problema"><h2>{t.detalle.hecho}</h2><p>{p.stack.join(", ")}.</p></section>
      <Link className="siguiente" href={`/${idioma}/proyectos/${otro.slug}`}>
        <ViewTransition name={`nombre-${otro.slug}`} share="morfar" default="none"><b>{otro.nombre}</b></ViewTransition>
        <span>{t.detalle.siguiente}</span>
      </Link>
    </article>
  );
}
