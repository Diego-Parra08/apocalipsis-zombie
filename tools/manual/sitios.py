"""Convierte capturas del juego (960x480) en dibujos a tinta y acuarela para el manual. Uso: python3 tools/manual/sitios.py carpeta"""
import sys, numpy as np, cv2
D = sys.argv[1]; W, H, C = 440, 220, 4; rng = np.random.default_rng(3)
# nombre, foto, recorte (x, y, ancho; el alto es la mitad), orden = posicion en la hoja
L = [('super', 's4', 150, 100, 620), ('taller', 'lug1', 300, 130, 560), ('iglesia', 'lug2', 150, 0, 760), ('estadio', 'lug3', 160, 60, 760), ('carcel', 'c2', 60, 90, 740), ('feria', 'lug5', 180, 0, 780), ('faro', 'f1', 240, 120, 560), ('comisaria', 'lug7', 60, 60, 780), ('colegio', 'lug8', 200, 60, 700),
     ('radio', 'r1', 300, 0, 600), ('hospital', 'hospital', 200, 40, 760), ('metro', 'g3', 120, 40, 800), ('gasolina', 'bidon', 300, 160, 400), ('lancha', 'barco', 330, 60, 600), ('refugio', 'refugio', 140, 60, 760), ('coche', 'k1', 160, 60, 640), ('moto', 'k2', 300, 60, 560), ('ambul', 'k3', 260, 80, 640), ('barca', 'k4', 260, 120, 640)]
H1 = []; K = 2
for n, f, x, y, w in L:
    a = cv2.imread(f'{D}/g_fo_{f}.jpg'); h = w // 2; y = min(y, 480 - h); a = cv2.resize(a[y:y + h, x:x + w], (W * K, H * K), interpolation=cv2.INTER_CUBIC).astype(np.float32) / 255
    lo, hi = np.percentile(a.mean(2), [1.5, 98]); a = np.clip((a - lo) / (hi - lo), 0, 1).astype(np.float32); g = a.mean(2); g = cv2.bilateralFilter(g, 9, .1, 7); m = cv2.GaussianBlur(g, (0, 0), 40); g = np.clip(g + (.52 - m) * .55, 0, 1)
    dog = cv2.GaussianBlur(g, (0, 0), 1.3) - .985 * cv2.GaussianBlur(g, (0, 0), 2.3); t = np.clip(1 + np.tanh((dog + .008) * 48) * .92, 0, 1)
    yy, xx = np.mgrid[0:H * K, 0:W * K].astype(np.float32); tr = lambda p, q, s: np.clip((np.abs(((xx * p + yy * q) % 9) - 4.5) - s) * 1.2, 0, 1)
    ray = np.where(g < .33, tr(.78, .62, .8), 1) * np.where(g < .17, tr(.78, -.62, .8), 1); ray = 1 - (1 - ray) * .42
    q = np.clip(g[..., None] + (a - a.mean(2, keepdims=True)) * 1.35, 0, 1) * .6 + .4; q = cv2.GaussianBlur(q.astype(np.float32), (0, 0), 2.6); man = cv2.GaussianBlur(rng.random((H * K, W * K)).astype(np.float32), (0, 0), 18); q = np.clip(q + ((man - man.mean()) / man.std() * .05)[..., None], 0, 1)
    k = (t * ray)[..., None]; o = q * (k + (1 - k) * np.array([.20, .25, .30], np.float32))
    r = cv2.GaussianBlur(rng.random((H * K, W * K)).astype(np.float32), (0, 0), 9); r = (r - r.mean()) / r.std() * 7; d = np.minimum(np.minimum(xx, W * K - xx), np.minimum(yy, H * K - yy)) + r; f = np.clip((d - 14) / 26, 0, 1)[..., None]; o = o * f + (1 - f)
    H1.append(cv2.resize((np.clip(o, 0, 1) * 255).astype(np.uint8), (W, H), interpolation=cv2.INTER_AREA))
while len(H1) % C: H1.append(np.full((H, W, 3), 255, np.uint8))
S = np.vstack([np.hstack(H1[i:i + C]) for i in range(0, len(H1), C)]); cv2.imwrite('public/sitios.webp', S, [cv2.IMWRITE_WEBP_QUALITY, 74]); cv2.imwrite('/tmp/a/n1.jpg', S); print(S.shape, ' '.join(q[0] for q in L))
