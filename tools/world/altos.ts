// Lo que hay por lo alto: montacargas de obra en cinco torres, premios de las azoteas y helipuerto del hospital
import { qmul, qax, Xf, box, V3 } from './lib'; import { TR, META, ch, col, prop, loot, occ, ry, g } from './gen';
const PI = Math.PI, NAR: V3 = [196, 128, 34], GR = g(104);
type O = { nc?: boolean; far?: boolean };
const B = (xf: Xf, c: V3, h: V3, l: number, t: V3, o: O = {}) => { const p = xf.a(c), C = ch(p[0], p[2]); box(C.shell, xf, c, h, l, t, 0); if (o.far) box(C.far, xf, c, h, l, t, 0); if (!o.nc) col(xf, c, h, l); };
/** x, z de la jaula; giro hacia el edificio; altura del tejado; metros hasta el borde; nombre; arma unica (1..10, 0 nada); premio [x, z]; mas cajas */
const L: [number, number, number, number, number, string, number, [number, number], [number, number][]][] = [
  [-76.4, -341, PI / 2, 144.2, 6.4, 'Torre Aurora', 1, [-67.6, -352.4], [[-67.4, -337.2]]],
  [-57.2, -43.4, PI, 93.8, 2.6, 'Torre Continental', 4, [-60, -50.4], [[-52.2, -47.6]]],
  [42, -37.4, PI, 72.2, 2.6, 'Torre Almirante', 5, [36.4, -49.6], [[47, -42.2]]],
  [147, 167.6, PI, 71.6, 2.6, 'Torre Mirador', 9, [143.4, 148.6], [[154, 162]]],
  [-325, -256.4, PI, 20.6, 2.6, 'Helipuerto', 0, [0, 0], []]];
/** Se reserva antes de repartir coches y basura */
export function reservaAltos() { for (const [x, z, a] of L) occ.push([x, z, 3, 3.4, a]); }
/** Un montacargas de obra: mastil, jaula, pasarela de arriba y datos para el juego (META.asc) */
export function montacargas(x: number, z: number, a: number, y1: number, gap: number, n: string, y0 = TR.at(x, z)) { META.asc ??= []; const H = y1 - y0 + 1, xf = new Xf([x, y0, z], ry(a)), yp = H; // yp: suelo de la jaula arriba, un metro por encima del tejado para pasar el antepecho
    B(xf, [.35, .02, 0], [2.3, .12, 1.7], 8, g(118));
    // mastil de celosia
    for (const dx of [1.25, 1.95]) for (const dz of [-.35, .35]) B(xf, [dx, H / 2 + 2, dz], [.05, H / 2 + 2, .05], 22, NAR, { nc: true }); { const p = xf.a([1.6, H / 2 + 2, 0]), C = ch(p[0], p[2]); box(C.far, xf, [1.6, H / 2 + 2, 0], [.22, H / 2 + 2, .22], 22, [150, 98, 30], 0); } col(xf, [1.6, H / 2 + 2, 0], [.42, H / 2 + 2, .42], 22);
    for (let y = .6, k = 0; y < H + 3.8; y += 1.9, k++) { for (const dz of [-.35, .35]) B(xf, [1.6, y, dz], [.35, .03, .03], 22, NAR, { nc: true }); for (const dx of [1.25, 1.95]) B(xf, [dx, y, 0], [.03, .03, .35], 22, NAR, { nc: true }); const s = k % 2 ? 1 : -1, l = Math.hypot(.35, .95), q = Math.atan2(.35, .95); for (const dz of [-.35, .35]) B(xf.mul([1.6, y + .95, dz], qax(0, 0, 1, s * q)), [0, 0, 0], [.022, l, .022], 22, NAR, { nc: true }); B(xf.mul([1.95, y + .95, 0], qax(1, 0, 0, s * q)), [0, 0, 0], [.022, l, .022], 22, NAR, { nc: true }); }
    B(xf, [1.6, H + 4.2, 0], [.55, .3, .55], 24, GR, { nc: true, far: true });
    // amarres a la fachada
    for (let y = 7; y < H - 3; y += 10.8) for (const dx of [1.25, 1.95]) B(xf, [dx, y, (gap + .35) / 2], [.045, .045, (gap - .35) / 2 + .1], 24, GR, { nc: true });
    // pasarela de arriba: cruza el antepecho y baja al tejado
    const z0 = 1.12, z1 = gap + .55, m = (z0 + z1) / 2, l = (z1 - z0) / 2; B(xf, [0, yp - .07, m], [1.05, .07, l], 26, g(116)); for (const dx of [-.8, .8]) B(xf, [dx, yp - .22, m], [.07, .09, l], 24, GR, { nc: true }); for (const s of [-1, 1]) { const p = new Xf(xf.a([s * 1.08, yp, m]), xf.q); B(p, [0, .52, 0], [.03, .03, l], 22, NAR, { nc: true }); B(p, [0, 1.02, 0], [.03, .03, l], 22, NAR, { nc: true }); for (let k = 0; k <= Math.ceil(l * 2 / 1.6); k++) B(p, [0, .5, -l + k * (l * 2 / Math.ceil(l * 2 / 1.6))], [.03, .54, .03], 22, NAR, { nc: true }); col(p, [0, .55, 0], [.04, .55, l], 22); }
    { const R = 2.7, an = Math.atan2(1, R), q = xf.mul([0, yp - .5, z1 + R / 2], qax(1, 0, 0, an)); B(q, [0, -.06, 0], [1.05, .06, Math.hypot(1, R) / 2 + .03], 26, g(110)); for (let k = -3; k <= 3; k++) B(q, [0, .015, k * .38], [1, .02, .035], 26, g(80), { nc: true }); }
    // valla de abajo, mando y rotulo
    for (const [cx, cz, hx, hz] of [[-1.72, 0, .03, 1.5], [.4, 1.55, 2.1, .03]] as number[][]) { for (const y of [.35, .75, 1.12]) B(xf, [cx, y, cz], [Math.max(hx, .02), .025, Math.max(hz, .02)], 22, NAR, { nc: true }); col(xf, [cx, .6, cz], [hx, .6, hz], 22); } for (const [px, pz] of [[-1.72, -1.5], [-1.72, 1.55], [2.5, 1.55], [.4, 1.55]]) B(xf, [px, .65, pz], [.045, .65, .045], 22, NAR, { nc: true });
    B(xf, [-1.72, 1.35, -1.5], [.14, .24, .09], 22, [150, 40, 30], { nc: true }); const c = xf.a([1.6, 2.75, -.52]); B(xf, [1.6, 2.75, -.46], [1.15, .36, .03], 22, g(60), { nc: true }); META.carteles.push([n === 'Helipuerto' ? 'HELIPAD' : 'ROOF HOIST', +c[0].toFixed(2), +c[1].toFixed(2), +c[2].toFixed(2), +(a + PI).toFixed(3), 2.2, .62, '#d8a020', '#1c1a16']);
    if (!META.poi.some((p: any[]) => p[0] === n)) META.poi.push([n, +x.toFixed(0), +z.toFixed(0), 'edificio']); META.asc.push([+x.toFixed(2), +(y0 + .14).toFixed(2), +z.toFixed(2), +(y0 + yp).toFixed(2), +a.toFixed(3), n]); META.ents.push(['luzr', ...xf.a([0, 3.4, -.2]).map(v => +v.toFixed(2)), 1]); META.ents.push(['baliza', ...xf.a([1.6, H + 4.7, 0]).map(v => +v.toFixed(1))]); }
