import { ImageResponse } from "next/og";
import { esIdioma, textos } from "@/contenido/textos";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Santiago Cortiñas";

export default async function Imagen({ params }: { params: Promise<{ idioma: string }> }) {
  const { idioma } = await params;
  const rol = textos[esIdioma(idioma) ? idioma : "es"].portada.rol;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 72, background: "#1452cc", color: "#fff", position: "relative" }}>
      <div style={{ position: "absolute", left: 800, top: 0, width: 6, height: 630, background: "rgba(255,255,255,.45)" }} />
      <div style={{ position: "absolute", left: 960, top: 130, width: 110, height: 110, borderRadius: 55, background: "#dcf03c" }} />
      <div style={{ display: "flex", flexDirection: "column", fontSize: 128, lineHeight: 1, letterSpacing: -4 }}><span>Santiago</span><span>Cortiñas</span></div>
      <div style={{ marginTop: 32, fontSize: 38 }}>{rol}</div>
    </div>, size);
}
