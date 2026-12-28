from kokoro_onnx import Kokoro
import numpy as np,subprocess,base64,json
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
lab={'sedan':('a sedan','सेडान कार'),'hatchback':('a hatchback','हैचबैक कार'),'suv':('an S U V','एस यू वी'),'electric_car':('an electric car','इलेक्ट्रिक कार'),'truck':('a truck','ट्रक'),'bus':('a bus','बस'),'auto_rickshaw':('an auto rickshaw','ऑटो रिक्शा'),'police_car':('a police car','पुलिस की गाड़ी')}
num=['बीस','तीस','चालीस','पचास','साठ','सत्तर','अस्सी','नब्बे','सौ','एक सौ दस','एक सौ बीस','एक सौ तीस','एक सौ चालीस','एक सौ पचास','एक सौ साठ','एक सौ सत्तर','एक सौ अस्सी','एक सौ नब्बे','दो सौ']
en={'stop_engine':'Police! Stop the engine.','step_out':'Step out of the car.','hands':'Keep your hands where I can see them.','turn':'Turn around. You are under arrest.','walk':'Walk to the police car.','head':'Watch your head. Get in.','station':'We are going to the station.','pull':'Police! Pull over!','shoot':'Stop your car now, or we will shoot your tyres!','ran':'You were running from the police.','why':'That is why you are under arrest.','attack':'You attacked a police vehicle. That is a serious offence.','speeding':'That is over speeding and dangerous driving.','careless':'That is careless and dangerous driving.','sorry_m':'I am really sorry, sir.','sorry_f':'I am really sorry, madam.'}
hi={'stop_engine':'पुलिस! इंजन बंद कीजिए।','step_out':'गाड़ी से बाहर आइए।','hands':'अपने हाथ सामने रखिए।','turn':'पीछे घूमिए। आप गिरफ़्तार हैं।','walk':'पुलिस की गाड़ी की तरफ़ चलिए।','head':'सिर का ध्यान रखिए। अंदर बैठिए।','station':'अब हम थाने चल रहे हैं।','pull':'पुलिस! गाड़ी किनारे लगाइए!','shoot':'गाड़ी अभी रोकिए, वरना हम टायर पर गोली चलाएँगे!','ran':'आप पुलिस से भाग रहे थे।','why':'इसीलिए आपको गिरफ़्तार किया जा रहा है।','attack':'पुलिस पर हमला गंभीर अपराध है।','speeding':'यह तेज़ रफ़्तार और ख़तरनाक ड्राइविंग है।','careless':'यह लापरवाही और ख़तरनाक ड्राइविंग है।','sorry_m':'मुझे माफ़ कर दीजिए, सर।','sorry_f':'मुझे माफ़ कर दीजिए, मैडम।'}
for key,(e,h) in lab.items(): en['hit_'+key]=f'You hit {e}.'; hi['hit_'+key]=f'आपने {h} को टक्कर मारी।'
for i,v in enumerate(range(20,210,10)): en[f'spd{v}']=f'You were doing about {v} kilometres an hour.'; hi[f'spd{v}']=f'रफ़्तार करीब {num[i]} थी।'
def make(cc,table,lang,voices,speed):
    out={};dur={}
    for g,v in voices.items():
        for key,text in table.items():
            x,sr=k.create(text,voice=v,lang=lang,speed=speed)
            x=np.asarray(x,np.float32); i=np.where(np.abs(x)>.015)[0]; x=x[max(0,i[0]-300):i[-1]+900]; x=x*.9/np.abs(x).max()
            af='highpass=f=70,acompressor=threshold=-18dB:ratio=3:attack=5:release=120:makeup=3,alimiter=limit=.93'
            if key in ('pull','shoot'): af='highpass=f=450,lowpass=f=3200,acompressor=threshold=-24dB:ratio=8:makeup=9,asoftclip=type=tanh:threshold=.55,aecho=.8:.6:55:.22,alimiter=limit=.93'
            r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','pipe:0','-af',af,'-c:a','libmp3lame','-b:a','40k','-f','mp3','-'],input=x.tobytes(),capture_output=True,check=True).stdout
            out[g+'_'+key]=base64.b64encode(r).decode(); dur[g+'_'+key]=round(len(x)/sr,2)
    open(f'/home/claude/race/voices-{cc}.js','w').write('/* Spoken lines, generated with Kokoro-82M (Apache 2.0). */\nwindow.VOICE=window.VOICE||{};VOICE.%s=%s;\n'%(cc,json.dumps(out,separators=(',',':'))))
    print(cc,len(out),max(dur.values()),{a:b for a,b in dur.items() if a[2:] in ('turn','shoot','attack','hands','hit_auto_rickshaw','spd150')},flush=True)
make('in',hi,'hi',{'m':'hm_omega','f':'hf_alpha'},1.18)
make('us',en,'en-us',{'m':'am_michael','f':'af_heart'},1.02)
make('uk',en,'en-gb',{'m':'bm_george','f':'bf_emma'},1.02)
