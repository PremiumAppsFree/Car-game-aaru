# ===== TEAM D3: drift and turning round on the highway, wide-turning wheel, layout that fits every phone =====
# --- world that can turn by half a circle
r("const bend={value:new T.Vector2()};\nconst bendV=q=>{q.uniforms.bend=bend;q.vertexShader='uniform vec2 bend;\\n'","const bend={value:new T.Vector2()},geo={value:new T.Vector2(1,0)};\nconst bendV=q=>{q.uniforms.bend=bend;q.uniforms.geo=geo;q.vertexShader='uniform vec2 bend,geo;\\n'",1)
r("vA2=(modelMatrix*vec4(position,1.)).xyz;","vA2=(modelMatrix*vec4(position,1.)).xyz;vA2.xz=geo.x*vA2.xz+vec2(0.,geo.y);",1)
r("vRd=(modelMatrix*vec4(position,1.)).xz;","vRd=geo.x*(modelMatrix*vec4(position,1.)).xz+vec2(0.,geo.y);",1)
r("const strips=[],strip=(","const WG=new T.Group();S.add(WG);const strips=[],strip=(",1)
r("S.add(o);strips.push(o);","WG.add(o);strips.push(o);",2)
r("sea.rotation.x=-Math.PI/2;S.add(sea);","sea.rotation.x=-Math.PI/2;WG.add(sea);",1)
r("chunks.forEach(c=>S.remove(c));chunks=cache[n];chunks.forEach(c=>S.add(c));","chunks.forEach(c=>WG.remove(c));chunks=cache[n];chunks.forEach(c=>WG.add(c));",1)
r("for(const o of strips)o.position.z=Math.floor(me.s/o.userData.per)*o.userData.per;for(const c of chunks)while(c.position.z+CH<me.s-110)c.position.z+=CH*3;sea.position.set(-840,-3.5,me.s+900);","D3.world();",1)
r("dome.rotation.y=hills.rotation.y=head;","dome.rotation.y=hills.rotation.y=head+D3.rot();",1)
r("alps.rotation.y=head;","alps.rotation.y=head+D3.rot();",1)
r("sun.position.copy(V).addScaledVector(U.sun.value,130);if(beam.visible)","sun.position.copy(V).addScaledVector(D3.sun(U.sun.value),130);if(beam.visible)",1)
r("else bend.value.set(cur/2,Math.sin(me.s*.0021)*.00005);","else bend.value.set(cur/2,Math.sin(me.s*.0021)*.00005).multiplyScalar(D3.bendK());",1)
r("for(const [x,y,z] of L){const wz=cz+z;if(","for(const [x0,y,z] of L){const [x,wz]=D3.toW(x0,cz+z);if(",1)
r("if(me.v>2&&t2>0&&!run.dead)","if(me.v>2&&t2>0&&!run.dead&&!me.dr)",1)
# --- smoke and marks turn with it
r("return {m,o,add(x,y,z,a,b,c,s,l,k,o,gr=0)","return {m,o,flip(z0){for(const e of L){e.x=-e.x;e.z=2*z0-e.z;e.a=-e.a;e.c=-e.c}},add(x,y,z,a,b,c,s,l,k,o,gr=0)",1)
r("return {o,reset(){a.fill(0);","return {o,flip(z0){for(let i=0;i<p.length;i+=3){p[i]=-p[i];p[i+2]=2*z0-p[i+2]}last[0]=last[1]=null;g.attributes.position.needsUpdate=true},reset(){a.fill(0);",1)
r("attribute float a;varying float k;void main(){k=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',uniforms:{hdr}","attribute float a;varying float k;uniform vec2 bend;void main(){k=a;vec4 m=modelViewMatrix*vec4(position,1.);{float bz=max(0.,-m.z-4.);m.xy+=bend*bz*bz;}gl_Position=projectionMatrix*m;}',uniforms:{hdr,bend}",1)
# --- physics
r("const start=()=>{on=true;act=S;if(!fleet.length)makeFleet();",open('driftD3.js').read()+"const start=()=>{on=true;act=S;D3.reset();if(!fleet.length)makeFleet();",1)
r("S.add(me.m.g,puff.o);seed=","S.add(me.m.g,puff.o,skid.o);skid.reset();seed=",1)
r("on=false;act=scene;scene.add(me.m.g,puff.o);bend.value.set(0,0);","on=false;act=scene;scene.add(me.m.g,puff.o,skid.o);skid.reset();D3.reset();bend.value.set(0,0);",1)
r("c.draft=fleet.some(q=>q.on&&q.dir>0&&q.z-c.s>4","if(inp.h&&!c.dr&&c.v>4&&!run.busted)D3.start();c.draft=fleet.some(q=>q.on&&q.dir>0&&q.z-c.s>4",1)
r("c.v=clamp(c.v+a*dt,b&&c.v<.6?-7:Math.min(0,c.v),95);if(!b&&!g&&Math.abs(c.v)<.2)c.v=0;c.brk=!!b&&c.v>.5;c.ax=mix(c.ax,a,.12);","if(!c.dr){c.v=clamp(c.v+a*dt,b&&c.v<.6?-7:Math.min(0,c.v),95);if(!b&&!g&&Math.abs(c.v)<.2)c.v=0;c.brk=!!b&&c.v>.5;c.ax=mix(c.ax,a,.12)}",1)
r("const sn=opt.loc==='snow',lt=(c.steer+","if(c.dr)D3.step(dt,b,g);else{const sn=opt.loc==='snow',lt=(c.steer+",1)
r("clamp((Math.abs(dem)-am*.78)/am,0,1.4)*4.2:0;","clamp((Math.abs(dem)-am*.78)/am,0,1.4)*4.2:0;c.hx=(c.hx||0)*Math.exp(-5*dt)}const hf=c.dr?D3.half(c):null;",1)
r("const lim=EDGE-1.050;if(Math.abs(c.u)>lim){","const lim=EDGE-(hf?hf[0]+.13:1.050);if(Math.abs(c.u)>lim){",1)
r("c.h=-Math.atan2(c.lv,Math.max(10,c.v));","c.h=c.dr?-c.dr.p:-Math.atan2(c.lv,Math.max(10,c.v))-(c.hx||0);",1)
r("L=(4.4+q.k.L)/2,Wd=.92+H(q);","L=((hf?hf[1]*2:4.4)+q.k.L)/2,Wd=(hf?hf[0]:.92)+H(q);",1)
r("if(d)B2smoke(d);","if(d){B2smoke(d);D3.marks2(d)}",1)
# --- camera
r("V2.set(-mix(cam0,me.u,.5),1.200,me.s+8)}cam.up.set(0,1,0);cam.lookAt(V2);","V2.set(-mix(cam0,me.u,.5),1.200,me.s+8)}D3.camera(d);cam.up.set(0,1,0);cam.lookAt(V2);",1)
# --- traffic and police know which way you are going
r("c.t===6)l=0;else if(c.t===4||c.t===5)l=two?0:Math.floor(rnd()*2);const dir=two&&l>1?-1:1,","c.t===6)l=0;else if(c.t===4||c.t===5)l=two?0:Math.floor(rnd()*2);const wr=D3.wrong();if(wr&&(c.t===6||c.t===4||c.t===5))l=3-l;const dir=wr||two&&l>1?-1:1,",1)
r("fleet.filter(q=>q.on&&q!==c&&q.dir>0&&Math.abs(q.z-z)<20)","fleet.filter(q=>q.on&&q!==c&&(q.dir>0||wr)&&Math.abs(q.z-z)<20)",1)
r("[17,20,24,28][l]+rnd()*4","[17,20,24,28][wr?3-l:l]+rnd()*4",1)
r("(!opt.way||(c.dir>0?l<2:l>1))","(!opt.way||(c.dir>0?l<2:l>1))",1)
r("const cop=(c,dt)=>{c.cool=Math.max(0,(c.cool||0)-dt);","const cop=(c,dt)=>{c.cool=Math.max(0,(c.cool||0)-dt);if(c.ut){if(!(ch&&ch.car===c))D3.uturn(c,dt);return}",1)
r("if(d<12&&me.v<9)pol.bust+=","if(d<12&&D3.spd()<9)pol.bust+=",1)
r(" const gapz=me.s-car.z;"," if(car.wreck){car.wreck=false;car.yaw=0}if(car.ut){D3.uturn(car,dt);c.cv=2;c.film=c.officer=false;return}const gapz=me.s-car.z;",1)
r("if(close&&me.v<1.6)c.hold+=dt","if(close&&D3.spd()<1.6)c.hold+=dt",1)
r("const cutStart=()=>{csub('','',0);","const cutStart=()=>{me.dr=null;me.hx=0;csub('','',0);",1)
r("run.score+=c.v*dt*f*(opt.way&&c.u>0?1.6:1)","run.score+=Math.max(0,c.v)*dt*f*(D3.wrong()?2:opt.way&&c.u>0?1.6:1)",1)
r("'Nitro':me.boost?'Nitro':opt.way&&me.u>0?","'Nitro':me.dr&&me.dr.pts>40?'Drift '+Math.round(me.dr.pts/10)*10:me.boost?'Nitro':D3.wrong()?'Wrong way: score \\u00d72':opt.way&&me.u>0?",1)
r("txt(lapEl[1],Math.round(me.v*3.6)+' km/h');","txt(lapEl[1],Math.round(D3.spd()*3.6)+' km/h');",1)
r("txt(lapEl[2],'Coins '+Math.round(run.coins||0)+(run.mul>1?'   Combo \\u00d7'+run.mul:''));txt($('kmh'),String(Math.round(me.v*3.6)));","txt(lapEl[2],'Coins '+Math.round(run.coins||0)+(run.mul>1?'   Combo \\u00d7'+run.mul:''));txt($('kmh'),String(Math.round(D3.spd()*3.6)));",1)
r("['Police escaped',run.esc]","...(run.drift?[['Drift points',Math.round(run.drift).toLocaleString('en')],['Best drift',Math.round(run.bestDrift).toLocaleString('en')]]:[]),['Police escaped',run.esc]",1)
r("return {mats:{mRed,mBlu},pol,","return {D3,mats:{mRed,mBlu},pol,",1)
r("[data-hw] :is(#map,#bW,#bH,#bReset){display:none!important}","[data-hw] :is(#map,#bW,#bReset){display:none!important}",1)

