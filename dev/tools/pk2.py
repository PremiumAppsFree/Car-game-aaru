import json,base64,io,re,numpy as np
from PIL import Image,ImageDraw
old=open('/home/claude/race/people.js').read();d=json.loads(old[len('window.PEOPLE='):].rstrip().rstrip(';'));n=json.load(open('p4.json'))
def arr(s,t): return np.frombuffer(base64.b64decode(s),t)
KHAKI=np.array([166,138,92.])
def height_map(c,part,size):
    P=arr(part['p'],np.int16).reshape(-1,3)/100; U=arr(part['u'],np.int16).reshape(-1,2)/8192; I=arr(part['i'],np.uint16).reshape(-1,3)
    ax=int(np.argmax(P.max(0)-P.min(0))) ; rng=P.max(0)-P.min(0)
    # up axis: the one along which the head part sits above the body
    hp=[q for q in c['parts'] if 'head' in c['mats'][q['m']]][0]; H=arr(hp['p'],np.int16).reshape(-1,3)/100
    ax=int(np.argmax(np.abs(H.mean(0)-P.mean(0)))); sg=np.sign(H.mean(0)[ax]-P.mean(0)[ax])
    h=P[:,ax]*sg; lo,hi=h.min(),H[:,ax].__mul__(sg).max(); h=(h-lo)/(hi-lo)
    M=np.full((size,size),-1.0)
    for t in I:
        uv=U[t]%1.0000001; q=np.stack([uv[:,0]*size,(1-uv[:,1])*size],1)
        x0,y0=np.floor(q.min(0)-1).astype(int).clip(0,size-1); x1,y1=np.ceil(q.max(0)+1).astype(int).clip(0,size-1)
        X,Y=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5); A,B,C=q
        den=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1])
        if abs(den)<1e-6: continue
        l0=((B[1]-C[1])*(X-C[0])+(C[0]-B[0])*(Y-C[1]))/den; l1=((C[1]-A[1])*(X-C[0])+(A[0]-C[0])*(Y-C[1]))/den; l2=1-l0-l1
        m=(l0>-.08)&(l1>-.08)&(l2>-.08)
        M[y0:y1+1,x0:x1+1][m]=(l0*h[t[0]]+l1*h[t[1]]+l2*h[t[2]])[m]
    return M
def uniform(img,c,part,who,COL=KHAKI,badge=True,flag=True,leg=None):
    a=np.array(img.convert('RGB'),float); r,g,b=a[...,0],a[...,1],a[...,2]; lum=a@[.3,.59,.11]
    h=height_map(c,part,a.shape[0])
    skin=(r>g)&(g>b)&(r-b>28)&(r>75)
    if who=='cop': cloth=(b>r+10)&(b>45)
    else: cloth=~skin&(h>=0)&(h<.9)
    ref=np.median(lum[cloth&(lum>8)])
    k=np.clip((np.maximum(lum,6)/ref),.35,2.2)**(.55 if who=='copf' else .9); k=np.minimum(k,1.22)
    out=a.copy(); out[cloth]=np.clip(COL*k[cloth][:,None],0,255)
    if leg is not None:
        low=cloth&(h>=0)&(h<.56); out[low]=np.clip(leg*k[low][:,None],0,255)
    shoes=(h>=0)&(h<.065)&~skin; out[shoes]=np.clip(np.array([62,38,24.])*np.clip(lum[shoes]/45,.5,2.2)[:,None],0,255)
    if who=='copf':
        belt=cloth&(h>.585)&(h<.61); out[belt]=out[belt]*[.42,.34,.30]
    img=Image.fromarray(out.astype(np.uint8))
    if who=='cop' and flag:
        S=a.shape[0]/512; dr=ImageDraw.Draw(img)
        box=lambda *v:[x*S for x in v]
        for i,c_ in enumerate([(255,140,40),(240,240,235),(30,130,40)]): dr.rectangle(box(59,258+i*6.7,90,264.7+i*6.7),fill=c_)
        dr.ellipse(box(71,264.8,78,271.4),outline=(20,40,140),width=2)
        dr.ellipse(box(420,253,455,288),fill=(34,44,84),outline=(196,160,70),width=int(2*S))
        dr.text(box(425,266),'POLICE',fill=(232,206,120))
    return img
for k,c in n.items():
    fold,name=c.pop('src'); c['tex']=[]
    for i,mn in enumerate(c['mats']):
        im=Image.open(f'/tmp/rb/Assets/Avatars/{fold}/{name}/Textures/{mn}_color.tga');alpha='opacity' in mn
        sz=512 if ('head' in mn or 'body' in mn) else 256
        im=im.convert('RGBA' if alpha else 'RGB').resize((sz,sz),Image.LANCZOS)
        if k.startswith('cop') and 'body' in mn:
            part=[q for q in c['parts'] if q['m']==i][0]; raw=im
            for cc,(col,leg,fl) in {'us':((34,46,78),(30,38,62),False),'uk':((226,230,234),(30,32,38),False),'ae':((110,122,88),(96,106,76),False)}.items():
                v=uniform(raw,c,part,k,np.array(col,float),flag=False,leg=np.array(leg,float))
                if k=='cop':
                    dr=ImageDraw.Draw(v);S=v.width/512
                    dr.rectangle([59*S,258*S,90*S,278*S],fill=col); dr.ellipse([420*S,253*S,455*S,288*S],fill=(34,44,84),outline=(196,160,70),width=2); dr.text((425*S,266*S),'POLICE',fill=(232,206,120))
                o=io.BytesIO();v.save(o,'WEBP',quality=80);d.setdefault('uni',{})[k+':'+cc]=[i,'data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()]
                v.save(f'/tmp/uni_{k}_{cc}.png')
            im=uniform(raw,c,part,k); im.save(f'/tmp/uni_{k}.png')
        o=io.BytesIO();im.save(o,'WEBP',quality=84);c['tex'].append('data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode())
    d[k]=c
open('/home/claude/race/people.js','w').write('window.PEOPLE='+json.dumps(d,separators=(',',':'))+';')
print(len(open('/home/claude/race/people.js').read())//1024,'KB')
