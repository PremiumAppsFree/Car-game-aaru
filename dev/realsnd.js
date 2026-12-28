/* ---------- recorded sound: engine loops at many revs, effects and voices ---------- */
const RSND=(()=>{const B={};let state=0,out=null,wet=null,eng=null,vox=null,gearWas=1,vq=0;
 const dec=(d,k)=>new Promise(ok=>{const s=atob(d),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);A.decodeAudioData(u.buffer,b=>{B[k]=b;ok()},()=>ok())});
 let vcc='';const vdone={};
 // spoken lines are a separate file per country, fetched when first needed
 const voice=cc=>{vcc=cc;if(!A||vdone[cc])return;vdone[cc]=1;(window.VOICE?.[cc]?Promise.resolve():lib(`voices-${cc}.js`)).then(()=>Promise.all(Object.entries(VOICE[cc]).map(([k,d])=>dec(d,'v_'+cc+'_'+k)))).catch(()=>{vdone[cc]=0})};
 const load=()=>{if(state||!A||!window.SFXR)return state===2;state=1;out=A.createGain();out.connect(S.m);
  // open-road echo for voices, shots and doors
  wet=A.createConvolver();const L=A.sampleRate*.7|0,ir=A.createBuffer(2,L,A.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.exp(-9*i/A.sampleRate)*.35}wet.buffer=ir;wet.connect(S.m);
  Promise.all(Object.entries(SFXR.d).map(([k,d])=>dec(d,k))).then(()=>{state=2});return false};
 const one=(k,g=1,rate=1,at=0,echo=.15)=>{if(!opt.snd||!load()||!B[k])return false;const s=A.createBufferSource(),q=A.createGain(),e=A.createGain();s.buffer=B[k];s.playbackRate.value=rate;q.gain.value=g;e.gain.value=echo;s.connect(q);q.connect(out);q.connect(e);e.connect(wet);s.start(A.currentTime+at);return s};
 const pick=(p,n,from=0)=>p+(from+(Math.random()*n|0));
 const fx=kind=>{if(!load())return false;const v=.94+Math.random()*.12;
  if(kind==='open')return !!one('dooropen',.9,v);if(kind==='shut')return !!one('doorshut',1,v);if(kind==='cuff')return !!one('cuff',.7,v);
  if(kind==='shot')return !!one(pick('gun',3,1),1,v,0,.55);if(kind==='burst'){one('burst',1,v,0,.3);return !!one('scrap',.5,.8,.15)}
  if(kind==='step')return !!one(pick('step',5),.35,v,0,.05);return false};
 const hit=p=>{if(!load())return;one(pick('hit',8),Math.min(1,.25+p*.85),.9+Math.random()*.15,0,.2);if(p>.75)one('scrap',.3*p,.9,.08)};
 // which engine each car has: V8, straight six or V12
 const FAM=['v8','v12','v8','i6','v12','i6','v8','i6','v12'],TOP={v8:[1100,7600],i6:[1100,7400],v12:[1200,8600]};
 const layers=f=>Object.keys(SFXR.loop).filter(k=>k.startsWith(f+'_')).sort((a,b)=>SFXR.loop[a][2]-SFXR.loop[b][2]);
 const engine=(on,rpm,thr,car,gear)=>{if(!load()){return false}const f=FAM[car%FAM.length];
  if(!eng||eng.f!==f){if(eng)for(const v of eng.v)v.s.stop();const lp=A.createBiquadFilter(),g=A.createGain();lp.type='lowpass';g.gain.value=0;lp.connect(g);g.connect(out);
   eng={f,lp,g,v:layers(f).map(k=>{const s=A.createBufferSource(),q=A.createGain(),[a,b,r]=SFXR.loop[k];s.buffer=B[k];s.loop=true;s.loopStart=a;s.loopEnd=b;q.gain.value=0;s.connect(q);q.connect(lp);s.start(0,a+Math.random()*(b-a));return {s,q,r}})}}
  const n=A.currentTime,[lo,hi]=TOP[f],R=clamp(lo+(hi-lo)*(rpm-.14)/.86,lo*.85,hi),V=eng.v;
  let i=0;while(i<V.length-2&&R>V[i+1].r)i++;const t=clamp((R-V[i].r)/(V[i+1].r-V[i].r),0,1);
  V.forEach((v,j)=>{v.q.gain.setTargetAtTime(j===i?Math.cos(t*Math.PI/2):j===i+1?Math.sin(t*Math.PI/2):0,n,.04);v.s.playbackRate.setTargetAtTime(clamp(R/v.r,.5,2),n,.04)});
  eng.g.gain.setTargetAtTime(on?(thr?.85:.42)*(.75+.25*rpm):0,n,.06);eng.lp.frequency.setTargetAtTime(thr?3500+9000*rpm:1400+2600*rpm,n,.06);
  if(on&&gear>gearWas)one('gear',.3,1,0,0);gearWas=gear;return true};
 const hush=()=>{for(const s of vox||[])try{s.stop()}catch(e){}vox=null};
 // spoken lines: each is one or two recorded clips in a row
 const say=keys=>{const K=keys.map(k=>'v_'+vcc+'_'+k);if(!opt.snd||!load()||K.some(k=>!B[k]))return false;hush();let at=0;vox=K.map(k=>{const s=one(k,1,1,at,.12);at+=B[k].duration+.08;return s});return true};
 return {load,voice,fx,hit,engine,say,hush,B,get ready(){return state===2}}})();
