"""Convierte las fotos de los zombies (RGBA en bruto, 640x640) en dibujos a tinta y acuarela para el manual.
Uso: python3 tools/manual/dibujos.py carpeta_con_dz_zN.raw"""
import sys, numpy as np, cv2
D = sys.argv[1]; N = 12; W, H = 340, 380; rng = np.random.default_rng(7); hojas = []
for i in range(N):
    a = np.fromfile(f'{D}/dz_z{i}.raw', np.uint8).reshape(640, 640, 4)[::-1].astype(np.float32); al = a[..., 3] / 255; c = a[..., 2::-1].copy()
    m = al > .5; ys, xs = np.where(m); y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    lo, hi = np.percentile(c[m].mean(1), [2, 97]); c = np.clip((c - lo) / (hi - lo), 0, 1) ** .8
    s = min((W - 26) / (x1 - x0), (H - 16) / (y1 - y0)); M = np.float32([[s, 0, W / 2 - s * (x0 + x1) / 2], [0, s, 12 - s * y0 + max(0, (H - 14 - s * (y1 - y0)))]])
    K = 2; M2 = M * K; C = cv2.warpAffine(c, M2, (W * K, H * K), flags=cv2.INTER_CUBIC); A = np.clip(cv2.warpAffine(al, M2, (W * K, H * K), flags=cv2.INTER_LINEAR), 0, 1)
    g = np.clip(C.mean(2), 0, 1) * A + (1 - A); g = cv2.bilateralFilter(g.astype(np.float32), 9, .12, 6)
    dog = cv2.GaussianBlur(g, (0, 0), 1.5) - .985 * cv2.GaussianBlur(g, (0, 0), 2.7); tinta = np.clip(1 + np.tanh((dog + .004) * 55) * .9, 0, 1)
    borde = np.clip(cv2.morphologyEx(A, cv2.MORPH_GRADIENT, np.ones((4, 4))) * 1.1, 0, 1); tinta = np.minimum(tinta, 1 - cv2.GaussianBlur(borde, (0, 0), .8) * .95)
    yy, xx = np.mgrid[0:H * K, 0:W * K].astype(np.float32); tr = lambda p, q, w: np.clip((np.abs(((xx * p + yy * q) % 9) - 4.5) - w) * 1.2, 0, 1)
    ray = np.where(g < .42, tr(.78, .62, .9), 1) * np.where(g < .22, tr(.78, -.62, .9), 1); ray = 1 - (1 - ray) * .5 * A
    gr = C.mean(2, keepdims=True); lav = gr + (C - gr) * 1.05; q = np.clip(lav, 0, 1) * .62 + .38; q = cv2.GaussianBlur(q.astype(np.float32), (0, 0), 2.4); man = cv2.GaussianBlur(rng.random((H * K, W * K)).astype(np.float32), (0, 0), 16); man = (man - man.mean()) / man.std() * .05
    q = np.clip(q + man[..., None], 0, 1); A2 = cv2.GaussianBlur(A, (0, 0), 1.6)[..., None]; col = q * A2 + (1 - A2)
    tin = np.array([.20, .25, .30], np.float32); t = (tinta * ray)[..., None]; o = col * (t + (1 - t) * tin)
    if y1 > 630: f = np.clip((H * K - 6 - yy - cv2.GaussianBlur(rng.random((H * K, W * K)).astype(np.float32), (0, 0), 7) * 60 + 20) / 60, 0, 1)[..., None]; o = o * f + (1 - f)
    hojas.append(cv2.resize((np.clip(o, 0, 1) * 255).astype(np.uint8), (W, H), interpolation=cv2.INTER_AREA))
while len(hojas) % 4: hojas.append(np.full((H, W, 3), 255, np.uint8))
S = np.vstack([np.hstack(hojas[i:i + 4]) for i in range(0, len(hojas), 4)]); cv2.imwrite("public/bichos.webp", S, [cv2.IMWRITE_WEBP_QUALITY, 82]); cv2.imwrite("/tmp/a/n2.jpg", S)
