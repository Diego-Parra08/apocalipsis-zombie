import fs from 'fs'; import { init, importNavMesh, NavMeshQuery } from 'recast-navigation'; await init();
const { navMesh } = importNavMesh(new Uint8Array(fs.readFileSync('public/w/nav.bin'))); const q = new NavMeshQuery(navMesh, { maxNodes: 16384 }); const M = JSON.parse(fs.readFileSync('public/w/meta.json')); const P = p => ({ x: p[0], y: p[1], z: p[2] });
const E = { halfExtents: { x: 1.2, y: 1.2, z: 1.2 }, maxPathPolys: 4096, maxStraightPathPoints: 4096 };
const T = (n, a, b) => { const r = q.computePath(P(a), P(b), E), l = r.path?.at(-1); console.log(n, r.success, r.error?.name ?? '', l ? [l.x, l.y, l.z].map(v => v.toFixed(1)).join(',') : '', 'falta', l ? Math.hypot(l.x - b[0], l.y - b[1], l.z - b[2]).toFixed(1) : ''); };
const H = (n, p, ext = 2) => { const r = q.findClosestPoint(P(p), { halfExtents: { x: ext, y: 1, z: ext } }); console.log(n, r.success, r.polyRef, r.point && [r.point.x, r.point.y, r.point.z].map(v => v.toFixed(2)).join(',')); };

const s=[-250,.3,166]; for (let f=10; f<19; f++) T('B planta '+f, s, [46, .25+f*3.6, -244]); T('azotea', s, [50,68.7,-246]); T('viga ini', s, [42,47,-250]); T('viga med', s, [10,45.4,-251]); T('viga fin', s, [-18,43.8,-252]); T('prado az', s, [-24,43.5,-252]); H('viga', [10,45.4,-251]);
T('res ramp fin', s, [-150,20.5,273]); H('az res',[-150,20.8,280]);
