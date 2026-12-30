# every vehicle has a voice of its own: which recording, a second one under it, the resonances of its exhaust,
# how hard it is driven, turbo, supercharger or gear whine, and how unevenly it idles
a=s.index("/* ---------- recorded sound: engine loops at many revs")
s=s[:a]+r'''// a: recording, p: pitch, b: second recording [name, pitch, level], q: exhaust resonances [Hz, dB, Q], d: drive,
// w: whine [kind, note, level], l: uneven idle (0..1), t: turbo level, g: loudness, x: crackle when lifting off
const VOX={'Kestrel GT':{a:'gv8',p:1.04,q:[[210,3,1],[1150,5,1.4],[3400,3,1]],d:1.5,l:.12,x:.8},
'Zephyr X':{a:'v12',p:1.08,b:['gv8',1.32,.2],q:[[160,-3,1],[1700,6,1.2],[4300,5,1]],d:1.3,w:['gear',7.1,.05],x:.7},
'Ridge RS':{a:'tsu',p:1.12,q:[[130,4,1.2],[620,5,1.6],[2500,-3,1]],d:1.9,t:1.2,l:.2,x:1},
'Bison V8':{a:'bv8',p:.8,b:['ctv',.62,.3],q:[[95,5,1.2],[700,6,1.5],[2900,-3,.8]],d:2.1,w:['sc',9.3,.05],l:.75,x:1,g:.8},
'Monarch S':{a:'bi6',p:.86,q:[[95,3,1],[480,-4,1],[2100,-7,.7]],d:1.05,t:.4,g:1.05},
'Yak 4x4':{a:'sz',p:.72,q:[[110,6,1.4],[300,3,1.2],[1800,-6,.7]],d:1.3,w:['gear',3.2,.045],l:.3},
'Comet 68':{a:'ctv',p:.7,q:[[62,9,1],[260,7,1.4],[1600,-6,.8]],d:2.4,l:1,x:1.2,g:.72},
'Aurora One':{a:'tsp',p:1,b:['v12',.98,.22],q:[[140,2,1],[900,-3,1.2],[2700,7,1.5]],d:1.6,t:.9,w:['gear',8.3,.03],x:1},
'Varuna S6':{a:'i6',p:1,q:[[180,4,1.3],[760,5,1.8],[3000,1,1]],d:1.45,t:.7,l:.08,x:.9},
'Himal X':{a:'lo',p:.7,q:[[100,3,1],[330,6,1.8],[1500,-12,.6]],d:1.1,t:.9,w:['tick',3,.05],g:.8,l:.15},
'Shimul':{a:'oe',p:1.0,q:[[150,1,1],[430,-3,1.3],[2300,-8,.8]],d:1,g:1.35},
'Tota':{a:'sz',p:1.24,q:[[260,5,1.8],[1250,3,1.6],[2800,-3,1]],d:1.25,g:.72,l:.22},
'Falak R4':{a:'ss',p:1.52,b:['exh',1.2,.3],q:[[190,-6,.8],[1450,7,1.8],[4800,4,1]],d:1.5,w:['gear',4.4,.03]},
'Toofan X1100':{a:'exh',p:1.55,b:['tsp',1.4,.25],q:[[240,-4,.8],[1900,6,1.4],[5600,6,1.1]],d:2.1,w:['sc',12.4,.14],x:1.2},
'Trishul V10':{a:'v8',p:1.16,b:['v12',1.24,.42],q:[[200,2,1],[1350,8,2],[3800,4,1.2]],d:1.75,x:1.1,w:['gear',6.2,.03],g:.92},
'Baaz R':{a:'ss',p:1.06,q:[[170,5,1.6],[820,6,2.2],[3300,4,1.1]],d:1.5,l:.18,w:['gear',5.6,.035],x:.8},
'Bahadur 427':{a:'ds8',p:.92,b:['bv8',.86,.4],q:[[78,8,1.2],[340,6,1.5],[2200,-2,1]],d:2.7,l:.9,x:1.3,g:.6},
'Vikram S':{a:'lo',p:1.08,b:['bi6',1.0,.28],q:[[125,3,1],[950,4,1.4],[2600,-2,1]],d:1.35,t:1},
'Titli R':{a:'oe',p:1.08,q:[[240,8,1.6],[700,-5,1],[1800,5,1.5]],d:1.8,t:.8,l:.12,x:1.1,g:.85},
'Nawab L':{a:'bi6',p:.74,b:['v12',.7,.2],q:[[80,2,1],[600,-7,.9],[1900,-10,.6]],d:1,g:1.35},
'Maharaja V12':{a:'v12',p:.74,q:[[90,4,1],[500,-5,1],[1600,-8,.7]],d:1,g:1.9},
'Sher 4x4':{a:'ctv',p:.86,b:['sz',.8,.35],q:[[120,6,1.3],[700,3,1.4],[2000,-4,.8]],d:1.7,w:['sc',7.7,.06],l:.4,x:.8},
'Cheetah LT':{a:'v12',p:1.2,b:['exh',1.05,.45],q:[[150,-3,1],[2400,9,1.6],[6000,7,1]],d:2.2,t:1.6,w:['jet',1,.1],x:1.4},
'Baaz R Track':{a:'ss',p:1.24,b:['tsp',1.1,.35],q:[[130,-5,1],[1350,9,2.4],[5200,7,1]],d:2.2,w:['gear',9.4,.09],l:.25,x:1.3,g:.9},
'Trishul S':{a:'gv8',p:1.2,b:['v8',1.1,.4],q:[[120,6,1.2],[1550,-4,1],[2900,8,1.8]],d:1.9,t:1,x:1.2,g:.9},
'Garud X':{a:'bv8',p:1.02,b:['tsp',.84,.3],q:[[105,4,1.1],[560,6,1.7],[3100,2,1]],d:1.85,w:['sc',10.8,.09],t:.4,l:.3,x:1,g:.85},
'Parivar 7':{a:'tsu',p:.76,q:[[115,2,1],[400,-6,1],[1500,-10,.6]],d:1,t:.5,g:1.25},
'Bhalu Pickup':{a:'ds8',p:.68,b:['lo',.62,.3],q:[[72,7,1.1],[240,6,1.4],[1300,-6,.8]],d:1.6,w:['tick',4,.1],t:1.1,l:.35,g:.74},
'Bachcha 600':{a:'exh',p:.62,q:[[330,11,2.6],[900,-6,.8],[3000,4,1.5]],d:1.2,l:.85,w:['tick',1.5,.06],g:.75},
'Purano 72':{a:'oe',p:.82,b:['ctv',.9,.25],q:[[88,-2,1],[460,10,2],[2400,-8,.7]],d:1.5,l:.65,w:['tick',2,.05],x:.6},
'Ion E':{ev:[5.6,8.4,23.1],lv:[.5,.3,.12],f:92},'Jhilik E':{ev:[6.1,19,44],lv:[.2,.3,.16],f:150},'Bijli GT':{ev:[4.1,12.3,18.2],lv:[.62,.44,.2],f:58,gr:1}};
'''+s[a:]
# the player's engine: two recordings through the car's own exhaust
r("const kk=KIT[car],f=kk.fam;if(!layers(f).length||!fam(f)){","const kk=KIT[car],vx=VOX[kk.n]||{},f=vx.a||kk.fam;if(!layers(f).length||!fam(f)){")
r("if(!eng||eng.f!==f){if(eng)for(const v of eng.v)v.s.stop();const lp=A.createBiquadFilter(),g=A.createGain();lp.type='lowpass';g.gain.value=0;lp.connect(g);g.connect(S.vE);",
"""if(!eng||eng.n!==kk.n){if(eng){for(const v of [...eng.v,...eng.b])v.s.stop();for(const o of eng.osc)o.stop();const old=eng.g;old.gain.setTargetAtTime(0,A.currentTime,.03);setTimeout(()=>old.disconnect(),400)}const lp=A.createBiquadFilter(),g=A.createGain(),osc=[];lp.type='lowpass';g.gain.value=0;
   let nd=lp;const dv=vx.d||1;if(dv>1.02){const pr=A.createGain(),sh=A.createWaveShaper(),cu=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;cu[i]=(Math.tanh(x*dv*1.3+.12*(dv-1))-Math.tanh(.12*(dv-1)))/Math.tanh(dv*1.3)}sh.curve=cu;sh.oversample=WEAK?'none':'2x';pr.gain.value=.9;nd.connect(pr);pr.connect(sh);nd=sh}
   for(const [F,G2,Q2] of vx.q||[]){const e=A.createBiquadFilter();e.type='peaking';e.frequency.value=F;e.gain.value=G2;e.Q.value=Q2;nd.connect(e);nd=e}
   // cabin: the panels hum along and the top end stays outside
   const cb=A.createBiquadFilter();cb.type='highshelf';cb.frequency.value=1500;cb.gain.value=0;nd.connect(cb);const lb2=A.createBiquadFilter();lb2.type='peaking';lb2.frequency.value=115;lb2.Q.value=1;lb2.gain.value=0;cb.connect(lb2);nd=lb2;
   const lm=A.createGain(),lo=A.createOscillator(),ld=A.createGain();lm.gain.value=1;ld.gain.value=0;lo.type='triangle';lo.connect(ld);ld.connect(lm.gain);lo.start();osc.push(lo);nd.connect(lm);lm.connect(g);g.connect(S.vE);
   let wo=null,wg=null,wf=null;if(vx.w){wo=A.createOscillator();wg=A.createGain();wf=A.createBiquadFilter();wo.type=vx.w[0]==='tick'?'square':vx.w[0]==='sc'?'sawtooth':'triangle';wf.type=vx.w[0]==='tick'?'highpass':'bandpass';wf.Q.value=vx.w[0]==='tick'?.5:2.2;wf.frequency.value=2600;wg.gain.value=0;wo.connect(wf);wf.connect(wg);wg.connect(g);wo.start();osc.push(wo)}
   const bl=vx.b&&!WEAK?vx.b:null,bg=A.createGain();bg.gain.value=bl?bl[2]*1.3:0;bg.connect(lp);""")
