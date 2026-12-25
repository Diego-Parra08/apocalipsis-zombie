/** Pantalla completa, instalacion como aplicacion y descarga para jugar sin conexion */
type Lista = Record<string, [string, number]>; const C = 'az-datos'; let ask: any = null; let vivo: Promise<void> | null = null;
export const app = { pct: -1, hecho: false, err: '', on: () => { } };
export const instalada = () => matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches && !document.fullscreenElement || (navigator as any).standalone === true;
export const iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); const movil = matchMedia('(pointer:coarse)').matches;
// ---- pantalla completa
const D = document as any; export const puedeFull = () => !!(document.fullscreenEnabled || D.webkitFullscreenEnabled); export const enFull = () => !!(document.fullscreenElement || D.webkitFullscreenElement);
export async function full(v = !enFull()) { try { if (v && !enFull()) { const e = document.documentElement as any; await (e.requestFullscreen ? e.requestFullscreen({ navigationUI: 'hide' }) : e.webkitRequestFullscreen?.()); try { await (navigator as any).keyboard?.lock?.(['Escape']); } catch { } if (movil) try { await (screen.orientation as any).lock?.('landscape'); } catch { } } else if (!v && enFull()) { await (document.exitFullscreen ? document.exitFullscreen() : D.webkitExitFullscreen?.()); } } catch { } }
export const textoFull = () => enFull() ? 'Salir de pantalla completa' : 'Pantalla completa'; for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, () => { for (const b of document.querySelectorAll('[data-a=full]')) { b.setAttribute('aria-label', textoFull()); const t = b.querySelector('span') ?? b; t.textContent = textoFull(); } if (!enFull()) (navigator as any).keyboard?.unlock?.(); });
// ---- instalar
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; app.on(); }); addEventListener('appinstalled', () => { ask = null; app.on(); }); export const puedeInstalar = () => !!ask;
export async function instalar() { if (!ask) return false; const a = ask; ask = null; a.prompt(); const r = await a.userChoice; app.on(); return r?.outcome === 'accepted'; }
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => { });
// ---- guardar los archivos
export const guardable = () => import.meta.env.PROD && 'caches' in window && 'serviceWorker' in navigator;
export async function yaGuardado() { try { return !!(guardable() && await (await caches.open(C)).match('/_lista')); } catch { return false; } }
export function guardar() { return vivo ??= (async () => { app.err = ''; app.pct = 0; app.hecho = false; app.on(); try {
  const l: Lista = await (await fetch('/archivos.json', { cache: 'no-store' })).json(), c = await caches.open(C); try { await navigator.storage?.persist?.(); } catch { }
  const F = Object.entries(l).filter(([p]) => !(movil && p.startsWith('/t/h/'))); const T = F.reduce((a, f) => a + f[1][1], 0); let n = 0, i = 0; const uno = async () => { while (i < F.length) { const [p, [h, s]] = F[i++], k = p + '?h=' + h; if (!await c.match(k)) { let ok = false; for (let t = 0; t < 3 && !ok; t++) { try { const r = await fetch(p, { cache: 'no-cache' }); if (r.ok) { await c.put(k, r); ok = true; } } catch (e: any) { if (e?.name === 'QuotaExceededError') throw new Error('No queda espacio en el dispositivo.'); } if (!ok) await new Promise(r => setTimeout(r, 1200 * (t + 1))); } if (!ok) throw new Error('Se ha cortado la conexión. Vuelve a pulsar para seguir donde estaba.'); } n += s; app.pct = n / T; app.on(); } };
  await Promise.all([uno(), uno(), uno(), uno()]); const val = new Set(Object.entries(l).map(([p, [h]]) => p + '?h=' + h)); for (const r of await c.keys()) { const u = new URL(r.url), k = decodeURIComponent(u.pathname) + u.search; if (!u.pathname.startsWith('/_') && !val.has(k)) await c.delete(r); }
  await c.put('/_actual', new Response(JSON.stringify(l))); await c.put('/_lista', new Response(JSON.stringify(l))); app.hecho = true; app.pct = 1; } catch (e: any) { app.err = String(e?.message ?? e); app.pct = -1; } vivo = null; app.on(); })(); }
export async function borrar() { await caches.delete(C); app.pct = -1; app.hecho = false; app.on(); }
/** Si ya estaba descargado, trae en segundo plano los archivos que hayan cambiado */
export async function alDia() { try { if (!navigator.onLine || !await yaGuardado()) return; const a: Lista = await (await fetch('/archivos.json', { cache: 'no-store' })).json(), b: Lista = await (await (await caches.open(C)).match('/_lista'))!.json(); if (JSON.stringify(a) !== JSON.stringify(b)) guardar(); } catch { } }
