import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { OtroIdioma } from "@/componentes/OtroIdioma";
import { Tema } from "@/componentes/Tema";
import { esIdioma, idiomas, SITIO, textos } from "@/contenido/textos";
import { fuentes } from "@/lib/fuentes";
import "../globals.css";

type Props = { params: Promise<{ idioma: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => idiomas.map((idioma) => ({ idioma }));
export const viewport: Viewport = { themeColor: "#1452cc" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma } = await params;
  if (!esIdioma(idioma)) return {};
  const t = textos[idioma];
  return {
    metadataBase: new URL(SITIO),
    title: { default: t.titulo, template: "%s | Santiago Cortiñas" },
    description: t.descripcion,
    alternates: { canonical: `/${idioma}`, languages: { es: "/es", en: "/en" } },
    openGraph: { type: "website", locale: idioma === "es" ? "es_AR" : "en_US", title: t.titulo, description: t.descripcion },
    twitter: { card: "summary_large_image" },
  };
}

export default async function Layout({ children, params }: Props & { children: ReactNode }) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();
  const t = textos[idioma];
  return (
    <html lang={idioma === "es" ? "es-AR" : "en"} className={fuentes} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Antes de pintar, para que no parpadee el tema equivocado. */}
        <script dangerouslySetInnerHTML={{ __html: `try{const t=localStorage.getItem("tema");if(t)document.documentElement.dataset.tema=t}catch{}` }} />
      </head>
      <body>
        <a className="saltar" href="#contenido">{t.saltar}</a>
        <header className="barra">
          <Link className="marca" aria-label="Santiago Cortiñas" href={`/${idioma}`}>Santiago <span>Cortiñas</span></Link>
          <nav>
            <Link href={`/${idioma}#proyectos`}>{t.menu.proyectos}</Link>
            <Link href={`/${idioma}#experiencia`}>{t.menu.experiencia}</Link>
            <Link href={`/${idioma}#sobre`}>{t.menu.sobre}</Link>
            <Link href={`/${idioma}#contacto`}>{t.menu.contacto}</Link>
          </nav>
          <OtroIdioma {...t.otroIdioma} />
          <Tema nombre={t.tema} />
        </header>
        <main id="contenido">{children}</main>
      </body>
    </html>
  );
}
