// Pasar por encima de obstaculos bajos y trepar a los que llegan al pecho
import type { ColWorld } from './col'; type V3 = [number, number, number];
export interface Salto { k: 'pasa' | 'trepa'; a: V3; b: V3; borde: V3; h: number; T: number; t: number; dx: number; dz: number; cr: boolean; v: number }
const O = { ground: false, mat: 0, ny: 1, wall: false };
/** Cabe una persona de esa altura ahi sin tocar nada? */
const cabe = (C: ColWorld, x: number, y: number, z: number, h: number) => { const q: V3 = [x, y, z]; C.resolve(q, [0, 0, 0], .27, h, O); return Math.hypot(q[0] - x, q[2] - z) < .07 && Math.abs(q[1] - y) < .22; };
/** Mira hacia (dx,dz) y dice si hay algo que se pueda saltar o trepar. alto: altura maxima; aire: ya va por el aire */
export function buscaSalto(C: ColWorld, p: V3, dx: number, dz: number, vel: number, alto: number, aire = false): Salto | null {
  const alc = .3 + .55 + Math.min(.75, vel * .13); let t0 = 1e9, nx = 0, nz = 0; for (const y of [.5, .8, 1.1, 1.45]) { const h = C.ray(p[0], p[1] + y, p[2], dx, 0, dz, alc); if (h && h.t < t0 && Math.abs(h.ny) < .75) { t0 = h.t; nx = h.nx; nz = h.nz; } } if (t0 > alc) return null;
  const l = Math.hypot(nx, nz); if (l > .2) { nx /= -l; nz /= -l; const c = nx * dx + nz * dz; if (c < .35) return null; const r = mira(C, p, dx, dz, t0, vel, alto, aire); if (r || c > .985) return r; return mira(C, p, nx, nz, t0 * c, vel, alto, aire); } return mira(C, p, dx, dz, t0, vel, alto, aire);
}
function mira(C: ColWorld, p: V3, dx: number, dz: number, t0: number, vel: number, alto: number, aire: boolean): Salto | null {
  // borde de arriba
  let top = -1e9; for (let y = .6; y <= alto + .12; y += .12) { if (C.ray(p[0], p[1] + y, p[2], dx, 0, dz, t0 + .42)) continue; const g = C.down(p[0] + dx * (t0 + .16), p[1] + y, p[2] + dz * (t0 + .16), y + .4); if (g > p[1] + .38) { top = g; break; } } const h = top - p[1]; if (h < (aire ? .1 : .42) || h > alto) return null; const at = (s: number): [number, number] => [p[0] + dx * s, p[2] + dz * s];
  if (h > 1.2) { const r = C.ray(p[0], p[1] + 1.5, p[2], 0, 1, 0, h - .7); if (r) return null; }
  // grosor: donde acaba por el otro lado
  let fin = -1, caida = 0; for (let s = t0 + .24; s < t0 + 1.95; s += .12) { const [x, z] = at(s); const g = C.down(x, top + .4, z, 9); if (g > top + .3) break; if (g < top - .34) { fin = s; caida = top - g; break; } }
  const [bx, bz] = at(t0 + .1), base = { a: [...p] as V3, borde: [bx, top, bz] as V3, h, t: 0, dx, dz };
  if (fin > 0 && fin - t0 < 1.75 && h < 1.75 && caida < 3.4) { const [x, z] = at(fin + .36), [mx, mz] = at((t0 + fin) / 2), g = C.down(x, top + .3, z, 9), y = Math.max(g + .02, top - .75); if (cabe(C, x, y, z, 1.76) && cabe(C, mx, top + .03, mz, .95)) return { ...base, k: 'pasa', b: [x, y, z], T: .5 + .1 * h + .16 * (fin - t0), cr: false, v: Math.max(2.6, Math.min(vel, 5.5)) }; }
  for (const s of [t0 + .42, t0 + .3]) { const [x, z] = at(s), g = C.down(x, top + .5, z, 1); if (Math.abs(g - top) > .3) continue; for (const c of [1.76, 1.12]) if (cabe(C, x, g + .02, z, c)) return { ...base, k: 'trepa', b: [x, g + .02, z], T: .42 + .34 * h, cr: c < 1.5, v: Math.min(vel, 2.2) }; }
  return null;
}
const su = (k: number) => k * k * (3 - 2 * k);
/** Posicion de los pies durante el movimiento */
export function paso(s: Salto, k: number, p: V3) {
  if (s.k === 'pasa') { const c = su(Math.min(1, k)) * .35 + k * .65, cima = s.borde[1] - Math.min(.34, s.h * .24); p[0] = s.a[0] + (s.b[0] - s.a[0]) * c; p[2] = s.a[2] + (s.b[2] - s.a[2]) * c; const m = .5; p[1] = k < m ? s.a[1] + (cima - s.a[1]) * Math.sin(k / m * Math.PI / 2) : cima + (s.b[1] - cima) * (1 - Math.cos((k - m) / (1 - m) * Math.PI / 2)); return; }
  const m = .62, w = Math.max(0, Math.hypot(s.borde[0] - s.a[0], s.borde[2] - s.a[2]) - .42); if (k < m) { const q = su(k / m); p[0] = s.a[0] + s.dx * w * q; p[2] = s.a[2] + s.dz * w * q; p[1] = s.a[1] + (s.borde[1] - .42 - s.a[1]) * q; } else { const q = su((k - m) / (1 - m)), x = s.a[0] + s.dx * w, z = s.a[2] + s.dz * w, y = s.borde[1] - .42; p[0] = x + (s.b[0] - x) * q; p[2] = z + (s.b[2] - z) * q; p[1] = y + (s.b[1] - y) * Math.sin(q * Math.PI / 2); }
}
