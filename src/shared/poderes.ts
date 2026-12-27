// Segundo poder de cada personaje (se elige en la sala) y los efectos que duran un rato
import type { Sim, Pl } from './sim'; import { CHARS, A, W, esJefe, type Ch } from './defs';
const hyp = Math.hypot; export interface Poder { act: string; actD: string; cd: number }
export const PODER2: Record<string, Poder> = {
  medica: { act: 'Zona de curación', actD: 'Durante 12 s, quien esté en el círculo se cura 7 de vida por segundo.', cd: 60 },
  bombero: { act: 'Extintor', actD: 'Congela 4 s a los zombies que tengas delante y apaga los fuegos.', cd: 28 },
  militar: { act: 'Mortero', actD: 'Mira a un sitio: a los 2 s caen allí cuatro bombas.', cd: 75 },
  policia: { act: 'Escudo', actD: 'Durante 10 s los golpes te hacen un 75 % menos de daño.', cd: 42 },
  ingeniero: { act: 'Minas', actD: 'Deja tres minas delante de ti. Explotan cuando las pisa un zombie.', cd: 50 },
  atleta: { act: 'Impulso', actD: 'Un salto enorme hacia delante, incluso en el aire.', cd: 11 },
  lenador: { act: 'Grito de guerra', actD: 'Durante 10 s, todos los que estén cerca pegan un 40 % más fuerte.', cd: 50 },
  mecanica: { act: 'Buen olfato', actD: 'Las próximas 3 cajas que abras traen el doble.', cd: 90 },
  repartidor: { act: 'Muro de cajas', actD: 'Levanta una barrera de cajas delante de ti durante 45 s.', cd: 45 },
  quimico: { act: 'Estimulante', actD: 'Durante 10 s, tú y los que tengas cerca corréis más y sin cansaros.', cd: 50 } };
/** Poder que lleva alguien: 0 el de siempre, 1 el segundo */
export const poderDe = (ch: string, k = 0): Poder => k ? PODER2[ch] ?? PODER2.medica : (CHARS.find(c => c.id === ch) ?? CHARS[0]) as Ch;
export class Poderes { zo: { x: number; y: number; z: number; t: number }[] = []; bo: { x: number; y: number; z: number; t: number; o: number }[] = []; private tz = 0;
  constructor(public s: Sim) { }
  usa(p: Pl, m: any) { const s = this.s, S = Math.sin(p.yaw), C = Math.cos(p.yaw), q = p as any, cerca = (r: number) => s.alive.filter(o => hyp(o.x - p.x, o.z - p.z) < r && Math.abs(o.y - p.y) < 5 && (!s.ult || s.ult.amigo(p, o))), efe = (o: Pl, k: string, t: number) => { (o as any)['e_' + k] = s.t + t; s.ev.push(['efe', o.id, k, t]); };
    switch (p.ch) {
      case 'medica': this.zo.push({ x: p.x, y: p.y, z: p.z, t: 12 }); s.ev.push(['zona', +p.x.toFixed(1), +p.y.toFixed(1), +p.z.toFixed(1), 5, 12]); break;
      case 'bombero': for (const z of s.zs) { const dx = z.x - p.x, dz = z.z - p.z, d = hyp(dx, dz) || 1; if (z.dead || d > 9.5 || Math.abs(z.y - p.y) > 3 || (dx * S + dz * C) / d < .55) continue; z.burn = 0; z.stun = Math.max(z.stun, esJefe(z.t) ? 1 : 4); z.slow = Math.max(z.slow, 7); z.a = A.Stun; z.at = 0; z.leap = null; } for (const f of s.fires) if (hyp(f.x - p.x - S * 4, f.z - p.z - C * 4) < 7) f.t = Math.min(f.t, .05); if (s.ult) for (const o of s.alive) { const d = hyp(o.x - p.x, o.z - p.z) || 1; if (s.ult.puede(p, o) && d < 9 && ((o.x - p.x) * S + (o.z - p.z) * C) / d > .55) s.out(o.id, { t: 'lento', n: 4 }); } break;
      case 'militar': { let [x, y, z] = Array.isArray(m?.q) && m.q.every(Number.isFinite) ? m.q : [p.x + S * 18, p.y, p.z + C * 18]; const d = hyp(x - p.x, z - p.z); if (d > 62) { x = p.x + (x - p.x) / d * 62; z = p.z + (z - p.z) / d * 62; } for (let k = 0; k < 4; k++) { const a = k * 1.57 + Math.random(), r = k ? 2.6 : 0, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; this.bo.push({ x: X, y, z: Z, t: 2 + k * .28, o: p.id }); } s.ev.push(['tel', 0, +x.toFixed(1), +y.toFixed(1), +z.toFixed(1), 6, 2]); break; }
      case 'policia': efe(p, 'escudo', 10); break;
      case 'ingeniero': for (const k of [-1, 0, 1]) { const x = p.x + S * 2.6 + C * k * 1.7, z = p.z + C * 2.6 - S * k * 1.7, n = s.nav.near(x, p.y, z, 1, 1.4); s.place('mina', n ? n.point.x : x, n ? n.point.y : p.y, n ? n.point.z : z, 0, p.id, 120); } break;
      case 'atleta': p.ghost = Math.max(p.ghost, s.t + .9); break;
      case 'lenador': for (const o of cerca(14)) efe(o, 'furia', 10); s.noise(p.x, p.y, p.z, 30); break;
      case 'mecanica': q.doble = 3; s.ev.push(['efe', p.id, 'olfato', 60]); break;
      case 'repartidor': s.place('cajas', p.x + S * 2.1, p.y, p.z + C * 2.1, p.yaw, p.id, 45); break;
      case 'quimico': for (const o of cerca(9)) efe(o, 'estim', 10); break; } }
  tiene(p: Pl, k: string) { return ((p as any)['e_' + k] ?? 0) > this.s.t; }
  tick(dt: number) { const s = this.s; if (this.bo.length) { for (const b of this.bo) { b.t -= dt; if (b.t <= 0) s.explota(b.x, b.y, b.z, 4.6, 330, 34, b.o); } this.bo = this.bo.filter(b => b.t > 0); } if (!this.zo.length) return; this.tz -= dt; for (const z of this.zo) z.t -= dt; if (this.tz <= 0) { this.tz = .5; for (const p of s.alive) if (this.zo.some(z => hyp(p.x - z.x, p.z - z.z) < 5 && Math.abs(p.y - z.y) < 3) && (p.hp < p.mx || p.her.hem || p.her.ras)) { p.hp = Math.min(p.mx, p.hp + 3.5); p.her.hem = 0; p.her.ras = 0; p.dirty = true; } } this.zo = this.zo.filter(z => z.t > 0); } }
void W;
