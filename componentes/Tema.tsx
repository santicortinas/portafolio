"use client";

export function Tema({ nombre }: { nombre: string }) {
  function cambiar() {
    const raiz = document.documentElement;
    const oscuro = raiz.dataset.tema ? raiz.dataset.tema === "oscuro" : matchMedia("(prefers-color-scheme: dark)").matches;
    const poner = () => {
      raiz.dataset.tema = oscuro ? "claro" : "oscuro";
      try { localStorage.setItem("tema", raiz.dataset.tema); } catch { /* sin almacenamiento, vale para esta visita */ }
    };
    if (document.startViewTransition) document.startViewTransition(poner); else poner();
  }
  return (
    <button type="button" className="icono" onClick={cambiar} aria-label={nombre} title={nombre}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" /></svg>
    </button>
  );
}
