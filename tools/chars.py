# Convierte los avatares de Microsoft Rocketbox (MIT) a un formato propio con esqueleto comun de 29 huesos en pose T,
# 3 niveles de detalle y texturas en atlas. Los zombies reciben piel muerta, sangre y suciedad pintadas por posicion 3D.
import bpy, numpy as np, cv2, json, struct, sys, os, glob
A='/tmp/a'; OUT=A+'/out/chars'
J="Pelvis Spine Spine1 Spine2 Neck Head Jaw LClav LUp LFore LHand LFA LFB LTh RClav RUp RFore RHand RFA RFB RTh LThigh LCalf LFoot LToe RThigh RCalf RFoot RToe".split()
P=[-1,0,1,2,3,4,5,3,7,8,9,10,11,10,3,14,15,16,17,18,17,0,21,22,23,0,25,26,27]
def rbname(b):
    n=b.replace('Bip01 ','').replace('Bip01','')
    s='L' if n.startswith('L ') else 'R' if n.startswith('R ') else ''
    m=n[2:] if s else n
    if s:
        t={'Clavicle':'Clav','UpperArm':'Up','Forearm':'Fore','Hand':'Hand','Thigh':'Thigh','Calf':'Calf','Foot':'Foot','Toe0':'Toe'}
        if m in t: return s+t[m]
        if m.startswith('Finger'):
            f=m[6:]
            if f[0]=='0': return s+'Th'
            return s+('FA' if len(f)==1 else 'FB')
        if m.startswith('Toe'): return s+'Toe'
    t={'Pelvis':'Pelvis','Spine':'Spine','Spine1':'Spine1','Spine2':'Spine2','Neck':'Neck','Head':'Head','MJaw':'Jaw','MBottomLip':'Jaw','MTongue':'Jaw','LMouthBottom':'Jaw','RMouthBottom':'Jaw'}
    return t.get(n,'Head')
REP={'LFA':'Bip01 L Finger2','LFB':'Bip01 L Finger21','LTh':'Bip01 L Finger0','RFA':'Bip01 R Finger2','RFB':'Bip01 R Finger21','RTh':'Bip01 R Finger0','LToe':'Bip01 L Toe0','RToe':'Bip01 R Toe0','Jaw':'Bip01 MJaw'}
def conv(p): p=np.asarray(p,float); return np.stack([p[...,0],p[...,2],-p[...,1]],-1)
M=np.array([[1,0,0],[0,0,1],[0,-1,0]],float)
def rot_between(a,b):
    a=a/np.linalg.norm(a); b=b/np.linalg.norm(b); v=np.cross(a,b); c=a@b
    if c>0.99999: return np.eye(3)
    K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c)
def basis(d,s):
    d=d/np.linalg.norm(d); n=np.cross(d,s); n/=np.linalg.norm(n); return np.stack([d,n,np.cross(d,n)],1)
SRC=json.load(open(A+'/out/srcT.json')) if os.path.exists(A+'/out/srcT.json') else None
def load(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=f'{A}/av/{name}/Export/{name}.fbx')
    arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; bpy.context.view_layer.update()
    bones={b.name:(conv(np.array(arm.matrix_world@b.head_local)), M@np.array((arm.matrix_world.to_3x3().normalized()@b.matrix_local.to_3x3()))) for b in arm.data.bones}
    return arm,bones
def tpose(bones):
    names={}
    for b in bones:
        j=rbname(b)
        if j not in names: names[j]=b
    names.update({k:v for k,v in REP.items() if v in bones})
    names['Head']='Bip01 Head'
    pos={j:bones[names[j]][0] for j in J}
    S={k:np.array(v) for k,v in SRC['pos'].items()}
    R={j:np.eye(3) for j in J}
    for s in 'LR':
        for a,b in (('Up','Fore'),('Fore','Hand'),('Thigh','Calf'),('Calf','Foot')):
            R[s+a]=rot_between(pos[s+b]-pos[s+a],S[s+b]-S[s+a])
        f1,f4=bones[f'Bip01 {s} Finger1'][0],bones[f'Bip01 {s} Finger4'][0]
        Bd=basis(pos[s+'FA']-pos[s+'Hand'],f4-f1); Bs=basis(S[s+'FA']-S[s+'Hand'],S[s+'F4']-S[s+'F1'])
        R[s+'Hand']=Bs@Bd.T
        for k,k2 in (('FA','FB'),):
            d=pos[s+k2]-pos[s+k]; R[s+k]=rot_between(R[s+'Hand']@d,S[s+k2]-S[s+k])@R[s+'Hand']
        R[s+'FB']=R[s+'FA']; R[s+'Th']=R[s+'Hand']; R[s+'Foot']=np.eye(3); R[s+'Toe']=np.eye(3)
    q={}
    for i,j in enumerate(J):
        if P[i]<0: q[j]=pos[j].copy()
        else: p=J[P[i]]; q[j]=q[p]+R[p]@(pos[j]-pos[p])
    return pos,R,q,names
