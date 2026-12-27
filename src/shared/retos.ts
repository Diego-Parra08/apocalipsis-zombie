// Retos cortos con premio, resumen de cada noche y premios de las misiones
import type { Sim, Pl } from './sim'; import { W } from './defs';
/** t: lo que se lee en pantalla ({n} = cuantos) */
export const RETOS: Record<string, { t: string; n: number }> = {
  cabeza: { t: 'Mata a {n} zombies de un tiro en la cabeza', n: 4 }, cuerpo: { t: 'Mata a {n} zombies cuerpo a cuerpo', n: 6 }, coche: { t: 'Atropella a {n} zombies', n: 5 }, fuego: { t: 'Quema a {n} zombies', n: 3 },
  caja: { t: 'Registra {n} cajas', n: 8 }, lugar: { t: 'Descubre un lugar con icono en el mapa', n: 1 }, sup: { t: 'Rescata a un superviviente', n: 1 }, noche: { t: 'Supera una noche', n: 1 }, defensa: { t: 'Construye o refuerza {n} defensas', n: 3 }, grande: { t: 'Derriba a un Gigante', n: 1 }, avion: { t: 'Abre una caja de suministros del avión', n: 1 }, puerta: { t: 'Atranca {n} puertas con tablas', n: 2 }, sigilo: { t: 'Mata a {n} zombies agachado y sin que te vean', n: 3 }, nido: { t: 'Destruye un nido de zombies', n: 1 }, azotea: { t: 'Abre el premio de una azotea', n: 1 }, radio: { t: 'Cumple una misión de la radio', n: 1 } }; const ORDEN = ['cuerpo', 'caja', 'cabeza', 'lugar', 'defensa', 'puerta', 'sigilo', 'noche', 'coche', 'fuego', 'nido', 'sup', 'azotea', 'radio', 'grande', 'avion'];
export interface Ret { l: { k: string; n: number; m: number }[]; h: number; i: number }
type Item = [string, number];
export class Retos { constructor(private s: Sim) { }
  de(p: Pl): Ret { const r = (p as any).ret as Ret | undefined; if (r) return r; const n: Ret = { l: [], h: 0, i: 0 }; (p as any).ret = n; this.llena(n); return n; }
  private llena(r: Ret) { let v = 0; while (r.l.length < 2 && v++ < 30) { const k = ORDEN[r.i++ % ORDEN.length]; if (r.l.some(q => q.k === k)) continue; if (k === 'sup' && (this.s.mis.sup ?? []).filter((e: number) => e === 2).length >= 5) continue; const vuelta = Math.floor((r.i - 1) / ORDEN.length); r.l.push({ k, n: 0, m: RETOS[k].n > 1 ? Math.round(RETOS[k].n * (1 + vuelta * .5)) : 1 }); } }
  envia(p: Pl, ok = '', pr: Item[] = [], x = '') { const r = this.de(p); this.s.out(p.id, { t: 'ret', l: this.s.ult ? [] : r.l.map(q => [q.k, q.n, q.m]), h: r.h, ok, pr, x }); }
  suma(p: Pl | undefined, k: string, n = 1) { if (this.s.ult || !p || !p.on || p.dead) return; const r = this.de(p), q = r.l.find(q => q.k === k); if (!q) return; q.n = Math.min(q.m, q.n + n); if (q.n < q.m) { this.envia(p); return; } r.l.splice(r.l.indexOf(q), 1); r.h++; const pr = this.da(p, this.premio(p, r.h)); let x = ''; if (r.h % 3 === 0 && r.h <= 15) { p.mx += 5; p.hp = Math.min(p.mx, p.hp + 25); x = '+5 de vida máxima'; } this.llena(r); this.envia(p, `${q.k}|${q.m}`, pr, x); }
  private premio(p: Pl, h: number): Item[] { const g = p.guns[h % Math.max(1, p.guns.length)], a = W[g]?.ammo; const L: Item[] = [['piezas', 4]]; if (a) L.push([a, Math.round(W[g].mag! * (g === 'ballesta' ? 7 : 2))]); else L.push(['metal', 8]); if (h % 2 === 0) L.push([h % 4 === 0 ? 'botiquin' : 'molotov', 1]); return L; }
  /** Da objetos y dice lo que de verdad ha cabido */
  da(p: Pl, l: Item[]): Item[] { const o: Item[] = []; for (const [k, n] of l) { this.s.give(p, k, n); o.push([k, n]); } p.dirty = true; return o; }
  todos(l: Item[]) { for (const p of this.s.act) { this.da(p, l); this.s.out(p.id, { t: 'got', l }); } }
  anochece() { for (const p of this.s.act) { (p as any).k0 = p.kills; (p as any).h0 = p.head; } }
  amanece(n: number) { const J = this.s.act.map(p => [p.id, p.kills - ((p as any).k0 ?? p.kills), Math.max(0, p.head - ((p as any).h0 ?? p.head))]).sort((a, b) => b[1] - a[1]); const pr: Item[] = [['piezas', 3 + Math.min(6, n)], ['venda', 1]]; for (const p of this.s.act) if (!p.dead) { this.da(p, pr); this.suma(p, 'noche'); } this.s.ev.push(['res', n, J, pr]); }
  muere(pid: number, t: number, part: number, causa: string) { const p = this.s.ps.get(pid); if (!p) return; if (t === 3) this.suma(p, 'grande'); if (causa === 'tiro' && part === 1) this.suma(p, 'cabeza'); if (causa === 'cuerpo') this.suma(p, 'cuerpo'); if (causa === 'coche') this.suma(p, 'coche'); if (causa === 'fuego') this.suma(p, 'fuego'); }
}
