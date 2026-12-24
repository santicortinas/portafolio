"use client";
import { usePathname } from "next/navigation";

export function OtroIdioma({ codigo, nombre }: { codigo: string; nombre: string }) {
  // Enlace común a propósito: cambia el lang de todo el documento y el navegador hace el fundido.
  return <a className="idioma" lang={codigo} hrefLang={codigo} aria-label={nombre} href={usePathname().replace(/^\/[^/]+/, `/${codigo}`)}>{codigo.toUpperCase()}</a>;
}