def meshdata(arm,ratio=1.0):
    ob=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)>300]
    ob=max(ob,key=lambda o:len(o.data.polygons)); 
    md=None
    if ratio<1:
        md=ob.modifiers.new('d','DECIMATE'); md.ratio=ratio
        for m in ob.modifiers:
            if m.type=='ARMATURE': m.show_viewport=False
    dg=bpy.context.evaluated_depsgraph_get(); ev=ob.evaluated_get(dg) if ratio<1 else ob; me=ev.data if ratio<1 else ob.data
    me.calc_loop_triangles()
    vg=[g.name for g in ob.vertex_groups]
    mw=ob.matrix_world; co=np.array([mw@v.co for v in me.vertices]); co=conv(co)
    W=np.zeros((len(co),len(J)))
    for v in me.vertices:
        for g in v.groups: W[v.index,J.index(rbname(vg[g.group]))]+=g.weight
    nl=np.array([n.vector for n in me.corner_normals]); nl=conv((np.array(mw.to_3x3().normalized())@nl.T).T)
    uv=np.array([d.uv for d in me.uv_layers[0].data])
    tris=[(t.loops[:],t.vertices[:],t.material_index) for t in me.loop_triangles]
    mats=[m.name if m else '' for m in ob.data.materials]
    if md: ob.modifiers.remove(md)
    return co,W,nl,uv,tris,mats
def rd(p,f=cv2.IMREAD_UNCHANGED):
    im=cv2.imread(p,f)
    if im is None:
        i=bpy.data.images.load(p); w,h=i.size; a=np.array(i.pixels[:],np.float32).reshape(h,w,4)[::-1]; im=(a[...,[2,1,0,3]]*255).astype(np.uint8)
    return im
def noise3(p,seed,f):
    # ruido 3D suave por interpolacion trilineal
    rng=np.random.default_rng(seed); G=rng.random((32,32,32),np.float32); q=p*f; i=np.floor(q).astype(int); t=q-i; t=t*t*(3-2*t); r=0
    for a in (0,1):
        for b in (0,1):
            for c in (0,1):
                r=r+G[(i[...,0]+a)&31,(i[...,1]+b)&31,(i[...,2]+c)&31]*np.where(a,t[...,0],1-t[...,0])*np.where(b,t[...,1],1-t[...,1])*np.where(c,t[...,2],1-t[...,2])
    return r
def fbm(p,s,f,o=4): 
    r=0;a=.5
    for k in range(o): r=r+a*noise3(p,s+k,f*2**k); a*=.5
    return r/(1-.5**o)
