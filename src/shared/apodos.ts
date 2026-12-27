// Apodos de cada noche: cada uno se lleva el que mejor le va, sin repetir
export interface Noche { k: number; h: number; m: number; d: number; r: number; b: number; s: number }
export const APODOS: { n: string; d: (q: Noche) => string; v: (q: Noche) => number; min: number }[] = [
  { n: 'Ángel de la guarda', d: q => `Ha levantado a un compañero ${q.r > 1 ? q.r + ' veces' : ''}`.trim(), v: q => q.r, min: 1 },
  { n: 'Ojo de águila', d: q => `${q.h} tiros a la cabeza`, v: q => q.h / 4, min: .75 },
  { n: 'Puños de hierro', d: q => `${q.m} zombies cuerpo a cuerpo`, v: q => q.m / 5, min: .8 },
  { n: 'Manos a la obra', d: q => `${q.b} arreglos y construcciones`, v: q => q.b / 5, min: .8 },
  { n: 'La trituradora', d: q => `${q.k} zombies en una noche`, v: q => q.k / 14, min: .8 },
  { n: 'Imán de zombies', d: q => `Le han quitado ${Math.round(q.d)} de vida`, v: q => q.d / 90, min: .9 },
  { n: 'Gatillo fácil', d: q => `${q.s} disparos`, v: q => q.s / 70, min: .8 },
  { n: 'Intocable', d: () => 'Ni un rasguño', v: q => q.d < 1 && q.k > 2 ? 1 : 0, min: 1 },
  { n: 'Sueño profundo', d: () => 'No ha matado ni una mosca', v: q => q.k === 0 ? 1 : 0, min: 1 },
  { n: 'Superviviente', d: q => q.k === 1 ? '1 zombie' : `${q.k} zombies`, v: () => .01, min: 0 }];
/** Indice del apodo de cada uno */
export function reparte(L: Noche[]): number[] { const o = L.map(() => -1), usados = new Set<number>(); const T: [number, number, number][] = []; L.forEach((q, i) => APODOS.forEach((a, j) => { const v = a.v(q); if (v >= a.min) T.push([v, i, j]); })); T.sort((a, b) => b[0] - a[0]); for (const [, i, j] of T) { if (o[i] >= 0 || (usados.has(j) && j !== APODOS.length - 1)) continue; o[i] = j; usados.add(j); } return o.map(v => v < 0 ? APODOS.length - 1 : v); }
