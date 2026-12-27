/** Señuelos en el suelo: despertadores que tiemblan y suenan hasta que se les acaba la cuerda */
import * as THREE from 'three'; import { despertador } from './fx'; import type { Audio } from '../audio';
export class SenV { group = new THREE.Group(); m = new Map<number, { g: THREE.Group; t: number; s: number; x: number; y: number; z: number }>(); private suelo: ((x: number, y: number, z: number) => number);
  constructor(private au: Audio, suelo: (x: number, y: number, z: number) => number) { this.suelo = suelo; }
  pon(id: number, x: number, y: number, z: number, t: number) { this.quita(id); const g = despertador(); const s = this.suelo(x, y + .4, z); g.position.set(x, (s > -1e8 ? s : y) + .1, z); g.rotation.y = Math.random() * 6; this.group.add(g); this.m.set(id, { g, t, s: 0, x, y, z }); }
  quita(id: number) { const q = this.m.get(id); if (q) { this.group.remove(q.g); this.m.delete(id); } } vacia() { for (const id of [...this.m.keys()]) this.quita(id); }
  update(dt: number) { for (const [id, q] of this.m) { q.t -= dt; q.s -= dt; const k = q.t > .4 ? 1 : 0; q.g.rotation.z = Math.sin(q.t * 70) * .09 * k; q.g.position.x = q.x + Math.sin(q.t * 63) * .006 * k; if (q.s <= 0 && q.t > .2) { q.s = .16; this.au.play('metal', q.x, q.y, q.z, { v: .34, p: 3.1, r: .02, d: 26 }); } if (q.t < -3) this.quita(id); } } }