# --- the wheel really turns: up to 450 degrees each way, less needed the faster you go, and it runs back smoothly
r("const read=()=>{const L=key.ArrowLeft","const wheelLock=()=>lockA()*mix(1.7,1,clamp((Math.hypot(me.v,HW.on?me.lv||0:0)-4)/22,0,1));let whS=0;\nconst read=()=>{inp.x=0;const L=key.ArrowLeft",1)
r("inp.s=clamp(curveIn(whA/lockA()),-1,1);inp.an=1}","const wl=wheelLock();inp.s=clamp(curveIn(whA/wl),-1,1);inp.x=clamp((Math.abs(whA)-wl)/Math.max(60,450-wl),0,1);inp.an=1}",1)
r("whA=clamp(whA+d,-lockA()*1.05,lockA()*1.05);read()","const ex=Math.abs(whA)-wheelLock();whA=clamp(whA+(ex>0&&d*whA<0?Math.sign(d)*Math.min(Math.abs(d)*4,Math.abs(d)+ex):d),-450,450);read()",1)
r("if(es()==='wheel'&&!whOn&&whA){whA*=Math.exp(-11*dt);if(Math.abs(whA)<.5)whA=0;read()}$('wheel').firstChild.style.transform='rotate('+(es()==='wheel'?whA:inp.s*95).toFixed(1)+'deg)'};","if(es()==='wheel'&&whA){if(!whOn){whA-=Math.sign(whA)*Math.min(Math.abs(whA),clamp(Math.abs(whA)*9,40,1300)*dt);if(Math.abs(whA)<.4)whA=0}read()}const tg=es()==='wheel'&&whA?whA:clamp(me.steer||0,-1,1)*mix(240,105,clamp(Math.abs(me.v)/42,0,1));whS=whOn?whA:mix(whS,tg,1-Math.exp(-16*dt));$('wheel').firstChild.style.transform='rotate('+whS.toFixed(1)+'deg)'};",1)
r("cl.w.rotation.z=-c.steer*1.900;","cl.w.rotation.z=-whS*Math.PI/180;",1)
r("*Math.min(c.v*.3,8.200)*(sn?.8:1)","*Math.min(c.v*.3,8.200)*(1+.25*(inp.x||0))*(sn?.8:1)",1)
# --- one length unit for the HUD (--u) and one for menus (--w), both worked out from the screen
def fluid(css,v):
    out=[];i=0
    for m in re.finditer(r'@media[^{]*\{',css):
        out.append(('c',css[i:m.start()]));out.append(('m',m.group(0)));i=m.end()
    out.append(('c',css[i:]))
    return ''.join(t if k=='m' else re.sub(r'(?<![\w.#-])(-?\d*\.?\d+)px',lambda q:f'calc(var({v})*{q.group(1)})',t) for k,t in out)
