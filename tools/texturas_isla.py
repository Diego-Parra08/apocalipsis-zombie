# Capas de textura que solo usa la isla (Poly Haven, CC0): arena de playa, hojas de selva, roca con musgo y roca lisa
import cv2,numpy as np,json
T='/tmp/a/tex/'; O='public/t/'; meta=json.load(open(O+'capas.json'))[:41]
for n,tile,gan in (('coast_sand_01',4,(.96,1.02,1.1)),('forest_leaves_03',3,(1.0,1.18,.95)),('aerial_rocks_02',7,(1.08,.95,.92)),('rock_face_03',5,(1.05,.92,.82))):
    g=lambda k:cv2.imread(f'{T}{n}/{n}_{k}_1k.jpg'); c=g('diff').astype(np.float32); ao=g('ao'); c*=.5+.5*ao[...,:1]/255.; c*=np.array(gan,np.float32)
    if n=='rock_face_03': m=c.mean(2,keepdims=True); c=c*.35+m*.65
    if n=='coast_sand_01': c=c*1.12
    no,r=g('nor_gl'),g('rough'); nr=np.dstack([r[...,0],no[...,1],no[...,2]]); c=np.clip(c,0,255).astype(np.uint8); i=len(meta)
    for s,d in ((1024,'h'),(512,'l')):
        cc=cv2.resize(c,(s,s),interpolation=cv2.INTER_AREA) if s!=1024 else c; nn=cv2.resize(nr,(s,s),interpolation=cv2.INTER_AREA) if s!=1024 else nr
        cv2.imwrite(f'{O}{d}/{i}_c.webp',cc,[cv2.IMWRITE_WEBP_QUALITY,80 if s==1024 else 82]); cv2.imwrite(f'{O}{d}/{i}_n.jpg',nn,[1,84,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,0x111111])
    meta.append([n,tile,0])
json.dump(meta,open(O+'capas.json','w')); print(len(meta))
