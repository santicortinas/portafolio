import assert from "node:assert/strict";
import { test } from "node:test";
import { bordes, frenar, golpear, rebotar, VELOCIDAD } from "../lib/fisica.ts";

const pelota = (x: number, y: number, vx: number, vy: number) => ({ x, y, vx, vy, r: 10 });
const pared = { x: 100, y: 100, ancho: 50, alto: 50 };

test("rebota de frente y queda afuera", () => {
  const p = pelota(95, 125, 200, 0);
  assert.deepEqual(rebotar(p, pared), [-1, 0]);
  assert.equal(p.vx, -200);
  assert.equal(p.x, 90);
});
test("no toca si está lejos, y sale si quedó adentro", () => {
  assert.equal(rebotar(pelota(50, 50, 1, 1), pared), null);
  const p = pelota(104, 125, 200, 0);
  rebotar(p, pared);
  assert.equal(p.x, 90);
});
test("después de miles de cuadros sigue en la cancha y a velocidad normal", () => {
  const p = pelota(20, 20, 400, 0);
  for (let i = 0; i < 20000; i++) {
    p.x += p.vx / 60; p.y += p.vy / 60;
    rebotar(p, pared); bordes(p, 400, 300); frenar(p, 1 / 60);
    if (i % 400 === 0) golpear(p, 200, 200, 40, 5000);
    assert.ok(p.x >= 10 && p.x <= 390 && p.y >= 10 && p.y <= 290);
    assert.ok(Number.isFinite(p.vx + p.vy));
  }
  for (let i = 0; i < 600; i++) frenar(p, 1 / 60);
  assert.ok(Math.abs(Math.hypot(p.vx, p.vy) - VELOCIDAD) < 2);
});
