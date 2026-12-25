# Extrae las animaciones (Quaternius UAL 1 y 2, CC0; Rocketbox, MIT) como giros respecto a una pose T comun, validas para todos los personajes.
import numpy as np, json, struct, sys, os
A='/tmp/a'; sys.path.insert(0,os.path.dirname(__file__))
J="Pelvis Spine Spine1 Spine2 Neck Head Jaw LClav LUp LFore LHand LFA LFB LTh RClav RUp RFore RHand RFA RFB RTh LThigh LCalf LFoot LToe RThigh RCalf RFoot RToe".split()
P=[-1,0,1,2,3,4,5,3,7,8,9,10,11,10,3,14,15,16,17,18,17,0,21,22,23,0,25,26,27]
MAP=dict(Pelvis='pelvis',Spine='spine_01',Spine1='spine_02',Spine2='spine_03',Neck='neck_01',Head='Head',Jaw='Head')
for s,l in (('L','l'),('R','r')):
    MAP.update({s+'Clav':'clavicle_'+l,s+'Up':'upperarm_'+l,s+'Fore':'lowerarm_'+l,s+'Hand':'hand_'+l,s+'FA':'middle_01_'+l,s+'FB':'middle_02_'+l,s+'Th':'thumb_01_'+l,s+'Thigh':'thigh_'+l,s+'Calf':'calf_'+l,s+'Foot':'foot_'+l,s+'Toe':'ball_'+l})
def qm(q):
    x,y,z,w=[q[...,i] for i in range(4)]
    return np.stack([np.stack([1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],-1),np.stack([2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],-1),np.stack([2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)],-1)],-2)
def mq(m):
    t=np.trace(m)
    if t>0: s=np.sqrt(t+1)*2; q=[(m[2,1]-m[1,2])/s,(m[0,2]-m[2,0])/s,(m[1,0]-m[0,1])/s,.25*s]
    else:
        i=int(np.argmax(np.diag(m))); j=(i+1)%3; k=(i+2)%3; s=np.sqrt(max(1e-12,1+m[i,i]-m[j,j]-m[k,k]))*2; q=[0]*4; q[i]=.25*s; q[j]=(m[j,i]+m[i,j])/s; q[k]=(m[k,i]+m[i,k])/s; q[3]=(m[k,j]-m[j,k])/s
    q=np.array(q); return q/np.linalg.norm(q)
class G:
    def __init__(s,f):
        d=open(f,'rb').read(); n=struct.unpack('<I',d[12:16])[0]; s.j=json.loads(d[20:20+n]); s.b=d[20+n+8:]
    def acc(s,i):
        a=s.j['accessors'][i]; v=s.j['bufferViews'][a['bufferView']]; c={'SCALAR':1,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]; t={5126:'<f4',5123:'<u2',5121:'u1',5122:'<i2',5120:'i1'}[a['componentType']]
        r=np.frombuffer(s.b,t,a['count']*c,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,c).astype(float)
        if a.get('normalized'): r/= {'<i2':32767,'i1':127,'<u2':65535,'u1':255}[t]
        return r
    def world(s,anim,times):
        N=s.j['nodes']; par={c:i for i,n in enumerate(N) for c in n.get('children',[])}; ch={}
        for c in anim['channels']: ch.setdefault(c['target']['node'],{})[c['target']['path']]=anim['samplers'][c['sampler']]
        W={}
        def samp(sm,t,rot):
            ti=s.acc(sm['input'])[:,0]; v=s.acc(sm['output']); 
            if sm.get('interpolation')=='CUBICSPLINE': v=v.reshape(len(ti),3,-1)[:,1]
            i=np.clip(np.searchsorted(ti,t,'right')-1,0,max(len(ti)-2,0)); 
            if len(ti)==1: return np.repeat(v,len(t),0)
            f=np.clip((t-ti[i])/(ti[i+1]-ti[i]),0,1)[:,None]; a,b=v[i],v[i+1]
            if rot: b=np.where((a*b).sum(1,keepdims=True)<0,-b,b)
            r=a*(1-f)+b*f
            return r/np.linalg.norm(r,axis=1,keepdims=True) if rot else r
        def go(i):
            if i in W: return W[i]
            n=N[i]; c=ch.get(i,{}); T=len(times)
            t=samp(c['translation'],times,0) if 'translation' in c else np.tile(n.get('translation',[0,0,0]),(T,1)).astype(float)
            q=samp(c['rotation'],times,1) if 'rotation' in c else np.tile(n.get('rotation',[0,0,0,1]),(T,1)).astype(float)
            sc=np.array(n.get('scale',[1,1,1]),float); R=qm(q)
            if i in par:
                PR,Pt,Ps=go(par[i]); t=Pt+np.einsum('tij,tj->ti',PR,t*Ps); R=PR@R; sc=sc*Ps
            W[i]=(R,t,sc); return W[i]
        return {n['name']:go(i) for i,n in enumerate(N) if 'name' in n}
