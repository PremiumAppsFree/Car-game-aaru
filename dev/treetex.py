# builds trees.js: leaf clusters, needles, palm fronds and bark, from the MIT textures of @dgreenheck/ez-tree
import numpy as np,io,base64,json,math,random
from PIL import Image,ImageDraw,ImageFilter
random.seed(4);E='/tmp/ez/'
ash,oak,pine=[Image.open(E+f't{i}.png').convert('RGBA') for i in (16,18,19)]
def crop(im): return im.crop(im.getchannel('A').point(lambda v:255 if v>90 else 0).getbbox())
ash,oak,pine=map(crop,(ash,oak,pine))
def cluster(srcs,n,size,S=1024,rad=.25):
    out=Image.new('RGBA',(S,S),(0,0,0,0))
    for i in range(n):
        f=i/n;im=random.choice(srcs);k=S*size*(.8+random.random()*.45)/im.height;t=im.resize((max(8,int(im.width*k)),max(8,int(im.height*k))),Image.LANCZOS)
        if random.random()<.5:t=t.transpose(0)
        a=random.random()*360;d=S*(.04+rad*(1-f*.75)*(.6+.4*random.random()))
        # the stem end points to the middle of the cluster
        big=Image.new('RGBA',(t.height*2,)*2,(0,0,0,0));big.alpha_composite(t,(t.height-t.width//2,int(t.height*.12)));big=big.rotate(-a,Image.BICUBIC)
        A=np.array(big,float);sh=.42+.62*f;A[...,:3]=np.clip(A[...,:3]*sh,0,255);big=Image.fromarray(A.astype('uint8'))
        x=S/2+math.sin(math.radians(a))*d-big.width/2;y=S/2-math.cos(math.radians(a))*d-big.height/2
        L=Image.new('RGBA',(S,S),(0,0,0,0));L.paste(big,(int(x),int(y)));out.alpha_composite(L)
    return out
def tone(im,mean=168,sat=.38):
    # near-neutral and bright: the game multiplies it by the tree's own colour. Colour is bled under the transparent edge.
    A=np.array(im,float);al=A[...,3:]/255;l=(A[...,:3]@[.3,.59,.11])[...,None];c=l+(A[...,:3]-l)*sat
    m=(c*al).sum((0,1))/al.sum();c*=mean/m.mean();c=np.clip(c,0,255)
    pm=Image.fromarray(np.dstack([np.clip(c*al,0,255),al[...,0]*255]).astype('uint8'));acc=np.zeros_like(c);w=np.zeros_like(l)
    for r in (2,6,16,48):
        B=np.array(pm.filter(ImageFilter.GaussianBlur(r)),float);need=(w<.5)[...,0]&(B[...,3]>2);acc[need]=(B[...,:3]/(B[...,3:]/255+1e-6))[need];w[need]=1
    c=np.where(al>.6,c,np.clip(acc,0,255));c[(w[...,0]<.5)&(al[...,0]<.6)]=mean*.7
    return Image.fromarray(np.dstack([c,al[...,0]*255]).clip(0,255).astype('uint8'))
def frond():
    W,H=2048,512;im=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(im);n=74
    for i in range(n):
        u=i/n;x=30+u*(W-120);L=H*.47*math.sin(math.pi*min(1,.2+u*.78))**.8+14
        for s in (-1,1):
            v=120+random.random()*85;ln=L*(.86+random.random()*.18);sl=ln*(.42+.5*u);w=13*(1-.35*u)+2;P=[]
            for t in np.linspace(0,1,9): P.append((x+sl*t+8*t*t,H/2+s*ln*t*(1-.10*t),w*math.sin(math.pi*min(1,.25+t*.75))*.5+.4))
            up=[(a-b*.6,c) for a,c,b in P];dn=[(a+b,c) for a,c,b in P];col=(int(v*.96),int(v),int(v*.62),255)
            d.polygon(up+dn[::-1],fill=col);d.line([(a+b*.2,c) for a,c,b in P],fill=(int(v*1.15),int(v*1.18),int(v*.8),255),width=2)
    d.polygon([(0,H/2-9),(W-70,H/2-2),(W-70,H/2+2),(0,H/2+9)],fill=(196,182,120,255));return im.resize((1024,256),Image.LANCZOS)
def bark(i,s=512): return Image.open(E+f't{i}.png').convert('RGB').resize((s,s),Image.LANCZOS)
def enc(im,q=84):
    o=io.BytesIO();im.save(o,'WEBP',quality=q,alpha_quality=90,exact=True);return 'data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
P={'leaf':tone(cluster([oak,ash,oak],34,.40)).resize((512,512),Image.LANCZOS),'ash':tone(cluster([ash],46,.40)).resize((512,512),Image.LANCZOS),'need':tone(cluster([pine],30,.38),150).resize((512,512),Image.LANCZOS),'frond':frond(),'bark':bark(13),'barkn':bark(14),'crowd':Image.open(E+'crowd.png')}
o=Image.new('RGB',(1536,1024),(90,130,180))
for i,(k,im) in enumerate(P.items()): t=im.convert('RGBA');t.thumbnail((512,512));o.paste(t,(512*(i%3),512*(i//3)),t)
o.save('/tmp/ez/built.png')
open('trees.js','w').write('/* Tree textures made from @dgreenheck/ez-tree (MIT, (c) 2024 Daniel Greenheck). See CREDITS.txt */\nwindow.TREED='+json.dumps({k:enc(v) for k,v in P.items()})+';\nwindow.TREER=(async()=>{const o={};await Promise.all(Object.entries(TREED).map(async([k,u])=>{const i=new Image();i.src=u;try{await i.decode();o[k]=i}catch(e){}}));window.TREEI=o})();\n')
import os;print(os.path.getsize('trees.js')//1024,'KB')
