// Trueque: cada superviviente del refugio cambia unas cosas por otras. Cada dia ofrecen tres tratos distintos
import type { Sim, Pl } from './sim'; import { NOM } from './defs';
/** da: lo que entrega, pide: lo que quiere, n: cuantas veces al dia. dif: solo en esa dificultad */
export interface Trato { da: [string, number]; pide: Record<string, number>; n: number; dif?: number }
const t = (da: string, a: number, pide: Record<string, number>, n = 2, dif?: number): Trato => ({ da: [da, a], pide, n, dif });
/** Carmen, Julian, Nora, Paco y Leo: cada uno ofrece cosas de lo suyo */
export const TRATOS: Trato[][] = [
  [t('venda', 3, { comida: 1 }), t('antibiotico', 1, { tela: 8, quimicos: 4 }), t('botiquin', 1, { verdura: 3, tela: 6 }, 1), t('tablilla', 2, { madera: 12 }), t('quimicos', 8, { pescado: 2 }), t('suero', 1, { antibiotico: 2, quimicos: 12 }, 1)],
  [t('madera', 20, { comida: 1 }), t('trampa', 1, { metal: 6, madera: 6 }, 3), t('metal', 12, { madera: 20 }), t('piezas', 5, { carne: 2 }), t('tela', 8, { madera: 14 }), t('trampa', 2, { pescado: 2, piezas: 2 })],
  [t('a9', 24, { metal: 8 }, 3), t('acaza', 8, { carne: 2 }), t('cart', 10, { quimicos: 6 }), t('virote', 8, { madera: 14 }), t('a556', 40, { piezas: 4 }), t('molotov', 1, { tela: 4, quimicos: 3 }, 3)],
  [t('comida', 2, { metal: 8 }), t('semillas', 4, { verdura: 2 }), t('verdura', 4, { carne: 2 }), t('comida', 3, { pescado: 2 }), t('cana', 1, { madera: 6, tela: 2 }, 1), t('carne', 3, { venda: 2 })],
  [t('gas', 15, { piezas: 4 }), t('piezas', 6, { metal: 15 }), t('pila', 3, { piezas: 3 }, 2, 2), t('molotov', 2, { comida: 2 }), t('gas', 20, { pescado: 3 }), t('botiquin', 1, { piezas: 8 }, 1)]];
/** Los tres tratos de un superviviente ese dia: indice y trato */
export const deHoy = (i: number, dia: number, dif: number): [number, Trato][] => { const L = (TRATOS[i] ?? []).map((q, j) => [j, q] as [number, Trato]).filter(q => q[1].dif === undefined || q[1].dif === dif), n = L.length, a = (dia + i) % n, r = [...new Set([a, (a + 1) % n, (a + 3) % n])].sort((x, y) => x - y); return r.map(k => L[k]); };
/** Cuantas veces se ha hecho cada trato hoy va en mis.tru: { d: dia, u: { "i|j": veces } } */
export const quedan = (tru: any, dia: number, i: number, j: number) => TRATOS[i][j].n - (tru?.d === dia ? tru.u[i + '|' + j] ?? 0 : 0);
export function trato(s: Sim, p: Pl, m: any): void { const i = m.i | 0, j = m.j | 0, n = s.mun.np[i], T = TRATOS[i]?.[j], M = s.mis as any, no = (q: string) => s.out(p.id, { t: 'no', m: q }); if (!T || !n || n.e !== 2 || !s.near(p, [n.x, n.y, n.z], 5) || !deHoy(i, s.night, s.dif).some(q => q[0] === j)) return; if (quedan(M.tru, s.night, i, j) < 1) { no('Hoy ya no le queda. Vuelve mañana'); return; } if (!s.can(p, T.pide)) { no('Te falta algo de lo que pide'); return; } const [k, c] = T.da; if ((p.inv[k] ?? 0) >= s.cap(p, k)) { no(`No te cabe más: ${NOM[k].toLowerCase()}`); return; }
  s.pay(p, T.pide); if (M.tru?.d !== s.night) M.tru = { d: s.night, u: {} }; M.tru.u[i + '|' + j] = (M.tru.u[i + '|' + j] ?? 0) + 1; const antes = p.inv[k] ?? 0; s.give(p, k, c); const cabe = (p.inv[k] ?? 0) - antes; if (cabe < c && !(k in { madera: 1, metal: 1, tela: 1, quimicos: 1, piezas: 1 })) { s.stash[k] = (s.stash[k] ?? 0) + c - cabe; s.sd = true; } s.md = true; s.out(p.id, { t: 'got', l: [[k, c]], b: 1 }); if (cabe < c) no('Lo que no te cabía está en el almacén'); s.ev.push(['snd', 'botin', p.x, p.y, p.z]); }
