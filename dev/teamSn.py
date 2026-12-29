# engine life: starter, shut-down, turbo release, crackle on the overrun, rev limiter, down-shifts
r("Promise.all(Object.entries(SFXR.d).map(([k,d])=>dec(d,k))).then(()=>{state=2});return false};",
  "Promise.all(Object.entries(SFXR.d).filter(([k])=>!SFXR.loop[k]).map(([k,d])=>dec(d,k))).then(()=>{state=2});return false};\n // engine recordings are unpacked per car, when that car is first heard\n const famS={},fam=f=>{if(famS[f]===2)return true;if(!famS[f]){famS[f]=1;Promise.all(layers(f).map(k=>dec(SFXR.d[k],k))).then(()=>{famS[f]=2})}return false};")
r("if(!layers(f).length){if(eng)eng.g.gain.setTargetAtTime(0,A.currentTime,.05);return false}\n","if(!layers(f).length||!fam(f)){if(eng)eng.g.gain.setTargetAtTime(0,A.currentTime,.05);return false}\n")
r("  eng.g.gain.setTargetAtTime(on?(thr?.85:.42)*(.75+.25*rpm):0,n,.06);",r'''  const TB={tsu:1,bi6:1,lo:1,ss:1,sz:1,i6:1}[f],cut=thr&&rpm>.985&&(n*13)%1<.4;
  if(on&&!was){ig=n+.75;one('starter',.55,.94+Math.random()*.1,0,.05)}was=on;
  if(on&&n>ig+.1){if(!thr&&lt&&rpm>.5&&n-lb>.7){lb=n;if(TB)one(rpm>.75?'blow2':'blow1',.16+.2*rpm,.95+Math.random()*.12,0,.12);else one(pick('pop',3,1),.28+.4*rpm,.9+Math.random()*.25,.05,.25)}if(gear<gearWas)one('gear',.22,.86,0,0)}lt=thr;
  sp=mix(sp,TB&&on&&thr?rpm:0,.05);if(TB&&!hs){hs=A.createBufferSource();const N2=A.sampleRate*2,bb=A.createBuffer(1,N2,A.sampleRate),q=bb.getChannelData(0);for(let k=0;k<N2;k++)q[k]=Math.random()*2-1;hs.buffer=bb;hs.loop=true;hf=A.createBiquadFilter();hf.type='bandpass';hf.Q.value=9;hg=A.createGain();hg.gain.value=0;hs.connect(hf);hf.connect(hg);hg.connect(out);hs.start()}if(hs){hf.frequency.setTargetAtTime(2200+6200*sp,n,.05);hg.gain.setTargetAtTime(sp*sp*.16,n,.05)}
  if(!on)V.forEach(v=>v.s.playbackRate.setTargetAtTime(.35,n,.28));
  eng.g.gain.setTargetAtTime(on?n<ig?0:(cut?.3:thr?.85:.42)*(.75+.25*rpm):0,n,on?n<ig+.4?.12:cut?.012:.06:.3);''')
r(" const engine=(on,rpm,thr,car,gear)=>{"," let was=false,ig=0,lt=false,lb=0,sp=0,hs=null,hf=null,hg=null;const engine=(on,rpm,thr,car,gear)=>{")
# told to step off a motorcycle, not out of a car
r("[A0-.4,Of,'Step out of the car.']","[A0-.4,Of,me.m.k.bike?'Step off the bike.':'Step out of the car.']")
r("'Step out of the car.':'step_out',","'Step out of the car.':'step_out','Step off the bike.':'step_off',")
r("'Step out of the car.':['गाड़ी से बाहर आइए।'","'Step off the bike.':['बाइक से नीचे उतरिए।','বাইক থেকে নেমে আসুন।'],'Step out of the car.':['गाड़ी से बाहर आइए।'")
# quicker start: vehicles you are not driving, and the sound pack, come in after the menu is up
import json as _j,re as _r
_c={}
for _f in ('super-cars.js','super-cars2.js'):
  _t=open(_f).read();_c.update(_j.loads(_t[_t.index('Object.assign(SCAR,')+19:].strip().rstrip(';')[:-1]))
_m={k:{'w':v['w'],'b':v['b']} for k,v in _c.items()}
_b={}
for _f,_k in (('bike-model.js','BIKE'),('bike2-model.js','BIKE2')):
  _t=open(_f).read();_o=_j.loads(_t[_t.index('window.'+_k+'=')+8+len(_k):].strip().rstrip(';'));_b[_k]={q:_o[q] for q in ('ft','rt','seat')}
r("const SCG={};","const SCM="+_j.dumps(_m,separators=(',',':'))+",BKM="+_j.dumps(_b,separators=(',',':'))+";\nconst SCG={};")
r("if(window.SCAR)window.__sc=","window.__sc=");r("const D=SCAR[o.sc];if(!D)return;","const D=SCM[o.sc];")
r("if(window.BIKE){const i=KIT.length;","{const i=KIT.length,BIKE=BKM.BIKE;");r("if(window.BIKE2){const i=KIT.length,B=window.BIKE2;","{const i=KIT.length,B=BKM.BIKE2;")
_l="extra('BIKE','bike-model.js'),extra('BIKE2','bike2-model.js'),extra('SCAR','super-cars.js'),extra('RIDER','riders.js'),"
r(_l,"(()=>{try{const c=(JSON.parse(localStorage.getItem('marine-circuit')||'{}')||{}).car|0;return c===17||c===18?Promise.all([extra('BIKE','bike-model.js'),extra('BIKE2','bike2-model.js'),extra('RIDER','riders.js')]):c>27?extra('SCAR2','super-cars2.js'):c>18?extra('SCAR1','super-cars.js'):0}catch(e){}})(),")
r(",extra('SFXR','real-sounds.js')]","]")
r("const setCar=n=>{SFX.press(0);","""const needs=i=>KIT[i].bike?[['BIKE','bike-model.js'],['BIKE2','bike2-model.js'],['RIDER','riders.js']]:KIT[i].sc?[i>27?['SCAR2','super-cars2.js']:['SCAR1','super-cars.js']]:[];let wantCar=null;
const later=()=>{(async()=>{for(const [k,u] of [['SFXR','real-sounds.js'],['SCAR1','super-cars.js'],['SCAR2','super-cars2.js'],['RIDER','riders.js'],['BIKE','bike-model.js'],['BIKE2','bike2-model.js']])await extra(k,u)})()};
const setCar=n=>{{const i=((n%KIT.length)+KIT.length)%KIT.length,L=needs(i).filter(a=>!window[a[0]]);wantCar=i;if(L.length){toast('Loading '+KIT[i].n);Promise.all(L.map(a=>extra(...a))).then(()=>{if(wantCar===i&&L.every(a=>window[a[0]]))setCar(i);else if(wantCar===i)toast('Could not load. Check the connection')});return}}SFX.press(0);""")
r("requestAnimationFrame(t=>{last=t;loop(t)});\n};","requestAnimationFrame(t=>{last=t;loop(t)});setTimeout(later,600);\n};")

r("makeCar(clamp(opt.car,0,KIT.length-1),COLS[opt.col],7,!opt.q)","makeCar(opt.car=(c=>KIT[c].bike&&!(window.RIDER&&window.BIKE&&window.BIKE2)||KIT[c].sc&&!window.SCAR?.[KIT[c].sc]?8:c)(clamp(opt.car,0,KIT.length-1)),COLS[opt.col],7,!opt.q)")
