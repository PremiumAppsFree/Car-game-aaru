/* ---------- car stereo: songs from the player's own phone, and three small tunes written for this game ---------- */
const STEREO=(()=>{
let ac=null,out=null,timer=0,step=0,next=0,cur=0,on=false,mine=[],el=null,src=null,vol=.7,ui=[];
const N=(n)=>440*Math.pow(2,(n-69)/12);
// original melodies: scale steps, -1 is a rest
const TUNES=[
 {n:'Monsoon Road (Hindi style)',bpm:96,root:62,sc:[0,2,3,5,7,9,10,12,14,15],lead:'pluck',
  mel:[4,-1,5,4,2,-1,1,0,2,-1,4,-1,5,7,6,-1,4,-1,6,7,9,-1,7,6,5,4,2,4,1,-1,0,-1],bass:[0,0,3,4],drum:'tabla'},
 {n:'Nodir Dhare (Bengali style)',bpm:76,root:67,sc:[0,2,4,5,7,9,10,12,14,16],lead:'flute',
  mel:[4,-1,-1,5,7,-1,5,4,2,-1,4,-1,-1,-1,1,-1,2,-1,4,5,4,-1,2,1,0,-1,-1,-1,-1,-1,-1,-1],bass:[0,3,4,0],drum:'dhol'},
 {n:'Night Drive',bpm:112,root:57,sc:[0,3,5,7,10,12,15,17,19,22],lead:'synth',
  mel:[5,-1,7,-1,8,7,5,-1,3,-1,5,-1,2,-1,-1,-1,5,-1,7,-1,9,8,7,-1,8,-1,7,5,3,-1,-1,-1],bass:[0,0,2,1],drum:'kit'}];
const list=()=>[...TUNES.map(t=>t.n),...mine.map(m=>m.n)];
const ctx=()=>{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=vol;out.connect(ac.destination)}if(ac.state==='suspended')ac.resume();return ac};
const tone=(f,t,d,type,g,a=.008,dest=out)=>{const o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+a);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(dest);o.start(t);o.stop(t+d+.05);return o};
let nb=null;const hit=(t,d,g,f,q=1,type='bandpass')=>{nb??=(()=>{const b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;return b})();const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),v=ac.createGain();s.buffer=nb;fl.type=type;fl.frequency.value=f;fl.Q.value=q;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(v);v.connect(out);s.start(t,Math.random()*.5);s.stop(t+d)};
const drum=(t,f0,f1,d,g)=>{const o=tone(f0,t,d,'sine',g,.004);o.frequency.exponentialRampToValueAtTime(f1,t+d*.8)};
const play1=(T0,i,t,sp)=>{const k=i%32,m=T0.mel[k];
 if(m>=0){const f=N(T0.root+T0.sc[m]);if(T0.lead==='pluck'){tone(f,t,sp*3,'sawtooth',.05);tone(f*2.003,t,sp*1.4,'triangle',.05);tone(f*3,t,sp*.7,'sine',.03)}
  else if(T0.lead==='flute'){const o=tone(f,t,sp*3.2,'sine',.16,.09);const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.2;lg.gain.value=f*.008;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+sp*3.3);tone(f*2,t,sp*2,'sine',.025,.12)}
  else{tone(f,t,sp*1.8,'square',.045);tone(f*1.006,t,sp*1.8,'sawtooth',.035)}}
 const root=T0.root-24+T0.sc[T0.bass[(i>>3)%4]];if(k%4===0){tone(N(root),t,sp*3.4,'triangle',.2,.02);if(k%8===0)for(const q of [12,19,24])tone(N(root+q),t,sp*7,'sine',.035,.25)}
 if(T0.drum==='tabla'){if(k%8===0||k%8===5)drum(t,120,70,.22,.3);if(k%2===1||k%8===6)tone(N(T0.root+12),t,.07,'triangle',.11,.002);if(k%4===2)hit(t,.05,.12,2600,6)}
 else if(T0.drum==='dhol'){if(k%8===0)drum(t,105,52,.3,.34);if(k%8===3||k%8===6)drum(t,190,150,.12,.14);if(k%2===0)hit(t,.04,.05,6000,1,'highpass')}
 else{if(k%4===0)drum(t,140,45,.2,.4);if(k%8===4)hit(t,.16,.22,1800,.8);if(k%2===1)hit(t,.035,.09,7000,1,'highpass')}};
