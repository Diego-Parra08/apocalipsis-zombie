# Capas 39 y 40: fachadas lejanas de muro cortina (cristal) y de bandas de ventanas. Parten de las capas ya empaquetadas.
import cv2,numpy as np,json
O='public/t/'; rng=np.random.default_rng(11); S=1024; N=4; k=S//N
def noise(s,f,o=5):
    a=np.zeros((s,s),np.float32); am=1;t=0
    for q0 in range(o):
        m=f*2**q0; q=rng.random((m,m)).astype(np.float32); q=np.pad(q,((0,1),(0,1)),'wrap'); yy,xx=np.mgrid[0:s,0:s].astype(np.float32)*(m/s); a+=am*cv2.remap(q,xx,yy,cv2.INTER_LINEAR); t+=am; am*=.55
    return a/t
G=cv2.imread(O+'h/35_c.webp').astype(np.float32); wall=cv2.imread(O+'h/7_c.webp').astype(np.float32); wn=cv2.imread(O+'h/7_n.jpg')
def pane(c,nr,x0,y0,x1,y1,sky):
    h,w=y1-y0,x1-x0; t=rng.random(); gy=np.linspace(0,1,h)[:,None,None]
    if t<.17: v=np.full((h,w,3),8.)+gy*12; ro=230
    elif t<.24: v=np.full((h,w,3),1.)*np.array([86,98,104])*(.5+.25*rng.random()); ro=225
    else: v=(np.array(sky)*(.62+.5*rng.random())*(1.12-.42*gy))*.72+G[y0:y1,x0:x1]*.35; ro=48
    c[y0:y1,x0:x1]=v; nr[y0:y1,x0:x1]=(ro,128,128)
    if t<.17 and rng.random()<.7:
        for _ in range(3): cv2.fillPoly(c,[np.array([[x0+rng.integers(0,w),y1],[x0+rng.integers(0,w),y1],[x0+rng.integers(0,w),y1-rng.integers(8,h//2+9)]])],(96,98,88))
def fin(c,nr,n):
    st=cv2.resize(noise(S,16)[:S//8],(S,S)); dr=noise(S,6); c*=(.74+.34*dr+.18*st-.08)[...,None]; c=np.clip(c,0,255).astype(np.uint8)
    for s,d in ((1024,'h'),(512,'l')):
        a=c if s==S else cv2.resize(c,(s,s),interpolation=cv2.INTER_AREA); b=nr if s==S else cv2.resize(nr,(s,s),interpolation=cv2.INTER_AREA)
        cv2.imwrite(f'{O}{d}/{n}_c.webp',a,[cv2.IMWRITE_WEBP_QUALITY,82]); cv2.imwrite(f'{O}{d}/{n}_n.jpg',b,[1,84,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,0x111111])
# 39 muro cortina: antepecho opaco, vidrio de suelo a techo y montantes finos
c=np.full((S,S,3),1.,np.float32)*np.array([74,70,64]); nr=np.zeros((S,S,3),np.uint8); nr[...]=(120,128,128)
for y in range(N):
    for x in range(N):
        x0,y0=x*k,y*k; sp=int(.80*k); c[y0+sp:y0+k,x0:x0+k]=np.array([62,56,48])*(.85+.3*rng.random()); nr[y0+sp:y0+k,x0:x0+k]=(90,128,128); w=k//2
        for q in range(2): pane(c,nr,x0+q*w+5,y0+5,x0+(q+1)*w-2,y0+sp-3,(150,138,118))
        c[y0+sp-3:y0+sp+4,x0:x0+k]=(112,110,106); c[y0:y0+k,x0:x0+7]=(128,126,120); c[y0:y0+k,x0+7:x0+11]*=.5
fin(c,nr,39)
# 40 bandas: antepecho de hormigon y ventana corrida
c=np.clip(wall*1.05,0,255); nr=wn.copy()
for y in range(N):
    for x in range(N):
        x0,y0=x*k,y*k; b0,b1=int(.04*k),int(.60*k); c[y0+b0:y0+b1,x0:x0+k]=(58,58,56); w=k//3
        for q in range(3): pane(c,nr,x0+q*w+3,y0+b0+5,x0+(q+1)*w-2,y0+b1-4,(134,130,120))
        c[y0+b1:y0+b1+9,x0:x0+k]*=1.12; c[y0+b1+9:y0+b1+60,x0:x0+k]*=np.linspace(.66,1,51)[:,None,None]; c[y0+k-8:y0+k,x0:x0+k]*=.6
fin(c,nr,40)
m=json.load(open(O+'capas.json'))[:39]+[['fachada_cristal',16,0],['fachada_banda',16,0]]; json.dump(m,open(O+'capas.json','w')); print(len(m))
cv2.imwrite('/tmp/a/fach.jpg',np.hstack([cv2.imread(O+f'l/{n}_c.webp') for n in (37,39,40)]))
