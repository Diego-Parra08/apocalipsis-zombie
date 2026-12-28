# Mapa de la isla desde arriba (public/i/mapa.webp) y datos del mar (public/i/mar.png: R profundidad, G espuma)
import numpy as np, cv2, os
S=1600; K=2; D='public/i/'
gm=np.fromfile(D+'gm.raw',np.uint8).reshape(800,800,4); b=open(D+'ter.bin','rb').read(); h=np.frombuffer(b[:801*801*2],np.int16).reshape(801,801).astype(np.float32)/200
B=np.fromfile(D+'col.bin',np.float32).reshape(-1,11); L=[]
for cx,cy,cz,hx,hy,hz,x,y,z,ww,m in B:
    R=np.array([[1-2*(y*y+z*z),2*(x*y-z*ww),2*(x*z+y*ww)],[2*(x*y+z*ww),1-2*(x*x+z*z),2*(y*z-x*ww)],[2*(x*z-y*ww),2*(y*z+x*ww),1-2*(x*x+y*y)]])
    P=np.array([[a*hx,c*hy,d*hz] for a in(-1,1) for c in(-1,1) for d in(-1,1)])@R.T+[cx,cy,cz]; L.append((P[:,1].max(),P[:,1].min(),P[:,[0,2]],int(m%100),max(hx,hz)))
# espuma: arrecife (lo deja el generador) y alrededor de lo que asoma del agua
esp=np.fromfile(D+'esp.raw',np.uint8).reshape(800,800).astype(np.float32) if os.path.exists(D+'esp.raw') else np.zeros((800,800),np.float32)
m2=np.zeros((1600,1600),np.uint8)
for t,lo,P,m,r in L:
    if lo<-1 and t>-1.5: cv2.fillConvexPoly(m2,cv2.convexHull(((P+400)*2).astype(np.int32)),255)
ob=cv2.GaussianBlur(cv2.dilate(m2,np.ones((5,5),np.uint8)),(0,0),2.2); ob=cv2.resize(ob,(800,800),interpolation=cv2.INTER_AREA).astype(np.float32)*.62
g=np.maximum(esp,ob)*(h[:800,:800]<.4); r=np.clip((h[:800,:800]+10)/12*255,0,255); cv2.imwrite(D+'mar.png',np.dstack([np.zeros((800,800)),g,r]).astype(np.uint8))
hh=cv2.resize(h[:800,:800],(S,S),interpolation=cv2.INTER_CUBIC); G=cv2.resize(gm,(S,S),interpolation=cv2.INTER_LINEAR).astype(np.float32)/255
rng=np.random.default_rng(1); hoja=cv2.GaussianBlur(rng.normal(0,1,(S,S)).astype(np.float32),(0,0),2.4)*4.2; c=np.full((S,S,3),(62,84,46),np.float32)+hoja[...,None]*np.array([11,14,8.])
for k,v in ((0,(128,124,116)),(1,(196,178,138)),(3,(142,112,78))): a=np.clip(G[...,k:k+1]*(1.25 if k==3 else 1),0,1); c=c*(1-a)+np.array(v,np.float32)*a
gx=cv2.Sobel(hh,cv2.CV_32F,1,0,ksize=3)/8*K; gy=cv2.Sobel(hh,cv2.CV_32F,0,1,ksize=3)/8*K; c*=np.clip(1-(gx+gy)*.5,.45,1.5)[...,None]
w=cv2.GaussianBlur((hh<-1.2).astype(np.float32),(0,0),1.2)[...,None]; dep=np.clip((-1.2-hh)/5,0,1)[...,None]; mar=np.array([92,128,126.])*(1-dep)+np.array([38,62,74.])*dep; c=c*(1-w)+mar*w; sp=cv2.resize(esp,(S,S))[...,None]/255*.55; c=c*(1-sp*w)+np.array([190,200,196.])*sp*w
import re; T=open('src/shared/isla.ts').read(); RIO=eval(re.search(r'RIO[^=]*= (\[\[.*?\]\]);',T)[1])
for a,b2 in zip(RIO,RIO[1:]): cv2.line(c,(int((a[0]+400)*2),int((a[1]+400)*2)),(int((b2[0]+400)*2),int((b2[1]+400)*2)),(84,118,118),int((a[3]+b2[3])*.8*2//2*1.2),cv2.LINE_AA)
c+=cv2.GaussianBlur(rng.normal(0,1,(S,S)).astype(np.float32),(0,0),1.1)[...,None]*6; im=c
L=[q for q in L if q[0]>-1.6 and q[4]>.45]; L.sort(key=lambda q:q[0]); sh=np.zeros((S,S),np.float32)
for t,lo,P,m,r in L:
    if t<1.2: continue
    o=min(t-max(0,lo-3),30)*.3; Q=np.concatenate([P,P+[o,o]]); cv2.fillConvexPoly(sh,cv2.convexHull(((Q+400)*K).astype(np.int32)),1.0)
im=im*(1-cv2.GaussianBlur(sh,(0,0),1.0)[...,None]*.38)
for t,lo,P,m,r in L:
    if m in(8,10,43,44) and lo<h[int(np.clip(P[:,1].mean()+400,0,800)),int(np.clip(P[:,0].mean()+400,0,800))]-1 and t<2: continue
    v=min(1,max(0,t)/40); col=np.array([150,142,130.])*(.74+.4*v)
    if m==22: col=np.array([172,166,154.])*(.8+.25*v)
    if m in(20,21,23,24,25): col=np.array([128,112,100.])*(.8+.3*v)
    if m in(26,27): col=np.array([134,106,74.])
    if m in(43,44,10): col=np.array([120,116,108.])
    p=cv2.convexHull(((P+400)*K).astype(np.int32)); cv2.fillConvexPoly(im,p,col.tolist())
    if t>3: cv2.polylines(im,[p],True,(col*.72).tolist(),1,cv2.LINE_AA)
X,Z=np.meshgrid(np.arange(S)/K-400,np.arange(S)/K-400); im=np.clip(im*(1-.12*((X/400)**2+(Z/400)**2))[...,None],0,255).astype(np.uint8); cv2.imwrite(D+'mapa.webp',im[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,84]); cv2.imwrite('/tmp/a/mm.jpg',cv2.resize(im,(1100,1100),interpolation=cv2.INTER_AREA)[...,::-1])