export function altos() { META.asc = []; META.azot = [];
  for (const [x, z, a, y1, gap, n, u, pr, mas] of L) { montacargas(x, z, a, y1, gap, n);
    if (!pr[0]) continue; // premio
    prop('old_military_crate', new Xf(), [pr[0] + 1.5, y1 + .01, pr[1] + .3], ry(.7), 1); prop('portable_searchlight', new Xf(), [pr[0] - 1.1, y1 + .01, pr[1] - .5], ry(2), 1); loot('azotea', [pr[0], y1 + .02, pr[1]], .3); META.azot.push([pr[0], y1 + .02, pr[1], u, META.asc.length - 1]); for (const [mx, mz] of mas) loot('armas', [mx, y1 + .02, mz], .5); META.ents.push(['luz', pr[0], y1 + 1.8, pr[1], 1]); }
  // helipuerto
  { const [x, y, z] = [-326, 20.6, -270.4], xf = new Xf([x, y, z]); B(xf, [0, .06, 0], [7.6, .12, 7.6], 7, g(92), { far: true }); for (let k = 0; k < 28; k++) { const a = k / 28 * PI * 2; B(xf.mul([Math.sin(a) * 6.4, .185, Math.cos(a) * 6.4], ry(a)), [0, 0, 0], [.74, .008, .16], 7, g(228), { nc: true }); } for (const s of [-1, 1]) B(xf, [s * 1.5, .185, 0], [.28, .008, 2.4], 7, g(228), { nc: true }); B(xf, [0, .185, 0], [1.3, .008, .26], 7, g(228), { nc: true }); for (const a of [-1, 1]) for (const b of [-1, 1]) { B(xf, [a * 7.2, .32, b * 7.2], [.09, .16, .09], 22, [60, 130, 70], { nc: true }); }
    B(xf, [9.2, 1.7, -7], [.06, 1.7, .06], 24, g(130)); B(xf.mul([9.9, 3.2, -7], qax(0, 0, 1, -.22)), [0, 0, 0], [.75, .2, .2], 28, [206, 84, 34], { nc: true }); prop('Barrel_01', xf, [9.4, 0, 5.6], ry(1), 1); prop('metal_jerrycan', xf, [8.8, 0, 6.7], ry(2), 1); loot('taller', [x + 9.4, y + .02, z + 3.4], -PI / 2); loot('medico', [x + 9.2, y + .02, z - 4.6], -PI / 2);
    META.veh.push(['v_heli', x, +(y + .18).toFixed(2), z, 1.2, 3]); META.helip = [x, y + .18, z]; }
  void qmul; }