r("eng={f,lp,g,v:layers(f).map(k=>{","eng={n:kk.n,f,lp,g,cb,lb2,lo,ld,wo,wg,wf,osc,bl,bg,b:[],v:layers(f).map(k=>{")
r("s.start(0,a+Math.random()*(b-a));return {s,q,r}})}}","s.start(0,a+Math.random()*(b-a));return {s,q,r}})}}\n  if(eng.bl&&!eng.b.length&&fam(eng.bl[0]))eng.b=layers(eng.bl[0]).map(k=>{const s=A.createBufferSource(),q=A.createGain(),[a,b,r]=SFXR.loop[k];s.buffer=B[k];s.loop=true;s.loopStart=a;s.loopEnd=b;q.gain.value=0;s.connect(q);q.connect(eng.bg);s.start(0,a+Math.random()*(b-a));return {s,q,r}});")
r("""  V.forEach((v,j)=>{v.q.gain.setTargetAtTime(j===i?Math.cos(t*Math.PI/2):j===i+1?Math.sin(t*Math.PI/2):0,n,.04);v.s.playbackRate.setTargetAtTime(clamp(R/v.r,.5,2)*kk.pit,n,.04)});""",
"""  const blend=(V,R,pit)=>{let i=0;while(i<V.length-2&&R>V[i+1].r)i++;const t=clamp((R-V[i].r)/(V[i+1].r-V[i].r),0,1);V.forEach((v,j)=>{v.q.gain.setTargetAtTime(j===i?Math.cos(t*Math.PI/2):j===i+1?Math.sin(t*Math.PI/2):0,n,.04);v.s.playbackRate.setTargetAtTime(clamp(R/v.r,.5,2)*pit,n,.04)})};
  blend(V,R,vx.p||kk.pit);if(eng.b.length)blend(eng.b,R,eng.bl[1]);
  {const x=clamp((rpm-kk.idle/kk.red)/.4,0,1),hz=R/60;eng.lo.frequency.setTargetAtTime(Math.max(2,hz/2),n,.05);eng.ld.gain.setTargetAtTime((vx.l||0)*.42*(1-x)*(1-x),n,.05);const ck=document.body.dataset.cock==='1';eng.cb.gain.setTargetAtTime(ck?-9:0,n,.15);eng.lb2.gain.setTargetAtTime(ck?4:0,n,.15);
   if(eng.wo){const [kd,od,lv]=vx.w,sp2=Math.abs(me.v),F=kd==='gear'?120+sp2*od*6.2:kd==='jet'?900+rpm*3900:kd==='tick'?hz*od:hz*od;eng.wo.frequency.setTargetAtTime(Math.max(20,F),n,.05);if(kd!=='tick')eng.wf.frequency.setTargetAtTime(clamp(F*1.02,60,9000),n,.05);eng.wg.gain.setTargetAtTime(on?lv*(kd==='tick'?.6+.4*(thr?1:0):kd==='gear'?clamp(sp2/45,0,1)*(thr?1:.6):rpm*rpm*(thr?1:.35)):0,n,.07)}}""")
