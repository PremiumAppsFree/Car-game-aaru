# Builds people-hd.js: sharper colour, normal and roughness maps for the four Rocketbox people (MIT).
import json,base64,io,re,numpy as np
from PIL import Image,ImageDraw,ImageFilter
src=open('/tmp/conv/pk2.py').read()
s=open('/home/claude/team3/D1/people.js').read();d=json.loads(s[len('window.PEOPLE='):].rstrip().rstrip(';'))
ns={};pre=src[:src.index("for k,c in n.items():")]
pre=pre.replace(pre[pre.index("old=open("):pre.index("def arr(")],"");exec(pre,ns);uniform=ns['uniform']
R='/home/claude/wt/full-sources/rocketbox-avatars/'
P={'cop':'Professions/Police_Male_01','copf':'Professions/Business_Female_01','man':'Adults/Male_Adult_17','woman':'Adults/Female_Adult_03'}
def enc(im,q,**k):
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6,**k);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
out={};tot=0
for k,p in P.items():
    c=d[k];out[k]={}
    for i,mn in enumerate(c['mats']):
        T=R+p+'/Textures/'+mn
        o={};alpha='opacity' in mn;big='head' in mn or 'body' in mn
        im=Image.open(T+'_color.tga').convert('RGBA' if alpha else 'RGB').resize((1024,1024) if big or alpha else (512,512),Image.LANCZOS)
        if k in('cop','copf') and 'body' in mn: im=uniform(im,c,[q for q in c['parts'] if q['m']==i][0],k)
        if k=='cop' and 'head' in mn:
            a=np.array(im,float);r,g,b=a[...,0],a[...,1],a[...,2];yy=np.arange(1024)[:,None]*np.ones((1,1024))
            cap=(b>r+18)&(b>g+4)&(yy>1024*.52);lum=a@[.3,.59,.11];kk=np.clip(lum/np.median(lum[cap]),.4,1.5)
            a[cap]=np.clip(np.array([150,124,82.])*kk[cap][:,None],0,255);im=Image.fromarray(a.astype(np.uint8))
        if big and not alpha: im=im.filter(ImageFilter.UnsharpMask(1.2,45,2))
        o['c']=enc(im,82 if big else 78)
        if not alpha:
            nm=Image.open(T+'_normal.tga').convert('RGB').resize((1024,1024) if 'body' in mn else (768,768) if big else (384,384),Image.LANCZOS)
            o['n']=enc(nm,80)
            sp=np.array(Image.open(T+'_specular.tga').convert('L').resize((512,512) if big else (256,256),Image.LANCZOS),float)/255
            base={'head':.66,'body':.88}.get(mn.split('_')[1],.6)
            ro=np.clip(base-sp*1.15,.12,1);o['r']=enc(Image.fromarray((ro*255).astype(np.uint8)),70)
        out[k][i]=o;print(k,mn,{a:len(b)//1024 for a,b in o.items()});tot+=sum(map(len,o.values()))
open('/home/claude/team3/D1/people-hd.js','w').write('/* Sharper textures for High and Ultra: Microsoft Rocketbox avatars (MIT). */\nwindow.PEOPLE_HD='+json.dumps(out,separators=(',',':'))+';\n');print(tot//1024,'KB')
