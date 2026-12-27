// Frases de los personajes: cada uno tiene su voz. Las decide el que juega y las oyen todos los que estan cerca
import { FRASES } from '../shared/frases'; import { PING } from '../shared/defs'; import type { Audio } from './audio';
/** Cada cuantos segundos puede repetirse, probabilidad y si manda sobre lo que se este diciendo */
const R: Record<string, [number, number, number]> = { inicio: [9e5, 1, 0], racha: [26, .8, 0], racha2: [26, .8, 0], recarga: [38, .3, 0], sinbalas: [30, 1, 1], herido: [55, .85, 1], caido: [10, 1, 2], noche: [120, 1, 1], dia: [120, 1, 1], horda: [90, 1, 1], jefe: [60, 1, 2], botin: [70, .3, 0], coche: [150, .7, 0], perro: [60, 1, 1], azotea: [120, 1, 1], nido: [90, 1, 1], perros: [100, .8, 1], radio: [40, 1, 1], sigilo: [45, .5, 0], vuela: [90, 1, 1] };
export class Voces { on = true; private t: Record<string, number> = {}; private g = -9e9; private pr = 0;
  constructor(public au: Audio) { }
  reinicia() { this.t = {}; this.g = -9e9; }
  /** Decide si toca decirlo ahora. Devuelve true si se dice */
  puede(k: string, ahora = performance.now()) { const r = R[k]; if (!r || !this.on) return false; if (ahora - (this.t[k] ?? -9e9) < r[0] * 1000 || (ahora - this.g < 5500 && r[2] <= this.pr)) return false; if (Math.random() > r[1]) { this.t[k] = ahora - r[0] * 600; return false; } this.t[k] = ahora; this.g = ahora; this.pr = r[2]; return true; }
  texto(ch: string, k: string) { return k[0] === 'p' && k !== 'perro' ? PING[+k.slice(1)] : FRASES[ch]?.[k] ?? ''; }
  /** Suena en su sitio; la propia, en el centro y algo mas baja */
  suena(ch: string, k: string, x?: number, y?: number, z?: number) { if (!this.on || !this.texto(ch, k)) return; this.au.habla(`${ch}/${k}`, x, y, z); }
  prepara(ch: string) { if (this.on) for (const k of ['recarga', 'caido', 'horda']) this.au.voz(`${ch}/${k}`); }
}
