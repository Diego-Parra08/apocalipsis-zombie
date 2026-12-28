// Utilidades del generador de la ciudad: mallas cuantizadas, transformaciones, terreno
import fs from 'fs';
export type V3 = [number, number, number]; export type Q = [number, number, number, number];
export class Rnd { s: number; constructor(s: number) { this.s = s >>> 0; } n() { let t = (this.s += 0x6d2b79f5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; } r(a: number, b: number) { return a + (b - a) * this.n(); } i(a: number, b: number) { return Math.floor(this.r(a, b + 1)); } p<T>(a: T[]) { return a[Math.floor(this.n() * a.length)]; } c(p: number) { return this.n() < p; } }
export const hash = (a: number, b: number, c: number, s = 0) => { let h = Math.imul(a + 374761, 668265263) ^ Math.imul(b + 1274126, 2147483647) ^ Math.imul(c + 99991, 1103515245) ^ Math.imul(s + 7, 374761393); h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; h = Math.imul(h, 2654435761); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
export const qmul = (a: Q, b: Q): Q => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const qax = (x: number, y: number, z: number, a: number): Q => { const l = Math.hypot(x, y, z), s = Math.sin(a / 2) / l; return [x * s, y * s, z * s, Math.cos(a / 2)]; };
export const qrot = (q: Q, v: V3): V3 => { const [x, y, z, w] = q, tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]); return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx]; };
export class Xf { constructor(public p: V3 = [0, 0, 0], public q: Q = [0, 0, 0, 1]) { } a(v: V3): V3 { const r = qrot(this.q, v); return [r[0] + this.p[0], r[1] + this.p[1], r[2] + this.p[2]]; } mul(p: V3, q: Q = [0, 0, 0, 1]) { return new Xf(this.a(p), qmul(this.q, q)); } }
export const CAPAS: [string, number, number][] = JSON.parse(fs.readFileSync('public/t/capas.json', 'utf8'));
export const hex = (h: number): V3 => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
export class Mesh {
  buf = new ArrayBuffer(20 * 4096); dv = new DataView(this.buf); nv = 0; idx: number[] = [];
  constructor(public ox: number, public oz: number) { }
  v(p: V3, n: V3, u: number, w: number, layer: number, tint: V3, al: number) {
    if ((this.nv + 1) * 20 > this.buf.byteLength) { const b = new ArrayBuffer(this.buf.byteLength * 2); new Uint8Array(b).set(new Uint8Array(this.buf)); this.buf = b; this.dv = new DataView(b); }
    const o = this.nv * 20, d = this.dv, cl = (x: number, a: number) => Math.max(-a, Math.min(a, Math.round(x)));
    d.setInt16(o, cl((p[0] - this.ox) * 128, 32767), true); d.setInt16(o + 2, cl(p[1] * 128, 32767), true); d.setInt16(o + 4, cl((p[2] - this.oz) * 128, 32767), true); d.setInt16(o + 6, layer, true);
    d.setInt8(o + 8, cl(n[0] * 127, 127)); d.setInt8(o + 9, cl(n[1] * 127, 127)); d.setInt8(o + 10, cl(n[2] * 127, 127)); d.setInt8(o + 11, 0);
    d.setInt16(o + 12, cl(u * 512, 32767), true); d.setInt16(o + 14, cl(w * 512, 32767), true);
    for (let i = 0; i < 3; i++) d.setUint8(o + 16 + i, Math.max(0, Math.min(255, Math.round(tint[i])))); d.setUint8(o + 19, Math.max(0, Math.min(255, Math.round(al * 255)))); return this.nv++;
  }
  quad(a: V3, b: V3, c: V3, e: V3, n: V3, uv: number[], layer: number, tint: V3, al = 1) { const i = this.v(a, n, uv[0], uv[1], layer, tint, al); this.v(b, n, uv[2], uv[3], layer, tint, al); this.v(c, n, uv[4], uv[5], layer, tint, al); this.v(e, n, uv[6], uv[7], layer, tint, al); this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3); }
}
// caras: +x -x +y -y +z -z
const FN: V3[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const FC = [[[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]], [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]], [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]]];
export function box(m: Mesh, xf: Xf, c: V3, h: V3, layer: number, tint: V3, skip = 0, al = 1, uo = 0) {
  const t = 1 / (CAPAS[layer] ?? CAPAS[22])[1];
  for (let f = 0; f < 6; f++) {
    if (skip & (1 << f)) continue; const n = qrot(xf.q, FN[f]), P: V3[] = [], uv: number[] = []; const bu = Math.floor((f < 2 ? c[2] : c[0]) * t), bv = Math.floor((f === 2 || f === 3 ? c[2] : c[1]) * t);
    for (const k of FC[f]) { const l: V3 = [c[0] + k[0] * h[0], c[1] + k[1] * h[1], c[2] + k[2] * h[2]]; P.push(xf.a(l)); const u = f < 2 ? (f === 0 ? -l[2] : l[2]) : f === 5 ? -l[0] : l[0], w = f === 2 || f === 3 ? l[2] : -l[1]; uv.push(u * t + uo - (f === 0 || f === 5 ? -bu : bu), w * t - (f === 2 || f === 3 ? bv : -bv)); }
    m.quad(P[0], P[1], P[2], P[3], n, uv, layer, tint, al);
  }
}
// ---- ruido
const lat = (x: number, z: number, s: number) => hash(x, z, s, 3);
export function noise(x: number, z: number, s = 0) { const i = Math.floor(x), j = Math.floor(z); let a = x - i, b = z - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); return (lat(i, j, s) * (1 - a) + lat(i + 1, j, s) * a) * (1 - b) + (lat(i, j + 1, s) * (1 - a) + lat(i + 1, j + 1, s) * a) * b; }
export function fbm(x: number, z: number, s = 0, o = 4) { let r = 0, a = 0.5, t = 0; for (let k = 0; k < o; k++) { r += a * noise(x * 2 ** k, z * 2 ** k, s + k); t += a; a *= 0.5; } return r / t; }
export const sm = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const S = 800, Hf = 400, HN = 801;
export class Terrain {
  h = new Float32Array(HN * HN); holes = new Uint8Array(S * S / 8); gm = new Uint8Array(S * S * 4); // R acera/solar G arena B hierba A escombro
  lock = new Uint8Array(HN * HN);
  at(x: number, z: number) { const fx = Math.max(0, Math.min(HN - 1.001, x + Hf)), fz = Math.max(0, Math.min(HN - 1.001, z + Hf)), i = fx | 0, j = fz | 0, a = fx - i, b = fz - j, k = j * HN + i, h = this.h; const h10 = h[k + 1], h01 = h[k + HN]; if (a + b <= 1) return h[k] + a * (h10 - h[k]) + b * (h01 - h[k]); const h11 = h[k + HN + 1]; return h11 + (1 - a) * (h01 - h11) + (1 - b) * (h10 - h11); }
  isHole(x: number, z: number) { const i = Math.floor(x + Hf), j = Math.floor(z + Hf); if (i < 0 || j < 0 || i >= S || j >= S) return 0; const k = j * S + i; return (this.holes[k >> 3] >> (k & 7)) & 1; }
  hole(x0: number, z0: number, x1: number, z1: number) { for (let j = Math.floor(z0 + Hf); j < z1 + Hf; j++) for (let i = Math.floor(x0 + Hf); i < x1 + Hf; i++) { const k = j * S + i; this.holes[k >> 3] |= 1 << (k & 7); } }
  each(x0: number, z0: number, x1: number, z1: number, f: (x: number, z: number, k: number) => void) { for (let j = Math.max(0, Math.ceil(z0 + Hf)); j <= Math.min(HN - 1, z1 + Hf); j++) for (let i = Math.max(0, Math.ceil(x0 + Hf)); i <= Math.min(HN - 1, x1 + Hf); i++) f(i - Hf, j - Hf, j * HN + i); }
  flat(x: number, z: number, hw: number, hd: number, ry: number, y: number, fall = 3) { const c = Math.cos(ry), s = Math.sin(ry), R = Math.hypot(hw, hd) + fall + 1; this.each(x - R, z - R, x + R, z + R, (px, pz, k) => { const dx = px - x, dz = pz - z, u = Math.abs(dx * c - dz * s) - hw, v = Math.abs(dx * s + dz * c) - hd, d = Math.max(u, v); if (d < fall) { const t = 1 - sm(0.8, fall, d); this.h[k] += (y - this.h[k]) * t; if (d < 0.8) this.lock[k] = 1; } }); }
  mound(x: number, z: number, r: number, h: number, seed = 1, g = 1) { this.each(x - r, z - r, x + r, z + r, (px, pz, k) => { const d = Math.hypot(px - x, pz - z) / r; if (d < 1 && !this.lock[k]) { const e = (1 - d * d) ** 1.5 * (0.55 + 0.9 * fbm(px * 0.16, pz * 0.16, seed)); this.h[k] += h * e; if (g) this.paint(px, pz, 3, 255 * Math.min(1, e * 1.8)); } }); }
  paint(x: number, z: number, ch: number, v: number) { const i = Math.floor(x + Hf), j = Math.floor(z + Hf); if (i < 0 || j < 0 || i >= S || j >= S) return; const k = (j * S + i) * 4 + ch; this.gm[k] = Math.max(this.gm[k], Math.min(255, v)); }
}
