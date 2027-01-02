// Equipar un arma guardada, desde Armas y desde Mochila: tiene que acabar en la mano. Se usa con juego.mjs, con una partida ya empezada
const est = () => ev(() => JSON.stringify({ mano: J.me.w, guns: J.me.guns, mel: J.me.mel, barra: [...document.querySelectorAll('.arm button,.arm [data-a],.wpn,.ar')].map(e => e.textContent.trim().slice(0, 18) + (e.classList.contains('s') || e.classList.contains('on') ? '*' : '')).slice(0, 8) }));
const abre = t => ev(t => J.O.tab(t), t), toq = k => ev(k => { const e = [...document.querySelectorAll('.full .cs')].find(e => e.dataset.t === k); e?.click(); return !!e; }, k), eq = () => ev(() => { const b = [...document.querySelectorAll('.fi button')].find(b => /^Equipar/.test(b.textContent.trim())); if (!b) return 'SIN BOTON'; const r = b.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); b.click(); return 'pulsado, encima: ' + (e === b || b.contains(e) ? 'nada' : e?.className); });
const caso = async (n, w, guns, mel, k, tab = 'armas') => { await ev(() => J.O.seguir()); await sd(`sim.zs.length=0;const p=sim.ps.get(1);p.hp=p.mx;p.down=0;p.dead=0;p.arm={punos:{lv:0,mag:0},porra:{lv:0,mag:0}};for(const q of ["pistola","rifle","escopeta","arco","hacha","bate"])p.arm[q]={lv:0,mag:5};p.guns=${JSON.stringify(guns)};p.mel="${mel}";p.w="${w}";p.dirty=true;return 1`); await wait(700); await ev(w => { J.me.w = w; }, w); await wait(700); const a = await est(); await abre(tab); await wait(350); const t = await toq(k); await wait(250); const b = await eq(); await wait(900); const c = await est(); await ev(() => J.O.seguir()); await wait(900); const fin = JSON.parse(await est()), sm = JSON.parse(await sd('const p=sim.ps.get(1);return JSON.stringify([p.w,p.guns,p.mel])')); log(fin.mano === k && sm[0] === k && (sm[1].includes(k) || sm[2] === k) ? 'BIEN' : 'MAL', n, '| antes', a, '|', k, t, b, '| despues', c, '| cerrado', await est(), '| sim', await sd('const p=sim.ps.get(1);return JSON.stringify([p.w,p.guns,p.mel])')); };
await caso('mano porra, equipa escopeta', 'porra', ['pistola', 'rifle'], 'porra', 'escopeta');
await caso('mano pistola, equipa escopeta', 'pistola', ['pistola', 'rifle'], 'porra', 'escopeta');
await shot('eqb1');
await caso('mano rifle, equipa escopeta', 'rifle', ['pistola', 'rifle'], 'porra', 'escopeta');
await caso('mano porra, equipa hacha', 'porra', ['pistola', 'rifle'], 'porra', 'hacha');
await caso('mano rifle, equipa hacha', 'rifle', ['pistola', 'rifle'], 'porra', 'hacha');
await caso('mano hacha, equipa porra', 'hacha', ['pistola', 'rifle'], 'hacha', 'porra');
await caso('solo una, equipa arco', 'pistola', ['pistola'], 'porra', 'arco');

await caso('desde Mochila: mano porra, equipa escopeta', 'porra', ['pistola', 'rifle'], 'porra', 'escopeta', 'mochila');
await caso('desde Mochila: mano rifle, equipa hacha', 'rifle', ['pistola', 'rifle'], 'porra', 'hacha', 'mochila');
await abre('mochila'); await wait(300); await toq('bate'); await wait(300); await shot('eqb2');
