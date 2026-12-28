// Mundo de colisiones compartido por cliente y servidor: terreno por alturas + cajas orientadas en una rejilla
export type V3 = [number, number, number];
export const S = 800, H = 400, CELL = 8, GN = 104, G0 = -416;
export interface Hit { t: number; x: number; y: number; z: number; nx: number; ny: number; nz: number; box: number; mat: number; }
const F = 24; // floats por caja: centro3 mitad3 matriz9 aabb6 mat1 id1 libre1
/** Hueco abierto en una pared: centro, suelo y altura, normal horizontal y medio ancho */
export interface Hueco { x: number; z: number; y0: number; y1: number; nx: number; nz: number; hw: number }
/** Material de los muebles que se quitan solos al abrir un hueco en la pared donde estan */
export const MUEBLE = 41;
/** Material de las hojas de las puertas: no se pican, se abren */
export const PUERTA = 42;
export class ColWorld {
  ext: Float32Array[] = []; private orig: [number, Float32Array][] = []; private propio = false;
  /** Quita una caja del mundo (o la deja donde estaba si ya no esta) */
  quita(i: number) { if (this.d[i * F + 1] > -9000) this.anula(i); }
  /** Caja original aunque ya se haya quitado */
  original(i: number): Float32Array { return this.orig.find(o => o[0] === i)?.[1] ?? this.d.slice(i * F, i * F + F); }
  private anula(i: number) { if (!this.propio) { this.d = this.d.slice(); this.propio = true; } const o = i * F; this.orig.push([i, this.d.slice(o, o + F)]); this.d[o + 1] = -9999; for (let a = 0; a < 3; a++) { this.d[o + 15 + a] = 1e9; this.d[o + 18 + a] = -1e9; } }
  /** Las hojas de las puertas son cajas del mapa que se ponen y se quitan */
  nb = 0; puB = new Float32Array(0);
  puerta(i: number, on: boolean) { const o = (this.nb + i) * F; if (i * F >= this.puB.length || (this.d[o + 1] > -9000) === on) return; if (!this.propio) { this.d = this.d.slice(); this.propio = true; } if (on) this.d.set(this.puB.subarray(i * F, i * F + F), o); else { this.d[o + 1] = -9999; for (let a = 0; a < 3; a++) { this.d[o + 15 + a] = 1e9; this.d[o + 18 + a] = -1e9; } } }
  /** Deja la ciudad como estaba */
  restaura() { for (const [i, v] of this.orig.reverse()) this.d.set(v, i * F); this.orig = []; this.ext = []; }
  /** Comprueba si en ese punto se puede abrir un hueco. Devuelve el hueco o el motivo */
  prueba(x: number, y: number, z: number, nx: number, nz: number): Hueco | string { const l = Math.hypot(nx, nz); if (l < .7) return 'Eso no es una pared'; nx /= l; nz /= l; const h = this.ray(x + nx * .35, y, z + nz * .35, -nx, 0, -nz, .9, true); if (!h || h.box === -1 || Math.abs(h.ny) > .3) return 'Eso no es una pared'; const hx = h.x, hz = h.z, D = h.box >= 0 ? this.d : this.ext[-1e6 - h.box], o = h.box >= 0 ? h.box * F : 0; if (!D) return 'Eso no es una pared'; if (D[o + 21] === MUEBLE) return 'Hay un mueble delante: prueba al lado'; if (D[o + 21] === PUERTA) return 'Es una puerta: ábrela'; if (Math.abs(D[o + 10]) < .985) return 'Esta pared está demasiado inclinada'; const ax = Math.abs(D[o + 6] * nx + D[o + 8] * nz) > .7 ? 0 : 2, th = D[o + 3 + ax]; if (th > .3) return 'Es demasiado gruesa para un pico'; if (D[o + 4] < .3) return 'Eso no es una pared'; let ux = D[o + 6 + ax * 3], uz = D[o + 8 + ax * 3]; const s = ux * nx + uz * nz < 0 ? -1 : 1; ux *= s; uz *= s; const m = Math.hypot(ux, uz); ux /= m; uz /= m;
    const fy = this.down(hx + ux * .55, y + .25, hz + uz * .55, 3.6), qx = hx - ux * (th * 2 + .6), qz = hz - uz * (th * 2 + .6); if (fy < -1e8 || y - fy > 2.4) return 'Está demasiado alta'; const f2 = this.down(qx, fy + 1.3, qz, 2.9); if (f2 < -1e8 || Math.abs(f2 - fy) > 1.4) return 'Al otro lado no hay suelo'; let mac = false, otra = false; this.query(qx - .1, f2 + .6, qz - .1, qx + .1, f2 + 1.3, qz + .1, (B, i) => { if (B[i + 3] > .45 && B[i + 5] > .45 && B[i + 4] > .45) mac = true; else if (B[i + 4] > .9 && B[i + 21] !== MUEBLE && B[i + 21] !== PUERTA) otra = true; }); if (mac) return 'Detrás está macizo'; if (otra) return 'Detrás hay otra pared: prueba un poco al lado'; return { x: hx - ux * th, z: hz - uz * th, y0: Math.min(fy, f2), y1: Math.max(fy, f2) + 2.1, nx: ux, nz: uz, hw: .78 }; }
  /** Recorta las cajas de la pared alrededor del hueco */
  abre(H: Hueco) { const tx = -H.nz, tz = H.nx, R = Math.max(1, H.hw + .5), L: [Float32Array, number, number][] = []; const uso = (D: Float32Array, o: number, i: number) => { if (D[o + 21] === PUERTA) return; if (D[o + 21] === MUEBLE) { const an = (a: number, b: number) => Math.abs(D[o + 6] * a + D[o + 8] * b) * D[o + 3] + Math.abs(D[o + 12] * a + D[o + 14] * b) * D[o + 5], dx = D[o] - H.x, dz = D[o + 2] - H.z; if (i >= 0 && Math.abs(dx * tx + dz * tz) < H.hw + an(tx, tz) + .25 && Math.abs(dx * H.nx + dz * H.nz) < an(H.nx, H.nz) + .7) this.anula(i); return; } if (Math.abs(D[o + 10]) < .985 || D[o + 4] < .3) return; const ax = Math.abs(D[o + 6] * H.nx + D[o + 8] * H.nz) > .97 ? 0 : Math.abs(D[o + 12] * H.nx + D[o + 14] * H.nz) > .97 ? 2 : -1; if (ax < 0 || D[o + 3 + ax] > .32) return; if (Math.abs((D[o] - H.x) * H.nx + (D[o + 2] - H.z) * H.nz) > .5) return; L.push([D, o, i]); };
    const D0 = this.d; const a = this.ci(H.x - R), b = this.ci(H.x + R), c = this.ci(H.z - R), e = this.ci(H.z + R), vis = new Set<number>(); for (let z = c; z <= e; z++) for (let x = a; x <= b; x++) { const k = z * GN + x; for (let p = this.start[k]; p < this.start[k + 1]; p++) { const i = this.list[p]; if (vis.has(i)) continue; vis.add(i); const o = i * F; if (D0[o + 15] > H.x + R || D0[o + 18] < H.x - R || D0[o + 17] > H.z + R || D0[o + 20] < H.z - R || D0[o + 16] > H.y1 || D0[o + 19] < H.y0 + .05) continue; uso(D0, o, i); } } this.ext.forEach((q, i) => { if (q[15] > H.x + R || q[18] < H.x - R || q[17] > H.z + R || q[20] < H.z - R || q[16] > H.y1 || q[19] < H.y0 + .05) return; uso(q, 0, -1 - i); });
    const nuevas: Float32Array[] = [], fuera = new Set<Float32Array>(); for (const [D, o, i] of L) { const t = Math.abs(D[o + 6] * tx + D[o + 8] * tz) > .7 ? 0 : 2, sg = D[o + 6 + t * 3] * tx + D[o + 8 + t * 3] * tz > 0 ? 1 : -1, ct = (D[o] - H.x) * tx + (D[o + 2] - H.z) * tz, ht = D[o + 3 + t], cy = D[o + 1], hy = D[o + 4], t0 = ct - ht, t1 = ct + ht, y0 = cy - hy, y1 = cy + hy; if (t1 <= -H.hw || t0 >= H.hw) continue; const src = D.slice(o, o + F); const trozo = (a0: number, a1: number, b0: number, b1: number) => { if (a1 - a0 < .05 || b1 - b0 < .05) return; const n = src.slice(), dt = (a0 + a1) / 2 - ct, dy = (b0 + b1) / 2 - cy; n[0] += tx * dt; n[2] += tz * dt; n[1] += dy; n[3 + t] = (a1 - a0) / 2; n[4] = (b1 - b0) / 2; for (let q = 0; q < 3; q++) { const z = Math.abs(n[6 + q]) * n[3] + Math.abs(n[9 + q]) * n[4] + Math.abs(n[12 + q]) * n[5]; n[15 + q] = n[q] - z; n[18 + q] = n[q] + z; } nuevas.push(n); }; void sg; trozo(t0, -H.hw, y0, y1); trozo(H.hw, t1, y0, y1); const m0 = Math.max(t0, -H.hw), m1 = Math.min(t1, H.hw); trozo(m0, m1, H.y1, y1); trozo(m0, m1, y0, H.y0 - .02); if (i >= 0) this.anula(i); else fuera.add(D); } this.ext = this.ext.filter(q => !fuera.has(q)).concat(nuevas); }
  hm!: Float32Array; holes!: Uint8Array; hn = 0; n = 0; d = new Float32Array(0);
  start!: Uint32Array; list!: Uint32Array; stamp = new Uint32Array(0); st = 1;
  dyn = new Map<number, Float32Array>(); dynArr: Float32Array[] = [];
  static pack(c: V3, h: V3, q: number[], mat = 0, id = 0): Float32Array {
    const o = new Float32Array(F), [x, y, z, w] = q; o.set(c, 0); o.set(h, 3);
    const m = [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)];
    o.set(m, 6); // columnas: ejeX, ejeY, ejeZ
    for (let a = 0; a < 3; a++) { const e = Math.abs(m[a]) * h[0] + Math.abs(m[3 + a]) * h[1] + Math.abs(m[6 + a]) * h[2]; o[15 + a] = c[a] - e; o[18 + a] = c[a] + e; }
    o[21] = mat; o[22] = id; return o;
  }
  load(boxes: Float32Array, hm: Float32Array, hn: number, holes: Uint8Array, P: number[][] = []) { // boxes: 11 floats (c,h,q,mat)
    this.orig = []; this.ext = []; this.propio = false; this.dyn.clear(); this.dynArr = []; this.nb = boxes.length / 11; this.puB = new Float32Array(0); this.st = 1;
    if (P.length) { const nb = this.nb = boxes.length / 11, B = new Float32Array(boxes.length + P.length * 11); B.set(boxes); P.forEach((q, i) => { const w = q[6] ?? 1.35, h = q[7] ?? 2.3; B.set([q[0], q[1] + h / 2, q[2], w / 2, h / 2, .045, 0, Math.sin(q[3] / 2), 0, Math.cos(q[3] / 2), PUERTA], (nb + i) * 11); }); boxes = B; }
    this.hm = hm; this.hn = hn; this.holes = holes; const n = this.n = boxes.length / 11; this.d = new Float32Array(n * F);
    for (let i = 0; i < n; i++) { const b = boxes.subarray(i * 11, i * 11 + 11); this.d.set(ColWorld.pack([b[0], b[1], b[2]], [b[3], b[4], b[5]], [b[6], b[7], b[8], b[9]], b[10] % 100, i), i * F); this.d[i * F + 23] = Math.floor(b[10] / 100); }
    if (P.length) this.puB = this.d.slice(this.nb * F); const cnt = new Uint32Array(GN * GN + 1), D = this.d;
    const each = (i: number, f: (c: number) => void) => { const o = i * F, x0 = this.ci(D[o + 15]), x1 = this.ci(D[o + 18]), z0 = this.ci(D[o + 17]), z1 = this.ci(D[o + 20]); for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) f(z * GN + x); };
    for (let i = 0; i < n; i++) each(i, c => cnt[c + 1]++);
    for (let i = 0; i < GN * GN; i++) cnt[i + 1] += cnt[i];
    this.start = cnt; this.list = new Uint32Array(cnt[GN * GN]); const fill = cnt.slice(); for (let i = 0; i < n; i++) each(i, c => { this.list[fill[c]++] = i; });
    this.stamp = new Uint32Array(n);
  }
  ci(v: number) { const c = Math.floor((v - G0) / CELL); return c < 0 ? 0 : c >= GN ? GN - 1 : c; }
  setDyn(id: number, b: Float32Array | null) { if (b) { b[22] = id; this.dyn.set(id, b); } else this.dyn.delete(id); this.dynArr = [...this.dyn.values()]; }
  hole(x: number, z: number) { const i = Math.floor(x + H), j = Math.floor(z + H); return i < 0 || j < 0 || i >= S || j >= S ? 0 : (this.holes[(j * S + i) >> 3] >> ((j * S + i) & 7)) & 1; }
  height(x: number, z: number) {
    const s = (this.hn - 1) / S; let fx = (x + H) * s, fz = (z + H) * s; const m = this.hn - 1.001; fx = fx < 0 ? 0 : fx > m ? m : fx; fz = fz < 0 ? 0 : fz > m ? m : fz;
    const i = fx | 0, j = fz | 0, a = fx - i, b = fz - j, k = j * this.hn + i, h = this.hm;
    const h10 = h[k + 1], h01 = h[k + this.hn]; if (a + b <= 1) return h[k] + a * (h10 - h[k]) + b * (h01 - h[k]); const h11 = h[k + this.hn + 1]; return h11 + (1 - a) * (h01 - h11) + (1 - b) * (h10 - h11); // los mismos triangulos que se dibujan
  }
  /** Recorre las cajas cuyo AABB toca la zona */
  query(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, f: (D: Float32Array, o: number) => boolean | void) {
    const D = this.d; if (++this.st > 4e9) { this.stamp.fill(0); this.st = 1; }
    const a = this.ci(x0), b = this.ci(x1), c = this.ci(z0), e = this.ci(z1);
    for (let z = c; z <= e; z++) for (let x = a; x <= b; x++) { const k = z * GN + x; for (let p = this.start[k], pe = this.start[k + 1]; p < pe; p++) { const i = this.list[p]; if (this.stamp[i] === this.st) continue; this.stamp[i] = this.st; const o = i * F; if (D[o + 15] > x1 || D[o + 18] < x0 || D[o + 16] > y1 || D[o + 19] < y0 || D[o + 17] > z1 || D[o + 20] < z0) continue; if (f(D, o)) return; } }
    for (const q of this.ext) { if (q[15] > x1 || q[18] < x0 || q[16] > y1 || q[19] < y0 || q[17] > z1 || q[20] < z0) continue; if (f(q, 0)) return; }
    for (const q of this.dynArr) { if (q[15] > x1 || q[18] < x0 || q[16] > y1 || q[19] < y0 || q[17] > z1 || q[20] < z0) continue; if (f(q, 0)) return; }
  }
  private pc = [0, 0, 0, 0, 0, 0]; // punto empujado y normal
  push(p: number[], r: number, D: Float32Array, o: number): number {
    const dx = p[0] - D[o], dy = p[1] - D[o + 1], dz = p[2] - D[o + 2];
    const lx = dx * D[o + 6] + dy * D[o + 7] + dz * D[o + 8], ly = dx * D[o + 9] + dy * D[o + 10] + dz * D[o + 11], lz = dx * D[o + 12] + dy * D[o + 13] + dz * D[o + 14];
    const hx = D[o + 3], hy = D[o + 4], hz = D[o + 5];
    const cx = lx < -hx ? -hx : lx > hx ? hx : lx, cy = ly < -hy ? -hy : ly > hy ? hy : ly, cz = lz < -hz ? -hz : lz > hz ? hz : lz;
    let ex = lx - cx, ey = ly - cy, ez = lz - cz, d2 = ex * ex + ey * ey + ez * ez; if (d2 >= r * r) return 0;
    let pen: number;
    if (d2 > 1e-10) { const d = Math.sqrt(d2); pen = r - d; ex /= d; ey /= d; ez /= d; }
    else { const px = hx - Math.abs(lx), py = hy - Math.abs(ly), pz = hz - Math.abs(lz); ex = ey = ez = 0; if (py <= px && py <= pz) { ey = ly < 0 ? -1 : 1; pen = py + r; } else if (px <= pz) { ex = lx < 0 ? -1 : 1; pen = px + r; } else { ez = lz < 0 ? -1 : 1; pen = pz + r; } }
    const c = this.pc; c[3] = ex * D[o + 6] + ey * D[o + 9] + ez * D[o + 12]; c[4] = ex * D[o + 7] + ey * D[o + 10] + ez * D[o + 13]; c[5] = ex * D[o + 8] + ey * D[o + 11] + ez * D[o + 14];
    return pen;
  }
  /** Mueve una capsula (pies en p). Devuelve si toca suelo y el material */
  move(p: V3, v: V3, dt: number, r: number, h: number, stepUp: number, out: { ground: boolean; mat: number; ny: number; wall: boolean }) {
    const L = Math.hypot(v[0], v[1], v[2]) * dt, n = Math.max(1, Math.ceil(L / 0.16)), sdt = dt / n; out.ground = false; out.wall = false; out.mat = 0; out.ny = 1;
    for (let s = 0; s < n; s++) {
      const sx = p[0], sy = p[1], sz = p[2]; p[0] += v[0] * sdt; p[1] += v[1] * sdt; p[2] += v[2] * sdt; const wantX = p[0], wantZ = p[2];
      this.resolve(p, v, r, h, out);
      if (stepUp > 0 && out.wall && v[1] <= 0.5) { // intento de subir un escalon
        const gain = (p[0] - sx) * (wantX - sx) + (p[2] - sz) * (wantZ - sz), want = (wantX - sx) ** 2 + (wantZ - sz) ** 2;
        if (want > 1e-7 && gain < want * 0.7) {
          const q: V3 = [sx, sy + stepUp, sz], o2 = { ground: false, mat: 0, ny: 1, wall: false }, vv: V3 = [0, 0, 0]; this.resolve(q, vv, r, h, o2);
          if (q[1] > sy + stepUp * 0.6 && Math.hypot(q[0] - sx, q[2] - sz) < 0.05) {
            const l = Math.sqrt(want), k = Math.max(l, 0.06) / l; q[0] += (wantX - sx) * k; q[2] += (wantZ - sz) * k; o2.wall = false; this.resolve(q, vv, r, h, o2);
            const g2 = (q[0] - sx) * (wantX - sx) + (q[2] - sz) * (wantZ - sz);
            if (g2 > gain + want * 0.3) { const dn = this.down(q[0], q[1] + 0.1, q[2], stepUp + 0.25, r * 0.5); if (dn > -1e8 && dn > sy + 0.03 && dn <= sy + stepUp + 0.05) { p[0] = q[0]; p[1] = dn + 0.01; p[2] = q[2]; out.ground = true; out.wall = false; this.resolve(p, vv, r, h, out); } }
          }
        }
      }
    }
  }
  private tmp = [0, 0, 0];
  resolve(p: V3, v: V3, r: number, h: number, out: { ground: boolean; mat: number; ny: number; wall: boolean }) {
    const t = this.tmp, c = this.pc;
    for (let it = 0; it < 3; it++) {
      let any = false;
      this.query(p[0] - r, p[1] - 0.05, p[2] - r, p[0] + r, p[1] + h, p[2] + r, (D, o) => {
        for (let k = 0; k < 3; k++) {
          t[0] = p[0]; t[2] = p[2]; t[1] = k === 0 ? p[1] + r : k === 1 ? p[1] + h * 0.5 : p[1] + h - r;
          const pen = this.push(t, r, D, o); if (pen <= 0) continue; any = true; const nx = c[3], ny = c[4], nz = c[5];
          if (ny > 0.62) { p[1] += Math.min(pen / ny, 0.6); out.ground = true; out.ny = ny; out.mat = D[o + 21]; if (v[1] < 0) v[1] = 0; }
          else { p[0] += nx * pen; p[2] += nz * pen; p[1] += ny < -0.3 && !out.ground ? ny * pen : ny > 0 ? ny * pen * 0.5 : 0; if (Math.abs(ny) < 0.62) out.wall = true; const d = v[0] * nx + v[2] * nz; if (d < 0) { v[0] -= nx * d; v[2] -= nz * d; } if (ny < -0.5 && v[1] > 0) v[1] = 0; }
        }
      });
      if (!any) break;
    }
    if (!this.hole(p[0], p[2])) { const g = this.height(p[0], p[2]); if (p[1] < g && p[1] > g - 2.2) { p[1] = g; out.ground = true; out.mat = 100; if (v[1] < 0) v[1] = 0; } }
  }
  /** Suelo mas alto bajo un punto */
  down(x: number, y: number, z: number, max: number, r = 0): number {
    let best = -1e9; if (!this.hole(x, z)) { const g = this.height(x, z); if (g <= y + 0.3 && g >= y - max) best = g; }
    const h = this.ray(x, y, z, 0, -1, 0, max); if (h && y - h.t > best) best = y - h.t; return best;
  }
  private hit: Hit = { t: 0, x: 0, y: 0, z: 0, nx: 0, ny: 0, nz: 0, box: -1, mat: 0 };
  rayBox(D: Float32Array, o: number, ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, best: number): number {
    const px = ox - D[o], py = oy - D[o + 1], pz = oz - D[o + 2]; let t0 = 0, t1 = best, ax = -1, sg = 0;
    for (let a = 0; a < 3; a++) {
      const m = o + 6 + a * 3, e = px * D[m] + py * D[m + 1] + pz * D[m + 2], f = dx * D[m] + dy * D[m + 1] + dz * D[m + 2], h = D[o + 3 + a];
      if (Math.abs(f) < 1e-9) { if (Math.abs(e) > h) return -1; continue; }
      let a0 = (-h - e) / f, a1 = (h - e) / f, s = -1; if (a0 > a1) { const q = a0; a0 = a1; a1 = q; s = 1; }
      if (a0 > t0) { t0 = a0; ax = a; sg = s; } if (a1 < t1) t1 = a1; if (t0 > t1) return -1;
    }
    if (ax < 0) return -1; const m = o + 6 + ax * 3, c = this.pc; c[3] = D[m] * sg; c[4] = D[m + 1] * sg; c[5] = D[m + 2] * sg; return t0;
  }
  ray(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, max: number, noDyn = false): Hit | null {
    let best = max, found = false; const H1 = this.hit, D = this.d, c = this.pc; this.st++;
    // terreno
    { let t = 0; const st = 0.75; let prev = !this.hole(ox, oz) ? oy - this.height(ox, oz) : 1; if (prev > -0.3) while (t < max) { const nt = Math.min(max, t + Math.max(st, Math.abs(prev) * 0.35)); const x = ox + dx * nt, y = oy + dy * nt, z = oz + dz * nt; const g = this.hole(x, z) ? 1 : y - this.height(x, z); if (g < 0 && prev > 0 && g > -3) { let a = t, b = nt; for (let k = 0; k < 7; k++) { const m = (a + b) / 2; if (oy + dy * m < this.height(ox + dx * m, oz + dz * m)) b = m; else a = m; } best = b; found = true; const hx = ox + dx * b, hz = oz + dz * b, e = 0.5, ax = this.height(hx - e, hz) - this.height(hx + e, hz), az = this.height(hx, hz - e) - this.height(hx, hz + e), l = Math.hypot(ax, 1, az); H1.nx = ax / l; H1.ny = 1 / l; H1.nz = az / l; H1.box = -1; H1.mat = 100; break; } prev = g; t = nt; if (nt >= max) break; } }
    // rejilla (DDA)
    let cx = this.ci(ox), cz = this.ci(oz); const sx = dx > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1; const tdx = Math.abs(dx) < 1e-9 ? 1e18 : CELL / Math.abs(dx), tdz = Math.abs(dz) < 1e-9 ? 1e18 : CELL / Math.abs(dz);
    let tx = Math.abs(dx) < 1e-9 ? 1e18 : ((G0 + (cx + (sx > 0 ? 1 : 0)) * CELL) - ox) / dx, tz = Math.abs(dz) < 1e-9 ? 1e18 : ((G0 + (cz + (sz > 0 ? 1 : 0)) * CELL) - oz) / dz, t = 0;
    for (let k = 0; k < 220 && t <= best; k++) {
      const q = cz * GN + cx; for (let p = this.start[q], e = this.start[q + 1]; p < e; p++) { const i = this.list[p]; if (this.stamp[i] === this.st) continue; this.stamp[i] = this.st; const h = this.rayBox(D, i * F, ox, oy, oz, dx, dy, dz, best); if (h >= 0 && h < best) { best = h; found = true; H1.nx = c[3]; H1.ny = c[4]; H1.nz = c[5]; H1.box = i; H1.mat = D[i * F + 21]; } }
      if (tx < tz) { cx += sx; t = tx; tx += tdx; } else { cz += sz; t = tz; tz += tdz; } if (cx < 0 || cz < 0 || cx >= GN || cz >= GN) break;
    }
    for (let i = 0; i < this.ext.length; i++) { const b = this.ext[i]; if (Math.abs(b[0] - ox) > max + 30 || Math.abs(b[2] - oz) > max + 30) continue; const h = this.rayBox(b, 0, ox, oy, oz, dx, dy, dz, best); if (h >= 0 && h < best) { best = h; found = true; H1.nx = c[3]; H1.ny = c[4]; H1.nz = c[5]; H1.box = -1e6 - i; H1.mat = b[21]; } }
    if (!noDyn) for (const b of this.dynArr) { const h = this.rayBox(b, 0, ox, oy, oz, dx, dy, dz, best); if (h >= 0 && h < best) { best = h; found = true; H1.nx = c[3]; H1.ny = c[4]; H1.nz = c[5]; H1.box = -2 - b[22]; H1.mat = b[21]; } }
    if (!found) return null; H1.t = best; H1.x = ox + dx * best; H1.y = oy + dy * best; H1.z = oz + dz * best; return H1;
  }
  los(a: V3, b: V3, noDyn = false) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz); if (l < 0.1) return true; return !this.ray(a[0], a[1], a[2], dx / l, dy / l, dz / l, l - 0.1, noDyn); }
}
