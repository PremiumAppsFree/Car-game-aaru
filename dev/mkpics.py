# small pictures of the famous places and of the new maps, and the picture of the globe card
import glob,io,base64,json,re,sys
from PIL import Image,ImageEnhance
def enc(im,w,h,q):
    W,H=im.size;r=max(w/W,h/H);im=im.convert('RGB').resize((round(W*r),round(H*r)),Image.LANCZOS);X=(im.size[0]-w)//2;Y=(im.size[1]-h)//2;im=im.crop((X,Y,X+w,Y+h));im=ImageEnhance.Color(im).enhance(1.08);b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
P={re.sub(r'.*/|\.png','',f):enc(Image.open(f),330,190,70) for f in sorted(glob.glob('pics/*.png'))}
s=open('earth.js').read()
i=s.index(',"pic":{') if ',"pic":{' in s else None
if i: s=s[:i]+s[s.index('}',i)+1:]
j=s.rindex('}');s=s[:j]+',"pic":'+json.dumps(P,separators=(',',':'))+s[j:]
open('earth.js','w').write(s);print(len(P),'pictures',len(s))
