# removes badge-like marks that came with the CC0 vehicle textures (grille badge, hood badge, blue hub caps)
import json,base64,io,numpy as np
from PIL import Image
raw=open('vehicles.js').read();a=raw.index('{');b=raw.rindex('}')+1;d=json.loads(raw[a:b])
def load(s):
    pre,_,x=s.rpartition(',');return pre,Image.open(io.BytesIO(base64.b64decode(x))).convert('RGB')
def save(pre,im,q=88):
    o=io.BytesIO();im.save(o,'WEBP',quality=q);x=base64.b64encode(o.getvalue()).decode();return ('data:image/webp;base64,' if pre else '')+x
def unblue(im):
    A=np.array(im,float);r,g,bl=A[...,0],A[...,1],A[...,2];return A,(bl>r+28)&(bl>g+12)
def greyout(A,m):
    l=A@[.3,.59,.11];A[m]=(l[m][:,None]*np.array([.98,1,1.02]));return A
# SUV: rebuild the grille centre from the bars beside it
p,im=load(d['black-suv']['map']);A=np.array(im);s=A.shape[0]/512
x0,x1,y0,y1=[int(v*s) for v in (217,235,105,121)];w=x1-x0;src=A[y0+int(2*s):y1+int(2*s),x0-w+int(1*s):x0+int(1*s)].copy();A[y0:y1,x0:x1]=src;d['black-suv']['map']=save(p,Image.fromarray(A))
# hatchback: hood badge
p,im=load(d['beige-hatchback-car']['map']);A=np.array(im);s=A.shape[0]/512;x0,x1,y0,y1=[int(v*s) for v in (23,42,259,270)];A[y0:y1,x0:x1]=A[y0-(y1-y0):y0,x0:x1];d['beige-hatchback-car']['map']=save(p,Image.fromarray(A))
# electric car: hub caps, on the base map and every country livery
p,im=load(d['white-electric-car']['map']);A,m=unblue(im);print('blue px',m.sum());d['white-electric-car']['map']=save(p,Image.fromarray(greyout(A,m).clip(0,255).astype('uint8')));H=m
for cc,v in d.get('liveries',{}).items():
    if not isinstance(v,str): print(cc,type(v));continue
    p,im=load(v);A,mm=unblue(im);k=np.array(Image.fromarray((H*255).astype('uint8')).resize(im.size,0))>0
    # only where the base car had blue, so the livery stripes stay
    from PIL import ImageFilter
    k=np.array(Image.fromarray((k*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)))>0
    d['liveries'][cc]=save(p,Image.fromarray(greyout(A,mm&k).clip(0,255).astype('uint8')),86);print(cc,(mm&k).sum())
open('vehicles.js','w').write(raw[:a]+json.dumps(d,separators=(',',':'))+raw[b:])
