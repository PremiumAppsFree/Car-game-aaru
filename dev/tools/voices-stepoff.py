import json,re,base64,subprocess,numpy as np,os
AF='highpass=f=70,acompressor=threshold=-18dB:ratio=3:attack=5:release=120:makeup=3,alimiter=limit=.93'
def enc(x,sr,af=AF):
    x=np.asarray(x,np.float32);i=np.where(np.abs(x)>.015)[0];x=x[max(0,i[0]-300):i[-1]+900];x=x*.9/np.abs(x).max()
    return base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','pipe:0','-af',af,'-c:a','libmp3lame','-b:a','40k','-f','mp3','-'],input=x.tobytes(),capture_output=True,check=True).stdout).decode()
def add(cc,o):
    f=f'/home/claude/race/voices-{cc}.js';s=open(f).read();i=s.index('VOICE.%s='%cc)+7+len(cc);J=json.loads(s[i:].strip().rstrip(';'));J.update(o);open(f,'w').write(s[:i]+json.dumps(J,separators=(',',':'))+';\n');print(cc,len(J))
from kokoro_onnx import Kokoro
k=Kokoro('/tmp/snd2/hi/kokoro-v1.0.onnx','/tmp/snd2/hi/voices-v1.0.bin')
for cc,t,l,v,sp in [('in','बाइक से नीचे उतरिए।','hi',{'m':'hm_omega','f':'hf_alpha'},1.18),('us','Step off the bike.','en-us',{'m':'am_michael','f':'af_heart'},1.02),('uk','Step off the bike.','en-gb',{'m':'bm_george','f':'bf_emma'},1.02)]:
    add(cc,{g+'_step_off':enc(*k.create(t,voice=v[g],lang=l,speed=sp)) for g in 'mf'})
import sherpa_onnx
d='/tmp/c2/bn/vits-coqui-bn-custom_female'
tts=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=d+'/model.onnx',tokens=d+'/tokens.txt'),num_threads=2)))
a=tts.generate('বাইক থেকে নেমে আসুন।',sid=0,speed=1.05);sr=a.sample_rate
add('bn',{'f_step_off':enc(a.samples,sr),'m_step_off':enc(a.samples,sr,f'asetrate={sr}*0.82,aresample={sr},atempo=1.2195,rubberband=pitch=0.82:formant=preserved:pitchq=quality,'+AF)})
