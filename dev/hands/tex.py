import json,io,base64
from PIL import Image
r=json.load(open('raw.json'));B='/home/claude/wt/full-sources/rocketbox-avatars/Adults/'
for k,a,b in(('man','Male_Adult_17','m022'),('woman','Female_Adult_03','f003')):
    x0,y0,x1,y1=r[k]['box']
    for t in('color','normal'):
        i=Image.open(f'{B}{a}/Textures/{b}_body_{t}.tga').convert('RGB');W=2048
        c=i.crop((round(x0*W),round((1-y1)*W),round(x1*W),round((1-y0)*W)))
        sz=(512,1024) if k=='man' else (640,860)
        if t=='normal':sz=tuple(v//2 for v in sz)
        if k=='man' and t=='color':# the sleeve: graphite instead of bright blue
            import numpy as np
            A_=np.asarray(c).astype(float);w=np.clip((A_[...,2]-A_[...,0]-18)/40,0,1)[...,None];l=A_@np.array([.1,.35,.55]);n=l[...,None]*np.array([.62,.72,.9])+np.array([10,12,16]);c=Image.fromarray(np.clip(A_*(1-w)+n*w,0,255).astype('uint8'))
        c=c.resize(sz,Image.LANCZOS);f=io.BytesIO();c.save(f,'WEBP',quality=86 if t=='color' else 80);c.save(f'{k}_{t}.png')
        r[k][t[0]]='data:image/webp;base64,'+base64.b64encode(f.getvalue()).decode();print(k,t,sz,len(f.getvalue()))
    o={'C':r[k]['C'],'ax':r[k]['ax'],**{q:r[k][q] for q in('bones','p','o','t','tip','u','w','i')},'c':r[k]['c'],'n':r[k]['n']}
    n='hand-m.js' if k=='man' else 'hand-f.js'
    open('../'+n,'w').write("(window.HANDS??={}).%s=%s;\n"%(k,json.dumps(o,separators=(',',':'))));import os;print(n,os.path.getsize('../'+n))
