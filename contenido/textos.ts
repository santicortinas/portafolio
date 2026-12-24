export const idiomas = ["es", "en"] as const;
export type Idioma = (typeof idiomas)[number];
export const esIdioma = (x: string): x is Idioma => (idiomas as readonly string[]).includes(x);

export const SITIO = "https://santicortinas.vercel.app";
export const contacto = {
  email: "santitati1204@gmail.com",
  whatsapp: "https://wa.me/5491128552213",
  telefono: "+54 9 11 2855-2213",
  linkedin: "https://www.linkedin.com/in/santicorti%C3%B1as/",
  github: "https://github.com/santicortinas",
};

const es = {
  titulo: "Santiago Cortiñas, desarrollador Frontend y Full Stack",
  descripcion: "Desarrollador Frontend Semi Senior de Buenos Aires. React, Next.js, TypeScript y Node.js. Mirá mis productos funcionando.",
  saltar: "Saltar al contenido",
  menu: { proyectos: "Proyectos", experiencia: "Experiencia", sobre: "Sobre mí", contacto: "Contacto" },
  tema: "Cambiar entre modo claro y oscuro",
  otroIdioma: { codigo: "en", nombre: "English" },
  cv: "/cv/Santiago-Cortinas-CV-ES.pdf",
  bajarCv: "Descargar CV",
  portada: {
    rol: "Desarrollador Frontend y Full Stack",
    texto: "Pasé dos años construyendo el portal interno de una empresa con React. Hoy además hago mis propios productos, de la base de datos a la pantalla.",
    ver: "Ver proyectos",
  },
  juego: { frenar: "Frenar pelota", sacar: "Sacar", golpes: "Golpes", ayuda: "Tu mouse es la paleta", ayudaTactil: "Tocá la cancha para pegarle" },
  proyectos: { titulo: "Proyectos", bajada: "Los dos están publicados. Podés entrar y usarlos.", probar: "Probar la demo", detalle: "Cómo lo hice", codigo: "Ver código", vistas: "Vistas de" },
  experiencia: {
    titulo: "De trainee a semi senior, en la misma empresa",
    empresa: "IT Patagonia",
    lugar: "Remoto, abril de 2024 a abril de 2026",
    texto: "Trabajé en el portal interno: el lugar donde se cargan las horas, se piden licencias y se guardan documentos sensibles.",
    etapas: [
      { cargo: "Semi Senior", fechas: "Octubre 2025 a abril 2026", puntos: ["Carga de horas, licencias, novedades, facturas y base de empleados", "Roles con jerarquías para decidir quién accede a cada función y documento", "La interfaz del chatbot con IA integrado al portal", "Soporte de módulos en producción"] },
      { cargo: "Trainee / Junior", fechas: "Abril 2024 a septiembre 2025", puntos: ["Componentes e interfaces en React", "Integración con las APIs", "Corrección de errores y mejoras"] },
    ],
  },
  trabajo: {
    titulo: "Cómo trabajo",
    puntos: [
      { titulo: "Primero entiendo el problema", texto: "Antes de abrir el editor quiero saber quién lo va a usar y qué tiene que resolver. Eso define qué queda afuera." },
      { titulo: "Las reglas importantes van en la base", texto: "Un permiso que solo existe en la pantalla no es un permiso. En Hay Cupo, si dos personas toman la última cama a la vez, la base deja entrar a una sola." },
      { titulo: "Pruebo lo que puede romperse", texto: "Playwright recorre la app como lo haría una persona y axe revisa la accesibilidad. En JiraKlone hay pruebas que intentan leer datos de otro equipo." },
      { titulo: "Me apoyo en IA, con criterio", texto: "Me ayuda a investigar, revisar y probar más rápido. Las decisiones son mías, y respondo por lo que publico." },
    ],
  },
  tecnologias: { titulo: "Con qué lo hago", usado: ["Usé", "en"] },
  sobre: {
    titulo: "Del otro lado del teclado",
    foto: "Santiago Cortiñas",
    parrafos: [
      "Soy de Buenos Aires. Programar me llamó la atención desde siempre, y en 2021 me puse con mis primeros tutoriales de HTML. No paré más.",
      "Juego seguido al fútbol y al pádel, y soy de Boca. Si no estoy en una cancha, probablemente esté con un teclado y un mouse: los videojuegos y el mundo de la PC me gustan tanto como programar.",
      "De ahí salió la cancha de esta página.",
    ],
  },
  estudios: {
    titulo: "Estudios",
    items: [
      { nombre: "Tecnicatura en Programación Informática", lugar: "Universidad Nacional de San Martín", fechas: "2023 a 2027, en curso" },
      { nombre: "Desarrollo Web y Diseño UX/UI", lugar: "Coderhouse", fechas: "2023" },
      { nombre: "Inglés B2", lugar: "Español nativo", fechas: "" },
    ],
  },
  contacto: { titulo: "Te toca sacar", texto: "Busco un puesto Frontend con React o Full Stack: remoto, híbrido o presencial en Buenos Aires. También escucho proyectos.", escribir: "Escribirme por WhatsApp" },
  detalle: { volver: "Todos los proyectos", problema: "El problema", decisiones: "Lo que decidí", hecho: "Hecho con", siguiente: "Siguiente proyecto" },
};