def block(start,v,more):
    global s
    i=s.index(start);j=s.index('</style>',i);s=s[:i]+fluid(s[i:j],v)+more+s[j:]
import re
block("#hud{position:fixed;inset:","--u",open('hudD3.css').read())
block(".sheet{position:fixed;","--w",open('menuD3.css').read())
r(":root{color-scheme:dark;",":root{--u:1px;--w:1px;--st:env(safe-area-inset-top,0px);--sr:env(safe-area-inset-right,0px);--sb:env(safe-area-inset-bottom,0px);--sl:env(safe-area-inset-left,0px);color-scheme:dark;",1)
r("const size=()=>{W=innerWidth;H=innerHeight;","const fitUI=()=>{const c=getComputedStyle($('safe')),x=innerWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),y=innerHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom),a=Math.min(x,y),b=Math.max(x,y),d=document.documentElement.style,l=x>y;d.setProperty('--u',clamp(Math.min(a/390,b/(l?740:700)),.72,1.55).toFixed(3)+'px');d.setProperty('--w',clamp(Math.min(a/(l?390:375),b/(l?760:700)),.8,1.4).toFixed(3)+'px')};\nconst size=()=>{fitUI();W=innerWidth;H=innerHeight;",1)
r('<canvas id="view" aria-label="Race view"></canvas>','<canvas id="view" aria-label="Race view"></canvas><i id="safe" hidden style="padding:var(--st) var(--sr) var(--sb) var(--sl)"></i>',1)
r("@media(orientation:landscape) and (max-height:500px){#prof.sheet{width:min(calc","@media(orientation:landscape){#prof.sheet{width:min(calc",1)
# --- first run: weak phones start on Low, everyone else on High (a saved choice always wins)
r("steer:touch?'tilt':'btn',sens:5,q:1,","steer:touch?'tilt':'btn',sens:5,q:touch&&((navigator.deviceMemory||4)<=3||(navigator.hardwareConcurrency||8)<=4)?0:1,",1)
r("c.rec=null;c.wreck=false;c.cool=0;","c.rec=null;c.wreck=false;c.ut=null;c.cool=0;",1)
