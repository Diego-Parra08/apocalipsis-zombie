// Terreno de la isla: costa, playas, monte, rio, acantilados y caminos
import { fbm, noise, sm, HN, V3 } from './lib'; import { TR } from './gen'; import { rio, RIO, MONTE, CUEVA, POBLADO, AVION, ESTACION } from '../../src/shared/isla';
const { hypot, max, min, abs, sin, cos, PI, sqrt } = Math; const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const el = (x: number, z: number, cx: number, cz: number, rx: number, rz: number) => (1 - hypot((x - cx) / rx, (z - cz) / rz)) * min(rx, rz); const smax = (a: number, b: number, k: number) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * .25; };
/** Metros tierra adentro desde la linea de costa (negativo en el mar) */
export const tierra = (x: number, z: number) => { let d = smax(smax(el(x, z, -48, 258, 300, 104), el(x, z, 262, 20, 100, 296), 50), el(x, z, 40, -252, 316, 122), 50); d += (fbm(x * .013 + 7, z * .013, 5, 3) - .5) * 34 + (noise(x * .06, z * .06, 9) - .5) * 5; /* la bahia, siempre abierta al oeste */ d -= 46 * sm(1, .55, hypot((x + 60) / 215, (z - 12) / 92)); return d; };
/** Acantilado: 0 playa, 1 pared. Toda la costa norte y un trozo del este */
export const acan = (x: number, z: number) => max(sm(-318, -350, z + 14 * noise(x * .03, 3, 4)), sm(322, 344, x + 18 * noise(z * .02, 8, 6)) * sm(-150, -60, z) * sm(150, 60, z), sm(-236, -268, x) * sm(-170, -215, z));
export const caminos: { p: V3[]; w: number }[] = [];
export function terreno() { const H = TR.h;
  TR.each(-400, -400, 400, 400, (x, z, k) => { const d = tierra(x, z), A = acan(x, z), ba = sm(1.5, .8, hypot((x + 60) / 260, (z - 12) / 130)); let h: number; if (d < 0) h = max(mix(-10, -5.6, ba), -1.15 + d * mix(.085, .5, A)) - (1 - ba) * sm(0, 120, -d) * 1.5 + (noise(x * .11, z * .11, 2) - .5) * .5 * sm(0, 20, -d); else { const pl = -1.15 + min(d, 26) * .118 + max(0, d - 26) * .05; h = mix(pl, 3 + sm(0, 9, d) * 15 + (fbm(x * .05, z * .05, 3, 3) - .5) * 9, A); h += sm(18, 90, d) * (fbm(x * .011, z * .011, 21, 4) - .28) * 17; h += (noise(x * .13, z * .13, 12) - .5) * .7 * sm(6, 30, d); }
    // el monte, con crestas
    const mx = x - MONTE[0], mz = z - MONTE[2], a = Math.atan2(mz, mx), r = hypot(mx * .86, mz * 1.08), cr = 1 + .16 * sin(a * 3 + 1.2) + .1 * sin(a * 7 + .4) + .06 * sin(a * 13); const m = Math.exp(-((r / (66 * cr)) ** 1.55)) * 60; h += m * (.86 + .3 * fbm(x * .03, z * .03, 31, 3)) * sm(-8, 14, d); H[k] = h; });
  // cima llana para la antena
  TR.flat(MONTE[0], MONTE[2], 8, 7, 0, MONTE[1], 14);
  // el rio: valle, orillas y cauce
  TR.each(50, -285, 270, 130, (x, z, k) => { const [d, y, w] = rio(x, z); const e = d - w; if (e > 40) return; let h = H[k]; const bed = y - 1.15 - .35 * noise(x * .2, z * .2, 4); const cas = z < -186 && x < 152; if (e < 2.2) h = mix(bed, y + .5, sm(-1.4, 2.2, e)); else { const lo = y + .5 + (e - 2.2) * .05, hi = y + 2.4 + (e - 2.2) * (cas ? 2.2 : .62); h = min(max(h, mix(lo, h, sm(2, 30, e))), hi); } H[k] = h; });
  // la charca, abierta detras de la cascada para entrar en la cueva
  TR.each(120, -205, 176, -166, (x, z, k) => { const d = hypot((x - 156) / 13, (z + 184) / 12); if (d < 1.25) H[k] = min(H[k], mix(8.1, 9.9, sm(.55, 1.25, d))); });
  // sitios llanos
  TR.flat(-250, 150, 40, 14.5, 0, .2, 7); TR.flat(-250, 177, 40, 15, 0, .2, 9); TR.flat(ESTACION.x, ESTACION.z, 24, 19, .3, TR.at(ESTACION.x, ESTACION.z), 9); TR.flat(AVION.x, AVION.z, 7, 26, AVION.a, TR.at(AVION.x, AVION.z), 9);
  // caminos: [x, z] o [x, z, y]
  const C = (w: number, ...q: number[][]) => { const P: V3[] = []; const at = (i: number) => q[max(0, min(q.length - 1, i))]; for (let i = 0; i < q.length - 1; i++) { const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], n = Math.ceil(hypot(c[0] - b[0], c[1] - b[1]) / 1.5); for (let j = 0; j < n; j++) { const t = j / n, cr = (u: number) => .5 * (2 * b[u] + (c[u] - a[u]) * t + (2 * a[u] - 5 * b[u] + 4 * c[u] - d[u]) * t * t + (3 * b[u] - a[u] - 3 * c[u] + d[u]) * t ** 3), x = cr(0), z = cr(1); P.push([x, b[2] !== undefined && c[2] !== undefined ? mix(b[2], c[2], t) : NaN, z]); } } const l = q[q.length - 1]; P.push([l[0], l[2] ?? NaN, l[1]]);
    let Y = P.map(p => Number.isNaN(p[1]) ? TR.at(p[0], p[2]) : p[1]); for (let s = 0; s < 30; s++) Y = Y.map((y, i) => i && i < Y.length - 1 ? (Y[i - 1] + y * 2 + Y[i + 1]) / 4 : y); /* nunca mas empinado de lo que se sube andando o en coche */ for (let s = 0; s < 400; s++) { let c = 0; for (let i = 1; i < Y.length; i++) { const l = hypot(P[i][0] - P[i - 1][0], P[i][2] - P[i - 1][2]) * .36, e = Y[i] - Y[i - 1]; if (abs(e) > l + .001) { const m = (abs(e) - l) * .5 * Math.sign(e); if (i > 1) Y[i - 1] += m; if (i < Y.length - 1) Y[i] -= m; c = 1; } } if (!c) break; } P.forEach((p, i) => p[1] = Y[i]);
    const best = new Map<number, [number, number]>(); for (const p of P) TR.each(p[0] - w - 11, p[2] - w - 11, p[0] + w + 11, p[2] + w + 11, (x, z, k) => { const d = hypot(x - p[0], z - p[2]), b = best.get(k); if (!b || d < b[0]) best.set(k, [d, p[1]]); }); for (const [k, [d, y]] of best) { const x = k % HN - 400, z = Math.floor(k / HN) - 400, [rd, , rw] = x > 80 ? rio(x, z) : [99, 0, 0]; const t = (1 - sm(w, w + (y > 14 ? 11 : 6.5), d)) * sm(-.5, 2.5, rd - rw); if (t > 0 && !TR.lock[k]) H[k] = mix(H[k], y + .06 * (noise(x * .5, z * .5, 3) - .5), t); if (d < w + .8) TR.paint(x, z, 3, 255 * (1 - sm(w * .55, w + .8, d)) * (.75 + .4 * noise(x * .3, z * .3, 5))); } caminos.push({ p: P, w }); };
  C(2.6, [-238, 192], [-226, 214], [-204, 238], [-190, 268], [-182, 298], [-176, 324]); // refugio - playa
  C(2.6, [-204, 238], [-160, 232], [-118, 222], [-70, 238], [-18, 252], [40, 246], [96, 232], [150, 228], [206, 218]); // por el sur
  C(2.4, [-182, 298], [-120, 306], [-52, 312], [20, 300], [70, 268], [96, 232]); // playa del sur
  C(2.4, [-118, 222], [-104, 194], [-98, 168], [-97, 156]); // al crucero
  C(2.6, [256, 196], [260, 168], [259, 140], [262, 104], [264, 58], [262, 14], [258, -24], [254, -58], [252, -96], [236, -132], [212, -158], [186, -186]); // por el este hasta la cascada
  C(2.4, [258, -24], [244, -40]); C(2.4, [212, -44], [190, -52], [168, -58], [152, -62]); // el puente y el poblado
  C(2.4, [168, -58], [174, -88], [164, -116], [138, -136], [104, -148], [64, -150], [26, -144], [-16, -152], [-60, -158], [-100, -164], [-138, -176], [-176, -198], [-206, -226]); // orilla norte
  C(2.2, [186, -186], [190, -212, 17], [178, -240, 25], [150, -262, 33], [118, -268, 40], [92, -282, 46], [58, -292, 52], [30, -280, 57], [30, -258, 61], [44, -244, 65], [60, -254, 66]); // al monte
  C(2.2, [252, -96], [238, -98], [226, -103]); C(2.2, [202, -112], [184, -116], [166, -117]); C(2.2, [150, -262, 33], [130, -246, 32.4], [116, -240, 31.8]); // a la laguna
  C(2.2, [70, 268], [120, 288], [180, 268], [220, 234]);
  // el monte tapa toda la cueva por encima, con paredes de roca
  { const n = CUEVA.length; TR.each(5, -215, 160, -128, (x, z, k) => { let b = 1e9, top = 0, fr = 0; for (let i = 0; i + 1 < n; i++) { const p = CUEVA[i], q = CUEVA[i + 1], dx = q[0] - p[0], dz = q[2] - p[2], l = hypot(dx, dz), t0 = i === 0 ? 3.5 / l : 0, t1 = i === n - 2 ? 1 - 3 / l : 1, u = ((x - p[0]) * dx + (z - p[2]) * dz) / (l * l), t = min(t1, max(t0, u)), m = (e: number) => p[e] + (q[e] - p[e]) * t, d = hypot(x - m(0), z - m(2)) - m(3); if (d < b) { b = d; top = m(1) + m(4) * 1.2 + 2.6 + (noise(x * .12, z * .12, 9) - .5) * 2.4; fr = +((i === 0 && u < t0) || (i === n - 2 && u > t1)); } } if (b < 11) { const h = top + (H[k] - top) * sm(2, fr ? 5 : 9.5, b + (noise(x * .2, z * .2, 31) - .5) * 1.4); if (h > H[k]) H[k] = h; } }); }
  // la cueva: el suelo de fuera llega a ras en las dos bocas
  for (const [q, dx, dz] of [[CUEVA[0], 5, 1], [CUEVA[CUEVA.length - 1], -2, 6]] as const) TR.flat(q[0] + dx, q[2] + dz, 4.5, 4.5, 0, q[1] - .05, 5);
  // pintar: arena, roca, selva
  TR.each(-399.5, -399.5, 399, 399, (x, z, k) => { const h = H[k], sl = hypot(H[min(H.length - 1, k + 1)] - H[max(0, k - 1)], H[min(H.length - 1, k + HN)] - H[max(0, k - HN)]) / 2, n = noise(x * .09, z * .09, 14), roca = max(sm(.62, 1.05, sl + (n - .5) * .35), sm(50, 64, h + n * 8) * .85); const are = sm(2.9 + n * 1.5, 1.3 + n * 1.2, h) * (1 - sm(.5, .9, sl)); TR.paint(x, z, 0, 255 * roca); TR.paint(x, z, 1, 255 * are * (1 - roca)); TR.paint(x, z, 2, 255 * (1 - are) * (1 - roca) * (1 - TR.gm[(Math.floor(z + 400) * 800 + Math.floor(x + 400)) * 4 + 3] / 255) * (.55 + .45 * sm(.25, .6, fbm(x * .04, z * .04, 8, 3)))); });
}
void PI; void cos; void sqrt; void POBLADO; void RIO;
