# Sonidos del mar, la cascada, la selva y el chapoteo de la isla: ruido filtrado hecho aqui (sin grabaciones de nadie). Uso: python3 tools/sonidos_isla.py
import numpy as np, subprocess
SR = 44100; O = 'public/s/'; rng = np.random.default_rng(12)
def banda(n, a, b, p=.5):  # ruido periodico (sin salto al repetirse) entre a y b Hz
    F = np.fft.rfftfreq(n, 1 / SR); m = 1 / (1 + (a / np.maximum(F, 1)) ** 6) / (1 + (F / b) ** 6) / np.maximum(F, 20) ** p; x = np.fft.irfft(m * np.exp(2j * np.pi * rng.random(len(F))), n); return x / x.std()
def sale(n, x, br='64k', pk=.8):
    x = x / np.abs(x).max() * pk; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', br, O + n + '.mp3'], input=x.astype('<f4').tobytes(), check=True)
def olas():
    n = 18 * SR; t = np.arange(n) / SR; y = np.zeros(n); G = banda(n, 60, 260, .8); M = banda(n, 250, 1300, .6); A = banda(n, 1200, 7000, .5)
    for t0, f in ((1.5, 1.), (7.2, .72), (12.6, .9)):
        u = (t - t0 + 9) % 18 - 9; sube = np.clip((u + 2.6) / 2.6, 0, 1) ** 2.2; cae = np.exp(-np.maximum(u, 0) / 1.7); e = np.where(u < 0, sube, cae) * (u > -2.6); y += f * (G * e * .9 + M * e ** 1.4 * .75 + A * np.where(u < -.4, 0, np.clip((u + .4) / .5, 0, 1) * np.exp(-np.maximum(u, 0) / 2.4)) * .42)
    sale('olas', y + G * .16 + M * .07)
def cascada(): n = 7 * SR; sale('cascada', banda(n, 90, 500, .5) * .8 + banda(n, 500, 3200, .45) + banda(n, 3000, 9000, .3) * .45, '64k', .7)
def selva():  # chicharras lejanas y grillos
    n = 14 * SR; t = np.arange(n) / SR; y = np.zeros(n)
    for f, k, m, a in ((4300, 11, 2, .5), (5200, 14, 3, .34), (3500, 9, 1, .3)): y += banda(n, f * .96, f * 1.04, 0) * (.55 + .45 * np.sin(2 * np.pi * k * t)) * (.5 + .5 * np.sin(2 * np.pi * m * t / 14 + f)) ** 2 * a
    for t0, f in ((2.1, 2500), (5.9, 2100), (6.5, 2100), (10.8, 2700)):
        for j in range(3): u = t - t0 - j * .16; e = np.exp(-((u - .05) / .028) ** 2); y += np.sin(2 * np.pi * (f + 500 * np.clip(u, 0, .1) / .1) * u) * e * .8
    sale('selva', y + banda(n, 200, 900, .6) * .05, '48k', .55)
def chapuzon(i):
    n = int(.9 * SR); t = np.arange(n) / SR; y = banda(n, 150, 900, .5) * np.exp(-t / .09) * 1.2 + banda(n, 700, 6000, .4) * np.minimum(t / .02, 1) * np.exp(-t / .2)
    for _ in range(9): u = t - rng.uniform(.08, .6); f = rng.uniform(500, 1500); y += np.where(u > 0, np.sin(2 * np.pi * f * (1 + u * 3) * u) * np.exp(-np.maximum(u, 0) / .03), 0) * .5
    sale(f'agua{i}', y * np.minimum((n - np.arange(n)) / (SR * .1), 1), '64k', .85)
def tos(i):  # tos al despertar: dos o tres golpes de aire por la garganta
    n = int(1.5 * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for t0, a in ((.03, 1.), (.42, .8), (.80, .5))[:3 - i % 2 + 1]:
        u = t - t0; e = np.where(u > 0, np.minimum(u / .012, 1) * np.exp(-np.maximum(u, 0) / .085), 0); v = np.where(u > .05, np.minimum((u - .05) / .02, 1) * np.exp(-np.maximum(u - .05, 0) / .07), 0); f0 = 150 - 25 * i; z = np.sign(np.sin(2 * np.pi * f0 * u * (1 - .35 * np.clip(u, 0, .3)))) * .35; w = z * v
        W = np.fft.rfft(w); F = np.fft.rfftfreq(n, 1 / SR); W *= sum(g / (1 + ((F - c) / b) ** 2) for c, b, g in ((640, 110, 1.), (1180, 160, .7), (2500, 260, .35))); y += a * (banda(n, 500, 2800, .4) * e * .5 + np.fft.irfft(W, n) * 1.4)
    sale(f'tos{i}', y, '64k', .8)
olas(); cascada(); selva(); [chapuzon(i) for i in range(3)]; [tos(i) for i in range(2)]
