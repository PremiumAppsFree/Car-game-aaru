import numpy as np, glob, os, re, base64, subprocess, json
P='npm/game-sound-effects/package/js/'
def dec(path_or_bytes,sr=44100,af=None):
    cmd=['ffmpeg','-v','error','-i','pipe:0' if isinstance(path_or_bytes,bytes) else path_or_bytes]+(['-af',af] if af else [])+['-ac','1','-ar',str(sr),'-f','f32le','-']
    return np.frombuffer(subprocess.run(cmd,input=path_or_bytes if isinstance(path_or_bytes,bytes) else None,capture_output=True,check=True).stdout,np.float32).copy()
def eff(name):
    f=glob.glob(P+'*/'+name+'.js')[0]
    return dec(base64.b64decode(re.search(r'= "([^"]+)"',open(f).read()).group(1)))
def mp3(x,sr,kb,af=None):
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','pipe:0']+(['-af',af] if af else [])+['-c:a','libmp3lame','-b:a',f'{kb}k','-f','mp3','-'],input=np.asarray(x,np.float32).tobytes(),capture_output=True,check=True).stdout
    return base64.b64encode(r).decode()
def norm(x,peak=.92): return x*peak/max(1e-6,np.abs(x).max())
def trim(x,th=.012):
    i=np.where(np.abs(x)>th*np.abs(x).max())[0]; x=x[max(0,i[0]-200):i[-1]+400].copy(); n=min(len(x),600); x[-n:]*=np.linspace(1,0,n); return x
def mix(n,*parts):
    y=np.zeros(int(n*44100),np.float32)
    for x,at,g in parts:
        a=int(at*44100); m=min(len(x),len(y)-a); y[a:a+m]+=x[:m]*g
    return norm(y)
out={}; loops={}
# engines: seamless loop from each steady-rpm take
for fam,pre,cnt in (('v8','v8f',10),('i6','su-mid',8),('v12','v12d',10)):
    for n in range(1,cnt+1):
        x=dec(f'src/{pre}-{n}.wav'); sr=44100; L=int(sr*1.2); F=int(sr*.12)
        if len(x)<L+F+2000: L=len(x)-F-2000
        a=(len(x)-L-F)//2; seg=x[a:a+L+F]
        lp=seg[:L].copy(); t=np.linspace(0,1,F); lp[:F]=seg[:F]*np.sqrt(t)+seg[L:L+F]*np.sqrt(1-t)
        lp*=.16/np.sqrt((lp**2).mean()); lp=np.clip(lp,-.98,.98)
        pad=int(sr*.06); y=np.concatenate([lp[-pad:],lp,lp[:pad]])
        k=f'{fam}_{n}'; out[k]=mp3(y,sr,80); loops[k]=[.06,round(.06+L/sr,5),n*1000]
def add(k,x,kb=64): out[k]=mp3(x,44100,kb)
for i,n in enumerate((1,3,5,6,7,8,10,11)): add(f'hit{i}',norm(trim(dec(f'src/{n:02d}.wav'))))
add('scrap',norm(trim(dec('src/scrap.wav'))))
add('gear',norm(trim(dec('src/gear_shift1.wav')),.6))
for i in (1,2,3): add(f'gun{i}',norm(trim(eff(f'gunshot-{i}'))),80)
for i in range(5): add(f'step{i}',norm(trim(eff(f'footstep_concrete_00{i}'))),48)
latch,click,thud0,thud1,plate,metal=[norm(trim(eff(n))) for n in ('metalLatch','metalClick','impactSoft_heavy_000','impactPunch_heavy_001','impactPlate_heavy_002','impactMetal_medium_001')]
low=lambda x,f:dec(np.asarray(x,np.float32).tobytes(),) if False else np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','44100','-ac','1','-i','pipe:0','-af',f'lowpass=f={f}','-f','f32le','-'],input=x.tobytes(),capture_output=True).stdout,np.float32)
add('dooropen',mix(.6,(click,0,.45),(latch,.07,.9),(low(thud0,500),.09,.35),(low(metal,1400),.2,.12)),80)
add('doorshut',mix(.7,(low(thud1,700),0,1),(low(plate,900),.004,.55),(latch,.012,.3),(low(thud0,250),.01,.8)),80)
add('cuff',mix(.75,(click,0,.9),(click,.07,.7),(latch,.2,.55),(click,.42,1)),80)
# tyre blow-out: real bang pitched down, then the air rushing out
bang=dec(np.asarray(eff('gunshot-3'),np.float32).tobytes()) if False else eff('gunshot-3')
bang=np.interp(np.arange(0,len(bang)-1,.6),np.arange(len(bang)),bang).astype(np.float32)
rng=np.random.default_rng(3); n=int(1.6*44100); hiss=rng.standard_normal(n).astype(np.float32); hiss=np.diff(hiss,prepend=0)*np.exp(-np.arange(n)/44100*2.6)
add('burst',mix(2.0,(norm(trim(bang)),0,1),(low(thud1,400),0,.8),(norm(hiss),.03,.3)),96)
dur={}
js='/* Recorded effects and engine loops. See CREDITS.txt. */\nwindow.SFXR='+json.dumps({'d':out,'loop':loops},separators=(',',':'))+';\n'
open('/home/claude/race/real-sounds.js','w').write(js)
print(len(js)//1024,'KB',len(out),'clips')
