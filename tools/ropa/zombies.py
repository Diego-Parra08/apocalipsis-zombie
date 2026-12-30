# Ropa de los zombies: python3 tools/ropa/zombies.py. Guarda public/c/z_*_m.webp y escribe la luz media (MEDIAZ, en src/client/gfx/chars.ts)
import sys; sys.path.insert(0,'tools/ropa')
from zonas import *; from leer import *; import zonas as vista, os
from scipy import ndimage as nd
G={'brazo':['LUp','RUp','LFore','RFore'],'torso':['Spine','Spine1','Spine2','LClav','RClav'],'cuello':['Neck'],'cab':['Head','Jaw'],'pelv':['Pelvis'],'pier':['LThigh','RThigh','LCalf','RCalf'],'pie':['LFoot','RFoot','LToe','RToe'],'mano':['LHand','RHand','LFA','RFA','LFB','RFB','LTh','RTh'],'ante':['LFore','RFore']}
ZN=['traje','vecino','vecina','poli','medico','chica','corredor']
def prep(n):
    f=f'/tmp/ropa/z_{n}.npz'
    if not os.path.exists(f):
        r=lee('z_'+n); im=cv2.imread(f'public/c/z_{n}_c.webp')[...,::-1]; h,w=im.shape[0]//2,im.shape[1]//2; im=cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA); at=np.concatenate([r['pos'],r['nor']]+[r['W'][:,[JI[j] for j in G[k]]].sum(1,keepdims=True) for k in G],1); o,ok=pinta(r,at,w,h); np.savez(f,im=im,at=o.astype('f2'),ok=ok)
    return vista.carga('z_'+n)
def zonas(n,D):
    im=D['im']; R,Gr,B=im[...,0],im[...,1],im[...,2]; mx=im.max(-1); mn=im.min(-1); S=(mx-mn)/np.maximum(mx,.02); L=.3*R+.59*Gr+.11*B; y,x,z,u,v=[D[k] for k in 'yxzuv']; ok=D['ok']; g=nd.gaussian_filter; dos=n in('vecino','corredor'); cu=(u<.5)&((v<.5)|dos); mano=D['mano']>.5; iz=((u<.155)|(u>.345)) if dos else ((u<.17)|(u>.33))
    san=(R-np.maximum(Gr,B)*(1.75 if n=='chica' else 1.45))/np.maximum(R,.02); limpio=g((san<(.12 if n!='chica' else .3)).astype('f4'),1.1)>.55
    if n=='traje': q=ok&cu&~mano&(S<.42)&(L<.3); P=q&(v<.25)&iz&(y<1.03); T=q&~P&(D['pie']<.4)&(y>.8)
    if n=='vecino': q=ok&(u<.5)&~mano; P=q&(v<.42)&iz&(y<1.06); T=q&~P&(y>.85)&(D['ante']<.35)&(b_(B,R,g,1.0)|~iz)&(D['pie']<.3)
    if n=='vecina': q=ok&cu&~mano; P=q&(v>.25)&iz&(y<1.06); T=q&(u>.155)&(u<.345)&(v<.42)&(S<.3)&(D['pie']<.3)&(y>.85)
    if n=='poli': q=ok&cu&~mano; P=q&(v<.215)&iz; T=q&~P&(v<.42)&(y>.88)&(D['pie']<.3)&(L>.08)
    if n=='medico': q=ok&~mano; ver=g(Gr,1.)>g(R,1.)*1.25; P=q&cu&(v<.215)&iz&ver; T=q&cu&~P&ver&(D['pie']<.3); T|=ok&(v>.5)&(v<.84)&(u<.5)&ver
    if n=='chica': q=ok&cu&~mano; P=q&(v>.262)&iz&(y>.1); T=q&(R>Gr*1.2)&(S<.62)&(v<.44)&(y>.85)&(D['ante']<.5)&~((v>.25)&iz)
    if n=='corredor': q=ok&(u<.5)&~mano; T=q&~iz&(v<.85)&(y>.85)&(b_(B,R,g,1.15)); P=q&(v<.2)&iz&(y>.5)&(S<.3)
    m=np.stack([T,P],-1)&ok[...,None]&limpio[...,None]; o=np.stack([nd.binary_opening(nd.binary_closing(m[...,i],iterations=2)&limpio,iterations=1) for i in range(2)],-1).astype('f4'); d,(iy,ix)=nd.distance_transform_edt(~ok,return_indices=True); o=np.where((d<8)[...,None],o[iy,ix],0.); return np.stack([g(o[...,i],.7) for i in range(2)],-1)
def b_(B,R,g,k): return g(B,1.)>g(R,1.)*k
if __name__=='__main__':
    import json; O={}; tot=0
    for n in ZN:
        D=prep(n); m=zonas(n,D); L=(D['im']**2.2)@np.array([.3,.59,.11]); O[n]=[round(float((L*m[...,i]).sum()/max(1,m[...,i].sum())),4) for i in range(2)]; f=f'public/c/z_{n}_m.webp'; cv2.imwrite(f,(np.dstack([m[...,0]*0,m[...,1],m[...,0]])*255).round().astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,55]); tot+=os.path.getsize(f)
    print(tot//1024,'KB',json.dumps(O).replace('"',''))
