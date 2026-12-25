# Empaqueta las texturas PBR (Poly Haven y ambientCG, CC0) en capas: _c = color, _n = normal.xy + rugosidad
import cv2,numpy as np,os,glob,json
T='/tmp/a/tex/'; O='/home/claude/apocalipsis-zombie/public/t/'
L=[('asphalt_02',3,0,0),('cracked_concrete',4,0,0),('concrete_pavement_02',3,0,0),('dense_sand',3,0,0),('grass_path_3',3,0,0),('concrete_debris',3,0,0),('dirt_floor',3,0,0),
('concrete_wall_008',4,0,0),('dirty_concrete',4,0,0),('cracked_concrete_wall',4,0,0),('hacked_concrete',3,0,0),('worn_plaster_wall',4,0,0),('peeling_painted_wall',3,.85,0),('painted_plaster_wall',4,.6,0),('damaged_plaster',4,0,0),
('worn_brick_wall',2.5,0,0),('red_brick_03',2.5,.12,0),('red_brick_plaster_patch_02',3,.1,0),('long_white_tiles',2,0,0),('worn_tile_floor',3,0,0),('rusty_corrugated_iron',3,0,.6),('worn_corrugated_iron',3,0,.6),('rusty_painted_metal',3,1,.3),
('rusty_metal_02',2,0,.6),('rusty_metal_04',2,.3,.6),('metal_plate_02',2,0,.7),('weathered_planks',2,0,0),('old_wood_floor',3,0,0),('dirty_carpet',3,0,0),('tarred_gravel',4,0,0),('concrete_floor_damaged_01',4,0,0),('rectangular_facade_tiles',3,.3,0),
('granite_tile_03',3,.3,0),('painted_metal_shutter',3,.4,.4),('OfficeCeiling001',2.4,0,0)]
def g(n,ks):
    for f in sorted(os.listdir(T+n)):
        if any(k in f.lower() for k in ks): return cv2.imread(T+n+'/'+f)
def save(i,c,nr):
    for s,d in ((1024,'h'),(512,'l')):
        os.makedirs(O+d,exist_ok=True)
        cc=c if s==c.shape[0] else cv2.resize(c,(s,s),interpolation=cv2.INTER_AREA); nn=nr if s==nr.shape[0] else cv2.resize(nr,(s,s),interpolation=cv2.INTER_AREA)
        cv2.imwrite(f'{O}{d}/{i}_c.webp',cc,[cv2.IMWRITE_WEBP_QUALITY,80 if s==1024 else 82]); cv2.imwrite(f'{O}{d}/{i}_n.jpg',nn,[1,84,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,0x111111])
meta=[]
def pack(c,n,r,ao,des):
    c=c.astype(np.float32); 
    if ao is not None: c=c*(.45+.55*ao[...,:1].astype(np.float32)/255)
    if des:
        gr=c@np.array([.114,.587,.299],np.float32); c=c*(1-des)+gr[...,None]*des
        if des>=.6: c=np.clip(c*(150/max(1,c.mean())),0,255)
    nr=np.dstack([r[...,0] if r.ndim==3 else r, n[...,1], n[...,2]])  # BGR: B=rug, G=ny, R=nx
    return np.clip(c,0,255).astype(np.uint8),nr
for i,(n,tile,des,met) in enumerate(L):
    c=g(n,['_diff','_color']); no=g(n,['nor_gl','normalgl']); r=g(n,['_rough_1k','roughness']); ao=g(n,['_ao_1k','ambientocc'])
    if r is None: r=g(n,['_arm'])[...,1]
    a,b=pack(c,no,r,ao,des); save(i,a,b); meta.append((n,tile,met))
rng=np.random.default_rng(5)
def noise(s,f,o=5):
    a=np.zeros((s,s),np.float32); am=1;t=0
    for k in range(o):
        m=f*2**k; q=rng.random((m,m)).astype(np.float32); q=np.pad(q,((0,1),(0,1)),'wrap'); yy,xx=np.mgrid[0:s,0:s].astype(np.float32)*(m/s); a+=am*cv2.remap(q,xx,yy,cv2.INTER_LINEAR); t+=am; am*=.55
    return a/t
