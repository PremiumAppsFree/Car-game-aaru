# pictures and borders for the round Earth. NASA Blue Marble, night lights and clouds (public domain); Natural Earth borders (public domain)
import json,io,base64,sys,numpy as np
from PIL import Image,ImageFilter
import shapefile
Image.MAX_IMAGE_PIXELS=None
S='/home/claude/earth/src/';N='/home/claude/earth/gh/ne/';OUT='/home/claude/race/'
def enc(im,q):
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
alb=Image.open(S+'Albedo.jpg').convert('RGB');W,H=alb.size
sea=Image.open('/home/claude/earth/tg/package/example/img/earth-blue-marble.jpg').convert('RGB').resize((W,H),Image.BICUBIC)
oc=np.array(Image.open(S+'Ocean.png').convert('RGBA').split()[0].resize((W,H),Image.BICUBIC)).astype(np.float32)/255
print('ocean mask',oc.mean())
bump=np.array(Image.open(S+'Bump.jpg').convert('L').resize((W,H),Image.LANCZOS)).astype(np.float32)
gx=np.roll(bump,-1,1)-np.roll(bump,1,1);gy=np.roll(bump,-1,0)-np.roll(bump,1,0);sh=np.clip((gx+gy)*-.022,-.3,.34)
a=np.array(alb).astype(np.float32);b=np.array(sea).astype(np.float32)
land=oc if oc[int(H*.37),int(W*.72)]>.5 else 1-oc
lat=(np.arange(H)+.5)/H*180;
print('land share',land.mean())
# a little brighter and cleaner land, relief from the height map, a sea with depth
l=(a/255)**.94;l=l*1.0;g=l.mean(-1,keepdims=True);l=g+(l-g)*.96;l=np.where(l>.72,.72+(l-.72)*.62,l);l=l*(1+sh[...,None])
s=(b/255)**.86*np.array([.8,1.0,1.0])+np.array([.008,.02,.045]);m=np.clip(land*1.15-.05,0,1)[...,None]
out=np.clip(l*m+s*(1-m),0,1);big=Image.fromarray((out*255).astype(np.uint8));big.save('/home/claude/earth/build/big.png')
ni=Image.open(S+'night_lights_modified.png').convert('L').resize((2048,1024),Image.LANCZOS);cl=Image.open(S+'Clouds.png').convert('L').resize((2048,1024),Image.LANCZOS)
# night lights, clouds and water share one picture: red, green, blue
wm=Image.fromarray(((1-land)*255).astype(np.uint8)).resize((2048,1024),Image.LANCZOS);mix=Image.merge('RGB',(ni,cl,wm))
mid=big.resize((2048,1024),Image.LANCZOS);hi=big.resize((4096,2048),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1,40,2))
# the sharp piece: South Asia, 58..102 E, 3..41 N
bx=(58,3,102,41);px=lambda lo,la:(round((lo+180)/360*W),round((90-la)/180*H));tl=px(bx[0],bx[3]);br=px(bx[2],bx[1]);tile=big.crop(tl+br).resize((1536,round(1536*(br[1]-tl[1])/(br[0]-tl[0]))),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,60,2));print('tile',tile.size)
ext=[tl[0]/W,1-br[1]/H,br[0]/W,1-tl[1]/H]
# borders
def rings(sh):
    p=sh.points;q=list(sh.parts)+[len(p)]
    return [p[q[i]:q[i+1]] for i in range(len(q)-1)]
def arcs(shapes,tol,keep=lambda n:n>1):
    """lines shared by two shapes, joined end to end and thinned"""
    from collections import defaultdict
    seg=defaultdict(int);r=lambda p:(round(p[0],4),round(p[1],4))
    for sh in shapes:
        own=set()
        for ring in rings(sh):
            k=[r(p) for p in ring]
            for u,v in zip(k,k[1:]):
                if u!=v:own.add((u,v) if u<v else (v,u))
        for e in own:seg[e]+=1
    adj=defaultdict(list)
    for (u,v),n in seg.items():
        if keep(n):adj[u].append(v);adj[v].append(u)
    used=set();L=[]
    def walk(u,v):
        l=[u,v];used.add((min(u,v),max(u,v)))
        while len(adj[l[-1]])==2:
            w=[x for x in adj[l[-1]] if (min(x,l[-1]),max(x,l[-1])) not in used]
            if not w:break
            used.add((min(w[0],l[-1]),max(w[0],l[-1])));l.append(w[0])
        return l
    for u in list(adj):
        if len(adj[u])!=2:
            for v in adj[u]:
                if (min(u,v),max(u,v)) not in used:L.append(walk(u,v))
    for u in list(adj):
        for v in adj[u]:
            if (min(u,v),max(u,v)) not in used:L.append(walk(u,v))
    def simp(p,e):
        st=[(0,len(p)-1)];ke={0,len(p)-1};q=np.array(p)
        while st:
            i,j=st.pop()
            if j-i<2:continue
            A,Z=q[i],q[j];d=Z-A;n=np.hypot(*d);m=q[i+1:j]
            ds=np.abs(d[0]*(m[:,1]-A[1])-d[1]*(m[:,0]-A[0]))/n if n>1e-9 else np.hypot(*(m-A).T)
            k=int(ds.argmax())
            if ds[k]>e:k+=i+1;ke.add(k);st+=[(i,k),(k,j)]
        return [p[i] for i in sorted(ke)]
    out=[simp(l,tol) for l in L];return [l for l in out if len(l)>1 and sum(abs(a[0]-b[0])+abs(a[1]-b[1]) for a,b in zip(l,l[1:]))>.06]
C=shapefile.Reader(N+'10m_cultural/ne_10m_admin_0_countries_ind',encoding='utf-8',encodingErrors='replace')
co=arcs(C.shapes(),.03);coast=arcs(C.shapes(),.07,lambda n:n==1);coast=[l for l in coast if len(l)>5]
P=shapefile.Reader(N+'10m_cultural/ne_10m_admin_1_states_provinces',encoding='utf-8',encodingErrors='replace')
fn=[f[0] for f in P.fields[1:]];st=[];lab=[]
for r in P.iterShapeRecords():
    d=dict(zip(fn,r.record))
    if d['adm0_a3']=='IND':
        st.append(r.shape);lab.append([d['name_en'] or d['name'],round(d['longitude'],2),round(d['latitude'],2)])
si=arcs(st,.02)
def pk(L):
    o=[]
    for l in L:
        o.append(len(l));px9=py9=0
        for x,y in l:
            X=round(x*50);Y=round(y*50);o+= [X-px9,Y-py9];px9,py9=X,Y
    return base64.b64encode(np.array(o,dtype=np.int16).tobytes()).decode()
print('borders',len(co),sum(map(len,co)),'coast',len(coast),sum(map(len,coast)),'states',len(si),sum(map(len,si)),len(lab));print(lab)
J={'day':enc(mid,80),'mix':enc(mix,70),'tile':enc(tile,80),'ext':ext,'bor':pk(co),'sea':pk(coast),'st':pk(si),'state':lab}
t='/* The round Earth: NASA Blue Marble, city lights and clouds; Natural Earth borders (all public domain). */\nwindow.EARTH='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n';open(OUT+'earth.js','w').write(t)
t2='/* The round Earth, sharper: NASA Blue Marble (public domain). */\nwindow.EARTH_HI='+json.dumps(enc(hi,78))+';\n';open(OUT+'earth-hi.js','w').write(t2)
print({k:len(v)//1024 for k,v in J.items() if isinstance(v,str)},'KB; hi',len(t2)//1024)
mid.save('/tmp/mid.png');tile.save('/tmp/tile.png')
