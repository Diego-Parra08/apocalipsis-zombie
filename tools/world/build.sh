# Genera los dos mapas: la ciudad (public/w) y la isla (public/i). SOLO=w o SOLO=i hace uno; RAPIDO=1 no recalcula la luz del cielo
set -e
suelo() { python3 -c "
import numpy as np,cv2,os
g=np.fromfile('$1gm.raw',np.uint8).reshape(800,800,4); g=cv2.GaussianBlur(g,(0,0),.6)
cv2.imwrite('$1suelo_a.png',g[...,[2,1,0]]); cv2.imwrite('$1suelo_b.png',g[...,3])"; }
gcc -O3 -march=native -ffast-math -o /tmp/a/sky tools/world/sky.c -lm -lpthread 2>/dev/null
for M in w i; do
  [ -n "$SOLO" ] && [ "$SOLO" != "$M" ] && continue
  D=public/$M/; mkdir -p $D; F=$([ $M = w ] && echo city || echo isla)
  npx esbuild tools/world/$F.ts --bundle --platform=node --format=esm --outfile=/tmp/a/$F.mjs --log-level=error && node /tmp/a/$F.mjs
  suelo $D
  DIR=$D node tools/world/nav.mjs
  if [ $M = w ]; then python3 tools/world/mapa.py; else python3 tools/world/mapa_isla.py; fi
  [ -n "$RAPIDO" ] || /tmp/a/sky $D
  rm -f ${D}gm.raw ${D}esp.raw
done
