import sherpa_onnx,numpy as np,os,subprocess,base64,json
d=os.path.abspath('vits-coqui-bn-custom_female')
tts=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=d+'/model.onnx',tokens=d+'/tokens.txt'),num_threads=1)))
L={'stop_engine':'পুলিশ! ইঞ্জিন বন্ধ করুন।','step_out':'গাড়ি থেকে নেমে আসুন।','hands':'হাত দুটো সামনে রাখুন।','turn':'পেছনে ঘুরুন। আপনাকে গ্রেফতার করা হলো।','walk':'পুলিশের গাড়ির দিকে চলুন।','head':'মাথা সাবধানে। ভেতরে বসুন।','station':'এখন আমরা থানায় যাচ্ছি।','pull':'পুলিশ! গাড়ি পাশে থামান!','shoot':'এখনই গাড়ি থামান, নইলে টায়ারে গুলি করব!','ran':'আপনি পুলিশের কাছ থেকে পালাচ্ছিলেন।','why':'এ কারণেই আপনাকে গ্রেফতার করা হচ্ছে।','attack':'পুলিশের গাড়িতে ধাক্কা দেওয়া গুরুতর অপরাধ।','speeding':'এটা অতিরিক্ত গতি আর বিপজ্জনক ড্রাইভিং।','careless':'এটা বেপরোয়া আর বিপজ্জনক ড্রাইভিং।','sorry_m':'আমাকে মাফ করে দিন, স্যার।','sorry_f':'আমাকে মাফ করে দিন, ম্যাডাম।'}
lab={'sedan':'সেডান গাড়িতে','hatchback':'হ্যাচব্যাক গাড়িতে','suv':'এস ইউ ভি-তে','electric_car':'ইলেকট্রিক গাড়িতে','truck':'ট্রাকে','bus':'বাসে','auto_rickshaw':'অটোরিকশায়','police_car':'পুলিশের গাড়িতে'}
num=['বিশ','ত্রিশ','চল্লিশ','পঞ্চাশ','ষাট','সত্তর','আশি','নব্বই','একশো','একশো দশ','একশো বিশ','একশো ত্রিশ','একশো চল্লিশ','একশো পঞ্চাশ','একশো ষাট','একশো সত্তর','একশো আশি','একশো নব্বই','দুশো']
for k,v in lab.items(): L['hit_'+k]=f'আপনি একটা {v} ধাক্কা দিয়েছেন।'
for i,v in enumerate(range(20,210,10)): L[f'spd{v}']=f'আপনার গতি ছিল ঘণ্টায় প্রায় {num[i]} কিলোমিটার।'
out={};dur={}
for key,text in L.items():
    a=tts.generate(text,sid=0,speed=1.05); x=np.asarray(a.samples,np.float32); sr=a.sample_rate
    i=np.where(np.abs(x)>.015)[0]; x=x[max(0,i[0]-300):i[-1]+900]; x=x*.9/np.abs(x).max()
    for g in 'mf':
        af='highpass=f=70,acompressor=threshold=-18dB:ratio=3:attack=5:release=120:makeup=3,alimiter=limit=.93'
        if key in ('pull','shoot'): af='highpass=f=450,lowpass=f=3200,acompressor=threshold=-24dB:ratio=8:makeup=9,asoftclip=type=tanh:threshold=.55,aecho=.8:.6:55:.22,alimiter=limit=.93'
        if g=='m': af=f'asetrate={sr}*0.82,aresample={sr},atempo=1.2195,rubberband=pitch=0.82:formant=preserved:pitchq=quality,'+af
        r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','pipe:0','-af',af,'-c:a','libmp3lame','-b:a','40k','-f','mp3','-'],input=x.tobytes(),capture_output=True,check=True).stdout
        out[g+'_'+key]=base64.b64encode(r).decode()
    dur[key]=round(len(x)/sr,2)
json.dump(L,open('bn_lines.json','w'),ensure_ascii=False)
open('/home/claude/team2/C/voices-bn.js','w').write('/* Bengali spoken lines, generated with the Coqui "bn/custom/vits-female" model by @mobassir94 (Apache 2.0) through sherpa-onnx. Male lines are the same voice lowered in pitch. */\nwindow.VOICE=window.VOICE||{};VOICE.bn=%s;\n'%json.dumps(out,separators=(',',':')))
print(len(out),max(dur.values()),dur['turn'],dur['spd150'])
