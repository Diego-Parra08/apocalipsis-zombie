/** Tirolinas: [x, y, z] de donde salen y adonde llegan (suelo). Las de la ciudad estan siempre; la del refugio es una obra */
import type { V3 } from './col';
export interface Tiro { id: string; a: V3; b: V3; n: string }
export const TIROS: Tiro[] = [
  { id: 't0', a: [31, 46.55, -251], b: [-36.19, .24, -339.63], n: 'Torre Prado' }, { id: 't1', a: [58, 28, -218], b: [-8.91, .31, -129.29], n: 'Centro financiero' }, { id: 't2', a: [-140, 19.54, 270.83], b: [-28.61, .34, 263.13], n: 'Bloque Vencido' },
  { id: 't3', a: [289, 14.9, -98], b: [180.6, .26, -72.24], n: 'Puerto' }, { id: 't4', a: [-272, 13.84, -275], b: [-173.01, .45, -229.63], n: 'Hospital' }, { id: 't5', a: [-74, 13.84, 124], b: [-183.81, .19, 132.93], n: 'Barrio residencial' }];
/** Las del mapa en el que se juega (la isla trae las suyas en los datos del mapa) */
export const tiros = (meta: any): Tiro[] => meta?.tiros ?? TIROS;
export const TIRO_REF: Tiro = { id: 'tr', a: [-248, 8.29, 142.58], b: [-246.82, .34, 70.22], n: 'Refugio' };
export const ALTO = 2.42; export const VEL = 12.2;
export const largo = (t: Tiro) => Math.hypot(t.b[0] - t.a[0], t.b[1] - t.a[1], t.b[2] - t.a[2]); export const giro = (t: Tiro) => Math.atan2(t.b[0] - t.a[0], t.b[2] - t.a[2]);
/** Punto del cable a una fraccion k; cuelga un poco en el medio */
export const cable = (t: Tiro, k: number): V3 => [t.a[0] + (t.b[0] - t.a[0]) * k, t.a[1] + ALTO + (t.b[1] - t.a[1]) * k - Math.sin(k * Math.PI) * largo(t) * .012, t.a[2] + (t.b[2] - t.a[2]) * k];
/** Postes: chocan. Van un poco por detras de la salida y de la llegada */
export const postes = (t: Tiro): number[][] => { const g = giro(t), S = Math.sin(g), C = Math.cos(g); return [[t.a, -.75], [t.b, .75]].flatMap(([p, o]) => [-.8, .8].map(s => [(p as V3)[0] + S * (o as number) + C * s, (p as V3)[1], (p as V3)[2] + C * (o as number) - S * s, .09, 1.35, .09, g])); };
