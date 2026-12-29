# adds more bodies to super-cars.js: two SUVs, a pickup, two small classics, and two track versions built from bodies already here
import json,base64,re,runpy,numpy as np
OUT='/home/claude/race/super-cars.js'
RD_=lambda f:(lambda t:(t[:t.index('window.SCAR=')+12],json.loads(t[t.index('window.SCAR=')+12:].strip().rstrip(';'))))(open(f).read())
src=open('conv.py').read()
src=re.sub(r"in \[\('rear'.*?\]:","in [('mid2','v_mid_engine_supercar'),('retro','v_retro_city_car'),('sev','v_seventies_hatchback'),('pick','v_crew_cab_pickup')]:",src);exec(compile(src,'conv','exec'))
HD,S=RD_(OUT);S.update(RD_('suv.js')[1])
D=lambda s,t:np.frombuffer(base64.b64decode(s),t).copy();E=lambda a:base64.b64encode(a.tobytes()).decode()
PARTS=('paint','glass','metal','matte','gloss','head','tail')
def clone(k): return json.loads(json.dumps(S[k]))
def warp(m,f):
    for p in PARTS:
        if p in m:
            q=D(m[p]['p'],'<i2').reshape(-1,3)/8000;q=f(q);m[p]['p']=E(np.round(q*8000).astype('<i2'))
    b=np.array(m['b'],float);m['b']=[list(map(float,x)) for x in f(b)]
def cut(m,p,test):  # drop triangles where test(centre); returns the dropped piece
    g=m[p];q=D(g['p'],'<i2').reshape(-1,3)/8000;n=D(g['n'],'i1').reshape(-1,3);c=D(g['c'],'u1').reshape(-1,3) if g['c'] else None;ix=D(g['i'],'<u4' if g['big'] else '<u2').reshape(-1,3).astype(int)
    k=test(q[ix].mean(1))
    def mk(T):
        u,v=np.unique(T,return_inverse=True);o=dict(t=len(T),p=E(np.round(q[u]*8000).astype('<i2')),n=E(n[u]),c=E(c[u]) if c is not None else 0,u=0,i=E(v.reshape(-1).astype('<u2')),big=0);return o
    m[p]=mk(ix[~k]);return mk(ix[k]) if k.any() else None
def join(a,b):
    na=len(D(a['p'],'<i2'))//3;ia=D(a['i'],'<u4' if a['big'] else '<u2').astype(np.int64);ib=D(b['i'],'<u2').astype(np.int64)+na
    I=np.concatenate([ia,ib]);big=int(I.max()>65535);return dict(t=len(I)//3,p=E(np.concatenate([D(a['p'],'<i2'),D(b['p'],'<i2')])),n=E(np.concatenate([D(a['n'],'i1'),D(b['n'],'i1')])),c=E(np.concatenate([D(a['c'],'u1'),D(b['c'],'u1')])),u=0,i=E(I.astype('<u4' if big else '<u2')),big=big)
wing=lambda c:(c[:,2]<-1.55)&(c[:,1]>.86)
# long-tail hypercar: lower roof, stretched tail, no wing
lt=clone('mid');pieces=[]
for p in ('matte','metal'):
    x=cut(lt,p,wing)
    if x: pieces.append(x);print('wing piece',p,x['t'])
def fl(q):
    q=q.copy();z=q[:,2];y=q[:,1];t=np.clip((-1.72-z)/.5,0,1);q[:,2]=z-t*.34;f=np.clip((z-1.7)/.5,0,1);q[:,2]+=f*.10;q[:,1]=np.where(y>.62,.62+(y-.62)*.87,y);q[:,1]-=f*.05*np.clip(y/.6,0,1);return q
warp(lt,fl);S['lt']=lt
# track version of the rear-engine car: wider hips, lower, with a high wing
tr=clone('rear')
def fr(q):
    q=q.copy();z=q[:,2];y=q[:,1];w=1+.05*np.exp(-((z+1.2)/.55)**2)*np.clip((.95-y)/.3,0,1);q[:,0]*=w;q[:,1]=np.where(y>.7,.7+(y-.7)*.95,y);return q
warp(tr,fr)
for x in pieces:
    q=D(x['p'],'<i2').reshape(-1,3)/8000;q[:,2]+=.13;q[:,1]+=.10;x['p']=E(np.round(q*8000).astype('<i2'))
    tr['matte']=join(tr['matte'],x)
S['trk']=tr
A=['mid','rear','muscle','volt','sport','hatch','exec','limo','off']
W=lambda f,k,q:open('/home/claude/race/'+f,'w').write('/* Vehicle bodies by vinish.dev, CC BY 4.0, simplified. See CREDITS.txt. */\nwindow.SCAR=window.SCAR||{};window.'+k+'=1;Object.assign(SCAR,'+json.dumps(q,separators=(',',':'))+');\n')
W('super-cars.js','SCAR1',{k:S[k] for k in A});W('super-cars2.js','SCAR2',{k:v for k,v in S.items() if k not in A});print(list(S))