const pump=()=>{const T0=TUNES[cur],sp=30/T0.bpm;while(next<ac.currentTime+.25){play1(T0,step,next,sp);next+=sp;step++}};
const halt=()=>{clearInterval(timer);timer=0;el?.pause();if(src){src.onended=null;try{src.stop()}catch(e){}src=null}if(ac&&out){out.disconnect();out=ac.createGain();out.gain.value=vol;out.connect(ac.destination)}};
const start=()=>{halt();on=true;const L=list();cur=(cur%L.length+L.length)%L.length;
 if(cur<TUNES.length){ctx();step=0;next=ac.currentTime+.08;timer=setInterval(pump,60);pump()}
 else{const m=mine[cur-TUNES.length];el??=new Audio();el.volume=vol;el.onended=()=>skip(1);el.src=m.url;el.play().catch(async()=>{try{ctx();const b=await ac.decodeAudioData(await m.blob.arrayBuffer());if(!on||mine[cur-TUNES.length]!==m)return;src=ac.createBufferSource();src.buffer=b;src.connect(out);src.onended=()=>skip(1);src.start()}catch(e){toast('This song could not be played')}})}
 show()};
const stop=()=>{on=false;halt();show()};
const toggle=()=>on?stop():start();
const skip=d=>{cur+=d;start()};
const add=(files,keep=true)=>{for(const f of files){if(!f.type.startsWith('audio')&&!/\.(mp3|m4a|aac|ogg|wav|flac|opus)$/i.test(f.name))continue;mine.push({n:f.name.replace(/\.[^.]+$/,''),blob:f,url:URL.createObjectURL(f)});if(keep)db(s=>s.put(f,f.name),'readwrite')}show()};
// keep the chosen songs on this device
const db=(fn,mode='readonly')=>{try{const q=indexedDB.open('mc-songs',1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>{try{fn(q.result.transaction('s',mode).objectStore('s'))}catch(e){}}}catch(e){}};
db(s=>{const q=s.getAll(),k=s.getAllKeys();q.onsuccess=()=>{q.result.forEach((b,i)=>{const n=b.name||String(k.result?.[i]||'Song');mine.push({n:n.replace(/\.[^.]+$/,''),blob:b,url:URL.createObjectURL(b)})});show()}});
const forget=()=>{stop();mine=[];cur=0;db(s=>s.clear(),'readwrite');show()};
// controls, used in the workshop and on the pause screen
const panel=(full)=>{const d=document.createElement('div');d.className='stereo';d.innerHTML='<p class="note2 stName" data-i18n="off"></p><div class="stBtns"><button type="button" class="alt" data-s="-1" aria-label="Previous song">⏮</button><button type="button" class="alt" data-s="0" aria-label="Play or pause"></button><button type="button" class="alt" data-s="1" aria-label="Next song">⏭</button></div>'+(full?'<label class="row"><span>Volume</span><input type="range" min="0" max="100"></label><label class="alt stAdd"><span>Add songs from this phone</span><input type="file" accept="audio/*" multiple hidden></label><button type="button" class="alt" data-s="x">Remove my songs</button>':'');
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset.s;s==='x'?forget():s==='0'?toggle():skip(+s)};
 const r=d.querySelector('input[type=range]');if(r){r.value=vol*100;r.oninput=()=>{vol=r.value/100;if(out)out.gain.value=vol;if(el)el.volume=vol}}
 const f=d.querySelector('input[type=file]');if(f)f.onchange=()=>{add(f.files);f.value=''};ui.push(d);show();return d};
const show=()=>{ui=ui.filter((d,i)=>d.isConnected||i>=ui.length-2);const L=list();for(const d of ui){d.querySelector('.stName').textContent=(on?'♪ ':'')+L[(cur%L.length+L.length)%L.length];d.querySelector('[data-s="0"]').textContent=on?'⏸':'▶'}};
let held=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){if(on){held=true;stop()}}else if(held){held=false;start()}});
return {panel,toggle,skip,stop,add,get on(){return on},get title(){return list()[cur]}}})();
window.__stereo=STEREO;
