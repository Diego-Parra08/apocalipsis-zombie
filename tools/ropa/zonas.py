# Que prenda es cada punto de la textura: R parte de arriba o casco, G chaleco o reflectantes, B pantalon
import numpy as np, cv2
K=['brazo','torso','cuello','cab','pelv','pier','pie','mano','ante']
def carga(n):
    d=np.load(f'/tmp/ropa/{n}.npz'); at=d['at'].astype('f4'); D={'im':d['im'].astype('f4')/255,'ok':d['ok'],'x':at[...,0],'y':at[...,1],'z':at[...,2],'n':at[...,3:6]}; D.update({k:at[...,6+i] for i,k in enumerate(K)}); h,w=D['ok'].shape; D['u'],D['v']=np.meshgrid((np.arange(w)+.5)/w,(np.arange(h)+.5)/h); return D
def ve(D,col,lado=1,S=260,corta=.62):
    """Vista de frente (lado 1) o de espaldas (-1). col en lineal"""
    ok=D['ok']; x=D['x'][ok]*lado; y=D['y'][ok]; z=D['z'][ok]*lado; nz=D['n'][...,2][ok]*lado; c=col[ok]; W=int(corta*2*S); H=int(1.95*S); m=(nz>-.1)&(np.abs(x)<corta); X=((x[m]+corta)*S).astype(int).clip(0,W-1); Y=((1.9-y[m])*S).astype(int).clip(0,H-1); o=np.argsort(z[m]); L=(.35+.65*np.clip(nz[m]*.75+D['n'][...,1][ok][m]*.35+D['n'][...,0][ok][m]*lado*.25,0,1))[:,None]
    out=np.full((H,W,3),.32,'f4'); q=(c[m]*L)[o]; X,Y=X[o],Y[o]
    for dx,dy in ((1,1),(0,1),(1,0),(0,0)): out[(Y+dy).clip(0,H-1),(X+dx).clip(0,W-1)]=q
    return (np.clip(out,0,1)**(1/2.2)*255).astype('u1')
