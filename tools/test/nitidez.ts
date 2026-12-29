// Resolucion automatica en moviles: que no se quede borroso si sobran fotogramas y que baje solo si hace falta
import { Nitidez } from '../../src/client/gfx/nitidez';
let mal = 0; const ok = (n: string, v: any, x: any = '') => { console.log(v ? 'OK   ' : 'FALLO', n, x); if (!v) mal++; }; const H1 = 476, W1 = 1056;
/** movil simulado: ms fijos (procesador y geometria) + ms por millon de pixeles, limite de la pantalla y tirones sueltos */
const juega = (fijo: number, mpx: number, seg: number, o: { e?: number; cap?: number; tir?: number; ult?: boolean; cam?: (t: number) => number } = {}) => { const N = new Nitidez(); let e = o.e ?? 1, r = 0, camb = 0, sum = 0, bor = 0; let f = 60; for (let t = 0; t < seg; t += .1) { const px = W1 * e * H1 * e / 1e6, k = o.cam?.(t) ?? 1; let v = Math.min(o.cap ?? 60, 1000 / (fijo + mpx * px * k)); if (o.tir && t % o.tir < 1.2) v = 18; f += (v - f) * .15; const [n, q] = N.paso(.1, f, e, H1, o.ult ?? true); if (q < 0) r++; if (n !== e) camb++; e = n; if (t > seg / 2) { sum += f; if (H1 * e < 383) bor++; } } return { e: +e.toFixed(2), lin: Math.round(H1 * e), fps: Math.round(sum / (seg * 5)), baja: r, camb, bor }; };
let r = juega(14, 10, 60, { e: .5 }); ok('el movil de la foto (238 lineas y sobran fotogramas) se pone nitido', r.lin >= 470, r);
r = juega(14, 10, 120, { tir: 9 }); ok('con tirones sueltos no baja', r.lin >= 470, r);
r = juega(33.3, 1, 200, { cap: 30 }); ok('con ahorro de bateria a 30 no se queda borroso', r.bor < 200 && r.lin >= 384, r);
r = juega(15, 36, 240); ok('un movil justo se queda en un punto medio, sin ir y venir', r.lin >= 384 && r.fps >= 30 && r.camb <= 8, r);
r = juega(20, 60, 240); ok('uno flojo no baja de 384 lineas si se puede jugar', r.lin >= 384 && r.fps >= 24, r);
r = juega(24, 90, 240); ok('si va a tirones baja al minimo, nunca a 238', r.lin >= 319 && r.lin < 384, r);
r = juega(20, 60, 60, { ult: false }); ok('en Media avisa para pasar a Baja', r.baja > 0, r);
r = juega(14, 10, 200, { cam: t => t > 40 && t < 70 ? 5 : 1 }); ok('tras un rato malo se recupera solo', r.lin >= 470, r);
console.log(mal ? `${mal} FALLOS` : 'TODO BIEN'); process.exit(mal ? 1 : 0);
