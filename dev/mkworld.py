# builds world-kit.js from Natural Earth (public domain): countries, land, deserts, mountains, rivers, cities and a road net between them
import json,io,base64,math
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter
from scipy.spatial import Delaunay
D='/home/claude/ne/';L=lambda n:json.load(open(D+n+'.json'))['features']
TOP=84;BOT=-58;S=8;W=360*S;H=(TOP-BOT)*S
px=lambda p,s:[((x+180)*s,(TOP-y)*s) for x,y in (q[:2] for q in p)]
def polys(g):
    if not g:return []
    return [g['coordinates']] if g['type']=='Polygon' else g['coordinates'] if g['type']=='MultiPolygon' else []
def fill(img,g,s,v):
    d=ImageDraw.Draw(img)
    for p in polys(g):
        d.polygon(px(p[0],s),fill=v)
C=L('ne_50m_admin_0_countries');C=[f for f in C if f['properties']['NAME']!='Antarctica'];C.sort(key=lambda f:-f['properties'].get('POP_EST',0))
names=[''];info=[];cid=Image.new('L',(W,H),0);code={}
order=sorted(range(len(C)),key=lambda i:-sum(abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p[0],p[0][1:]))) for p in polys(C[i]['geometry'])))
for i,f in enumerate(C):names.append(f['properties'].get('NAME_LONG') or f['properties']['NAME']);info.append([int(f['properties'].get('POP_EST') or 0)//1000,f['properties'].get('CONTINENT') or '']);code[f['properties']['ADM0_A3']]=i+1
import shapefile
_r=shapefile.Reader('/home/claude/earth/gh/ne/10m_cultural/ne_10m_admin_0_countries_ind',encoding='utf-8',encodingErrors='replace');_f=[q[0] for q in _r.fields[1:]];GEO={}
for q in _r.iterShapeRecords():
    k=dict(zip(_f,q.record));GEO[k.get('ADM0_A3')]=q.shape.__geo_interface__
for i in order:fill(cid,C[i]['geometry'],S,i+1)
for a in('PAK','CHN','IND'):fill(cid,GEO[a],S,code[a])
cid=np.array(cid);land=(cid>0).astype(float)
lk=Image.new('L',(W,H),0)
for f in L('ne_50m_lakes'):
    if f['properties'].get('scalerank',9)<=3:fill(lk,f['geometry'],S,1)
land*=1-np.array(lk);sl=gaussian_filter(land,1.15)
r=np.zeros((H,W,3),np.uint8);r[...,0]=cid;r[...,1]=np.round(sl*31).clip(0,31)*8;
# climate, half a degree
s=2;w,h=360*s,(TOP-BOT)*s;des=Image.new('L',(w,h),0);mt=Image.new('L',(w,h),0);big={'HIMALAYAS','ANDES','ALPS','KARAKORAM RA.','HINDU KUSH','TIAN SHAN','KUNLUN MTS.','ROCKY MOUNTAINS','CAUCASUS MTS.','PAMIRS'}
for f in L('ne_50m_geography_regions_polys'):
    p=f['properties'];c=p.get('FEATURECLA') or p.get('featurecla');n=(p.get('NAME') or p.get('name') or '').upper()
    if c=='Desert':fill(des,f['geometry'],s,255)
    if c in('Range/mtn','Foothills'):fill(mt,f['geometry'],s,255 if any(b[:6] in n for b in big) else 150)
des=gaussian_filter(np.array(des).astype(float),1.6)/255;mt=gaussian_filter(np.array(mt).astype(float),1.2)/255
lat=TOP-(np.arange(h)+.5)/s;lon=(np.arange(w)+.5)/s-180;LO,LA=np.meshgrid(lon,lat);b=lambda a,x0,x1,e:1/(1+np.exp(-(a-x0)/e))*1/(1+np.exp((a-x1)/e))
arid=np.maximum.reduce([b(LO,-17,34,2)*b(LA,17,31,1.2),b(LO,34,60,2)*b(LA,13,33,1.5),b(LO,60,73,1.5)*b(LA,24,33,1.2)*.85,b(LO,50,64,2)*b(LA,28,44,2)*.75,b(LO,76,110,3)*b(LA,37,44,1.5)*.9,b(LO,118,142,3)*b(LA,-31,-20,2)*.85,b(LO,-116,-103,2)*b(LA,26,37,2)*.8,b(LO,-76,-68,1)*b(LA,-29,-14,2)*.9,b(LO,13,24,2)*b(LA,-28,-19,2)*.8])
des=np.clip(np.maximum(des,arid),0,1)
tree=np.maximum.reduce([b(np.abs(LA),-1,9,2.5),b(LO,68,150,3)*b(LA,-12,31,2.5)*.95,b(np.abs(LA),40,64,3)*.8,b(LO,95,146,4)*b(LA,22,55,3)*.75,b(LO,-98,-60,3)*b(LA,25,60,3)*.8,b(LO,-92,-34,4)*b(LA,-28,20,3)*.85,.3*b(np.abs(LA),-1,66,2)])*(1-des*.97)
bio=np.stack([des,mt,np.clip(tree,0,1)],-1)
def png(a):
    m=io.BytesIO();Image.fromarray(a).save(m,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(m.getvalue()).decode()
# cities
P=[];seen=set()
for src,cut in(('ne_50m_populated_places_simple',0),('ne_10m_populated_places_simple',120000)):
    for f in L(src):
        p=f['properties'];x,y=p['longitude'],p['latitude']
        if y<BOT+1 or y>TOP-4 or (p.get('pop_max')or 0)<cut:continue
        P.append((-(p.get('pop_max')or 0)-(5e6 if p.get('adm0cap') else 0)-(1e6 if cut==0 else 0),p['name'],x,y,code.get(p['adm0_a3'],0),1 if p.get('adm0cap') else 0,p.get('pop_max')or 0))
PL=json.load(open('/home/claude/race/places.json'));nc={n:i for i,n in enumerate(names)};F=[]
for n,x,y,cn,_l in PL:
    near=[c for c in P if abs(c[2]-x)<.6 and abs(c[3]-y)<.5];near.sort(key=lambda c:-c[6]);b=near[0] if near else None
    same=[c for c in near if c[1] in(n,{'Bengaluru':'Bangalore','Mysuru':'Mysore','Panaji':'Panjim','Washington, D.C.':'Washington, D.C.'}.get(n,n))];b=same[0] if same else b
    F.append((-1e9,n,x,y,nc[cn],max([c[5] for c in near if c[5]]+[0]) if n not in('Agra','Pisa','Petra','Kochi') else 0,(max(c[6] for c in near if abs(c[2]-x)<.4 and abs(c[3]-y)<.4) if [c for c in near if abs(c[2]-x)<.4 and abs(c[3]-y)<.4] and n not in('Petra','Somnath','Puri') else {'Petra':40000,'Somnath':185000,'Puri':200000}.get(n,100000))))
NN={'Allahabad':'Prayagraj','Faizabad':'Ayodhya','Dehra Dun':'Dehradun','Vishakhapatnam':'Visakhapatnam','Raurkela':'Rourkela','Sholapur':'Solapur','Medinipur':'Midnapore'};P=[(c[0],NN.get(c[1],c[1]))+c[2:] for c in P];P.sort();P=F+P;K=[];grid={}
for c in P:
    gx,gy=int(c[2]//1),int(c[3]//1)
    if c[0]>-1e8 and any(abs(o[2]-c[2])<(1.15 if o[0]<-1e8 else .85) and abs(o[3]-c[3])<(1.35 if o[0]<-1e8 else 1.1) for i in(-1,0,1) for j in(-2,-1,0,1,2) for o in grid.get((gx+i,gy+j),[])):continue
    if not c[4]:
        ix,iy=int((c[2]+180)*S),int((TOP-c[3])*S);c=c[:4]+(int(cid[iy,ix%W]),)+c[5:]
    if c[0]>-1e8 and cid[int((TOP-c[3])*S),int((c[2]+180)*S)%W]==code['IND'] and c[4]!=code['BTN']:c=c[:4]+(code['IND'],)+c[5:]
    if c[4]:K.append(c);grid.setdefault((gx,gy),[]).append(c)
Q=np.array([[c[2],c[3]] for c in K]);tri=Delaunay(Q);E=set()
for t in tri.simplices:
    for a,bb in((0,1),(1,2),(2,0)):E.add((min(t[a],t[bb]),max(t[a],t[bb])))
def wet(a,bb):
    n=max(6,int(np.hypot(*(Q[a]-Q[bb]))*6));t=np.linspace(0,1,n)[:,None];p=Q[a]*(1-t)+Q[bb]*t;ix=((p[:,0]+180)*S).astype(int)%W;iy=((TOP-p[:,1])*S).astype(int).clip(0,H-1);return 1-land[iy,ix].mean(),n
R=[]
for a,bb in E:
    m=(Q[a]+Q[bb])/2;d=np.hypot(*(Q[a]-Q[bb]))/2
    if d>9 or ((np.hypot(*(Q-m).T)<d-1e-9).sum()):continue
    f,_=wet(a,bb)
    if f<.16:R.append((int(a),int(bb)))
# rivers
def simp(p,e):
    if len(p)<3:return p
    a,z=np.array(p[0]),np.array(p[-1]);d=z-a;l=np.hypot(*d) or 1e-9;q=np.array(p);dist=np.abs(d[0]*(q[:,1]-a[1])-d[1]*(q[:,0]-a[0]))/l if l>1e-8 else np.hypot(*(q-a).T);i=int(dist.argmax())
    return [p[0],p[-1]] if dist[i]<e else simp(p[:i+1],e)[:-1]+simp(p[i:],e)
RV=[];np_=0
for f in L('ne_50m_rivers_lake_centerlines'):
    g=f['geometry'];p=f['properties']
    if not g or p.get('featurecla')=='Lake Centerline':continue
    for l in([g['coordinates']] if g['type']=='LineString' else g['coordinates']):
        l=simp([tuple(q[:2]) for q in l],.018);a=[(round(x*100),round(y*100)) for x,y in l];o=[a[0][0],a[0][1]]
        for u,v in zip(a,a[1:]):o+=[v[0]-u[0],v[1]-u[1]]
        RV.append([p.get('name') or '',p.get('scalerank',6),o]);np_+=len(a)
from collections import defaultdict
cc=[]
for i in range(1,len(names)):
    ys,xs=np.where(cid==i)
    if not len(ys):cc.append([0,0,0]);continue
    y0,x0=np.median(ys),np.median(xs);k=np.argmin((ys-y0)**2+(xs-x0)**2);cc.append([round((xs[k]/S-180)*100),round((TOP-ys[k]/S)*100),int(len(ys))])
J={'top':TOP,'bot':BOT,'s':S,'names':names[1:],'label':cc,'info':info,'city':[[c[1],round(c[2]*100),round(c[3]*100),c[4],c[5],int(c[6]//1000)] for c in K],'road':[v for e in R for v in e],'river':RV,'map':png(r),'bio':png((bio*255/6).round().clip(0,42).astype(np.uint8)*6)}
s='/* The Earth: Natural Earth (public domain, naturalearthdata.com). */\nwindow.WORLD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n'
open('/home/claude/race/world-kit.js','w').write(s);print(len(s)//1024,'KB; countries',len(names)-1,'cities',len(K),'roads',len(R),'rivers',len(RV),np_,'map',len(J['map'])//1024,'bio',len(J['bio'])//1024)
import re
print([c for c in J['city'] if c[0] in('Kolkata','Dhaka','Lahore','Delhi','New Delhi','Karachi','Mumbai','London')])
v=np.zeros((H,W,3),np.uint8);hue=(cid.astype(int)*73)%255;v[...,0]=np.where(land>0,120+hue//3,40);v[...,1]=np.where(land>0,140,90);v[...,2]=np.where(land>0,90+(hue*3%100),140);im=Image.fromarray(v);d=ImageDraw.Draw(im)
for a,bb in R:d.line(px([K[a][2:4],K[bb][2:4]],S),fill=(255,255,255))
for _,k,o in RV:
    x,y=o[0],o[1];q=[(x/100,y/100)]
    for i in range(2,len(o),2):x+=o[i];y+=o[i+1];q.append((x/100,y/100))
    d.line(px(q,S),fill=(60,140,255))
im.crop((1950,350,2450,800)).resize((1000,900)).save('/tmp/w1.png');im.resize((1440,568)).save('/tmp/w0.png')