def build(name,out,zombie=None,tile=1024,dirt=.35):
    arm,bones=load(name); pos,R,q,names=tpose(bones)
    allm=meshdata(arm); mats=allm[5]
    keep=[i for i,m in enumerate(mats) if not any(k in m.lower() for k in ('knife','machinegun','pistol','shotgun','rifle'))]
    used=sorted({t[2] for t in allm[4]}&set(keep)); order={m:i for i,m in enumerate(used)}; n=len(used); cols=2 if n>1 else 1; rows=(n+cols-1)//cols
    tx=f'{A}/av/{name}/Textures/'
    def tex(m,kind):
        base=mats[m].lower().split('.')[0]; c=[f for f in os.listdir(tx) if f.lower().startswith(base+'_'+kind)]
        if not c: 
            suf=base.split('_')[-1]; c=[f for f in os.listdir(tx) if f'_{suf}_' in f.lower() and kind in f.lower()]
        return rd(tx+c[0]) if c else None
    col=np.zeros((rows*tile,cols*tile,4),np.uint8); nt=tile//2; nrm=np.zeros((rows*nt,cols*nt,3),np.uint8); nrm[:]=(170,128,128)
    lods=[]
    for r in (1.0,.36,.12):
        co,W,nl,uv,tris,_=meshdata(arm,r)
        W[W<.02]=0; o=np.argsort(-W,1)[:,:4]; w4=np.take_along_axis(W,o,1); w4/=np.maximum(w4.sum(1,keepdims=True),1e-6)
        RR=np.stack([R[j] for j in J]); PP=np.stack([pos[j] for j in J]); QQ=np.stack([q[j] for j in J])
        v=np.zeros_like(co); Rm=np.zeros((len(co),3,3))
        for k in range(4):
            b=o[:,k]; v+=w4[:,k:k+1]*(np.einsum('nij,nj->ni',RR[b],co-PP[b])+QQ[b]); Rm+=w4[:,k,None,None]*RR[b]
        key={}; vs=[]; idx=[]; meta=[]
        for l,vv,mi in tris:
            if mi not in order: continue
            for li,vi in zip(l,vv):
                u=uv[li]; k=(vi,mi,round(u[0]*8192),round(u[1]*8192),tuple(np.round(nl[li]*20).astype(int)))
                if k not in key: key[k]=len(vs); vs.append((vi,mi,u[0],u[1],li))
                idx.append(key[k])
        vi=np.array([x[0] for x in vs]); mi=np.array([order[x[1]] for x in vs]); u=np.array([(x[2]%1.0 if not 0<=x[2]<=1 else x[2],x[3]%1.0 if not 0<=x[3]<=1 else x[3]) for x in vs]); li=np.array([x[4] for x in vs])
        U=np.stack([(u[:,0]+mi%cols)/cols,((1-u[:,1])+mi//cols)/rows],1)
        N=np.einsum('nij,nj->ni',Rm[vi],nl[li]); N/=np.linalg.norm(N,axis=1,keepdims=True)
        lods.append(dict(p=v[vi],n=N,uv=U,j=o[vi],w=w4[vi],i=np.array(idx),m=mi))
    # mapas de posicion
    L=lods[0]; S=512; pm=np.zeros((rows*S,cols*S,3),np.float32); nm=np.zeros_like(pm); ok=np.zeros((rows*S,cols*S),np.uint8)
    T=L['i'].reshape(-1,3); px=L['uv']*np.array([cols*S,rows*S])
    for t in T:
        a=px[t]; x0,y0=np.floor(a.min(0)).astype(int); x1,y1=np.ceil(a.max(0)).astype(int)+1
        x0=max(x0,0);y0=max(y0,0);x1=min(x1,cols*S);y1=min(y1,rows*S)
        if x1<=x0 or y1<=y0 or x1-x0>S: continue
        X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5); d=(a[1,1]-a[2,1])*(a[0,0]-a[2,0])+(a[2,0]-a[1,0])*(a[0,1]-a[2,1])
        if abs(d)<1e-9: continue
        l0=((a[1,1]-a[2,1])*(X-a[2,0])+(a[2,0]-a[1,0])*(Y-a[2,1]))/d; l1=((a[2,1]-a[0,1])*(X-a[2,0])+(a[0,0]-a[2,0])*(Y-a[2,1]))/d; l2=1-l0-l1
        k=(l0>-.08)&(l1>-.08)&(l2>-.08); q3=L['p'][t]; n3=L['n'][t]
        sub=pm[y0:y1,x0:x1]; sub[k]=(l0[...,None]*q3[0]+l1[...,None]*q3[1]+l2[...,None]*q3[2])[k]
        sub=nm[y0:y1,x0:x1]; sub[k]=(l0[...,None]*n3[0]+l1[...,None]*n3[1]+l2[...,None]*n3[2])[k]; ok[y0:y1,x0:x1][k]=1
    nk=1-ok
    if nk.any():
        dist,lab=cv2.distanceTransformWithLabels(nk,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
        ys,xs=np.where(ok>0); lut=np.zeros((lab.max()+1,2),int); lut[lab[ys,xs]]=np.stack([ys,xs],1); g=lut[lab]; pm=pm[g[...,0],g[...,1]]; nm=nm[g[...,0],g[...,1]]
    for m,i in order.items():
        c=tex(m,'color'); 
        if c is None: c=np.full((64,64,3),90,np.uint8)
        c=cv2.resize(c,(tile,tile),interpolation=cv2.INTER_AREA)
        if c.ndim==2: c=cv2.cvtColor(c,cv2.COLOR_GRAY2BGR)
        a=c[...,3] if c.shape[2]==4 and 'opacity' in mats[m].lower() else np.full((tile,tile),255,np.uint8)
        y,x=(i//cols)*tile,(i%cols)*tile; col[y:y+tile,x:x+tile,:3]=c[...,:3]; col[y:y+tile,x:x+tile,3]=a
        nn=tex(m,'normal'); sp=tex(m,'specular'); y,x=(i//cols)*nt,(i%cols)*nt
        if nn is not None:
            nn=cv2.resize(nn[...,:3],(nt,nt),interpolation=cv2.INTER_AREA); nrm[y:y+nt,x:x+nt,2]=nn[...,2]; nrm[y:y+nt,x:x+nt,1]=nn[...,1]
        if sp is not None:
            sp=cv2.resize(sp,(nt,nt),interpolation=cv2.INTER_AREA); g=sp[...,:3].mean(-1) if sp.ndim==3 else sp; nrm[y:y+nt,x:x+nt,0]=np.clip(235-g*.75,70,240)
    H,Wd=col.shape[:2]; pu=cv2.resize(pm,(Wd,H),interpolation=cv2.INTER_LINEAR); nu=cv2.resize(nm,(Wd,H),interpolation=cv2.INTER_LINEAR)
    c=col[...,:3].astype(np.float32)/255; hsv=cv2.cvtColor(c,cv2.COLOR_BGR2HSV); hh,ss,vv=hsv[...,0],hsv[...,1],hsv[...,2]
    headY=q['Head'][1]; hmask=np.zeros((H,Wd),np.float32)
    for m,i in order.items():
        if 'head' in mats[m].lower(): y,x=(i//cols)*tile,(i%cols)*tile; hmask[y:y+tile,x:x+tile]=1
    skin=(((hh<42)|(hh>345))&(ss>.16)&(ss<.75)&(vv>.22)).astype(np.float32); handz=np.minimum(np.linalg.norm(pu-q['LHand'],axis=-1),np.linalg.norm(pu-q['RHand'],axis=-1))
    n1=fbm(pu,1,9); n2=fbm(pu,21,3.2); n3=fbm(pu,41,28,3)
    if zombie:
        seed=zombie.get('seed',0); n1=fbm(pu,1+seed,9); n2=fbm(pu,21+seed,3.2)
        sk=skin*np.clip(hmask+(handz<.2)+zombie.get('bare',0),0,1); sk=cv2.GaussianBlur(sk,(0,0),2)[...,None]
        g=c.mean(-1,keepdims=True); tint=np.array(zombie.get('skin',(.52,.62,.60)),np.float32)[::-1]
        dead=np.clip(g*.78+.05,0,1)*tint*1.35; dead=dead*(.62+.6*n1[...,None]); vein=np.exp(-((n3-.5)/.022)**2)[...,None]; dead=dead*(1-.45*vein)+vein*.45*np.array([.22,.10,.14])
        rot=np.clip((n2-.56)*7,0,1)[...,None]; dead=dead*(1-rot*.75)+rot*.75*np.array([.07,.07,.13])
        c=c*(1-sk)+dead*sk
        cloth=(1-sk); gr=c.mean(-1,keepdims=True); c=c*(1-cloth*.45)+gr*.45*cloth*np.array([.82,.95,1.0]); c=c*(1-cloth*(.25+.55*np.clip((n1[...,None]-.35)*2.2,0,1)))
        # cuencas de los ojos y boca
        hp=pu-np.array(q['Head']); 
        for sx in (-.034,.034):
            d=np.linalg.norm((pu-(q['Head']+np.array([sx,zombie.get('ey',.092),.085])))*np.array([1,1.25,.7]),axis=-1); c*=(1-.72*np.exp(-(d/.022)**2)*hmask)[...,None]
        d=np.linalg.norm((pu-(q['Head']+np.array([0,.012,.095])))*np.array([.8,1,.7]),axis=-1); mouth=np.exp(-(d/.045)**2)*hmask
        ch=np.exp(-(np.linalg.norm((pu-(q['Spine2']+np.array([0,.02,.13])))*np.array([.8,.6,.8]),axis=-1)/.17)**2)
        hd=np.exp(-(handz/.13)**2)
        b=np.clip((n1*1.05+.55*mouth*1.6+.42*ch+.5*hd+.18*n2-.93)*6.5*zombie.get('blood',1),0,1)
        dr=np.clip((fbm(pu*np.array([1,.18,1]),61+seed,20,3)-.62)*8,0,1)*np.clip(1.2-abs(pu[...,1]-q['Spine2'][1])*1.6,0,1); b=np.maximum(b,dr*.8*zombie.get('blood',1))
        b=np.clip(b,0,1)[...,None]; c=c*(1-b*.93)+b*np.array([.025,.02,.20])*(.55+.7*n3[...,None])
        bl=cv2.resize(b[...,0],(cols*nt,rows*nt)); nrm[...,0]=np.clip(nrm[...,0]*(1-bl*.55),50,255).astype(np.uint8)
    # polvo y barro: mas en botas y rodillas y en lo que mira hacia arriba
    y=pu[...,1]; low=np.clip(1-(y/.55),0,1); up=np.clip(nu[...,1],0,1)
    dd=np.clip((n1-.42)*2.4+low*.75+up*.12-.12,0,1)*dirt*(1-.6*hmask); c=c*(1-dd[...,None])+dd[...,None]*np.array([.20,.27,.33])*(.6+.6*n2[...,None])
    if zombie is None: gr=c.mean(-1,keepdims=True); c=c*.86+gr*.14
    col[...,:3]=np.clip(c*255,0,255).astype(np.uint8)
    cv2.imwrite(f'{OUT}/{out}_c.webp',col if n and any('opacity' in mats[m].lower() for m in order) else col[...,:3],[cv2.IMWRITE_WEBP_QUALITY,84]); cv2.imwrite(f'{OUT}/{out}_n.jpg',nrm,[1,88,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,0x111111])
    # binario
    buf=bytearray(); head=dict(joints=[[round(float(x),5) for x in (q[j]-(q[J[P[i]]] if P[i]>=0 else 0))] for i,j in enumerate(J)],alpha=bool(any('opacity' in mats[m].lower() for m in order)),lods=[])
    for L in lods:
        e=dict(nv=len(L['p']),ni=len(L['i']),off=len(buf))
        for a in (L['p'].astype('<f4'),(np.clip(L['n'],-1,1)*127).astype('i1'),np.zeros(len(L['p']),'i1') ): 
            if a.ndim==1: continue
            if a.dtype==np.int8: a=np.concatenate([a,np.zeros((len(a),1),'i1')],1)
            buf+=a.tobytes()
        buf+=(np.clip(L['uv'],0,1)*65535).astype('<u2').tobytes(); buf+=L['j'].astype('u1').tobytes()
        ww=np.round(L['w']*255).astype(int); ww[:,0]+=255-ww.sum(1); buf+=np.clip(ww,0,255).astype('u1').tobytes(); buf+=L['i'].astype('<u2').tobytes()
        while len(buf)%4: buf+=b'\0'
        head['lods'].append(e)
    hj=json.dumps(head,separators=(',',':')).encode(); hj+=b' '*((4-len(hj)%4)%4)
    open(f'{OUT}/{out}.bin','wb').write(struct.pack('<I',len(hj))+hj+bytes(buf))
    print(out,n,[ (e['nv'],e['ni']//3) for e in head['lods']],{j:[round(float(x),2) for x in q[j]] for j in ('Head','LHand','LFoot')},mats,flush=True)
if __name__=='__main__':
    jobs=json.load(open(sys.argv[-1])); k,n=int(sys.argv[-3]),int(sys.argv[-2])
    for i,j in enumerate(jobs):
        if i%n==k: build(**j)