S=1024; wall=cv2.imread(O+'h/13_c.webp').astype(np.float32); wn=cv2.imread(O+'h/13_n.jpg')
def glass():
    n=noise(S,4); st=noise(S,16); st=cv2.resize(st[:S//8],(S,S)); d=np.clip(n*.9+st*.5-.45,0,1)[...,None]
    c=np.array([34,31,26])*(1-d)+np.array([92,104,110])*d; nr=np.zeros((S,S,3),np.uint8); nr[...,1:]=128; nr[...,0]=np.clip(28+d[...,0]*210,0,255); return c.astype(np.uint8),nr
i=len(L); a,b=glass(); save(i,a,b); meta.append(('cristal',3,0)); G=a
def facade(kind):
    global wall
    c=np.clip(wall*1.12,0,255).copy(); nr=wn.copy(); N=4; k=S//N
    for y in range(N):
        for x in range(N):
            x0,y0=x*k,y*k
            if kind=='res': r=(int(.27*k),int(.2*k),int(.73*k),int(.74*k))
            elif kind=='of': r=(int(.05*k),int(.10*k),int(.95*k),int(.76*k))
            else: r=(int(.1*k),int(.16*k),int(.9*k),int(.82*k))
            X0,Y0,X1,Y1=x0+r[0],y0+r[1],x0+r[2],y0+r[3]
            c[Y1:min(Y1+int(.22*k),y0+k),X0+6:X1-6]*=np.linspace(.62,1,min(int(.22*k),y0+k-Y1))[:,None,None]
            c[Y0-8:Y1+10,X0-8:X1+8]*=.72; f=np.array([120,125,128]) if kind!='of' else np.array([70,72,74])
            c[Y0:Y1,X0:X1]=f*(.8+.4*rng.random()); m=6
            cols=2 if kind=='res' else 3; W=(X1-X0-m)//cols; rows=1 if kind=='res' else 2 if kind=='of' else 3; Hh=(Y1-Y0-m)//rows
            for q in range(cols):
                for w in range(rows):
                    a0,b0=X0+m+q*W,Y0+m+w*Hh; a1,b1=a0+W-m,b0+Hh-m; t=rng.random()
                    if t<.42: v=G[b0:b1,a0:a1].astype(np.float32)*(.8+.5*rng.random()); ro=60
                    elif t<.80: v=np.full((b1-b0,a1-a0,3),7.); v+=np.linspace(0,14,b1-b0)[:,None,None]; ro=230
                    elif t<.9: v=np.full((b1-b0,a1-a0,3),1.)*np.array([92,108,118])*(.5+.2*rng.random()); v*=(.85+.15*np.sin(np.arange(a1-a0)*.5))[None,:,None]; ro=230
                    else: v=np.full((b1-b0,a1-a0,3),1.)*np.array([48,66,84])*(.7+.4*rng.random()); v*=(1-.35*((np.arange(b1-b0)//max(4,(b1-b0)//6))%2))[:,None,None]; ro=220
                    c[b0:b1,a0:a1]=v; nr[b0:b1,a0:a1]=(ro,128,128)
                    if .42<=t<.62:
                        for _ in range(3):
                            p=np.array([[a0+rng.integers(0,a1-a0),b1],[a0+rng.integers(0,a1-a0),b1],[a0+rng.integers(0,a1-a0),b1-rng.integers(8,(b1-b0)//2+9)]]); cv2.fillPoly(c,[p],(70,72,66))
        c[(y+1)*k-7:(y+1)*k-1]*=.7
    dr=noise(S,8); c*=(.72+.5*dr)[...,None]
    return np.clip(c,0,255).astype(np.uint8),nr
for kd,t in (('res',16),('of',16),('ind',16)): a,b=facade(kd); save(len(meta),a,b); meta.append(('fachada_'+kd,t,0))
json.dump(meta,open(O+'capas.json','w')); print(len(meta),[ (i,m[0]) for i,m in enumerate(meta)])
# atlas de calcomanias 4x4 (RGBA)
A=np.zeros((2048,2048,4),np.uint8)
def put(ix,rgb,al): 
    y,x=(ix//4)*512,(ix%4)*512; A[y:y+512,x:x+512,:3]=cv2.resize(rgb,(512,512),interpolation=cv2.INTER_AREA); A[y:y+512,x:x+512,3]=cv2.resize(al,(512,512),interpolation=cv2.INTER_AREA)
def cg(n): 
    d=T+n+'/'; f={('c' if '_Color' in x else 'o' if 'Opacity' in x else 'z'):x for x in os.listdir(d)}; return cv2.imread(d+f['c']),cv2.imread(d+f['o'],0)
c,o=cg('GraffitiSet001'); h=c.shape[0]//4
for q in range(4): put(q,(c[q*h:(q+1)*h,0:h*2]*np.array([.6,.6,.6])).astype(np.uint8),(o[q*h:(q+1)*h,0:h*2]*.85).astype(np.uint8))
try: c,o=cg('Leaking003'); put(4,(c*.45).astype(np.uint8),(o*.8).astype(np.uint8)); put(5,np.full_like(c,12),(o[:, ::-1]*.9).astype(np.uint8))
except Exception as e: print('leak',e,os.listdir(T+'Leaking003'))
c,o=cg('AsphaltDamageSet001'); hh=c.shape[0]//2; put(6,(c[:hh,:hh]*.8).astype(np.uint8),o[:hh,:hh])
c,o=cg('ScatteredLeaves003'); put(7,(c*.8).astype(np.uint8),o)
def text(ix,lines,col,sc=2.6,th=12):
    im=np.zeros((512,512),np.uint8); y=120
    for l in lines:
        (w,h),_=cv2.getTextSize(l,cv2.FONT_HERSHEY_SCRIPT_SIMPLEX if ix%2 else cv2.FONT_HERSHEY_SIMPLEX,sc,th); s=min(sc,sc*480/max(w,1)); x=int(256-w*s/sc/2)
        cv2.putText(im,l,(x,y+60),cv2.FONT_HERSHEY_SCRIPT_SIMPLEX if ix%2 else cv2.FONT_HERSHEY_SIMPLEX,s,255,th,cv2.LINE_AA); y+=int(140*s/sc+30)
        for _ in range(4):
            xx=int(rng.integers(max(0,x),max(1,x+int(w*s/sc)))); ln=int(rng.integers(20,120)); ys=np.where(im[:,min(xx,511)]>0)[0]
            if len(ys): cv2.line(im,(xx,ys[-1]),(xx,min(511,ys[-1]+ln)),255,3)
    n=noise(512,16); a=(cv2.GaussianBlur(im,(0,0),1.2)*np.clip(n*2.6-.4,0,1)).astype(np.uint8); put(ix,np.full((512,512,3),col,np.uint8),a)
text(8,['NO ENTREIS','AL METRO'],(20,18,110)); text(9,['Nos fuimos','al puerto'],(190,195,200)); text(10,['ELLOS','TREPAN'],(20,18,120),3.2,16); text(11,['Lucia, papa','esta en el','hospital'],(160,170,60)); text(12,['ZONA','INFECTADA'],(20,120,200),3,18)
def blood(ix,n):
    im=np.zeros((512,512),np.float32)
    for _ in range(n):
        an=rng.random()*6.28; d=abs(rng.normal())*85; cv2.circle(im,(int(256+np.cos(an)*d),int(256+np.sin(an)*d)),int(max(2,70*np.exp(-d/60)*rng.random()+2)),1,-1,cv2.LINE_AA)
    im=np.clip(cv2.GaussianBlur(im,(0,0),2)*(.6+.8*noise(512,8)),0,1); put(ix,np.dstack([np.full((512,512),v,np.float32) for v in (6,5,58)]).astype(np.uint8),(im*245).astype(np.uint8))
blood(13,60); blood(14,140)
im=np.zeros((512,512),np.float32); cv2.circle(im,(256,256),150,1,-1); im=cv2.GaussianBlur(im,(0,0),45)*(.5+noise(512,8)); put(15,np.full((512,512,3),10,np.uint8),(np.clip(im,0,1)*230).astype(np.uint8))
cv2.imwrite(O+'decal.webp',A,[cv2.IMWRITE_WEBP_QUALITY,85])
# hiedra (racimos)
c,o=cg('LeafSet029'); m=o>100; H=1024; iv=np.zeros((H,H,4),np.float32); n,lab,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8)); lv=[]
for q in range(1,n):
    x,y,w,h,ar=st[q]
    if ar>3000: lv.append((c[y:y+h,x:x+w],(lab[y:y+h,x:x+w]==q).astype(np.uint8)*255))
for q in range(420):
    a,b=lv[rng.integers(len(lv))]; s=rng.uniform(70,125)/max(a.shape[:2]); a=cv2.resize(a,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); b=cv2.resize(b,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); an=rng.uniform(-70,70); D=int(np.hypot(*a.shape[:2]))+2; M=cv2.getRotationMatrix2D((a.shape[1]/2,a.shape[0]/2),an,1); M[:,2]+=[(D-a.shape[1])/2,(D-a.shape[0])/2]; a=cv2.warpAffine(a,M,(D,D)); b=cv2.warpAffine(b,M,(D,D))
    y=rng.random()**1.3; xc=.5+(rng.random()-.5)*(1-y*.75)*.95; X=int(xc*H-D/2); Y=int(y*.93*H-D/2); x0,y0=max(X,0),max(Y,0); x1,y1=min(X+D,H),min(Y+D,H)
    if x1<=x0 or y1<=y0: continue
    aa=(b[y0-Y:y1-Y,x0-X:x1-X]/255.)[...,None]; sh=.35+.65*q/420; iv[y0:y1,x0:x1,:3]=iv[y0:y1,x0:x1,:3]*(1-aa)+a[y0-Y:y1-Y,x0-X:x1-X]*aa*sh*np.array([.55,.8,.62]); iv[y0:y1,x0:x1,3:]=np.maximum(iv[y0:y1,x0:x1,3:],aa*255)
cv2.imwrite(O+'hiedra.webp',np.clip(cv2.resize(iv,(512,512),interpolation=cv2.INTER_AREA),0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,85])
nz=np.dstack([noise(256,4,6),noise(256,8,5),noise(256,32,3)]); nz=(nz-nz.min((0,1)))/(np.ptp(nz,(0,1))); cv2.imwrite(O+'ruido.png',(nz*255).astype(np.uint8))
