import { Anybody, Onest } from "next/font/google";

const titulos = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--titulos" });
const texto = Onest({ subsets: ["latin"], variable: "--texto" });
export const fuentes = `${titulos.variable} ${texto.variable}`;
