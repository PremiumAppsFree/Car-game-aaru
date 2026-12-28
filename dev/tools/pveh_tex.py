# makes pveh-tex.js: the everyday vehicles' textures at 1024 px (upscaled with ESRGAN from UpscalerJS, MIT) with a paint mask in the alpha channel
import base64,io,sys
import numpy as np
from PIL import Image,ImageFilter
src='/tmp/esr/';out={}
def enc(im,q=84):
  b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6,alpha_quality=90,exact=True);return base64.b64encode(b.getvalue()).decode()
def ss(a,b,x):
  t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
prev=[]
for n in ['indian-state-transport-bus','indian-decorated-truck','auto-rickshaw','green-sedan-car','beige-hatchback-car','black-suv','white-electric-car']:
  im=Image.open(src+n+'.x2.png').convert('RGB').filter(ImageFilter.UnsharpMask(1.2,45,2));a=np.asarray(im).astype(np.float32)/255;m=None
  r,g,b=a[...,0],a[...,1],a[...,2];mx=a.max(2);mn=a.min(2);sat=(mx-mn)/np.maximum(mx,.02);lum=.3*r+.6*g+.1*b
  if n.startswith('green'): m=ss(.10,.22,(g-r)/np.maximum(mx,.05))*ss(.12,.2,g);med=.36
  if n.startswith('beige'): m=ss(.38,.55,lum)*ss(.015,.05,(r-b))*(1-ss(.5,.65,sat));med=.86
  if n.startswith('white'): m=ss(.66,.8,lum)*(1-ss(.12,.25,sat));med=.9
  if n.startswith('black'): m=ss(.07,.10,lum)*(1-ss(.42,.5,lum))*(1-ss(.35,.5,sat));m[736:842,606:794]=0;_q=np.asarray(Image.fromarray(((lum[176:262,346:560]>.52)*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.MinFilter(7)))/255.;m[176:262,346:560]*=1-_q;med=.27
  if m is not None:
    M=np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(.8))).astype(np.float32)/255
    
    for x0,x1,y0,y1 in {'b':[(150,235,195,322),(383,449,83,184)],'w':[(14,160,225,497),(168,350,108,146),(308,348,245,425)]}.get(n[0] if n!='black-suv' else '',[]):
      Z=np.zeros_like(M);Z[y0*2:y1*2,x0*2:x1*2]=1;M*=1-Z*ss(.0,.25,.86-lum)*(n[0]=='b');a=a*(1-(Z*(1-M)*.62)[...,None])
    sh=np.clip(lum/med*.84,0,1);p=a*(1-M[...,None])+sh[...,None]*M[...,None]
    im=Image.fromarray((np.dstack([p,.5+.5*M])*255).round().astype(np.uint8),'RGBA')
  out[n]=enc(im);print(n,len(out[n]));q=im if im.mode=='RGB' else Image.composite(Image.new('RGB',im.size,'#c02020'),im.convert('RGB'),im.split()[3].point(lambda v:max(0,(v-128)*2)))
  if m is not None:prev.append(q.resize((512,512)))
open('/home/claude/team4/E3/pveh-tex.js','w').write('/* Sharper textures for the everyday vehicles. See CREDITS.txt. */\nwindow.PVT={'+','.join(f'"{k}":"{v}"' for k,v in out.items())+'};\n')
s=Image.new('RGB',(2048,512));[s.paste(p,(i*512,0)) for i,p in enumerate(prev)];s.save('/tmp/esr/m.jpg')
