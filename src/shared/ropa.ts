/** Ropa: color, dibujo y lo que se lleva a la espalda. Cada cosa se consigue al llegar a un nivel */
export interface Prenda { n: string; niv: number; c?: number }
export const COLORES: Prenda[] = [{ n: 'Original', niv: 1 }, { n: 'Negro', niv: 2, c: 0x23252b }, { n: 'Rojo', niv: 3, c: 0xb3261e }, { n: 'Azul', niv: 4, c: 0x1f5fb4 }, { n: 'Verde', niv: 5, c: 0x3f7a34 }, { n: 'Blanco', niv: 6, c: 0xd9d5c8 }, { n: 'Naranja', niv: 7, c: 0xd9691c }, { n: 'Morado', niv: 9, c: 0x6b3a9c }, { n: 'Turquesa', niv: 11, c: 0x1f9c98 }, { n: 'Rosa', niv: 13, c: 0xd8568c }, { n: 'Amarillo', niv: 15, c: 0xdcb32a }, { n: 'Dorado', niv: 20, c: 0xc99a3a }];
export const DIBUJOS: Prenda[] = [{ n: 'Liso', niv: 1 }, { n: 'Camuflaje', niv: 4 }, { n: 'Rayas', niv: 8 }, { n: 'Cuadros', niv: 12 }, { n: 'Neón', niv: 18 }];
export const ESPALDA: Prenda[] = [{ n: 'Nada', niv: 1 }, { n: 'Mochila', niv: 2 }, { n: 'Extintor', niv: 5 }, { n: 'Katana', niv: 8 }, { n: 'Guitarra', niv: 10 }, { n: 'Peluche', niv: 14 }, { n: 'Señal', niv: 17 }];
/** color, dibujo, espalda y poder elegido (0 o 1) */ export type Look = [number, number, number] | [number, number, number, number]; const I = (v: any, n: number) => { const k = Math.floor(Number(v)); return k > 0 && k < n ? k : 0; };
export const lkLimpio = (v: any): Look => Array.isArray(v) ? [I(v[0], COLORES.length), I(v[1], DIBUJOS.length), I(v[2], ESPALDA.length), ...(v[3] ? [1] : [])] as Look : [0, 0, 0];
/** Quita lo que todavia no se ha conseguido */
export const lkNivel = (l: Look, n: number): Look => [COLORES, DIBUJOS, ESPALDA].map((L, i) => L[l[i] as number] && L[l[i] as number].niv <= n ? l[i] : 0).concat(l[3] ? [1] : []) as Look;
