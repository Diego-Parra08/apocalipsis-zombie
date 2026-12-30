# Paso 1: python3 tools/ropa/prepara.py (desde la carpeta del proyecto). Pinta huesos y posicion sobre cada textura, en /tmp/ropa
import os; os.makedirs('/tmp/ropa',exist_ok=True)
from leer import *
N=['medica','bombero','militar','policia','ingeniero','atleta','lenador','mecanica','repartidor','quimico']
G={'brazo':['LUp','RUp','LFore','RFore'],'torso':['Spine','Spine1','Spine2','LClav','RClav'],'cuello':['Neck'],'cab':['Head','Jaw'],'pelv':['Pelvis'],'pier':['LThigh','RThigh','LCalf','RCalf'],'pie':['LFoot','RFoot','LToe','RToe'],'mano':['LHand','RHand','LFA','RFA','LFB','RFB','LTh','RTh'],'ante':['LFore','RFore']}
for n in N:
    r=lee('s_'+n); im=cv2.imread(f'public/c/s_{n}_c.webp')[...,::-1]; h,w=im.shape[0]//2,im.shape[1]//2; im=cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA)
    at=np.concatenate([r['pos'],r['nor']]+[r['W'][:,[JI[j] for j in G[k]]].sum(1,keepdims=True) for k in G],1); o,ok=pinta(r,at,w,h); np.savez(f'/tmp/ropa/{n}.npz',im=im,at=o.astype('f2'),ok=ok); print(n,ok.mean())
