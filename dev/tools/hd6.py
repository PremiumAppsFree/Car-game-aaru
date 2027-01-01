# New woman officer (Rocketbox Security_Female_01, MIT) in police uniform, and one sharp texture file per person
import json,base64,io,sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageFont
W='/home/claude/race/';R='/home/claude/wt/full-sources/rocketbox-avatars/'
d=json.loads(open(W+'people.v55.js').read()[len('window.PEOPLE='):].rstrip().rstrip(';'))
c=json.load(open('/tmp/conv/p5.json'))['copf'];c.pop('src',None)
src=open('/tmp/conv/pk2.py').read();ns={};pre=src[:src.index("for k,c in n.items():")];pre=pre.replace(pre[pre.index("old=open("):pre.index("def arr(")],"");exec(pre,ns);uniform=ns['uniform']
P={'cop':'Professions/Police_Male_01','copf':'Professions/Security_Female_01','man':'Adults/Male_Adult_17','woman':'Adults/Female_Adult_03'}
def enc(im,q):
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
tga=lambda k,mn,w:Image.open(f'{R}{P[k]}/Textures/{mn}_{w}.tga')
try: FT=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s)
except Exception: FT=None
SK=np.array([.89,.80,.72])
def label(im,cx,cy,w,h,txt,ang,bg,fg):
    t=Image.new('RGBA',(w*2,h*2),bg+(255,));g=ImageDraw.Draw(t);s=h*2
    while True:
        f=FT(s);b=g.textbbox((0,0),txt,font=f)
        if b[2]-b[0]<w*1.84 and b[3]-b[1]<h*1.55: break
        s-=1
    g.text((w-(b[0]+b[2])/2,h-(b[1]+b[3])/2),txt,font=f,fill=fg+(255,));g.rectangle([3,3,w*2-4,h*2-4],outline=fg+(255,),width=3)
    t=t.rotate(ang,expand=True,resample=Image.BICUBIC);t=t.resize((t.width//2,t.height//2),Image.LANCZOS);im.paste(t,(int(cx-t.width/2),int(cy-t.height/2)),t)
def fbody(col,leg,shoes=(44,27,17)):
    a=np.array(tga('copf','f170_body','color').convert('RGB'),float);S=a.shape[0];lum=a@[.3,.59,.11]
    Y,X=np.mgrid[0:S,0:S]/S
    skin=(a[...,0]>a[...,2]+22)&(a[...,0]>80)&(Y>.8);white=(lum>95)&~skin&(X>.33)&(X<.69)&(Y>.46)&(Y<.79)
    gear=(Y>.7)&(X>.21)&(X<.76)&~skin&~white&((Y>.76)|(X<.3)|(X>.7));gear|=(Y>.835)&(X>.2)&(X<.78)&~skin
    legs=(Y<.47)&((X<.28)|(X>.72))
    k=np.clip((lum+9)/34,.5,1.75)**.62;out=a.copy();cloth=~skin&~white&~gear
    out[cloth]=np.array(col,float)*k[cloth][:,None];m=cloth&legs;out[m]=np.array(leg,float)*k[m][:,None]
    kk=np.clip((lum+6)/24,.55,3);out[gear]=(np.array(shoes,float)*kk[...,None])[gear]
    out[white]=np.array([214,205,186.])*(lum[white]/190)[:,None];out[skin]=a[skin]*np.array([.88,.82,.77])
    im=Image.fromarray(np.clip(out,0,255).astype(np.uint8));dk=tuple(int(v*.2) for v in (60,80,150))
    label(im,.5*S,.252*S,int(.15*S),int(.046*S),'POLICE',180,(16,24,52),(240,226,180))
    label(im,.4062*S,.4835*S,int(.054*S),int(.022*S),'POLICE',-8,(16,24,52),(240,226,180))
    return im
def fhat(col):
    a=np.array(tga('copf','f170_hat','color').convert('RGB'),float);S=a.shape[0];lum=a@[.3,.59,.11];lum[lum>70]=30
    im=Image.fromarray(np.clip(np.array(col,float)*np.clip((lum+8)/34,.6,1.7)[...,None],0,255).astype(np.uint8))
    Wd=a.shape[1];label(im,.6*Wd,.792*S,int(.15*Wd),int(.078*S),'POLICE',0,tuple(int(v*.72) for v in col),(226,190,96));return im
def fhead():
    im=tga('copf','f170_head','color').convert('RGB');S=im.width;a=np.array(im,float);lum=a@[.3,.59,.11]
    m=Image.new('L',(S,S),0);g=ImageDraw.Draw(m)
    L=[(0,0),(.5,0),(.5,.095),(.455,.125),(.4,.155),(.365,.2),(.335,.25),(.315,.305),(.285,.3),(.235,.295),(.2,.33),(.195,.38),(.165,.425),(.1,.37),(0,.285)]
    for f in (lambda x:x,lambda x:1-x): g.polygon([(f(x)*S,y*S) for x,y in L],fill=255)
    g.polygon([(x*S,y*S) for x,y in [(.44,1),(.44,.88),(.6,.735),(.74,.66),(.86,.59),(1,.57),(1,1)]],fill=255);m=np.array(m.filter(ImageFilter.GaussianBlur(S*.011)),float)/255
    hair=np.array([40,28,21.])*np.clip(lum/105,.22,2.3)[...,None]**1.25
    Y,X=np.mgrid[0:S,0:S]/S;sk=np.where(((Y>.59)&(X<.36))[...,None],1,SK)
    return Image.fromarray(np.clip(a*sk*(1-m[...,None])+hair*m[...,None],0,255).astype(np.uint8))
UNI={'':((158,132,90),(150,124,84),(30,38,66)),'us':((38,50,82),(34,42,68),(24,32,56)),'uk':((40,44,54),(30,32,38),(20,22,28)),'ae':((112,124,92),(98,108,80),(70,80,56)),'bd':((46,66,118),(36,48,86),(24,36,74))}
B={cc:fbody(v[0],v[1]) for cc,v in UNI.items()};H={cc:fhat(v[2]) for cc,v in UNI.items()};HD=fhead()
pist=tga('copf','f170_pistol','color').convert('RGB');c['tex']=[enc(B[''].resize((512,512),Image.LANCZOS),84),enc(HD.resize((512,512),Image.LANCZOS),84),enc(pist.resize((128,128),Image.LANCZOS),80),enc(H[''].resize((256,256),Image.LANCZOS),82)]
d['copf']=c;U=d['uni']
for cc in UNI:
    if cc: U['copf:'+cc]=[0,enc(B[cc].resize((512,512),Image.LANCZOS),80)];U[f'copf:{cc}#3']=enc(H[cc].resize((256,256),Image.LANCZOS),80)
for i in range(4): pass
open(W+'people.js','w').write('window.PEOPLE='+json.dumps(d,separators=(',',':'))+';')
tot=0
for k,p in P.items():
    o9={}
    for i,mn in enumerate(d[k]['mats']):
        o={};alpha='opacity' in mn;head='head' in mn;body='body' in mn;big=head or body;im0=tga(k,mn,'color').convert('RGBA' if alpha else 'RGB')
        if k=='copf': im0={0:B[''],1:HD,2:pist,3:H['']}[i]
        im=im0.resize((2048,2048) if head else (1024,1024) if big or alpha else (512,512),Image.LANCZOS)
        if k=='cop' and body: im=uniform(im,d[k],[q for q in d[k]['parts'] if q['m']==i][0],k)
        if k=='cop' and head:
            S=im.width;a=np.array(im,float);r,g,b=a[...,0],a[...,1],a[...,2];yy=np.arange(S)[:,None]*np.ones((1,S));cap=(b>r+18)&(b>g+4)&(yy>S*.52);lum=a@[.3,.59,.11];kk=np.clip(lum/np.median(lum[cap]),.4,1.5)
            a[cap]=np.clip(np.array([150,124,82.])*kk[cap][:,None],0,255);im=Image.fromarray(a.astype(np.uint8))
        if big and not alpha: im=im.filter(ImageFilter.UnsharpMask(1.4,55,2))
        o['c']=enc(im,80 if head else 82 if big else 78)
        if not alpha:
            o['n']=enc(tga(k,mn,'normal').convert('RGB').resize((1024,1024) if big else (384,384),Image.LANCZOS),80)
            sp=np.array(tga(k,mn,'specular').convert('L').resize((512,512) if big else (256,256),Image.LANCZOS),float)/255;base=.64 if head else .9 if body else .6
            o['r']=enc(Image.fromarray((np.clip(base-sp*1.2,.12,1)*255).astype(np.uint8)),72)
        o9[i]=o
    t='/* Sharp textures: Microsoft Rocketbox avatars (MIT). */\n(window.PEOPLE_HD=window.PEOPLE_HD||{})["'+k+'"]='+json.dumps(o9,separators=(',',':'))+';\n';open(f'{W}hd-{k}.js','w').write(t);print(k,len(t)//1024,'KB')
v=Image.new('RGB',(2048,1024));v.paste(B[''].resize((1024,1024)),(0,0));v.paste(HD.resize((1024,1024)),(1024,0));v.save('/tmp/rbx/f2.png')
