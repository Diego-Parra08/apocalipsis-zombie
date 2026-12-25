// Guarda el juego en el dispositivo cuando el jugador pulsa «Descargar». Si no lo ha pulsado, no interviene.
const C = 'az-datos'; let L = null;
const lee = async k => { if (!await caches.has(C)) return null; const r = await (await caches.open(C)).match(k); return r ? r.json() : null; };
const usa = async l => { L = l; await (await caches.open(C)).put('/_actual', new Response(JSON.stringify(l))); };
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const corta = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('tiempo')), ms))]);
async function pagina(req) {
  const guardado = await lee('/_lista'); if (!guardado) return fetch(req);
  try { const [r, l] = await corta(Promise.all([fetch(req), fetch('/archivos.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); })]), 6000); if (!r.ok) throw 0; await usa(l); return r; }
  catch { await usa(guardado); const r = await (await caches.open(C)).match('/index.html?h=' + guardado['/index.html'][0]); return r ?? fetch(req); }
}
async function archivo(req, p) {
  if (!L) L = (await lee('/_actual')) ?? {}; const q = L[p]; if (!q) return fetch(req);
  const c = await caches.open(C), k = p + '?h=' + q[0], r = await c.match(k); if (r) return r;
  const n = await fetch(req); if (n.ok && n.status === 200) c.put(k, n.clone()).catch(() => { }); return n;
}
self.addEventListener('message', e => { if (e.data === 'olvida') L = null; });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname === '/ws' || u.pathname === '/salud' || u.pathname === '/archivos.json' || e.request.headers.has('range')) return;
  if (e.request.mode === 'navigate') { e.respondWith(pagina(e.request)); return; }
  e.respondWith(archivo(e.request, decodeURIComponent(u.pathname)).catch(() => fetch(e.request)));
});
