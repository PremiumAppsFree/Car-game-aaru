# more engine families: one seamless 1.2 s loop per 1000 rpm, cut from the Stunt Rally 3 engine recordings
import subprocess,json,base64,re,os,numpy as np,wave,io
S='/home/claude/wt/full-sources/stunt-rally-3-sounds/engines/';F='/home/claude/race/real-sounds.js'
s=open(F).read();i=s.index('window.SFXR=')+12;J=json.loads(s[i:].rstrip().rstrip(';'))
FAM={'bi6':('b-i6r',range(1,9)),'bv8':('b-v8',range(1,8)),'ctv':('ct-v8',range(1,8)),'gv8':('gv8',range(1,8)),'exh':('exh',range(1,10)),'tsp':('tsp',range(1,11)),'tsu':('tsu',range(1,10)),'sz':('su-sz',range(1,9)),'oe':('su-oe',range(1,9)),'ss':('su-ss',range(1,9)),'lo':('su-low',range(1,9)),'ds8':('ds8',range(1,6))}
R=44100
for f,(b,n) in FAM.items():
    for k in n:
        raw=subprocess.run(['ffmpeg','-v','error','-i',f'{S}{b}-{k}.wav','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout
        x=np.frombuffer(raw,'<f4').astype(float);L=int(1.2*R);X=int(.12*R);m=int(.06*R)
        if len(x)<L+X+m*2+2000: a=0
        else: a=(len(x)-L-X)//2
        y=x[a:a+L+X]
        if len(y)<L+X: print('short',b,k,len(x)); L=len(y)-X
        # best joining point: slide the tail to where it matches the head
        best=min(range(0,1200,2),key=lambda d:np.abs(y[L-d:L-d+X:7]-y[:X:7]).sum());L-=best
        w=np.linspace(0,1,X);h=y[:L].copy();h[:X]=y[:X]*np.sqrt(w)+y[L:L+X]*np.sqrt(1-w)
        h*=.22/max(1e-4,np.sqrt((h**2).mean()));h=np.tanh(h*1.05)
        z=np.concatenate([h[-m:],h,h[:m*2]]);pcm=(z.clip(-1,1)*32000).astype('<i2').tobytes()
        o=subprocess.run(['ffmpeg','-v','error','-f','s16le','-ar',str(R),'-ac','1','-i','-','-b:a','56k','-f','mp3','-'],input=pcm,capture_output=True).stdout
        J['d'][f'{f}_{k}']=base64.b64encode(o).decode();J['loop'][f'{f}_{k}']=[.06,round(.06+L/R,4),k*1000]
open(F,'w').write(s[:i]+json.dumps(J,separators=(',',':'))+';\n');print(len(J['loop']),os.path.getsize(F))
