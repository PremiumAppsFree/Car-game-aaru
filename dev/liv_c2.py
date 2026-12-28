import json,base64,io,numpy as np
from PIL import Image,ImageDraw,ImageFont
s=open('vehicles.v1.js').read();d=json.loads(s[len('window.VEH='):].rstrip().rstrip(';'))
c=d['white-electric-car']
P=np.frombuffer(base64.b64decode(c['p']),np.int16).reshape(-1,3)*c['sc'];N=np.frombuffer(base64.b64decode(c['n']),np.int8).reshape(-1,3)/127
U=np.frombuffer(base64.b64decode(c['u']),np.int16).reshape(-1,2)/8192;I=np.frombuffer(base64.b64decode(c['i']),np.uint16).reshape(-1,3)
src=Image.open(io.BytesIO(base64.b64decode(c['map']))).convert('RGB');src=src.resize((1024,1024));a=np.array(src,float);S=1024
lo,hi=P.min(0),P.max(0);Q=(P-lo)/(hi-lo)
pos=np.full((S,S,3),-1.0);nrm=np.zeros((S,S,3))
for t in I:
    q=(U[t]%1.0000001)*S
    x0,y0=np.floor(q.min(0)-1).astype(int).clip(0,S-1);x1,y1=np.ceil(q.max(0)+1).astype(int).clip(0,S-1)
    X,Y=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5);A,B,C=q
    den=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1])
    if abs(den)<1e-9: continue
    l0=((B[1]-C[1])*(X-C[0])+(C[0]-B[0])*(Y-C[1]))/den;l1=((C[1]-A[1])*(X-C[0])+(A[0]-C[0])*(Y-C[1]))/den;l2=1-l0-l1
    m=(l0>-.04)&(l1>-.04)&(l2>-.04)
    L=np.stack([l0,l1,l2],-1)[m]
    pos[y0:y1+1,x0:x1+1][m]=L@Q[t];nrm[y0:y1+1,x0:x1+1][m]=L@N[t]
lum=a@[.3,.59,.11];paint=(lum>125)&((a.max(-1)-a.min(-1))<45)&(pos[...,0]>=0)
x,y,z=pos[...,0],pos[...,1],pos[...,2];side=np.abs(nrm[...,0])>.55
shade=np.clip(lum/215,.55,1.12)[...,None]
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',64)
tw,th=int(font.getlength('POLICE'))+4,70;ti=Image.new('L',(tw,th));ImageDraw.Draw(ti).text((2,0),'POLICE',font=font,fill=255);ti=np.array(ti)>110
def word(out,z0,z1,y0,y1,col):
    for sg,m in ((1,x>.5),(-1,x<=.5)):
        u=(z1-z)/(z1-z0) if sg>0 else (z-z0)/(z1-z0); v=(y1-y)/(y1-y0)
        k=side&paint_or&m&(u>=0)&(u<1)&(v>=0)&(v<1)
        hit=np.zeros_like(k);hit[k]=ti[(v[k]*th).astype(int),(u[k]*tw).astype(int)]
        out[hit]=col
paint_or=paint
def put(out,m,col): out[m]=np.clip(np.array(col,float)*shade[m],0,255)
res={}
for cc in ('us','uk','ae','bd'):
    out=a.copy()
    if cc=='us':
        door=side&(z>.33)&(z<.66)&(y>.18)&(y<.60)
        put(out,paint&~door,(20,22,27)); word(out,.36,.63,.36,.49,(14,16,22))
    if cc=='uk':
        band=paint&side&(y>.34)&(y<.50)
        chk=((np.floor(z*14)+(y>.42)).astype(int)%2)==0
        put(out,band&chk,(232,240,20)); put(out,band&~chk,(12,60,170))
        word(out,.37,.63,.515,.615,(12,50,140))
    if cc=='ae':
        put(out,paint&side&(y>.33)&(y<.49),(0,112,72)); put(out,paint&~side&(np.abs(x-.5)<.09),(0,112,72))
        word(out,.37,.63,.355,.47,(245,245,240))
    if cc=='bd':
        put(out,paint&side&(y>.30)&(y<.50),(24,44,120)); put(out,paint&~side&(np.abs(x-.5)<.07),(24,44,120))
        word(out,.37,.63,.33,.47,(245,245,240))
    im=Image.fromarray(out.astype(np.uint8));im.save(f'/tmp/liv_{cc}.png')
    b=io.BytesIO();im.save(b,'WEBP',quality=80);res[cc]=base64.b64encode(b.getvalue()).decode()
d['liveries']=res
open('vehicles.js','w').write('window.VEH='+json.dumps(d,separators=(',',':'))+';\n')
print(len(open('vehicles.js').read())//1024)
