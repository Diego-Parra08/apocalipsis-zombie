# Convierte coches, maquinaria y armas de OpenGameArt (CC0) a mallas con las texturas del mundo (oxido, cristal, goma)
import bpy,numpy as np,struct,json,sys,os
G='/tmp/a/oga/'; CAP=json.load(open('/home/claude/apocalipsis-zombie/public/t/capas.json'))
OUT=[]
def load(f):
    if f.endswith('.blend'): bpy.ops.wm.open_mainfile(filepath=f)
    else:
        bpy.ops.wm.read_factory_settings(use_empty=True); {'fbx':bpy.ops.import_scene.fbx,'glb':bpy.ops.import_scene.gltf,'obj':bpy.ops.wm.obj_import}[f.rsplit('.',1)[1]](filepath=f)
def grab(name,f,cls,L=None,H=None,yaw=0,ratio=1,skip=(),only=None,pitch=0,roll=0,wheel=None,flat=None,tris=None):
    load(G+f); V=[];N=[];M=[];
    obs=[o for o in bpy.context.scene.objects if o.type=='MESH' and not any(s.lower() in o.name.lower() for s in skip) and (only is None or any(s in o.name for s in only))]
    tot=sum(len(o.data.polygons)*1.8 for o in obs)
    for o in obs:
        r=ratio
        if tris and tot>tris: r=tris/tot
        if r<1: m=o.modifiers.new('d','DECIMATE'); m.ratio=r
        dg=bpy.context.evaluated_depsgraph_get(); ev=o.evaluated_get(dg); me=ev.to_mesh(); me.calc_loop_triangles(); mw=np.array(o.matrix_world); co=np.array([v.co for v in me.vertices])@mw[:3,:3].T+mw[:3,3]; nm=np.linalg.inv(mw[:3,:3]).T; det=np.linalg.det(mw[:3,:3])
        cn=np.array([c.vector for c in me.corner_normals])@nm.T; cn/=np.maximum(np.linalg.norm(cn,axis=1,keepdims=True),1e-9)
        for t in me.loop_triangles:
            mt=o.data.materials[t.material_index].name if t.material_index<len(o.data.materials) and o.data.materials[t.material_index] else ''
            l=list(t.loops); v=list(t.vertices)
            if det<0: l=l[::-1]; v=v[::-1]
            V.append(co[v]); N.append(cn[l]); M.append((o.name,mt))
    V=np.array(V);N=np.array(N); V=np.stack([V[...,0],V[...,2],-V[...,1]],-1); N=np.stack([N[...,0],N[...,2],-N[...,1]],-1)
    def R(ax,a):
        c,s=np.cos(a),np.sin(a); return np.array({'y':[[c,0,s],[0,1,0],[-s,0,c]],'x':[[1,0,0],[0,c,-s],[0,s,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax])
    q=R('y',np.radians(yaw))@R('x',np.radians(pitch))@R('z',np.radians(roll)); V=V@q.T;N=N@q.T
    lo,hi=V.reshape(-1,3).min(0),V.reshape(-1,3).max(0); sz=hi-lo; s=L/sz[2] if L else H/sz[1] if H else 1
    V=(V-np.array([(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2]))*s; sz=sz*s
    verts=[];idx=[];key={}
    for t in range(len(V)):
        ob,mt=M[t]; c=V[t].mean(0)/sz; r=cls(ob.lower(),mt.lower(),c,V[t],N[t]); 
        if r is None: continue
        lay,tint,al=r; g=np.cross(V[t][1]-V[t][0],V[t][2]-V[t][0]); a=np.argmax(abs(g)); tl=1/CAP[lay][1]
        for k in range(3):
            p=V[t][k]; u=(p[2],-p[1]) if a==0 else (p[0],p[2]) if a==1 else (p[0],-p[1]); kk=(tuple(np.round(p*500).astype(int)),tuple(np.round(N[t][k]*12).astype(int)),a,lay,tint)
            if kk not in key:
                key[kk]=len(verts); n=N[t][k]
                verts.append(struct.pack('<4h4b2h4B',*[int(np.clip(round(x*1024 if max(sz)<30 else x*128),-32767,32767)) for x in p],lay,*[int(np.clip(round(x*127),-127,127)) for x in n],0,int(round(u[0]*tl*512)),int(round(u[1]*tl*512)),*[int(min(255,x)) for x in tint],int(al*255)))
            idx.append(key[kk])
    OUT.append(dict(name=name,nv=len(verts),ni=len(idx),size=[round(float(x),3) for x in sz],q=1024 if max(sz)<30 else 128,vb=b''.join(verts),ib=np.array(idx,'<u2' if len(verts)<65536 else '<u4').tobytes())); print(name,len(verts),len(idx)//3,OUT[-1]['size'],sorted(set(M))[:12],flush=True)
P=(128,128,128); DK=(34,34,36)
RUBBER=(8,(30,30,32),1); GLASS=(35,(110,120,125),1); PAINT=(22,(160,160,160),1); RUST=(23,(105,85,75),1); METAL=(24,(100,95,92),1)
DARKP=(8,(40,38,37),1)
def car(ob,mt,c,v,n):
    if 'wheel' in ob or 'cylinder' in ob or 'tire' in mt: return RUBBER if 'metal' not in mt and 'bolt' not in mt else METAL
    if 'window' in mt or 'glass' in mt: return GLASS
    return RUST if 'metal' in mt and 'bare' in mt else DARKP if 'black' in mt or 'plastic' in mt or 'leather' in mt else PAINT
def sedan(ob,mt,c,v,n):
    if ob=='cylinder': return RUBBER if mt=='material.004' else METAL
    return GLASS if mt=='material.006' else (8,(50,48,46),1) if mt=='material.007' else PAINT
if __name__=='__main__':
    grab('v_sedan','car-0/car_0.blend',sedan,L=4.5,tris=3800)
    grab('v_bus','3d-bus/3DBus_by_ajanhallinta/BUS.blend',car,L=10.8,yaw=90,tris=4500)
    grab('v_uaz','soviet-military-off-road-vehicle/soviet_military_off-road_vehicle_0/soviet military off-road vehicle.fbx',car,L=4.1,tris=4500)
    grab('v_jeep','lowpoly-soviet-jeep/gaz-67_lowpoly_1/GAZ 67.fbx',car,L=3.6,tris=4500)
    grab('v_furgon','uaz-452-utility-van-lowpoly/uaz-452/uaz_452.fbx',car,L=4.4,skip=('license',))
    grab('v_camion','mac-truck/Mac.blend',car,L=7.4,tris=4500)
    grab('v_trailer','semi-trailer-truck-lowpoly/18 Wheeler.blend',car,L=16.5,yaw=90)
    grab('v_grua','crane-machine/crane.blend',lambda ob,mt,c,v,n: None if 'ground' in mt else (8,P,1) if 'concrete' in mt else GLASS if 'window' in mt else (22,(210,150,40),1),H=46,skip=('ground','cube'),tris=4200)
    grab('v_lancha','patrol-boat/pt-boat_3.blend',lambda ob,mt,c,v,n: GLASS if 'glass' in mt or 'window' in mt else (26,P,1) if 'deck' in mt else (8,DK,1) if 'head' in mt or 'body.0' in mt else (22,(120,135,140),1),L=17,skip=('body.00','head','flag'),tris=5000)
    grab('v_heli','helicopter-4/helicopter_0/HelicopterBody.fbx',lambda ob,mt,c,v,n: GLASS if mt=='material' else (22,(95,105,80),1),L=11,yaw=90)
    grab('w_escopeta','shotgun-1/Shotgun_2/Shotgun.blend',lambda ob,mt,c,v,n:(27,(150,110,80),1) if 'wood' in mt else (25,(70,70,74),1),L=1.02,only=('Cube',))
    grab('w_ballesta','hunting-crossbow-with-bolt/hunting_crossbow.blend',lambda ob,mt,c,v,n:(25,(120,120,125),1) if 'top' in mt or 'metal' in mt else (8,(170,160,140),1) if 'string' in mt else (27,(120,90,70),1),L=.82,only=('body',))
    grab('w_virote','hunting-crossbow-with-bolt/hunting_crossbow.blend',lambda ob,mt,c,v,n:(25,P,1) if 'metal' in mt else (27,P,1),L=.36,only=('bolt',))
    grab('w_rifle','m4a1-assault-rifle/m4a1_0/M4A1/M4A1.fbx',lambda ob,mt,c,v,n:(25,(62,62,66),1) if any(k in ob for k in('barrel','ejec','sight','charg','trigger')) else (24,(46,47,50),1),L=.86,tris=5000)
    grab('w_torreta','3d-turret-pbr-texture-flat-diff-texture/Turret_final_PolygonDan/Turret_final PolygonDan/turret.fbx',lambda ob,mt,c,v,n:(25,(110,112,115),1) if c[1]>.55 else (22,(120,120,105),1),H=1.5,tris=4000)
    buf=b'';head=[]
    for o in OUT:
        b=o.pop('vb'); i=o.pop('ib'); o['v']=len(buf); buf+=b; o['i']=len(buf); buf+=i; buf+=b'\0'*((4-len(buf)%4)%4); head.append(o)
    h=json.dumps(head,separators=(',',':')).encode(); h+=b' '*((4-len(h)%4)%4); open('/home/claude/apocalipsis-zombie/public/w/veh.bin','wb').write(struct.pack('<I',len(h))+h+buf); json.dump({o['name']:o['size'] for o in head},open('/home/claude/apocalipsis-zombie/tools/world/veh.json','w'))
