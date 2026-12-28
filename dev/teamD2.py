# ===== TEAM D2: the player's cars, engines and gearboxes, steering wheels, plates, badges and stickers =====
r("/* ---------- cars ---------- */",open('pcars.js').read()+"\n/* ---------- cars ---------- */",1)
r("const makeCar=(ki,col,no,lo)=>{const m=makeCar0(ki,col,no,lo);return KIT[ki].real?m:badge(m,KIT[ki].n)};","const makeCar=(ki,col,no,lo)=>dress(KIT[ki].pc!=null?makePC(ki,col,no,lo):makeCar0(ki,col,no,lo),ki,no===7);",1)
r("if(k.real)return badge(makeReal(ki,col,no,lo),k.n);","if(k.real)return makeReal(ki,col,no,lo);",1)
# paint: optional atlas (grey shade where the body colour goes, alpha says how much is paint) and stickers seen from the side and from above
r("const paintMat=col=>{const m=new T.MeshPhysicalMaterial({color:col,","const paintMat=(col,map)=>{const m=new T.MeshPhysicalMaterial({color:col,map:map||null,",1)
r("m.onBeforeCompile=q=>{bendV(q);q.vertexShader='varying vec3 vOb;\\n'","const sU=m.userData.stk={stk:{value:null},sOn:{value:0},sA:{value:new T.Color('#fff')},sB:{value:new T.Color('#ff6a13')}};m.customProgramCacheKey=()=>'pc'+(map?1:0);m.onBeforeCompile=q=>{bendV(q);Object.assign(q.uniforms,sU);q.vertexShader='varying vec3 vOb;varying vec3 vOn;\\n'",1)
r("'#include <begin_vertex>\\nvOb=position;');q.fragmentShader='varying vec3 vOb;\\n","'#include <begin_vertex>\\nvOb=position;vOn=normal;');q.fragmentShader='varying vec3 vOb;varying vec3 vOn;uniform sampler2D stk;uniform float sOn;uniform vec3 sA,sB;float pk=1.;\\n",1)
r("+q.fragmentShader.replace('#include <normal_fragment_maps>'","+q.fragmentShader.replace('#include <map_fragment>',(map?'{vec4 t=texture2D(map,vMapUv);pk=clamp((t.a-.5)*2.,0.,1.);diffuseColor.rgb=mix(t.rgb,diffuseColor.rgb*t.g*1.18,pk);}':'')+'if(sOn>.5){float up=step(abs(vOn.x),max(.62,abs(vOn.z)*.9))*step(.35,vOn.y),sd=step(.5,abs(vOn.x));vec2 su=up>.5?vec2(.5+vOb.z*.1953,1.-(680.+vOb.x*290.)/1024.):vec2(.5+vOb.z*sign(vOb.x)*.1953*sign(vOb.x),1.-(330.-vOb.y*205.)/1024.);if(up+sd>.5){vec4 s=texture2D(stk,su);vec3 c=s.r>.5&&s.b>.5?sA:s.g>.5&&s.b>.5&&s.r<.5?sB:s.rgb;diffuseColor.rgb=mix(diffuseColor.rgb,c,s.a*pk);}}').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\\nroughnessFactor=mix(.55,roughnessFactor,pk);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\\nmetalnessFactor*=pk;').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\\nmaterial.clearcoat*=mix(.15,1.,pk);').replace('#include <normal_fragment_maps>'",1)
# the traffic keeps its own simple shapes
r("const fromKit=i=>{const k=KIT[i],","const fromKit=i=>{const k=KIT0[i],",1)
r("const makeCops=()=>{const k=KIT[5],","const makeCops=()=>{const k=KIT0[5],",1)
# driver figure, bonnet camera, credit line
r("if(m.k.real){if(o.userData.pilot)","if(m.k.real||m.k.pc!=null){if(o.userData.pilot)",1)
r("$('credit').hidden=!a.includes('garage')||!KIT[opt.car].real;","$('credit').hidden=!a.includes('garage')||!KIT[opt.car].real&&KIT[opt.car].pc==null;",1)
r("$('credit').hidden=!k.real||state!=='menu';","$('credit').textContent=credit(k);$('credit').hidden=!k.real&&k.pc==null||state!=='menu';touchWheel(k);",1)
r("if(REAL&&KIT[opt.car].real)setCar(opt.car)}","if(REAL&&KIT[opt.car].real||KIT[opt.car].pc!=null)setCar(opt.car)}",1)
r("clamp(opt.car,0,KIT.length-1),COLS[opt.col],7,!opt.q)","clamp(opt.car,0,KIT.length-1),COLS[opt.col],7,!opt.q)",1)
# rear wheels can be larger than the front ones
r("h.position.y=m.k.WR+.012;","h.position.y=m.k.WR+.012+(h.userData.dy||0);",1)
# ---- gears, revs and pull ----
r("else if(vf>GEAR[c.gear]*.97&&c.gear<6){c.gear++;c.shift=.13}else if(c.gear>1&&vf<GEAR[c.gear-1]*.72)c.gear--;","else if(vf>c.k.GR[c.gear]*.97&&c.gear<c.k.ng){c.gear++;c.shift=c.k.sft}else if(c.gear>1&&vf<c.k.GR[c.gear-1]*.68)c.gear--;",1)
r("else if(c.v>GEAR[c.gear]*.97&&c.gear<6){c.gear++;c.shift=.13}else if(c.gear>1&&c.v<GEAR[c.gear-1]*.72)c.gear--;","else if(c.v>k.GR[c.gear]*.97&&c.gear<k.ng){c.gear++;c.shift=k.sft}else if(c.gear>1&&c.v<k.GR[c.gear-1]*.68)c.gear--;",1)
r("pull=(c,v,mu)=>Math.min(mu*G*c.k.tr,c.k.P*health(c)/Math.max(v,8))","pull=(c,v,mu)=>Math.min(mu*G*c.k.tr,c.k.P*torq(c.k,revs(c))*health(c)/Math.max(v,8))",1)
r("t=state==='count'?(c.thr?.7:.16):c.spin||c.burnout?.88+.08*Math.sin(clock*31):c.k.ev?clamp(.08+Math.abs(c.v)/74,0,1):clamp(.14+.86*Math.abs(c.v)/GEAR[c.gear],.14,1);","t=state==='menu'?c.k.idle/c.k.red:state==='count'?(c.thr?.7:c.k.idle/c.k.red):c.spin||c.burnout?.88+.08*Math.sin(clock*31):c.k.ev?clamp(Math.abs(c.v)/c.k.GR[1],0,1):revs(c);",1)
r("const sound=dt=>{const c=me,lo=c.gear>1?GEAR[c.gear-1]*.55:0,","const sound=dt=>{const c=me,",1)
# recorded engine: family, real revs and pitch per car
r("const FAM=['v8','v12','v8','i6','v12','i6','v8','i6','v12'],TOP={v8:[1100,7600],i6:[1100,7400],v12:[1200,8600]};","",1)
r("const f=FAM[car%FAM.length];","const kk=KIT[car],f=kk.fam;if(!layers(f).length)return false;",1)
r("[lo,hi]=TOP[f],R=clamp(lo+(hi-lo)*(rpm-.14)/.86,lo*.85,hi),V=eng.v;","R=Math.max(kk.idle*.9,kk.red*rpm*(thr&&rpm>.985?.97+.03*Math.sin(n*90):1)),V=eng.v;",1)
r("v.s.playbackRate.setTargetAtTime(clamp(R/v.r,.5,2),n,.04)","v.s.playbackRate.setTargetAtTime(clamp(R/v.r,.5,2)*kk.pit,n,.04)",1)
# ---- rev counter on the screen, with a red zone at this car's redline ----
r('<path class="bk bn" d="M31.200 105A54','<path id="aZ" pathLength="100" d="M21.700 110.500A65 65 0 1 1 134.300 110.500"/><path class="bk bn" d="M31.200 105A54',1)
r("#aR{stroke:#fff}","#aR{stroke:#fff}#aZ{stroke:#ff3b24;opacity:.85;stroke-width:3!important}#rv{position:absolute;inset:99px 0 auto;font-size:11px;font-weight:600;opacity:.85}",1)
r('<div id="gear"></div></div>','<div id="gear"></div><div id="rv" data-i18n="off"></div></div>',1)
r("$('aR').style.strokeDasharray=(rpm*100).toFixed(1)+' 200';$('aR').style.stroke=rpm>.93?'#ff4a2e':'#fff';","tacho();",2)
r("const NOS=6.5,","const tachMax=k=>k.ev?k.red*1.05:Math.ceil(k.red*1.1/1000)*1000;let tzK=null;const tacho=()=>{const k=me.m.k,x=tachMax(k),v=rpm*k.red/x;$('aR').style.strokeDasharray=(v*100).toFixed(1)+' 200';$('aR').style.stroke=rpm>.95&&!k.ev?'#ff4a2e':'#fff';if(tzK!==k){tzK=k;const z=k.red/x*100;$('aZ').style.strokeDasharray=k.ev?'0 200':'0 '+z.toFixed(1)+' '+(100-z).toFixed(1)+' 200'}txt($('rv'),k.ev?'':(Math.round(rpm*k.red/50)*50)+' rpm')};\nconst NOS=6.5,",1)
r("dial(98,rpm,8,.85,i=>i);dial(414,Math.abs(me.v)*3.6/320,16,2,i=>i*20);","{const k=me.m.k,x=tachMax(k),n=k.ev?8:x/1000;dial(98,rpm*k.red/x,n,k.ev?2:k.red/x-.001,i=>k.ev?i*2:i);const sm=k.GR[k.ng]*3.6>300?400:320;dial(414,Math.abs(me.v)*3.6/sm,16,2,i=>i*sm/16)}",1)
# ---- a steering wheel for every class of car ----
r("const rcam=new T.PerspectiveCamera(20,3.4,.5,4000);",open('swheels.js').read()+"\nconst rcam=new T.PerspectiveCamera(20,3.4,.5,4000);",1)
r("const sit=(c,por,dt)=>{const k=c.m.k,","const sit=(c,por,dt)=>{const k=c.m.k;cockWheel(k);const ",1)
# ---- stickers ----
r("driver:0,lang:","driver:0,stk:0,lang:",1)
r('<div class="sw" data-k="col"></div>','<div class="sw" data-k="col"></div><div class="row" id="stR"><span>Stickers</span><div class="seg many" data-k="stk"><button data-v="0">None</button><button data-v="1">Twin</button><button data-v="2">Offset</button><button data-v="3">Wave</button><button data-v="4">Number</button><button data-v="5">Shards</button></div></div>',1)
r("col:()=>me.m.paint.color.set(COLS[opt.col]),","col:()=>{me.m.paint.color.set(COLS[opt.col]);stickOn()},stk:()=>stickOn(),",1)
r("country:()=>pchip(),","country:()=>{pchip();newPlate();HW.plates?.()},",1)
r("const setCar=n=>{","const stickOn=(m=me.m,n=+opt.stk||0,co)=>{const u=m.paint.userData.stk,c=m.paint.color,l=.3*c.r+.6*c.g+.1*c.b;u.stk.value=stickers(n);u.sOn.value=n?1:0;u.sA.value.set(co||(l>.35?'#14171a':'#f3f3ee'));u.sB.value.set(c.r>.5&&c.g<.35?'#f2c230':'#ff6a13')};const setCar=n=>{",1)
r("if(!GAR.on)(HW.on?HW.S:AR.on?AR.S:scene).add(me.m.g);card();","stickOn();if(!GAR.on)(HW.on?HW.S:AR.on?AR.S:scene).add(me.m.g);card();",1)
r("/* ---------- player profile ---------- */","stickOn();cars.forEach((c,i)=>{if(i)stickOn(c.m,[0,4,1,2,3,5][i])});\n/* ---------- player profile ---------- */",1)
# ---- plates on the traffic ----
r("const start=()=>{on=true;act=S;",open('tplates.js').read()+"\nconst start=()=>{on=true;act=S;",1)
r("if(!fleet.length)makeFleet();","if(!fleet.length)makeFleet();plates();",1)
r("mats:{mRed,mBlu},pol,","plates:()=>{if(fleet.length)plates()},mats:{mRed,mBlu},pol,",1)
# ---- load the car file ----
r("extra('VEH','vehicles.js')","extra('PCAR','player-cars.js'),extra('VEH','vehicles.js')",1)
r("return {S,enter,leave,adopt,frame,","return {set ang(v){a=v;idle=0;vel=0},S,enter,leave,adopt,frame,",1)
r("window.game={vehicle,","window.game={garA:v=>{GAR.ang=v},vehicle,",1)
# ---- plates and badges follow the bent metal ----
r("const hitCar=(c,zone,amt,at)=>{const g=hurt(c,zone,amt,{...rig(c),at});","const hitCar=(c,zone,amt,at)=>{const g=hurt(c,zone,amt,{...rig(c),at});if(amt>3&&(zone==='front'||zone==='rear'))reseat(c.m,c.dm[zone]);",1)
r("if(c.m){mend([...c.m.ext,c.m.hood]);","if(c.m){mend([...c.m.ext,c.m.hood]);reseat(c.m,0);",1)
# ---- the bonnet camera sits above each car's own bonnet ----
r("cam.position.set(-me.u,1.25+Math.sin(clock*80)*j,me.s+.6)","cam.position.set(-me.u,(me.k.bc?.[0]||1.25)+Math.sin(clock*80)*j,me.s+(me.k.bc?.[1]||.6))",1)
r("cam.position.set(c.rx+a*(c.m.k.real?.9:.55),c.ry+(c.m.k.real?1.2:1.16)+jy,c.rz+b*(c.m.k.real?.9:.55))","const bz=c.m.k.bc?.[1]||(c.m.k.real?.9:.55);cam.position.set(c.rx+a*bz,c.ry+(c.m.k.bc?.[0]||(c.m.k.real?1.2:1.16))+jy,c.rz+b*bz)",1)
r("upgrade any of nine cars","upgrade any of ten cars",1)