r("const TB={tsu:1,bi6:1,lo:1,ss:1,sz:1,i6:1}[f],cut","const TB=vx.a?vx.t||0:{tsu:1,bi6:1,lo:1,ss:1,sz:1,i6:1}[f],cut")
r("one(rpm>.75?'blow2':'blow1',.16+.2*rpm,","one(rpm>.75?'blow2':'blow1',(.16+.2*rpm)*Math.min(1.5,TB),")
r("else one(pick('pop',3,1),.28+.4*rpm,.9+Math.random()*.25,.05,.25)}","if(!TB||(vx.x||0)>.95){const N=1+(Math.random()*((vx.x||.8)*3)|0);for(let i=0;i<N;i++)one(pick('pop',3,1),(.28+.4*rpm)*(vx.x||.7)*(1-i*.2),(.82+Math.random()*.36)*(vx.p?clamp(vx.p,.75,1.25):1),.05+i*(.07+Math.random()*.06),.25)}}")
r("hf.frequency.setTargetAtTime(2200+6200*sp,n,.05);hg.gain.setTargetAtTime(sp*sp*.16,n,.05)","hf.frequency.setTargetAtTime((2200+6200*sp)*(vx.p?1.15-.18*vx.p:1),n,.05);hg.gain.setTargetAtTime(sp*sp*.16*(TB||0),n,.05)")
r("(cut?.3:thr?.85:.42)*(.75+.25*rpm):0","(cut?.3:thr?.85:.42)*(.75+.25*rpm)*(vx.g||1):0")
r("V.forEach(v=>v.s.playbackRate.setTargetAtTime(.35,n,.28))","[...V,...eng.b].forEach(v=>v.s.playbackRate.setTargetAtTime(.35,n,.28))")
# electric cars: a motor, its gear and the inverter, a different chord for each car
r("let rpm=.2;\nconst sound=dt=>{",r'''let evN=null;const evVoice=(c,on,rpm,thr)=>{const X=c.k.ev&&VOX[c.k.n];if(!X||!A){if(evN){evN.g.gain.setTargetAtTime(0,A?A.currentTime:0,.05)}return false}if(evN?.n!==c.k.n){if(evN){evN.o.forEach(o=>o.stop());evN.nz.stop();evN.g.disconnect()}const g=A.createGain(),lp=A.createBiquadFilter();g.gain.value=0;lp.type='lowpass';lp.frequency.value=6000;lp.connect(g);g.connect(S.vE);
 const L=X.ev.map((r,i)=>{const o=A.createOscillator(),q=A.createGain();o.type=X.gr&&i<2?'sawtooth':i?'sine':'triangle';q.gain.value=0;o.connect(q);q.connect(lp);o.start();return [o,q]}),nz=A.createBufferSource(),nf=A.createBiquadFilter(),ng=A.createGain();nz.buffer=S.nb;nz.loop=true;nf.type='bandpass';nf.Q.value=1.1;ng.gain.value=0;nz.connect(nf);nf.connect(ng);ng.connect(lp);nz.start();evN={n:c.k.n,g,lp,L,o:L.map(l=>l[0]),nz,nf,ng}}
 const n=A.currentTime,sp=clamp(rpm,0,1),ld=thr?1:.45,ck=document.body.dataset.cock==='1';evN.L.forEach(([o,q],i)=>{o.frequency.setTargetAtTime(X.f*(.35+sp*X.ev[i]*(1-.06*i*sp)),n,.04);q.gain.setTargetAtTime(X.lv[i]*(i===2?sp*(1-sp*.5):.25+.75*sp)*ld,n,.06)});evN.nf.frequency.setTargetAtTime(500+sp*2600,n,.05);evN.ng.gain.setTargetAtTime(sp*.22*ld,n,.06);evN.lp.frequency.setTargetAtTime(ck?2400:7000,n,.1);evN.g.gain.setTargetAtTime(on?(X.gr?.42:.62)*(.3+.7*sp):0,n,.06);return true};
let hiss=0;const airBrake=(c,on)=>{if(!on||!c.k.hv||!A){hiss=0;return}const p=c.brk&&Math.abs(c.v)<14;if(p)hiss=1;else if(hiss){hiss=0;const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(),n=A.currentTime;s.buffer=S.nb;f.type='highpass';f.frequency.value=2100;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.34,n+.03);g.gain.exponentialRampToValueAtTime(.001,n+.75);s.connect(f);f.connect(g);g.connect(S.vE);s.start(n,Math.random());s.stop(n+.8)}};
let rpm=.2;
const sound=dt=>{''')
r("SFX.weather2(Math.abs(c.v),opt.wet&&!HW.on,on&&!paused);","SFX.weather2(Math.abs(c.v),opt.wet&&!HW.on,on&&!paused);const evOn=evVoice(c,on&&!paused,rpm,c.thr);airBrake(c,on&&!paused);")
r("(c.k.ev?.45:SFX.ready()?.4:1):0);set(S.wind","(c.k.ev?.45:SFX.ready()?.4:1)*(evOn?0:1):0);set(S.wind")
r("KIT.forEach(gearing);KIT0.forEach(gearing);","KIT.forEach(gearing);KIT0.forEach(gearing);",1)
r("let evN=null;const evVoice=","let evN=null;setTimeout(()=>{for(const k of KIT)if(k.fam==='ev')k.ev=1},0);const evVoice=")
r("window.game={TV,","window.game={get aud(){return {A,S}},VOX,revTest(i,x,th){return RSND.engine(true,x,th,i,3)},evTest(k,x){return evVoice({k},true,x,1)},audio,TV,")
