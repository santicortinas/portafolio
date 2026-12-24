import type { Metadata } from "next";
import { Cancha } from "@/componentes/Cancha";
import { textos } from "@/contenido/textos";
import { fuentes } from "@/lib/fuentes";
import "./globals.css";

export const metadata: Metadata = { title: "Afuera | Santiago Cortiñas" };

export default function NoEncontrada() {
  return (
    <html lang="es-AR" className={fuentes}>
      <body>
        <main>
          <Cancha textos={textos.es.juego} className="portada">
            <div className="saque">
              <h1 data-pared>Se fue afuera</h1>
              <div className="presentacion" data-pared><p>Esta página no existe. / This page doesn’t exist.</p><a className="boton principal" href="/">Volver a la cancha</a></div>
            </div>
          </Cancha>
        </main>
      </body>
    </html>
  );
}
