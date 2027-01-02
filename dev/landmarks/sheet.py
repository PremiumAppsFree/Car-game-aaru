import sys
from PIL import Image
ks=sys.argv[1].split(',');lod=sys.argv[2] if len(sys.argv)>2 else '';c=3;n=len(ks);o=Image.new('RGB',(640*c,400*((n+c-1)//c)))
for i,k in enumerate(ks):o.paste(Image.open(f'/tmp/lm_{k}{lod}.png').convert('RGB').resize((640,400)),(i%c*640,i//c*400))
o.save('/tmp/lm.png')
