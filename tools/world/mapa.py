# Dibuja el mapa de la ciudad visto desde arriba (public/w/mapa.webp, 1600x1600, norte arriba)
import numpy as np, cv2, math
S=1600; K=2
gm=np.fromfile('public/w/gm.raw',np.uint8).reshape(800,800,4); b=open('public/w/ter.bin','rb').read(); h=np.frombuffer(b[:801*801*2],np.int16).reshape(801,801).astype(np.float32)/200
hh=cv2.resize(h[:800,:800],(S,S),interpolation=cv2.INTER_CUBIC); g=cv2.resize(gm,(S,S),interpolation=cv2.INTER_LINEAR).astype(np.float32)/255
asf=np.array([88,84,80.]); ace=np.array([134,126,112.]); are=np.array([178,154,116.]); hie=np.array([92,104,58.])
c=asf*(1-g[...,:1])+ace*g[...,:1]; c=c*(1-g[...,1:2]*.75)+are*g[...,1:2]*.75; c=c*(1-g[...,2:3]*.7)+hie*g[...,2:3]*.7
gx=cv2.Sobel(hh,cv2.CV_32F,1,0,ksize=3)/8*K; gy=cv2.Sobel(hh,cv2.CV_32F,0,1,ksize=3)/8*K; c*=np.clip(1-(gx+gy)*.55,.55,1.4)[...,None]
xs=np.arange(S)/K-400; rz=-11+4*np.sin(xs*.021+.6)+1.5*np.sin(xs*.053); X,Z=np.meshgrid(xs,xs); river=(np.abs(Z-rz[None,:])<11)&(X<306); seaM=(X>304)&(Z>-190); w=(river|seaM)&(hh<-.65); wm=cv2.GaussianBlur(w.astype(np.float32),(0,0),1.2)[...,None]; dep=np.clip((-.65-hh)/1.6,0,1)[...,None]; c=c*(1-wm)+(np.array([66,98,104.])*(1-dep*.35))*wm
n=cv2.GaussianBlur(np.random.default_rng(1).normal(0,1,(S,S)).astype(np.float32),(0,0),1.1); c+=n[...,None]*7
B=np.fromfile('public/w/col.bin',np.float32).reshape(-1,11); im=c.astype(np.float32); L=[]
for cx,cy,cz,hx,hy,hz,x,y,z,ww,m in B:
    m=m%100
    if cy<-3 or max(hx,hz)<.5: continue
    R=np.array([[1-2*(y*y+z*z),2*(x*y-z*ww),2*(x*z+y*ww)],[2*(x*y+z*ww),1-2*(x*x+z*z),2*(y*z-x*ww)],[2*(x*z-y*ww),2*(y*z+x*ww),1-2*(x*x+y*y)]])
    P=np.array([[a*hx,b_*hy,d*hz] for a in(-1,1) for b_ in(-1,1) for d in(-1,1)])@R.T+[cx,cy,cz]; L.append((P[:,1].max(),P[:,[0,2]],int(m)))
L.sort(key=lambda q:q[0]); sh=np.zeros((S,S),np.float32)
for t,P,m in L:
    if t<1.2: continue
    o=min(t,46)*.32; Q=np.concatenate([P,P+[o,o]]); cv2.fillConvexPoly(sh,cv2.convexHull(((Q+400)*K).astype(np.int32)),1.0)
sh=cv2.GaussianBlur(sh,(0,0),1.0)[...,None]; im=im*(1-sh*.42)
for t,P,m in L:
    v=min(1,max(0,t)/70); col=np.array([150,142,130.])*(.72+.5*v)
    if m in(22,): col=np.array([150,96,66.])*(.8+.3*v)
    if m in(20,21,23,24,25): col=np.array([112,108,104.])
    if m==26: col=np.array([118,94,68.])
    if t<1.4 and m in(0,7,6): col=np.array([124,118,110.])
    p=cv2.convexHull(((P+400)*K).astype(np.int32)); cv2.fillConvexPoly(im,p,col.tolist())
    if t>3: cv2.polylines(im,[p],True,(col*.72).tolist(),1,cv2.LINE_AA)
v=1-.25*((X/400)**2+(Z/400)**2)[...,None]*.5; im=np.clip(im*v,0,255).astype(np.uint8); cv2.imwrite('public/w/mapa.webp',im[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,84]); cv2.imwrite('/tmp/a/mapa.jpg',cv2.resize(im,(1000,1000),interpolation=cv2.INTER_AREA)[...,::-1])
