set -e
npx esbuild tools/world/city.ts --bundle --platform=node --format=esm --outfile=/tmp/a/city.mjs --log-level=error && node /tmp/a/city.mjs
python3 -c "
import numpy as np,cv2
g=np.fromfile('/tmp/a/gm.raw',np.uint8).reshape(800,800,4); g=cv2.GaussianBlur(g,(0,0),.6)
cv2.imwrite('public/w/suelo_a.png',g[...,[2,1,0]]); cv2.imwrite('public/w/suelo_b.png',g[...,3])"
node tools/world/nav.mjs
python3 tools/world/mapa.py
[ -x /tmp/a/sky ] || gcc -O3 -march=native -ffast-math -o /tmp/a/sky tools/world/sky.c -lm -lpthread
[ -n "$RAPIDO" ] || /tmp/a/sky
