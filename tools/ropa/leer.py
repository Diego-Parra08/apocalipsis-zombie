"""Lee los personajes (public/c/s_*.bin) y pinta en su textura a que hueso y a que altura pertenece cada punto."""
import numpy as np, json, struct, cv2
J="Pelvis Spine Spine1 Spine2 Neck Head Jaw LClav LUp LFore LHand LFA LFB LTh RClav RUp RFore RHand RFA RFB RTh LThigh LCalf LFoot LToe RThigh RCalf RFoot RToe".split(); JI={n:i for i,n in enumerate(J)}
def lee(n):
    b=open(f'public/c/{n}.bin','rb').read(); h=struct.unpack('<I',b[:4])[0]; hd=json.loads(b[4:4+h]); l=hd['lods'][0]; p=4+h+l['off']; k=l['nv']; r={}
    r['pos']=np.frombuffer(b,'<f4',k*3,p).reshape(-1,3); p+=k*12; r['nor']=np.frombuffer(b,'i1',k*4,p).reshape(-1,4)[:,:3]/127.; p+=k*4; r['uv']=np.frombuffer(b,'<u2',k*2,p).reshape(-1,2)/65535.; p+=k*4
    r['j']=np.frombuffer(b,'u1',k*4,p).reshape(-1,4); p+=k*4; r['w']=np.frombuffer(b,'u1',k*4,p).reshape(-1,4)/255.; p+=k*4; r['idx']=np.frombuffer(b,'<u2',l['ni'],p).reshape(-1,3); r['hd']=hd; W=np.zeros((k,len(J)),'f4')
    for i in range(4): np.add.at(W,(np.arange(k),r['j'][:,i]),r['w'][:,i])
    r['W']=W/np.maximum(W.sum(1,keepdims=True),1e-6); return r
def pinta(r,at,w,h):
    """Rasteriza los atributos de cada vertice sobre la textura"""
    n=at.shape[1]; out=np.zeros((h,w,n),'f4'); ok=np.zeros((h,w),bool); uv=r['uv']*[w,h]
    for t in r['idx']:
        q=uv[t]; x0,y0=np.floor(q.min(0)-1).astype(int); x1,y1=np.ceil(q.max(0)+1).astype(int); x0=max(x0,0); y0=max(y0,0); x1=min(x1,w-1); y1=min(y1,h-1)
        if x1<x0 or y1<y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5); (ax,ay),(bx,by),(cx,cy)=q; d=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy)
        if abs(d)<1e-9: continue
        a=((by-cy)*(X-cx)+(cx-bx)*(Y-cy))/d; b=((cy-ay)*(X-cx)+(ax-cx)*(Y-cy))/d; c=1-a-b; e=-.02-1.2/max(1,abs(d)**.5); m=(a>=e)&(b>=e)&(c>=e)
        if not m.any(): continue
        v=a[...,None]*at[t[0]]+b[...,None]*at[t[1]]+c[...,None]*at[t[2]]; s=out[y0:y1+1,x0:x1+1]; s[m]=v[m]; ok[y0:y1+1,x0:x1+1]|=m
    return out,ok
