"""Pintadas de las paredes, en ingles. Cambia solo las casillas 8 a 12 de public/t/decal.webp"""
import numpy as np, cv2, sys
from PIL import Image, ImageDraw, ImageFont
F = sys.argv[1]; P = 'public/t/decal.webp'; A = cv2.imread(P, -1); rng = np.random.default_rng(5)
def ruido(n, k): return cv2.resize(rng.random((k, k)).astype(np.float32), (n, n), interpolation=cv2.INTER_CUBIC)
def pinta(ix, lineas, col, tam=130, gotas=5):
    im = Image.new('L', (512, 512)); d = ImageDraw.Draw(im); f = ImageFont.truetype(F, tam)
    while max(d.textlength(l, font=f) for l in lineas) > 478: tam -= 4; f = ImageFont.truetype(F, tam)
    alto = tam * 1.12; y = (512 - alto * len(lineas)) / 2 - 18
    for l in lineas: w = d.textlength(l, font=f); d.text(((512 - w) / 2 + rng.integers(-10, 10), y), l, font=f, fill=255); y += alto
    im = cv2.warpAffine(np.array(im), cv2.getRotationMatrix2D((256, 256), float(rng.uniform(-3, 3)), 1), (512, 512)); xs = np.where(im.max(0) > 0)[0]
    for _ in range(gotas * len(lineas)):
        x = int(rng.choice(xs)); r = np.where(im[:, x] > 120)[0]; r = r[np.where(np.diff(r, append=9999) > 1)[0]]
        if len(r): y0 = int(rng.choice(r)); n = int(rng.integers(18, 95)); g = int(rng.integers(2, 4)); cv2.line(im, (x, y0), (x, min(500, y0 + n)), 235, g, cv2.LINE_AA); cv2.circle(im, (x, min(500, y0 + n)), g, 235, -1, cv2.LINE_AA)
    halo = cv2.GaussianBlur(im, (0, 0), 7).astype(np.float32) * .28; a = np.maximum(cv2.GaussianBlur(im, (0, 0), 1.1).astype(np.float32) * np.clip(ruido(512, 40) * 1.6 + .15, .35, 1), halo * (rng.random((512, 512)) > .35))
    y, x = (ix // 4) * 512, (ix % 4) * 512; A[y:y + 512, x:x + 512, :3] = col; A[y:y + 512, x:x + 512, 3] = np.clip(a, 0, 255).astype(np.uint8)
pinta(8, ['STAY OUT', 'OF THE', 'METRO'], (20, 18, 110)); pinta(9, ['We left', 'for the port'], (190, 195, 200)); pinta(10, ['THEY', 'CLIMB'], (20, 18, 120), 190); pinta(11, ['Lucia,', 'dad is at', 'the hospital'], (160, 170, 60)); pinta(12, ['INFECTED', 'ZONE'], (20, 120, 200), 150)
cv2.imwrite(P, A, [cv2.IMWRITE_WEBP_QUALITY, 90])
al = A[1024:1024 + 1024, :, 3:] / 255.; cv2.imwrite('/tmp/a/n1.jpg', cv2.resize((A[1024:, :, :3] * al + np.array([150, 160, 165]) * (1 - al)).astype(np.uint8), (1280, 640)))
