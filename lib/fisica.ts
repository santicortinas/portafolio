export type Pelota = { x: number; y: number; vx: number; vy: number; r: number };
export type Pared = { x: number; y: number; ancho: number; alto: number };

export const VELOCIDAD = 430;
const MAXIMA = 1150;

/** Rebota contra un rectángulo. Devuelve la normal del golpe, o null si no lo tocó. */
export function rebotar(p: Pelota, w: Pared): [number, number] | null {
  const cx = Math.max(w.x, Math.min(p.x, w.x + w.ancho));
  const cy = Math.max(w.y, Math.min(p.y, w.y + w.alto));
  let nx = p.x - cx, ny = p.y - cy;
  const d = Math.hypot(nx, ny);
  if (d >= p.r) return null;
  if (d > 0) {
    nx /= d; ny /= d;
    p.x = cx + nx * p.r; p.y = cy + ny * p.r;
  } else {
    // El centro quedó adentro: sale por el lado más cercano.
    const lados = [p.x - w.x, w.x + w.ancho - p.x, p.y - w.y, w.y + w.alto - p.y];
    const i = lados.indexOf(Math.min(...lados));
    [nx, ny] = [[-1, 0], [1, 0], [0, -1], [0, 1]][i] as [number, number];
    p.x += nx * (lados[i] + p.r); p.y += ny * (lados[i] + p.r);
  }
  const haciaAdentro = p.vx * nx + p.vy * ny;
  if (haciaAdentro >= 0) return null;
  p.vx -= 2 * haciaAdentro * nx; p.vy -= 2 * haciaAdentro * ny;
  return [nx, ny];
}

/** Mantiene la pelota dentro de la cancha. */
export function bordes(p: Pelota, ancho: number, alto: number) {
  if (p.x < p.r) { p.x = p.r; p.vx = Math.abs(p.vx); }
  if (p.x > ancho - p.r) { p.x = ancho - p.r; p.vx = -Math.abs(p.vx); }
  if (p.y < p.r) { p.y = p.r; p.vy = Math.abs(p.vy); }
  if (p.y > alto - p.r) { p.y = alto - p.r; p.vy = -Math.abs(p.vy); }
}

/** Vuelve de a poco a la velocidad normal y evita que quede yendo y viniendo en línea recta. */
export function frenar(p: Pelota, dt: number) {
  const v = Math.hypot(p.vx, p.vy) || 1;
  const nueva = v + (VELOCIDAD - v) * Math.min(1, dt * 0.9);
  let ux = p.vx / v, uy = p.vy / v;
  if (Math.abs(ux) < 0.22) ux = 0.22 * (Math.sign(ux) || 1);
  if (Math.abs(uy) < 0.22) uy = 0.22 * (Math.sign(uy) || 1);
  const n = Math.hypot(ux, uy);
  p.vx = (ux / n) * nueva; p.vy = (uy / n) * nueva;
}

/** Golpe de la paleta: sale en la dirección del impacto, más rápido si la mano venía rápido. */
export function golpear(p: Pelota, x: number, y: number, radio: number, mano: number): boolean {
  const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy);
  if (d >= radio + p.r) return false;
  const nx = d ? dx / d : 0, ny = d ? dy / d : -1;
  const v = Math.min(MAXIMA, 700 + mano * 0.25);
  p.x = x + nx * (radio + p.r); p.y = y + ny * (radio + p.r);
  p.vx = nx * v; p.vy = ny * v;
  return true;
}
