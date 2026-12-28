// La isla de la segunda parte: medidas que comparten el generador (tools/world/isla.ts) y el juego. x crece al este y z al sur
type V3 = [number, number, number];
/** Altura del mar: de dia baja y de noche sube */
export const BAJA = -2.1, ALTA = -.22;
/** Altura del mar segun la hora: sube al anochecer y baja al amanecer (dia 480 s, noche 300 s) */
export const marea = (clock: number) => { const D = 480, T = 780, c = ((clock % T) + T) % T, ss = (a: number, b: number) => { const x = Math.max(0, Math.min(1, (c - a) / (b - a))); return x * x * (3 - 2 * x); }; const k = c < 30 ? 1 - ss(-35, 30) : ss(D - 45, D + 25) * (1 - ss(T - 35, T + 30)); return BAJA + (ALTA - BAJA) * k; };
/** Corriente: el rio baja hacia la bahia y, lejos de la costa, el mar devuelve a la isla */
export function corriente(x: number, z: number, y: number): [number, number] { if (x > 90 && z < 96) { const [d, a, w] = rio(x, z); if (d < w && Math.abs(y - a) < 2.4) { let b = 1e9, q: [number, number] = [0, 0]; for (let i = 1; i < RIO.length; i++) { const A = RIO[i - 1], B = RIO[i], dx = B[0] - A[0], dz = B[1] - A[1], l = Math.hypot(dx, dz), k = Math.max(0, Math.min(1, ((x - A[0]) * dx + (z - A[1]) * dz) / l / l)), e = Math.hypot(x - A[0] - dx * k, z - A[1] - dz * k); if (e < b) { b = e; q = [dx / l, dz / l]; } } const v = 1.5 * (1 - (d / w) ** 2) + .3; return [q[0] * v, q[1] * v]; } } const L = 374, f = (v: number) => Math.abs(v) > L ? -Math.sign(v) * Math.min(11, (Math.abs(v) - L) * .8) : 0; return [f(x), f(z)]; }
/** El rio: x, z, altura del agua y medio ancho. Nace en la laguna del monte, cae por la cascada y acaba en la bahia */
export const RIO: [number, number, number, number][] = [[104, -222, 31, 9], [122, -208, 30.6, 5], [137, -198, 30.2, 4.6], [143, -193, 9.5, 5], [156, -184, 9.4, 12], [176, -160, 8.9, 6.4], [198, -132, 8, 5.6], [218, -100, 6.6, 5.4], [228, -62, 5, 5.2], [230, -20, 3.4, 5.4], [218, 22, 1.7, 6], [198, 52, .4, 7], [178, 72, -.9, 8.6], [160, 84, -2.4, 11]];
/** Distancia al rio: [metros al eje, altura del agua, medio ancho ahi] */
export function rio(x: number, z: number): [number, number, number] { let b = 1e9, y = -99, w = 0; for (let i = 1; i < RIO.length; i++) { const A = RIO[i - 1], B = RIO[i], dx = B[0] - A[0], dz = B[1] - A[1], k = Math.max(0, Math.min(1, ((x - A[0]) * dx + (z - A[1]) * dz) / (dx * dx + dz * dz))), d = Math.hypot(x - A[0] - dx * k, z - A[1] - dz * k), W = A[3] + (B[3] - A[3]) * k; if (d - W < b - w) { b = d; w = W; y = i === 3 ? (k < .5 ? A[2] : B[2]) : A[2] + (B[2] - A[2]) * k; } } return [b, y, w]; }
/** Los barcos: centro, giro (la proa mira hacia +z girado), media eslora, media manga, cubierta e inclinacion */
export interface Barco { n: string; x: number; z: number; a: number; L: number; W: number; y: number; rol: number; cab: number }
const PI = Math.PI;
export const BARCOS: Record<'ferry' | 'crucero' | 'carguero' | 'hospital' | 'remolcador' | 'pesquero', Barco> = {
  ferry: { n: 'Ferry Esperanza', x: -250, z: 150, a: -PI / 2, L: 40, W: 12.4, y: .2, rol: 0, cab: 0 },
  crucero: { n: 'Crucero Aurora', x: -96, z: 92, a: PI / 2 + .06, L: 72, W: 11.5, y: 3.4, rol: .035, cab: 0 },
  carguero: { n: 'Carguero Meridian', x: 42, z: 22, a: -1.12, L: 62, W: 10.5, y: 4.2, rol: -.03, cab: 0 },
  hospital: { n: 'Barco hospital Santa Clara', x: -122, z: -38, a: 1.34, L: 50, W: 9.4, y: 2.6, rol: 0, cab: 0 },
  remolcador: { n: 'Remolcador', x: -246.5, z: 72, a: .5, L: 13, W: 4.6, y: .2, rol: 0, cab: 0 },
  pesquero: { n: 'Pesquero', x: -24, z: 62, a: 2.3, L: 11, W: 3.6, y: .3, rol: .06, cab: 0 } };
/** Poblado de los saqueadores, sobre pilotes; plataforma petrolifera; monte; cueva; avion y playa */
export const POBLADO = { x: 124, z: -62, y: 1.5 }, PLATA = { x: -322, z: -44, y: 15.5, r: 21 }, MONTE: V3 = [64, 66, -262], AVION = { x: 292, z: 118, a: .5 }, PLAYA: V3 = [-176, 1.1, 332], ESTACION = { x: 236, z: 214 };
/** La cueva: entra detras de la cascada y sale a la orilla norte de la bahia. x, y del suelo, z, medio ancho, alto */
export const CUEVA: [number, number, number, number, number][] = [[139, 9.95, -189, 3.4, 5], [128, 9.2, -186, 3, 4.4], [114, 7.6, -176, 3.2, 4.4], [100, 6.1, -168, 6, 6], [84, 5, -168, 8.5, 7.5], [70, 4.6, -166, 5, 5.4], [56, 3.8, -164, 3, 4.4], [42, 2.8, -162, 3, 4.4], [31, 1.9, -158, 3.6, 5], [24, 1.3, -150, 4, 5]];
/** Dentro de un barco: [a lo ancho, a lo largo], de -1 a 1 */
export function enBarco(b: Barco, x: number, z: number): [number, number] { const dx = x - b.x, dz = z - b.z, S = Math.sin(b.a), C = Math.cos(b.a); return [(dx * C - dz * S) / b.W, (dx * S + dz * C) / b.L]; }
const dentro = (b: Barco, x: number, z: number, m = 1.06) => { const [u, v] = enBarco(b, x, z); return Math.abs(u) < m && Math.abs(v) < m; };
/** Nombre del sitio */
export function zonaIsla(x: number, z: number, y: number, h: number, mar: number): string { for (const b of Object.values(BARCOS)) if (dentro(b, x, z)) return b.n; if (Math.hypot(x - PLATA.x, z - PLATA.z) < PLATA.r + 8) return 'Plataforma petrolífera'; if (Math.hypot(x - POBLADO.x, z - POBLADO.z) < 40) return 'Poblado de los saqueadores'; if (h - y > 3.5) return 'Cueva'; if (h < mar + .1) return Math.hypot(x + 60, z - 20) < 260 && z > -130 && z < 150 ? 'Bahía' : 'Mar'; if (z < -120 && h > 14) return 'Montaña'; if (Math.hypot(x - AVION.x, z - AVION.z) < 34) return 'Avión estrellado'; if (Math.hypot(x - ESTACION.x, z - ESTACION.z) < 32) return 'Estación biológica'; if (h < 2.4) return 'Playa'; return rio(x, z)[0] < 9 ? 'Río' : 'Selva'; }
