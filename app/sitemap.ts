import type { MetadataRoute } from "next";
import { proyectos } from "@/contenido/proyectos";
import { idiomas, SITIO } from "@/contenido/textos";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...proyectos.map((p) => `/proyectos/${p.slug}`)].flatMap((ruta) => idiomas.map((i) => ({ url: `${SITIO}/${i}${ruta}` })));
}