const en: typeof es = {
  titulo: "Santiago Cortiñas, Frontend and Full Stack developer",
  descripcion: "Semi-senior Frontend developer in Buenos Aires. React, Next.js, TypeScript and Node.js. See my products running.",
  saltar: "Skip to content",
  menu: { proyectos: "Projects", experiencia: "Experience", sobre: "About", contacto: "Contact" },
  tema: "Switch between light and dark mode",
  otroIdioma: { codigo: "es", nombre: "Español" },
  cv: "/cv/Santiago-Cortinas-CV-EN.pdf",
  bajarCv: "Download CV",
  portada: {
    rol: "Frontend and Full Stack developer",
    texto: "I spent two years building a company's internal portal with React. Now I also make my own products, from the database to the screen.",
    ver: "See projects",
  },
  juego: { frenar: "Stop the ball", sacar: "Serve", golpes: "Hits", ayuda: "Your mouse is the racket", ayudaTactil: "Tap the court to hit it" },
  proyectos: { titulo: "Projects", bajada: "Both are live. You can get in and use them.", probar: "Try the demo", detalle: "How I built it", codigo: "View code", vistas: "Views of" },
  experiencia: {
    titulo: "From trainee to semi-senior at the same company",
    empresa: "IT Patagonia",
    lugar: "Remote, April 2024 to April 2026",
    texto: "I worked on the internal portal: where people log their hours, request leave and store sensitive documents.",
    etapas: [
      { cargo: "Semi-senior", fechas: "October 2025 to April 2026", puntos: ["Timesheets, leave, news, invoices and the employee directory", "Hierarchical roles that decide who can reach each feature and document", "The interface of the AI chatbot built into the portal", "Support for modules in production"] },
      { cargo: "Trainee / Junior", fechas: "April 2024 to September 2025", puntos: ["React components and interfaces", "API integration", "Bug fixes and improvements"] },
    ],
  },
  trabajo: {
    titulo: "How I work",
    puntos: [
      { titulo: "I start with the problem", texto: "Before opening the editor I want to know who will use it and what it has to solve. That decides what stays out." },
      { titulo: "Important rules live in the database", texto: "A permission that only exists on screen isn't a permission. In Hay Cupo, if two people take the last bed at once, the database lets only one in." },
      { titulo: "I test what can break", texto: "Playwright walks through the app like a person would, and axe checks accessibility. JiraKlone has tests that try to read another team's data." },
      { titulo: "I lean on AI, with judgement", texto: "It helps me research, review and test faster. The decisions are mine, and I answer for what I ship." },
    ],
  },
  tecnologias: { titulo: "What I build with", usado: ["I used", "in"] },
  sobre: {
    titulo: "Behind the keyboard",
    foto: "Santiago Cortiñas",
    parrafos: [
      "I'm from Buenos Aires. Programming always caught my eye, and in 2021 I sat down with my first HTML tutorials. I haven't stopped since.",
      "I play football and padel regularly, and I support Boca Juniors. When I'm not on a court I'm probably at a keyboard and mouse: I enjoy video games and everything PC as much as programming.",
      "That's where the court on this page comes from.",
    ],
  },
  estudios: {
    titulo: "Education",
    items: [
      { nombre: "Associate degree in Computer Programming", lugar: "Universidad Nacional de San Martín", fechas: "2023 to 2027, in progress" },
      { nombre: "Web Development and UX/UI Design", lugar: "Coderhouse", fechas: "2023" },
      { nombre: "English B2", lugar: "Native Spanish", fechas: "" },
    ],
  },
  contacto: { titulo: "Your serve", texto: "I'm looking for a Frontend role with React, or Full Stack: remote, hybrid or on-site in Buenos Aires. I'm open to projects too.", escribir: "Message me on WhatsApp" },
  detalle: { volver: "All projects", problema: "The problem", decisiones: "What I decided", hecho: "Built with", siguiente: "Next project" },
};

export const textos: Record<Idioma, typeof es> = { es, en };

/** Dónde usé cada tecnología. Lo de los proyectos se completa solo desde contenido/proyectos.ts. */
export const tecnologias: Record<string, string[]> = {
  React: ["IT Patagonia"], JavaScript: ["IT Patagonia"], TypeScript: [], "Next.js": [], "Node.js": ["IT Patagonia", "Hay Cupo", "JiraKlone"],
  Express: [], PostgreSQL: [], Prisma: [], Supabase: [], Neon: [], Playwright: [], Docker: [], Vercel: ["JiraKlone"],
  Git: ["IT Patagonia", "Hay Cupo", "JiraKlone"], Figma: ["IT Patagonia"], Jira: ["IT Patagonia"], Postman: ["IT Patagonia"],
};
