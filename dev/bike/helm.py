from PIL import Image
import numpy as np
a=np.asarray(Image.open('helm.png').convert('RGB')).astype(float)
r,g,b=a[...,0],a[...,1],a[...,2]
red=np.clip((r-np.maximum(g,b))/90,0,1)[...,None]
wh=np.clip((np.minimum(np.minimum(r,g),b)-130)/80,0,1)[...,None]
green=np.stack([r*.30,r*.92,r*.12],-1); black=np.stack([r*.09,r*.10,r*.11],-1)
o=a*(1-red)+green*red; o=o*(1-wh*(1-red))+black*wh*(1-red)
Image.fromarray(o.clip(0,255).astype('uint8')).save('helm.webp',quality=86,method=6)
