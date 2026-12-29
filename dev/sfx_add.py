# starter motor, turbo release, exhaust crackle: built here from noise and the recorded low-rev loop
import numpy as np,subprocess,json,base64
from scipy.signal import butter,sosfilt
R=44100;rng=np.random.default_rng(4);F='/home/claude/race/real-sounds.js';S='/home/claude/wt/full-sources/stunt-rally-3-sounds/engines/'
s=open(F).read();i=s.index('window.SFXR=')+12;J=json.loads(s[i:].rstrip().rstrip(';'))
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=R,output='sos'),x)
def enc(k,x,br='64k'):
    x=np.tanh(x/np.abs(x).max()*1.4)*.8;J['d'][k]=base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a',br,'-f','mp3','-'],input=x.astype('<f4').tobytes(),capture_output=True,check=True).stdout).decode()
def rec(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',S+f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,'<f4').astype(float)
# starter: gear whine that sags on every compression stroke
n=int(.85*R);t=np.arange(n)/R;c=.5+.5*np.sin(2*np.pi*8.6*t);w=np.cumsum(2*np.pi*(390+70*c)/R);x=.35*np.sin(w)+.22*np.sin(2.01*w)+.15*np.sin(3.98*w)+.5*bp(rng.standard_normal(n),500,2600)*(1.2-c)
base=rec('su-low-1.wav');b=np.interp(np.arange(n)*.42,np.arange(len(base)),base);x=x*(.55+.45*(1-c))+b/np.abs(b).max()*.8*c;x*=np.minimum(1,t/.03)*np.minimum(1,(n/R-t)/.05);enc('starter',x)
# turbo release: a sharp breath with a falling flutter
for k,L,fl in (('blow1',.42,0),('blow2',.62,27)):
    n=int(L*R);t=np.arange(n)/R;x=bp(rng.standard_normal(n),1700,7800)*np.exp(-t*7)+.5*bp(rng.standard_normal(n),500,1600)*np.exp(-t*14)
    if fl:x*=.35+.65*np.clip(np.sin(2*np.pi*np.cumsum(fl*(1-.45*t/L))/R)*1.6+.4,0,1)
    x*=np.minimum(1,t/.006);enc(k,x)
# crackle on the overrun
for k in range(1,4):
    n=int(.55*R);x=np.zeros(n)
    for q in range(rng.integers(3,7)):
        a=int(rng.uniform(0,.38)*R);m=int(.11*R);tt=np.arange(m)/R;p=np.sin(2*np.pi*rng.uniform(75,120)*tt)*np.exp(-tt*38)+.8*bp(rng.standard_normal(m),250,3200)*np.exp(-tt*90)*3;x[a:a+m]+=p[:n-a]*rng.uniform(.4,1)
    enc(f'pop{k}',x)
open(F,'w').write(s[:i]+json.dumps(J,separators=(',',':'))+';\n');print(len(J['d']))
