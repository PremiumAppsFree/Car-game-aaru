s=open('v12.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
r("ver:5,amo:1","ver:5,map3:1,amo:1")
# ---- one car, not two: a faint polished floor instead of a mirror, and a speed blur that never repeats the car
r("transparent:true,opacity:.8,envMapIntensity:.15","transparent:true,opacity:.945,envMapIntensity:.15")
a=s.index("if(sp>0.){float r=smoothstep(.16");b=s.index("c+=texture2D(b,w).rgb*bl;",a)
s=s[:a]+"if(sp>0.){float r=smoothstep(.34,.8,length(d))*sp;if(r>.001){float j=fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453);vec3 a=vec3(0.);for(int i=0;i<8;i++)a+=g(u-d*r*(float(i)+j)*.0065);c=a/8.;}}\n"+s[b:]
# ---- map
r("/* ---------- showroom:",open('vis.js').read()+"/* ---------- showroom:")
r("frame(dt);FX.render(act,cam);gov.tick(raw)};","frame(dt);FX.render(act,cam);VIS.inset();gov.tick(raw)};")
r("draw(){FX.render(act,cam)}","VIS,draw(){FX.render(act,cam);VIS.inset()}")
r("cl.rt=new T.CanvasTexture(cl.rv);cl.rt.colorSpace=T.SRGBColorSpace;","cl.rt=new T.CanvasTexture(cl.rv);cl.rt.colorSpace=T.SRGBColorSpace;cl.vrt=new T.WebGLRenderTarget(640,386,{type:T.HalfFloatType,samples:4});")
r("new T.MeshBasicMaterial({map:cl.rt,toneMapped:false}),0,0,.001,0,0,0,g)","new T.MeshBasicMaterial({map:cl.vrt.texture}),0,0,.001,0,0,0,g)")
r("if(ck&&tick%6===1)drawRadar();","if(ck&&tick%2===1)VIS.dash(cl.vrt);")
r("if(!on){if(tick%8===1)drawTrack();","if(!on){if(tick%2===1)VIS.dash(cl.vrt);")
r("return {S,start,stop,fly,post,roll,","return {solids,S,start,stop,fly,post,roll,")
# ---- helicopter camera
r("if(HW.on)opt.hcam=(opt.hcam+1)%3;else opt.cam=(opt.cam+1)%3;save()","const nm=['Cockpit','Chase','Bonnet','Helicopter'];if(HW.on){opt.hcam=(opt.hcam+1)%4;say(nm[opt.hcam],.9)}else{opt.cam=(opt.cam+1)%4;say(['Chase','Bonnet','Cockpit','Helicopter'][opt.cam],.9)}save()")
r("if(opt.hcam===2){","if(opt.hcam===3){const w=still?0:Math.sin(clock*.13)*.42;cam0=mix(cam0,me.u,1-Math.exp(-3*d));cam.position.set(-cam0*.6+Math.sin(w)*24,20+camV*5,me.s-Math.cos(w)*21);V2.set(-cam0*.7,0,me.s+11+camV*7)}else if(opt.hcam===2){")
i=s.index("const look=(dt)=>");j=s.index("let emit=0;",i);L=s[i:j]
def l(a,b):
    global L
    assert L.count(a)==1,(L.count(a),a[:90]); L=L.replace(a,b)
l("else if(opt.cam){const a=Math.sin(c.rh)","else if(opt.cam===3){const w=camH+(still?0:Math.sin(clock*.13)*.35);cam.position.set(c.rx-Math.sin(w)*23,c.ry+21,c.rz-Math.cos(w)*23);V2.set(c.rx+sf*10,c.ry,c.rz+cf*10)}else if(opt.cam===1){const a=Math.sin(c.rh)")
l("fov=(opt.cam?ck?56:62:56)","fov=(opt.cam===1?62:56)")
l("c.m.cab.visible=!(opt.cam&&state!=='menu')","c.m.cab.visible=!(opt.cam===1&&state!=='menu')")
l("if(state!=='menu'&&!opt.cam)cam.rotateX","if(state!=='menu'&&!opt.cam)cam.rotateX")
s=s[:i]+L+s[j:]
r("(HW.on?opt.hcam!==1:opt.cam)","(HW.on?opt.hcam!==1&&opt.hcam!==3:opt.cam===1||opt.cam===2)")
# ---- police never drive inside another vehicle
a=s.index("for(const q of fleet){if(!q.on||q===c||q.wreck)continue;const dz=q.z-c.z,du=q.u-c.u;")
b=s.index("c.u-=Math.sign(du||1)*dt*4}}",a)
s=s[:a]+s[a:b].replace("if(!q.on||q===c||q.wreck)continue;","if(!q.on||q===c)continue;").replace("if(rel>7&&!(c.cool>0))","if(rel>7&&!(c.cool>0)&&!q.wreck)")+"const px=(q.k.W+c.k.W)/2-Math.abs(du),pz=(q.k.L+c.k.L)/2-Math.abs(dz),nu=c.u-Math.sign(du||1)*(px+.05);if(px<pz&&Math.abs(nu)<EDGE-1)c.u=nu;else{c.z-=Math.sign(dz||1)*(pz+.05);if(dz>0)c.v=Math.min(c.v,q.v)}}}"+s[b+len("c.u-=Math.sign(du||1)*dt*4}}"):]
r("const traffic=dt=>{police(dt);","""const apart=()=>{const L=fleet.filter(c=>c.on),w=c=>c.block?c.k.L:c.k.W,l=c=>c.block?c.k.W:c.k.L;for(let k=0;k<2;k++)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dz=b.z-a.z,pz=(l(a)+l(b))/2-Math.abs(dz);if(pz<=0)continue;const du=b.u-a.u,px=(w(a)+w(b))/2-Math.abs(du);if(px<=0||a.block&&b.block)continue;
 // the one behind gives way, or a police car slides across
 const m=a.block?b:b.block?a:a.pol&&!b.pol?a:b.pol&&!a.pol?b:dz>0?a:b,o=m===a?b:a,su=Math.sign(m.u-o.u||1),nu=m.u+su*(px+.04);if(px<pz&&Math.abs(nu)<EDGE-1)m.u=nu;else m.z+=Math.sign(m.z-o.z||-1)*(pz+.04);m.g.position.x=-m.u;m.g.position.z=m.z}};
const traffic=dt=>{traffic0(dt);apart()};
const traffic0=dt=>{police(dt);""")
r("callCop(z,LANE[l],true)","callCop(z+(l%2?2.500:0),LANE[l],true)")
r("while(feed.length>4)","while(feed.length>(H<430?1:H<520?2:4))")
r("cam0=mix(cam0,me.u,1-Math.exp(-3*d));cam.position.set(-cam0*.6","cam0=mix(cam0,me.u,1-Math.exp(-3*d));poolM.opacity=.16;cam.position.set(-cam0*.6")
# ---- the game's own badges: maker's ring on the nose, model name on the tail
a=s.index("const makeReal=(ki,col,no,lo)=>")
s=s[:a]+'''const bdgT={},bdgRay=new T.Raycaster(),badge=(m,name)=>{if(!bdgT[name]){const t=(w,h,f)=>{const x=new T.CanvasTexture(cv(w,h,f));x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return mat({map:x,transparent:true,roughness:.22,metalness:.55,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4})};bdgT[name]=t(512,80,g=>{g.font='italic 800 58px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.letterSpacing='6px';g.lineWidth=7;g.strokeStyle='#15191c';g.strokeText(name.toUpperCase(),256,42);const q=g.createLinearGradient(0,14,0,68);q.addColorStop(0,'#fff');q.addColorStop(.5,'#aeb8bf');q.addColorStop(.52,'#f4f7f9');q.addColorStop(1,'#c3ccd2');g.fillStyle=q;g.fillText(name.toUpperCase(),256,42)});bdgT.ring??=t(128,128,g=>{g.fillStyle='#10161a';g.beginPath();g.arc(64,64,58,0,7);g.fill();g.strokeStyle='#e6ecef';g.lineWidth=9;g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.lineCap='round';g.lineWidth=12;g.beginPath();g.moveTo(40,84);g.lineTo(88,44);g.stroke()})}
 m.g.updateMatrixWorld(true);const o=new T.Vector3(),d=new T.Vector3(),n=new T.Vector3(),put=(s,par,ma,w,h,y0,y1)=>{let best=null;for(let y=y0;y>=y1;y-=.03){const c=[0,w*.42,-w*.42].map(x=>{o.set(x,y,s*6);d.set(0,0,-s);bdgRay.set(m.g.localToWorld(o),d);const k=bdgRay.intersectObjects(m.ext.slice(0,4).filter(Boolean),false)[0];return k&&{p:m.g.worldToLocal(k.point.clone()),n:Math.abs(n.copy(k.face.normal).normalize().z),ny:k.face.normal.y}});if(c.some(k=>!k))continue;const sp=Math.max(...c.map(k=>k.p.z))-Math.min(...c.map(k=>k.p.z)),sc=c[0].n-sp*5;if(!best||sc>best.sc+.03)best={sc,c}}if(!best||best.sc<.2)return;const c=best.c[0],z=s>0?Math.max(...best.c.map(k=>k.p.z)):Math.min(...best.c.map(k=>k.p.z)),q=new T.Mesh(new T.PlaneGeometry(w,h),ma);q.position.set(0,c.p.y,z+s*.012);q.rotation.set(0,s>0?0:Math.PI,0);q.rotation.x=(s>0?-1:1)*Math.min(.6,Math.acos(Math.min(1,c.n)))*(Math.sign(c.ny)||1);if(s<0)q.rotation.order='YXZ';q.userData.badge=1;par.add(q)};
 if(name!=='Yak 4x4')put(-1,m.ext[5],bdgT[name],.62,.097,name==='Bison V8'?.66:1.02,.5);put(1,m.ext[4],bdgT.ring,.13,.13,.86,.45);return m};
'''+s[a:]
r("if(k.real)return makeReal(ki,col,no,lo);","if(k.real)return badge(makeReal(ki,col,no,lo),k.n);")
r("const makeCar=(ki,col,no,lo)=>{","const makeCar=(ki,col,no,lo)=>{const m=makeCar0(ki,col,no,lo);return KIT[ki].real?m:badge(m,KIT[ki].n)};\nconst makeCar0=(ki,col,no,lo)=>{")
# ---- real glass, rain and wind
r("return {press,honk,hush,near,siren,engine,ready,B,","""const play=(k,g,r=1)=>{if(!A||!ready())return;const x=A.createBufferSource(),q=A.createGain(),e=A.createGain();x.buffer=B[k].b;x.playbackRate.value=r*(.93+Math.random()*.14);q.gain.value=g;e.gain.value=.5;x.connect(q);q.connect(bus);q.connect(e);e.connect(wet);x.start()};
let air=null;const weather2=(sp,rn,on)=>{if(!A||!ready())return;if(!air)air={w:voice([['wind',1,1]],0,{echo:0,rand:1}),r:voice([['rain',1,1]],0,{echo:0,rand:1})};air.w.set(on?Math.min(.55,(sp/70)**1.8*.6):0,0,.8+sp*.009,700+sp*70);air.r.set(on&&rn?.42:0,0,1,9000)};
return {play,weather2,press,honk,hush,near,siren,engine,ready,B,""")
r("SFX.engine(on&&!paused,","SFX.weather2(Math.abs(c.v),opt.wet&&!HW.on,on&&!paused);SFX.engine(on&&!paused,")
r("set(S.rn.g.gain,on&&opt.wet?.07:0)","set(S.rn.g.gain,on&&opt.wet&&!SFX.ready()?.07:0)")
r("set(S.wind.g.gain,on?","set(S.wind.g.gain,on&&!SFX.ready()?")
r("for(let i=0;i<Math.min(9,2+amt/8);i++)fling(false,w,o.v,o.paint);","if(amt>9){const n=Math.hypot(w.x-(HW.on?-me.u:me.x),w.z-(HW.on?me.s:me.z)),v=Math.min(1,amt/45)*Math.min(1,14/Math.max(n,8));SFX.play(amt>34?'g1':rnd()<.5?'g2':'g3',v*.8,amt>34?.9:1)}for(let i=0;i<Math.min(9,2+amt/8);i++)fling(false,w,o.v,o.paint);")
# ---- page
r(' <canvas id="map"',' <button id="v3" aria-label="Live 3D map, tap to enlarge" hidden></button>\n <canvas id="map"')
r("#heat{position:absolute;right:14px;top:66px","#map{visibility:hidden}#v3{position:absolute;right:12px;top:66px;width:190px;height:122px;border-radius:14px;background:none;border:1.5px solid #ffffff4d;pointer-events:auto;padding:0}#v3.big{width:250px;height:172px}#v3::after{content:'';position:absolute;inset:-9px;border-radius:21px;border:9px solid #0000}\n#heat{position:absolute;right:216px;top:16px")
r("body #bHn,body[data-steer] #bHn{left:16px;bottom:196px}","#v3{width:150px;height:104px;top:64px}#v3.big{width:216px;height:160px}#v3.big~#heat{top:236px}#heat{top:180px;right:14px}body #bHn,body[data-steer] #bHn{left:16px;bottom:196px}")
r(' <div class="row"><span>Frame meter</span>',' <div class="row"><span>3D map</span><div class="seg" data-k="map3"><button data-v="1">On</button><button data-v="0">Off</button></div></div>\n <div class="row"><span>Frame meter</span>')
open('index.html','w').write(s)
c=s[s.rindex('<script>')+8:];open('chk.js','w').write(c[:c.index('</script>')])
# ---- showroom: exactly one car, no mirrored copy, quick switching
s=open('index.html').read()
r("save();scene.remove(me.m.g);me.dm=null;me.m=makeCar(opt.car,COLS[opt.col],7,!opt.q);","save();const old=me.m;if(HW.cock.parent===old.b)old.b.remove(HW.cock);old.g.removeFromParent();DMG.mend(old.ext);old.paint?.dispose?.();me.dm=null;me.m=makeCar(opt.car,COLS[opt.col],7,!opt.q);if(!GAR.on)(HW.on?HW.S:AR.on?AR.S:scene).add(me.m.g);")
a=s.index(" const c=new T.Group();for(const ch of m.g.children){if(ch.material===mBlob)continue;c.add(ch.clone())}");b=s.index("mir=c;S.add(c)};",a)
s=s[:a]+" for(const o of [...S.children])if(o.userData.car&&o!==m.g)S.remove(o);m.g.userData.car=1};"+s[b+len("mir=c;S.add(c)};"):]
r("transparent:true,opacity:.945,envMapIntensity:.15","envMapIntensity:.22")
r("badge=(m,name)=>{","bdgP={},badge=(m,name)=>{")
r("put=(s,par,ma,w,h,y0,y1)=>{let best=null;","put=(s,par,ma,w,h,y0,y1)=>{const ck=name+s,hit=bdgP[ck];if(hit!==undefined){if(hit){const q=new T.Mesh(hit.geometry,ma);q.position.copy(hit.position);q.rotation.copy(hit.rotation);q.userData.badge=1;par.add(q)}return}bdgP[ck]=null;let best=null;")
r("q.userData.badge=1;par.add(q)};","q.userData.badge=1;par.add(q);bdgP[ck]=q};")
r("D=por?9.200:7.700","D=por?9.200:8.900")
r("V2.x-=Math.cos(a)*2.250;V2.z+=Math.sin(a)*2.250","V2.x-=Math.cos(a)*3.100;V2.z+=Math.sin(a)*3.100")
r("ox=4.45-Math.abs(g),oy=1.93-Math.abs(e);","kL=c=>c.m.k.L||4.5,kW=c=>c.m.k.W||1.93,sl=!a?Math.abs(Math.sin(A.h-TH[A.idx])):0,ox=(kL(A)+kL(B))/2+.05-Math.abs(g),oy=(kW(A)+kW(B))/2+Math.min(1.2,sl*2.2)+.03-Math.abs(e);")
r("B.d=clamp(B.d+s*q*1.2,-6.2,6.2);B.td=B.d","const bd=B.d;B.d=clamp(B.d+s*q*1.2,-6.2,6.2);B.td=B.d;const lft=q-Math.abs(B.d-bd);if(lft>0){A.x+=cs*s*lft;A.z-=sn*s*lft}")
r("/* ---------- showroom:",open('ppl.js').read()+"/* ---------- showroom:")
r("window.game={cam,","window.game={PPL,cam,")
r("extra('CARM','car-model.js')]","extra('CARM','car-model.js'),extra('PEOPLE','people.js')]")
r("const frame=dt=>{puff.m.uniforms.H.value=FX.px*.9;",open('arrest.js').read()+"const frame=dt=>{puff.m.uniforms.H.value=FX.px*.9;")
# while the arrest plays, nothing else drives
r("if(d){if(autoTest)auto();const n=","if(d&&run.busted&&PPL&&!run.shown){run.t+=d;if(!cut&&run.t>1)cutStart()}\n if(d&&!(cut||run.busted&&run.shown&&PPL)){if(autoTest)auto();const n=")
r("if(run.dead&&!run.shown&&(run.t+=d)>2.600){run.shown=true;end()}","if(run.dead&&!run.shown&&!(run.busted&&PPL)&&(run.t+=d)>2.600){run.shown=true;end()}")
r("const show2=run.dead&&run.t>.9,ck=opt.hcam===0&&!show2;view(me,ck);place(me,1,d);","const show2=run.dead&&(run.t>.9||run.shown),ck=opt.hcam===0&&!show2;view(me,ck);place(me,1,d);")
r("if(ck)sit(me,por,d);else if(show2){","if(ck)sit(me,por,d);else if(cut){$('crack').setAttribute('hidden','');cutStep(d)}else if(show2&&!(run.busted&&PPL)){")
r("Object.assign(pol,{heat:0,bust:0,far:0,next:0,bl:900});","cutStop();Object.assign(pol,{heat:0,bust:0,far:0,next:0,bl:900});")
r('<div id="hud" hidden>','<div id="cut" hidden><p id="cutT"></p><button id="cutSkip">Skip</button></div>\n<div id="hud" hidden>')
r("#map{visibility:hidden}","#cut{position:fixed;inset:0;pointer-events:none;z-index:9}#cut::before,#cut::after{content:'';position:absolute;left:0;right:0;height:9vh;background:#000}#cut::before{top:0}#cut::after{bottom:0}#cutT{position:absolute;left:12px;right:12px;bottom:calc(9vh + 14px);margin:0;text-align:center;font:700 22px Saira,sans-serif;color:#fff;text-shadow:0 2px 8px #000}#cutSkip{position:absolute;right:14px;top:calc(9vh + 12px);pointer-events:auto;min-width:76px;min-height:44px;border-radius:12px;border:1px solid #ffffff66;background:#0009;color:#fff;font:600 15px Saira,sans-serif}body[data-cut] #hud,body[data-cut] #pads,body[data-cut] #v3,body[data-cut] #msg,body[data-cut] #tag{visibility:hidden!important}#map{visibility:hidden}")
r("if(k.drv!==0)L.push(","if(k.drv!==0&&!empty)L.push(")
r("const cabin=k=>{","const cabin=(k,empty)=>{")
r("M(o.pilot,mIn);","M(o.pilot,mIn).userData.pilot=1;")
r("const stop=()=>{on=false;act=scene;","const stop=()=>{cutStop();chaseReset();driverIn(true);on=false;act=scene;")
r("cutStop();Object.assign(pol,{heat:0,bust:0,far:0,next:0,bl:900});","cutStop();chaseReset();driverIn(true);Object.assign(pol,{heat:0,bust:0,far:0,next:0,bl:900});")
r("#map{visibility:hidden}","body[data-cut] #toast{visibility:hidden}#map{visibility:hidden}",2) if False else None
r("body[data-cut] #tag{visibility:hidden!important}","body[data-cut] #tag,body[data-cut] #toast{visibility:hidden!important}")
r("extra('PEOPLE','people.js')]","extra('PEOPLE','people.js'),extra('VEH','vehicles.js')]")
r("/* ---------- people:",open('veh.js').read()+"/* ---------- people:")
r("window.game={PPL,","window.game={vehicle,PPL,")
# ---- real-looking traffic and police
r("auto3()];kinds.forEach(","auto3()];const VNAMES=['green-sedan-car','beige-hatchback-car','black-suv','white-electric-car','indian-decorated-truck','indian-state-transport-bus','auto-rickshaw'];VNAMES.forEach((n,i)=>{const k=vehKind(n);if(k)kinds[i]=k});kinds.forEach(")
r("M(k.paint,t===6?mAuto:mPaint[(i*5+t)%8]);","M(k.paint,k.mat||(t===6?mAuto:mPaint[(i*5+t)%8]));")
r(" for(let i=0;i<5;i++){const g=new T.Group(),M=(a,m,c=1)=>{const o=new T.Mesh(a,m);o.castShadow=!!c;g.add(o);return o};const p=M(paint,mCop),"," const vk=vehKind('indian-police-car');if(vk)for(let i=0;i<5;i++){const g=new T.Group(),M=(a,m,c=1)=>{const o=new T.Mesh(a,m);o.castShadow=!!c;g.add(o);return o};const p=M(vk.paint,vk.mat),rs=M(vk.rest,mRest),tail=M(vk.tail,mT0,0),head=M(vk.head,mHd,0),bar=(x,w)=>M(join([[box(w,.085,.2),'#fff',x,vk.top+.035,vk.zt]]),x>0?mRedO:x<0?mBluO:mWhtO,0);const li=[bar(.3,.34),bar(-.3,.34),bar(0,.16)],gl=[1,-1].map(s=>{const o=M(new T.PlaneGeometry(10,10),s>0?gRed:gBlu,0);o.rotation.x=-Math.PI/2;o.position.set(s*1.600,.05,-.3);return o});const sh=M(new T.PlaneGeometry(vk.W*1.4,vk.L*1.2),mBlob,0);sh.rotation.x=-Math.PI/2;sh.position.y=.03;const pool=M(poolG,poolM,0);pool.position.set(0,.04,vk.L/2+7);pool.visible=false;g.visible=false;S.add(g);const c={pool,t:7,k:vk,g,tail,head,body:[p,rs],bl:[{visible:false},{visible:false}],li,gl,pol:true,idx:i,label:'Police car',on:false};COPS.push(c);fleet.push(c)}\n else for(let i=0;i<5;i++){const g=new T.Group(),M=(a,m,c=1)=>{const o=new T.Mesh(a,m);o.castShadow=!!c;g.add(o);return o};const p=M(paint,mCop),")

# hitting any vehicle now ends with the police arresting you
r("const mine=side?(sg>0?'right':'left'):dz>0?'front':'rear';DMG.hitCar(c,mine,amt,","if(opt.arrest&&(opt.mode===2||opt.mode===3)&&!run.dead&&!run.caught&&amt>5&&(q.pol?!side&&dz>0:side?c.lv*sg>.4:dz>0)){run.caught={label:q.pol?'police car':String(q.label||'car'),kmh:Math.max(10,Math.round(c.v*3.6)),police:!!q.pol};run.t=0;run.wait=0;chaseStart()}const mine=side?(sg>0?'right':'left'):dz>0?'front':'rear';DMG.hitCar(c,mine,amt,",1)
r("run.dead=true;run.t=0;run.why=1;c.v*=.5;say('Wrecked',2.2)}","run.dead=true;if(!run.caught){run.t=0;run.why=1;say('Wrecked',2.2)}c.v*=.5}",1)
r("!run.shown&&!(run.busted&&PPL)&&(run.t+=d)>2.600","!run.shown&&!run.caught&&!(run.busted&&PPL)&&(run.t+=d)>2.600",1)
r("if(d&&run.busted&&PPL&&!run.shown){","if(d){bits(d);if(run.caught&&!run.busted){run.wait+=d;chaseStep(d)}}if(d&&run.busted&&PPL&&!run.shown){",1)
r("if(pol.bust>=1){","if(pol.bust>=1&&!run.caught){",1)
r("['Police cars stopped',run.cops],['Coins earned','+'+c]]);DMG.report","['Police cars stopped',run.cops],['Coins earned','+'+c],...(run.busted?[['Arrested for',run.caught?'Hitting a '+run.caught.label.toLowerCase():'Running from police']]:[])]);DMG.report",1)
r("auto:1,steer:touch","auto:1,arrest:1,steer:touch",1)
r('<div class="row"><span>Race line</span>','<div class="row"><span>Police arrest on crash</span><div class="seg" data-k="arrest"><button data-v="1">On</button><button data-v="0">Off</button></div></div>\n<div class="row"><span>Race line</span>',1)
r("const thud=p=>{if(!A)return;","const audioBank=()=>S;\nconst thud=p=>{if(!A)return;",1)
r("const police=dt=>{","const police=dt=>{if(run.caught)return;",1)
r("c.v=Math.max(0,Math.abs(c.v)-9*dt);c.s+=c.v*dt","c.v=Math.max(0,Math.abs(c.v)-(run.flat?6:9)*dt);c.s+=c.v*dt",1)
r("ck=opt.hcam===0&&!show2;","ck=opt.hcam===0&&!show2&&!run.chase;",1) if False else None
r("ck=opt.hcam===0&&!show2;","ck=opt.hcam===0&&!show2&&!(ch&&ch.film);",1)
r("const por=W<H0();\n if(ck)sit(me,por,d);","const por=W<H0();if(run.flat&&!cut)me.m.b.rotation.set(-.012,0,-run.flat*.04);\n if(ck)sit(me,por,d);",1)
r("else if(show2&&!(run.busted&&PPL)){","else if(ch&&ch.film&&!run.busted){$('crack').setAttribute('hidden','');const k=ch.car,x=-k.u,mx=-me.u,s=Math.sign(mx-x)||1,far=por?1.35:1;chaseCam(k,x,mx,s,far,por)}else if(show2&&!(run.busted&&PPL)){",1)
r("!(HW.on&&HW.run().dead)&&$('done').hidden","!(HW.on&&(HW.run().dead||HW.run().busted))&&$('done').hidden",1)

r("let rpm=.2;\n",open('realsnd.js').read()+"let rpm=.2;\n",1)
r("extra('VEH','vehicles.js')]","extra('VEH','vehicles.js'),extra('SFXR','real-sounds.js')]",1)
r("set(S.eg.gain,on?","const rec=!c.k.ev&&RSND.engine(on&&!paused,rpm,c.thr&&c.shift<=0,opt.car,c.gear);if(!rec&&c.k.ev&&RSND.ready)RSND.engine(false,rpm,0,opt.car,1);set(S.eg.gain,on&&!rec?",1)
r("SFX.engine(on&&!paused,","SFX.engine(on&&!paused&&!(RSND.ready&&!c.k.ev),",1)
r("const thud=p=>{if(!A)return;","const thud=p=>{if(!A)return;RSND.hit(p);",1)

r("arrest:1,steer:touch","arrest:1,country:'in',officer:0,driver:0,steer:touch",1)
r('<div class="row"><span>Race line</span>','<div class="row"><span>Police country</span><div class="seg many" data-k="country"><button data-v="in">India</button><button data-v="us">USA</button><button data-v="uk">UK</button><button data-v="ae">UAE</button></div></div>\n<div class="row"><span>Police officer</span><div class="seg" data-k="officer"><button data-v="0">Mix</button><button data-v="1">Male</button><button data-v="2">Female</button></div></div>\n<div class="row"><span>Driver</span><div class="seg" data-k="driver"><button data-v="0">Mix</button><button data-v="1">Male</button><button data-v="2">Female</button></div></div>\n<div class="row"><span>Race line</span>',1)
r("const start=()=>{on=true;act=S;if(!fleet.length)makeFleet();","const start=()=>{on=true;act=S;if(!fleet.length)makeFleet();dressCops();RSND.voice(VCC());",1)

# ===== TEAM A (looks) =====
r("const BUILD={",open('cityA.js').read()+open('rainA.js').read()+"const BUILD={",1)
r("const bm=mat({color:0x6a7488,roughness:.7,emissive:0xffffff,emissiveMap:tWinN,emissiveIntensity:.95}),l=[];","const bm=CITYA.m,l=[];",1)
r("g.add(inst(bg,bm,l));","g.add(inst(bg,bm,l),inst(bg,CITYA.roofM,CITYA.roof(l)));",1)
r("const o=inst(pl,bendy(new T.MeshBasicMaterial({map:glowT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.85})),la.map(","const o=inst(pl,CITYA.glowM??=bendy(new T.MeshBasicMaterial({map:glowT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.26})),la.map(",1)
r(" city:{top:'#050a18',hor:'#2a2c40',gr:'#0c0e14',sunC:'#8fa6d8',sun:[.4,.7,-.4],si:.9,hi:1.900,hemi:['#5a6c9c','#5a4634'],fog:'#20253a',f:[90,620],exp:1.250,hill:'#0d111c',ground:[.34,.37,.42],stars:1,cl:.25}};",
  " city:{top:'#5d84ad',hor:'#cad3d8',gr:'#5a5e62',sunC:'#fff0dc',sun:[.5,.55,-.5],si:3.2,hi:.95,hemi:['#cfdcea','#5e5a52'],fog:'#b9c3c9',f:[150,820],exp:.92,hill:'#8d99a2',ground:[.42,.44,.46],stars:0,cl:.8}};",1)
r("cl.night(t.stars?1:.25);","cl.night(t.stars?1:.25);CITYA.night(t.stars);if(CITYA.glowM)CITYA.glowM.opacity=t.stars?.26:0;",1)
r("if(loc!==opt.loc+(opt.night?1:0)){setLoc(opt.loc);shore(opt.loc==='coast')}","if(loc!==opt.loc+(opt.night?1:0)||RAINA.was!==opt.wet){RAINA.was=opt.wet;setLoc(opt.loc);shore(opt.loc==='coast');RAINA.apply(S,U,sun,hemi,mR,mG)}",1)
r("const frame=dt=>{puff.m.uniforms.H.value=FX.px*.9;clock+=dt;const d=paused?0:dt;if(d){bits(d);","const frame=dt=>{puff.m.uniforms.H.value=FX.px*.9;clock+=dt;const d=paused?0:dt;if(d){RAINA.step(d,cam,me,fleet,puff);bits(d);",1)
r("#toast{position:fixed;left:50%;top:76px;transform:translateX(-50%);width:min(340px,88vw);background:#fff;color:#07222a;padding:12px 16px;border-radius:12px;font-weight:600;font-size:15px;text-align:center}",
  "#toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 10px);transform:translateX(-50%);max-width:min(340px,42vw);background:#000000b8;color:#fff;padding:7px 14px;border-radius:999px;font-weight:500;font-size:13px;line-height:1.3;text-align:center;border:1px solid #ffffff2a;backdrop-filter:blur(6px);pointer-events:none}@media (orientation:portrait){#toast{bottom:auto;top:calc(env(safe-area-inset-top) + 180px);width:86vw;max-width:86vw}}",1)
r("toast('This app blocks the motion sensor. Open the game in Chrome or Safari to steer by tilting. The steering wheel is on for now.')","toast('Tilt steering is blocked in this app, so the wheel is on. Open in Chrome or Safari to tilt.')",1)
r("toastT=setTimeout(()=>$('toast').hidden=true,5500)","toastT=setTimeout(()=>$('toast').hidden=true,3800)",1)
r("const beam=new T.SpotLight(0xfff0d2,2200,190,.42,.75,1.7);","const beam=new T.SpotLight(0xeef2ff,1250,170,.36,.62,1.6);",1)
r("fl=new T.Mesh(new T.CircleGeometry(13,64),mat({color:0x060708,roughness:.7,metalness:0,envMapIntensity:.22}))","fl=new T.Mesh(new T.CircleGeometry(13,64),mat({color:0x0d0e10,roughness:.46,metalness:0,envMapIntensity:.55}))",1)
r("i%2?'#0b0c0e':'#101215',Math.sin(t)*12.500","i%2?'#17191d':'#1e2126',Math.sin(t)*12.500",1)
r("const o=new T.Mesh(join(w),mat({vertexColors:true,roughness:.55,envMapIntensity:.35}));hall.add(o)","const o=new T.Mesh(join(w),mat({vertexColors:true,roughness:.45,envMapIntensity:.7}));hall.add(o)",1)
r("const por=W<H,D=por?9.200:8.900,y=1.250;","const por=W<H,D=por?11.6:8.900,y=1.250;",1)
r("const cock=new T.Group(),cl={};\n{const mD=mat({color:0x43494e,roughness:.8,envMapIntensity:.7,emissive:0x141d22,emissiveIntensity:0}),mD2=mat({color:0x1d2225,roughness:.6,envMapIntensity:.7,emissive:0x0c1216,emissiveIntensity:0}),mAl=mat({color:0xa9b0b4,roughness:.3,metalness:.8}),mL=mat({color:0x24292c,roughness:.5,envMapIntensity:.8,emissive:0x10181c,emissiveIntensity:0}),mP=mat({color:0xd3201a,roughness:.35});",
 "const cock=new T.Group(),cl={};\n{const gT=(()=>{const t=tex(cv(256,256,(g,w,h)=>{grain(g,w,h,96,160);g.globalAlpha=.25;for(let i=0;i<900;i++){g.fillStyle=Math.random()<.5?'#000':'#fff';g.beginPath();g.arc(Math.random()*w,Math.random()*h,.6+Math.random()*1.6,0,7);g.fill()}}),7,7,false);return t})(),mD=mat({color:0x2f3438,roughness:.86,envMapIntensity:.55,bumpMap:gT,bumpScale:1.2,roughnessMap:gT,emissive:0x141d22,emissiveIntensity:0}),mD2=mat({color:0x16191c,roughness:.7,envMapIntensity:.55,bumpMap:gT,bumpScale:1,emissive:0x0c1216,emissiveIntensity:0}),mAl=mat({color:0x8e959a,roughness:.32,metalness:.85}),mL=mat({color:0x1e2225,roughness:.62,envMapIntensity:.6,bumpMap:gT,bumpScale:1.6,emissive:0x10181c,emissiveIntensity:0}),mP=mat({color:0x6b1a15,roughness:.55,bumpMap:gT,bumpScale:1.4});",1)
r("S.environment=cache[n][ek]};","S.environment=cache[n][ek];if(CITYA.glowM)CITYA.glowM.opacity=t.stars?.26:0};",1)
# ===== END TEAM A =====
exec(open('teamC.py').read())

# a wrecked car can still be driven while the police are chasing you
r("if(Math.max(c.dm.front,c.dm.rear,c.dm.left,c.dm.right)>=100){run.dead=true;if(!run.caught){run.t=0;run.why=1;say('Wrecked',2.2)}c.v*=.5}","if(Math.max(c.dm.front,c.dm.rear,c.dm.left,c.dm.right)>=100){if(run.caught&&!run.busted){if(!run.limp)say('Badly damaged',1.5);run.limp=1;c.v*=.7}else{run.dead=true;if(!run.caught){run.t=0;run.why=1;say('Wrecked',2.2)}c.v*=.5}}",1)
r("if(c.dm.left>=100||c.dm.right>=100){run.dead=true;run.t=0;say('Wrecked',2.2)}","if((c.dm.left>=100||c.dm.right>=100)&&!(run.caught&&!run.busted)){run.dead=true;run.t=0;say('Wrecked',2.2)}else if(c.dm.left>=100||c.dm.right>=100)run.limp=1",1)
exec(open('teamA2.py').read())
exec(open('teamB2.py').read())
exec(open('teamC2.py').read())
# the arrest scene must use its own camera even when the cockpit view is chosen
r("ck=opt.hcam===0&&!show2&&!(ch&&ch.film);","ck=opt.hcam===0&&!show2&&!(ch&&ch.film)&&!run.busted&&!cut;",1)
# no outside websites: the font is inside the page and three.js is loaded from the game's own folder first
r('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Saira:wdth,wght@75..125,400..800&display=swap">','<style>'+open('font-saira.css').read()+'</style>',1)
r("const getLib=async()=>{for(const u of ['https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js',","const getLib=async()=>{for(const u of ['three.min.js','https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js',",1)
exec(open('teamL.py').read())
exec(open('teamD1.py').read())
exec(open('teamD3.py').read())
exec(open('teamQ.py').read())
exec(open('teamD2.py').read())
exec(open('teamE1.py').read())
exec(open('teamE2.py').read())
exec(open('teamR.py').read())
exec(open('teamE3.py').read())
exec(open('teamM.py').read())
exec(open('teamN.py').read())
exec(open('teamW.py').read())
exec(open('teamX.py').read())
exec(open('teamY.py').read())
exec(open('teamZ.py').read())
exec(open('teamT.py').read())
exec(open('teamF.py').read())
exec(open('teamH.py').read())
exec(open('teamBk.py').read())
exec(open('teamMp.py').read())
exec(open('teamNv.py').read())
exec(open('teamSc.py').read())
exec(open('teamPd.py').read())
exec(open('teamSn.py').read())
exec(open('teamCl.py').read())
exec(open('teamSt.py').read())
exec(open('teamRl.py').read())
exec(open('teamFs.py').read())
exec(open('teamLd.py').read())
exec(open('teamPf.py').read())
exec(open('teamTv.py').read())
exec(open('teamFi.py').read())
exec(open('teamHn.py').read())
exec(open('teamWp.py').read())
exec(open('teamVx.py').read())
exec(open('teamNm.py').read())
exec(open('teamJg.py').read())
exec(open('teamPr.py').read())
exec(open('teamRn.py').read())
exec(open('teamGl.py').read())
exec(open('teamCr.py').read())
exec(open('teamPx.py').read())
exec(open('teamWd.py').read())
open('index.html','w').write(s)
c=s[s.rindex('<script>')+8:];open('chk.js','w').write(c[:c.index('</script>')])