def dur(g,a): return max(g.acc(s['input'])[-1,0] for s in a['samplers'])
clips=[]
gs=[G(A+'/ual/UAL1.glb'),G(A+'/ual/UAL2.glb')]
tp=[a for a in gs[0].j['animations'] if a['name']=='A_TPose'][0]; T0=gs[0].world(tp,np.array([0.]))
S={j:T0[MAP[j]][1][0] for j in J}
for s,l in (('L','l'),('R','r')): S[s+'F1']=T0['index_01_'+l][1][0]; S[s+'F4']=T0['pinky_01_'+l][1][0]
json.dump({'pos':{k:[float(x) for x in v] for k,v in S.items()}},open(A+'/out/srcT.json','w'))
print({k:np.round(v,2).tolist() for k,v in S.items() if k in('Pelvis','LUp','LFore','LHand','LFA','LFoot','LToe','Head')})
if len(sys.argv)>1 and sys.argv[1]=='t': sys.exit()
FPS=30
def finish(name,D,hip,hipH,feet,fps=FPS,loop=False,dt=None):
    # D[t][j] mundo -> local
    n=len(hip); Q=np.zeros((n,len(J),4))
    for t in range(n):
        for i,j in enumerate(J):
            m=D[t,i] if P[i]<0 else D[t,P[i]].T@D[t,i]; q=mq(m)
            if t and (q@Q[t-1,i])<0: q=-q
            Q[t,i]=q
    # velocidad de zancada
    sp=0
    if feet is not None and n>4:
        v=[]
        for f in feet:
            vz=np.gradient(f[:,2])*fps; low=f[:,1]<np.percentile(f[:,1],35); v.append(-np.median(vz[low]))
        sp=float(np.mean(v))
    sp=sp if np.isfinite(sp) else 0
    clips.append(dict(name=name,n=n,fps=fps,loop=loop,speed=round(sp,3),hip=hip/hipH,Q=Q)); print(name,n,round(sp,2),flush=True)
skip={'A_TPose','Farm_Harvest','Farm_PlantSeed','Farm_Watering','Swim_Fwd_Loop','Swim_Idle_Loop','Shield_Dash','Shield_OneShot','Idle_Shield_Break','Idle_Shield_Loop','Sitting_Talking_Loop','Walk_Formal_Loop','NinjaJump_Idle_Loop','NinjaJump_Land','NinjaJump_Start','Idle_Rail_Call','Sword_Dash'}
for g in gs:
    for a in g.j['animations']:
        if a['name'] in skip: continue
        d=dur(g,a); n=max(1,int(round(d*FPS)))+1; W=g.world(a,np.linspace(0,d,n))
        D=np.stack([W[MAP[j]][0]@T0[MAP[j]][0][0].T for j in J],1); hip=W['pelvis'][1]-S['Pelvis']
        finish(a['name'],D,hip,S['Pelvis'][1],[W['ball_l'][1],W['ball_r'][1]],n/ max(d,1e-3) if d<.1 else (n-1)/d,'Loop' in a['name'])
# Rocketbox (captura de movimiento)
import bpy, chars
chars.SRC=json.load(open(A+'/out/srcT.json'))
arm,bones=chars.load('Male_Adult_16'); pos,R,q,names=chars.tpose(bones); Rrest={j:bones[names[j]][1] for j in J}
for f,nm in (('xy/m_walk_drunk','RB_WalkDrunk'),('xy/m_run_injured','RB_RunInjured'),('xy/m_walk_bruised','RB_WalkBruised'),('xy/m_run_fast_01','RB_RunFast'),('xy/m_walk_funny_01','RB_WalkFunny'),('static/m_idle_drunk_01','RB_IdleDrunk'),('static/m_idle_breathe_01','RB_IdleBreathe')):
    p=A+'/rbanim/'+f.split('/')[1]+'.fbx'
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=p); sc=bpy.context.scene
    arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; acts=[a for a in bpy.data.actions]; f0=min(a.frame_range[0] for a in acts); f1=max(a.frame_range[1] for a in acts); fps=sc.render.fps/sc.render.fps_base
    fr=np.arange(f0,f1+1e-6,fps/30.); 
    if len(fr)>150: fr=fr[:150]
    D=np.zeros((len(fr),len(J),3,3)); hip=[];ft=[[],[]]
    for t,x in enumerate(fr):
        sc.frame_set(int(x),subframe=x-int(x)); mw=arm.matrix_world
        for i,j in enumerate(J):
            pb=arm.pose.bones.get(names[j]); m=chars.M@np.array((mw@pb.matrix).to_3x3().normalized()); D[t,i]=m@Rrest[j].T@R[j].T
        hip.append(chars.conv(np.array((mw@arm.pose.bones['Bip01 Pelvis'].matrix).to_translation())))
        for k,s in enumerate('LR'): ft[k].append(chars.conv(np.array((mw@arm.pose.bones[f'Bip01 {s} Toe0'].matrix).to_translation())))
    hip=np.array(hip); ft=[np.array(x) for x in ft]; tt=np.linspace(0,1,len(hip))[:,None]; drift=(hip[-1]-hip[0])*np.array([1,0,1]); hip=hip-drift*tt; ft=[x-drift*tt for x in ft]; hip-=np.array([hip[:,0].mean(),0,hip[:,2].mean()]); 
    finish(nm,D,hip-np.array([0,q['Pelvis'][1],0]),q['Pelvis'][1],ft,30,True)
    if np.linalg.norm(drift)>.2: clips[-1]['speed']=round(float(np.linalg.norm(drift)/((len(fr)-1)/30)),3)
buf=bytearray(); meta=[]
for c in clips:
    meta.append(dict(name=c['name'],n=c['n'],fps=round(c['fps'],3),loop=c['loop'],speed=c['speed'],off=len(buf)))
    buf+=c['hip'].astype('<f4').tobytes(); buf+=np.round(c['Q']*32767).astype('<i2').tobytes()
h=json.dumps(dict(joints=J,parents=P,clips=meta),separators=(',',':')).encode(); h+=b' '*((4-len(h)%4)%4)
open(A+'/out/anims.bin','wb').write(struct.pack('<I',len(h))+h+bytes(buf)); print(len(buf))