from scipy import ndimage as nd
def sm(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def zonas(n,D):
    im=D['im']; R,G,B=im[...,0],im[...,1],im[...,2]; mx=im.max(-1); mn=im.min(-1); S=(mx-mn)/np.maximum(mx,.02); L=.3*R+.59*G+.11*B; y,x,z,u,v=[D[k] for k in 'yxzuv']; ok=D['ok']; cu=(u<.5)&(v<(.5 if n not in('policia','lenador','repartidor') else (1/3 if n=='policia' else 1.))); pie=D['pie']>.45; pata=(u<.155)|(u>.345); mano=D['mano']>.5; cab=(D['cab']>.5)
    ab=(D['pier']+D['pelv'])>.5; T=np.zeros_like(R,bool); V=T.copy(); P=T.copy(); H=T.copy(); b=nd.gaussian_filter
    if n=='medica': azul=(b(B,1.2)>b(R,1.2)*1.35)&(S>.3); T=azul&cu; P=T&(y<.80)&(D['pier']>.3)&(np.abs(D['x'])<.4); isl,k=nd.label(ok&cu); P=T&((v<.21)&((u<.17)|(u>.345))); T=T&~P; V=ok&cu&(S<.3)&(L>.42)&~mano&~pie&(y<1.5)
    if n=='bombero': H=ok&(v>.6)&(L>.33)&(u<.52); am=(G>R*.92)&(S>.45)&(L>.4); gr=(S<.28)&(L>.45); V=ok&cu&(am|gr)&(y>.1)&~mano&(v<.42); tela=ok&cu&~V&(R>B*1.25)&(b(L,2.5)>.19)&~mano&~pie; P=tela&((v<.21)&((u<.17)|(u>.345))); T=tela&~P
    if n=='militar': H=ok&cab&(v>.58)&(v<.85)&(u<.505)&(b(L,2)>.2); q=ok&cu&~mano&~pie&(y>.13); P=q&((v<.21)&((u<.17)|(u>.345))); P&=y<1.0; br=(D['brazo']>.5); T=q&~P&(br|(np.abs(x)>.2)|(y<1.0)|(y>1.5))&(y>.6); V=(q&~P&~T&(y>.6))|(ok&(v>.5)&(u>.5)&~cab&(L>.17)&(y>.8))
    if n=='policia': q=ok&(L<.42)&(S<.5)&~mano&~pie; H=q&cab&(y>1.6)&(v<.6); c=ok&(v<1/3)&(L<.42)&~mano&~pie&(y>.2); P=c&(y<.98)&(u<.5); T=c&~P&(D['brazo']>.35)&(u<.5); V=c&~P&~T&(y>.95)&(y<1.56)&(D['cab']<.3)
    if n=='ingeniero': H=ok&(v>.5)&(L>.4)&(S<.35)&cab; am=(b(R,1)>b(B,1)*1.6)&(S>.45)&(L>.3); V=ok&cu&am&(D['torso']+D['pelv']>.4)&~mano&(y>.85)&(D['ante']<.2); az=ok&cu&(b(B,1.2)>b(R,1.2)*1.3)&~mano; P=az&((v<.21)&((u<.17)|(u>.335))|(y<.92)); T=az&~P
    if n=='atleta': q=ok&cu&~mano; P=q&(v>.25)&(v<.492)&((u<.17)|(u>.335))&(L<.42); T=q&(u>.16)&(u<.34)&(S<.2)&(L>.34)&(y<1.5)&(y>.85)
    if n in('lenador','repartidor'):
        q=ok&(u<.5)&~mano; iz=(u<.155)|(u>.345)
        P=q&(v<.46)&iz&(y<1.06); P&=~((R>B*1.35)&(S>.4)&(y>.93)) if n=='lenador' else True; T=(q&~(v<.46))|(q&~iz)|(q&(y>1.1)); T&=(y>.9)&(D['cab']<.4)
        if n=='lenador': T&=(B>R*.92)|(L>.5); H=ok&(u>.5)&cab&(((v<.28)&(L>.42)&(S<.34)&((u<.68)|(u>.8)))|((v>.7)&(L>.28)&(S<.4)&(u>.59)))
        else: T&=(R>B*1.12)|(L<.3); H=ok&(u>.5)&cab&(y>1.68)&(v<.45)&(S<.22)&(L<.4)&(((D['y']>1.735)|(z<.05)))
    if n=='mecanica': q=ok&cu&~mano; P=q&(v>.25)&(v<.492)&((u<.17)|(u>.335))&(b(B,1.2)>b(R,1.2)*1.12); t=q&(S<.22)&(L<.45)&(y>.9); V=t&(u>.16)&(u<.34)&(L>b(L,1)*0)&(b(L,2.5)>.2); T=t&~V&(L<.3)
    if n=='quimico': q=ok&cu&~mano; P=q&(v<.24)&((u<.155)|(u>.335))&(L<.35)&(y<1.02); T=q&(b(B,1.2)>b(R,1.2)*1.07)&~P&(y>.9)&(np.abs(x)<.11)&(z>0); V=q&(L>.42)&(S<.2)&(D['cuello']<.3)&~P&~T
    m=np.stack([T|H,V,P],-1)&ok[...,None]&(~mano)[...,None]; m[...,0]|=H
    o=np.zeros(m.shape,'f4')
    letra=nd.binary_dilation(ok&(L>.5)&(v<1/3),iterations=1) if n=='policia' else np.zeros_like(ok)
    for i in range(3): q=nd.binary_opening(nd.binary_closing(m[...,i],iterations=2),iterations=1); o[...,i]=q&~letra
    # se ensancha fuera de lo pintado para que no salgan costuras
    libre=~ok; d,(iy,ix)=nd.distance_transform_edt(libre,return_indices=True); f=o[iy,ix]; o=np.where((d<8)[...,None],f,0.)
    o=np.stack([nd.gaussian_filter(o[...,i],.7) for i in range(3)],-1); s=o.sum(-1,keepdims=True); return o/np.maximum(s,1)
