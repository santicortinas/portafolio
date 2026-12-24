import type { StaticImageData } from "next/image";
import type { Idioma } from "./textos";
import hcAlumna from "@/public/proyectos/hc-alumna.webp";
import hcDuena from "@/public/proyectos/hc-duena.webp";
import hcProfe from "@/public/proyectos/hc-profe.webp";
import hcPublica from "@/public/proyectos/hc-publica.webp";
import jkOscuro from "@/public/proyectos/jk-oscuro.webp";
import jkResumen from "@/public/proyectos/jk-resumen.webp";
import jkTablero from "@/public/proyectos/jk-tablero.webp";
import jkTarea from "@/public/proyectos/jk-tarea.webp";

type Texto = Record<Idioma, string>;
export type Vista = { imagen: StaticImageData; nombre: Texto; alt: Texto; /** Qué parte se ve en el celular, de izquierda a derecha. */ foco?: string };
export type Proyecto = {
  slug: string;
  nombre: string;
  demo: string;
  codigo: string;
  stack: string[];
  titular: Texto;
  resumen: Texto;
  problema: Texto;
  aviso: Texto;
  vistas: Vista[];
  decisiones: { titulo: Texto; texto: Texto }[];
};

// Para sumar un producto: agregar una entrada acá y sus capturas en public/proyectos.
export const proyectos: Proyecto[] = [
  {
    slug: "hay-cupo",
    nombre: "Hay Cupo",
    demo: "https://hay-cupo-demo.vercel.app/ingresar",
    codigo: "https://github.com/santicortinas/hay-cupo",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Neon", "Better Auth", "Playwright", "Vercel"],
    titular: {
      es: "Qué camas quedan libres en un estudio de reformer, y quién puede ocuparlas.",
      en: "Which beds are free at a reformer studio, and who can take them.",
    },
    resumen: {
      es: "Una app para la dueña, las profes y las alumnas, más la página pública del estudio. En la demo entrás con un botón y probás cada vista.",
      en: "One app for the owner, the teachers and the students, plus the studio's public page. In the demo you get in with one click and can try every view.",
    },
    problema: {
      es: "En un estudio de reformer hay pocas camas y cada alumna tiene la suya en un horario fijo. Cuando una avisa que falta, esa cama se libera y ella puede recuperar la clase. Hacerlo a mano obliga a cruzar horarios, faltas, vencimientos, pagos y lugares libres.",
      en: "A reformer studio has few beds, and each student has her own at a fixed time. When someone cancels in time, that bed opens up and she can make up the class later. Doing it by hand means cross-checking schedules, absences, expiry dates, payments and free spots.",
    },
    aviso: {
      es: "Proyecto propio. El estudio y las alumnas de la demo son inventados.",
      en: "My own project. The studio and the students in the demo are made up. The app is in Spanish.",
    },
    vistas: [
      { imagen: hcDuena, nombre: { es: "Dueña", en: "Owner" }, alt: { es: "Pantalla Hoy de la dueña: la próxima clase con seis camas, una libre, y lo que hay para resolver", en: "The owner's Today screen: the next class with six beds, one free, and what needs attention" } },
      { imagen: hcAlumna, nombre: { es: "Alumna", en: "Student" }, alt: { es: "Celular de una alumna: su próxima clase, su mes y una clase para recuperar", en: "A student's phone: her next class, her month and one class to make up" } },
      { imagen: hcProfe, nombre: { es: "Profe", en: "Teacher" }, alt: { es: "La semana de una profe con sus clases", en: "A teacher's week with her classes" } },
      { imagen: hcPublica, foco: "20%", nombre: { es: "Sitio público", en: "Public site" }, alt: { es: "Página pública del estudio con su foto y el botón de WhatsApp", en: "The studio's public page with its photo and a WhatsApp button" } },
    ],
    decisiones: [
      {
        titulo: { es: "Dos personas, una sola cama", en: "Two people, one bed" },
        texto: { es: "Si dos personas toman el último lugar al mismo tiempo, entra una sola. La regla vive en la base de datos y hay una prueba que lo intenta.", en: "If two people grab the last spot at the same moment, only one gets it. The rule lives in the database, and a test tries to break it." },
      },
      {
        titulo: { es: "Los permisos no dependen de la pantalla", en: "Permissions don't depend on the screen" },
        texto: { es: "La profe no ve pagos, precios ni teléfonos, y un estudio no ve a otro. PostgreSQL filtra cada fila según quién pregunta, así que saltearse la app no sirve de nada.", en: "Teachers can't see payments, prices or phone numbers, and one studio never sees another. PostgreSQL filters every row by who is asking, so bypassing the app gets you nothing." },
      },
      {
        titulo: { es: "La app propone, la dueña decide", en: "The app suggests, the owner decides" },
        texto: { es: "Si a una alumna se le vence una clase, busca dónde puede venir y deja escrito el mensaje de WhatsApp. No manda nada sola.", en: "When a student's class is about to expire, it finds where she could fit and drafts the WhatsApp message. It never sends anything by itself." },
      },
      {
        titulo: { es: "Una demo abierta que no se rompe", en: "An open demo that doesn't break" },
        texto: { es: "Cualquiera entra y toca todo lo cotidiano. La primera visita de cada día la encuentra como nueva.", en: "Anyone can get in and use the everyday features. The first visit of each day finds it as good as new." },
      },
    ],
  },
  {
    slug: "jiraklone",
    nombre: "JiraKlone",
    demo: "https://jiraklone.vercel.app",
    codigo: "https://github.com/santicortinas/jiraklone",
    stack: ["Next.js", "React", "TypeScript", "Express", "PostgreSQL", "Prisma", "Supabase", "Playwright", "Docker"],
    titular: {
      es: "Un gestor de proyectos al estilo Jira, hecho de punta a punta.",
      en: "A Jira-style project manager, built end to end.",
    },
    resumen: {
      es: "Equipos con roles, tablero Kanban, comentarios, vencimientos y actividad. Lo uso para organizar mis propios proyectos.",
      en: "Teams with roles, a Kanban board, comments, due dates and activity. I use it to organise my own projects.",
    },
    problema: {
      es: "Quería ordenar las tareas de varios proyectos sin depender de un servicio externo, y resolver en serio lo que toda app de equipo necesita: ingreso, permisos por rol, datos que no se mezclan y pruebas.",
      en: "I wanted to organise tasks across several projects without relying on an outside service, and to properly solve what every team app needs: sign-in, role permissions, data that never mixes and tests.",
    },
    aviso: {
      es: "Las capturas usan datos de ejemplo. Para probarlo hay que crear una cuenta, y la primera carga puede tardar unos 30 segundos.",
      en: "Screenshots use sample data. You need to create an account to try it, and the first load can take about 30 seconds. The app is in Spanish.",
    },
    vistas: [
      { imagen: jkTablero, foco: "39%", nombre: { es: "Tablero", en: "Board" }, alt: { es: "Tablero Kanban con cuatro columnas y tareas con etiquetas, prioridad y responsable", en: "Kanban board with four columns and tasks with labels, priority and assignee" } },
      { imagen: jkTarea, foco: "94%", nombre: { es: "Tarea", en: "Task" }, alt: { es: "Detalle de una tarea con descripción, comentarios y vencimiento", en: "Task detail with description, comments and due date" } },
      { imagen: jkResumen, foco: "39%", nombre: { es: "Resumen", en: "Summary" }, alt: { es: "Resumen del equipo: avance por proyecto, vencimientos y actividad", en: "Team summary: progress by project, due dates and activity" } },
      { imagen: jkOscuro, foco: "39%", nombre: { es: "Modo oscuro", en: "Dark mode" }, alt: { es: "El mismo tablero en modo oscuro", en: "The same board in dark mode" } },
    ],
    decisiones: [
      {
        titulo: { es: "Un tablero que no exige mouse", en: "A board that doesn't need a mouse" },
        texto: { es: "Las tarjetas se arrastran, y también se mueven con teclado o desde una pantalla táctil. Cada movimiento se anuncia al lector de pantalla.", en: "Cards can be dragged, and also moved by keyboard or touch. Every move is announced to screen readers." },
      },
      {
        titulo: { es: "Responde al instante, y se corrige", en: "Instant, and it corrects itself" },
        texto: { es: "La tarjeta se mueve antes de que conteste el servidor. Si algo falla, vuelve a su lugar y explica por qué.", en: "A card moves before the server answers. If something fails, it goes back and says why." },
      },
      {
        titulo: { es: "Cada equipo, en su lugar", en: "Every team in its own space" },
        texto: { es: "La API revisa en cada pedido el rol y el equipo de quien pregunta. Hay pruebas que intentan leer datos de otro equipo.", en: "The API checks the role and team behind every request. Tests actively try to read another team's data." },
      },
      {
        titulo: { es: "Contraste revisado por pruebas", en: "Contrast checked by tests" },
        texto: { es: "Los colores cumplen WCAG 2.2 AA y una prueba automática avisa si un cambio lo rompe.", en: "Colours meet WCAG 2.2 AA, and an automated test flags any change that breaks it." },
      },
    ],
  },
];
