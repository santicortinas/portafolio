import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Cancha } from "@/componentes/Cancha";
import { Tecnologias } from "@/componentes/Tecnologias";
import { Vistas } from "@/componentes/Vistas";
import { proyectos } from "@/contenido/proyectos";
import { contacto, esIdioma, SITIO, tecnologias, textos } from "@/contenido/textos";
import foto from "@/public/santiago.jpg";

const Letras = ({ palabra }: { palabra: string }) => (
  <span className="palabra">{[...palabra].map((l, i) => <span key={i} data-pared="letra">{l}</span>)}</span>
);

export default async function Inicio({ params }: { params: Promise<{ idioma: string }> }) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();
  const t = textos[idioma];
  const usos = Object.entries(tecnologias).map(([nombre, lugares]): [string, string[], boolean] => [
    nombre, [...new Set([...lugares, ...proyectos.filter((p) => p.stack.includes(nombre)).map((p) => p.nombre)])], proyectos.some((p) => p.stack.includes(nombre)),
  ]);
  const persona = {
    "@context": "https://schema.org", "@type": "Person", name: "Santiago Cortiñas", jobTitle: t.portada.rol, url: SITIO,
    email: contacto.email, sameAs: [contacto.linkedin, contacto.github], address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(persona) }} />
      <Cancha textos={t.juego} className="portada">
        <div className="saque">
          <h1 aria-label="Santiago Cortiñas"><span aria-hidden="true"><Letras palabra="Santiago" /><Letras palabra="Cortiñas" /></span></h1>
          <div className="presentacion" data-pared>
            <p className="rol">{t.portada.rol}</p>
            <p>{t.portada.texto}</p>
            <div className="acciones">
              <a className="boton principal" href="#proyectos">{t.portada.ver}</a>
              <a className="boton" href={t.cv} target="_blank">{t.bajarCv}</a>
            </div>
          </div>
        </div>
      </Cancha>

      <section id="proyectos" className="proyectos">
        <div className="cabeza"><h2>{t.proyectos.titulo}</h2><p>{t.proyectos.bajada}</p></div>
        {proyectos.map((p) => (
          <article key={p.slug}>
            <div className="promesa">
                <ViewTransition name={`nombre-${p.slug}`} share="morfar" default="none"><h3>{p.nombre}</h3></ViewTransition>
                <p className="titular">{p.titular[idioma]}</p>
            </div>
            <Vistas slug={p.slug} vistas={p.vistas} idioma={idioma} titulo={`${t.proyectos.vistas} ${p.nombre}`} />
            <div className="ficha">
              <div><p>{p.resumen[idioma]}</p>
<p className="nota">{p.aviso[idioma]}</p></div>
                <div className="acciones">
                  <a className="boton principal" href={p.demo} target="_blank" rel="noopener">{t.proyectos.probar}</a>
                  <Link className="boton" href={`/${idioma}/proyectos/${p.slug}`}>{t.proyectos.detalle}</Link>
                </div>
            </div>
          </article>
        ))}
      </section>

      <section id="experiencia" className="experiencia">
        <h2>{t.experiencia.titulo}</h2>
        <div className="empresa"><h3>{t.experiencia.empresa}</h3><p>{t.experiencia.lugar}</p><p>{t.experiencia.texto}</p></div>
        <ol>
          {t.experiencia.etapas.map((e) => (
            <li key={e.cargo}><h3>{e.cargo}</h3><p className="fechas">{e.fechas}</p><ul>{e.puntos.map((x) => <li key={x}>{x}</li>)}</ul></li>
          ))}
        </ol>
      </section>

      <section className="trabajo">
        <h2>{t.trabajo.titulo}</h2>
        <dl>{t.trabajo.puntos.map((x) => <div key={x.titulo}><dt>{x.titulo}</dt><dd>{x.texto}</dd></div>)}</dl>
      </section>

      <section className="seccion-tecnologias">
        <h2>{t.tecnologias.titulo}</h2>
        <Tecnologias lista={usos} usado={t.tecnologias.usado} />
      </section>

      <section id="sobre" className="sobre">
        <Image src={foto} alt={t.sobre.foto} placeholder="blur" sizes="(max-width: 900px) 100vw, 520px" />
        <div><h2>{t.sobre.titulo}</h2>{t.sobre.parrafos.map((x) => <p key={x}>{x}</p>)}</div>
      </section>

      <section className="estudios">
        <h2>{t.estudios.titulo}</h2>
        <ul>{t.estudios.items.map((x) => <li key={x.nombre}><h3>{x.nombre}</h3><p>{x.lugar}</p><p>{x.fechas}</p></li>)}</ul>
      </section>

      <Cancha textos={t.juego} className="cierre" id="contacto">
        <div className="saque">
          <h2 data-pared>{t.contacto.titulo}</h2>
          <div className="presentacion" data-pared>
            <p>{t.contacto.texto}</p>
            <a className="boton principal" href={contacto.whatsapp} target="_blank" rel="noopener">{t.contacto.escribir}</a>
            <ul className="enlaces">
              <li><a href={`mailto:${contacto.email}`}>{contacto.email}</a></li>
              <li><a href={`tel:${contacto.telefono.replace(/[ -]/g, "")}`}>{contacto.telefono}</a></li>
              <li><a href={contacto.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
              <li><a href={contacto.github} target="_blank" rel="noopener">GitHub</a></li>
              <li><a href={t.cv} target="_blank">{t.bajarCv}</a></li>
            </ul>
          </div>
        </div>
      </Cancha>
    </>
  );
}
