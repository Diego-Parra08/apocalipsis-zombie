# Paso 2: python3 tools/ropa/saca.py. Guarda public/c/s_*_m.webp y escribe la luz media de cada zona (MEDIA, en src/shared/ropa.ts)
from zonas import *
import os
def medias(D,m):
    L=(D['im']**2.2)@np.array([.3,.59,.11]); cab=D['cab']>.5; M=np.stack([m[...,0]*~cab,m[...,1],m[...,2],m[...,0]*cab],-1); return L,M,[float((L*M[...,i]).sum()/max(1,M[...,i].sum())) for i in range(4)]
N=['medica','bombero','militar','policia','ingeniero','atleta','lenador','mecanica','repartidor','quimico'];O={}; tot=0
for n in N:
    D=carga(n); m=zonas(n,D); L,M,md=medias(D,m); O[n]=[round(x,4) for x in md]; f=f'public/c/s_{n}_m.webp'; cv2.imwrite(f,(m[...,::-1]*255).round().astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,72]); tot+=os.path.getsize(f); print(n,os.path.getsize(f)//1024,'KB',O[n])
