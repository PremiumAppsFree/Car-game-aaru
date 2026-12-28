# ===== TEAM E3: every vehicle can be driven =====
# the vehicle models are needed when the first car is built: move the loader up
_a=s.index("/* ---------- photo-textured road vehicles");_b=s.index("const vehKind=n=>");_b=s.index("\n",_b)+1
_blk=s[_a:_b];s=s[:_a]+s[_b:]
r("\n/* ---------- cars ---------- */","\n"+_blk+open('pveh.js').read().replace('//PARTS',open('pvparts.js').read())+"\n/* ---------- cars ---------- */",1)
r("dress(KIT[ki].pc!=null?makePC(ki,col,no,lo):","dress(KIT[ki].pv?makePV(ki,col):KIT[ki].pc!=null?makePC(ki,col,no,lo):",1)
r("extra('VEH','vehicles.js')","extra('VEH','vehicles.js'),extra('PVT','pveh-tex.js')",1)
r("if(m.k.real||m.k.pc!=null){if(o.userData.pilot)","if(m.k.real||m.k.pc!=null||m.k.pv){if(o.userData.pilot)",1)
r("const credit=k=>k.pc!=null","const credit=k=>k.pv?k.n+' is based on a CC0 model from mint.gg, changed':k.pc!=null",1)
# ---- physics by size ----
r("if(c.boost)a+=NOS;","if(c.boost)a+=k.nb||NOS;",1)
r("(c.boost?NOS:0);aL-=","(c.boost?k.nb||NOS:0);aL-=",1)
r("if(c.boost)ax+=NOS*","if(c.boost)ax+=(c.k.nb||NOS)*",1)
r("const drive=(c,u,dt)=>{","const drive=(c,u,dt)=>{if(c.k.hv&&u.h)u={...u,h:0,b:1};",1)
r("rmax=Math.min(Math.abs(vf)*.24,","rmax=Math.min(Math.abs(vf)*(c.k.tc||.24),",1)
r("max=Math.min(c.v*.24+.05,","max=Math.min(c.v*(c.k.tc||.24)+.05,",1)
r("up=gas&&!u.b","up=gas&&!(c.k.pv&&!c.k.wh)&&!u.b",1)
r("low=u.h&&gas&&","low=u.h&&!c.k.bar&&gas&&",1)
r("const g=opt.auto?(inp.b?0:1):inp.g,b=inp.b;","const b=k.hv&&inp.h?1:inp.b,g=opt.auto?(b?0:1):inp.g;",1)
r("if(inp.h&&!c.dr&&","if(inp.h&&!k.hv&&!c.dr&&",1)
r("Math.min(c.v*.3,8.200)*","Math.min(c.v*.3,8.200)*(k.sa||1)*",1)
r("R=s*xs*mix(1.55,3.1,slow);","R=s*xs*mix(1.55,3.1,slow)*(k.dk||1);",1)
r("(-c.ay*.0062-m.roll)","(-c.ay*.0062*(m.k.rl||1)-m.roll)",1)
r("(-c.ax*.0036-m.pit)","(-c.ax*.0036*(m.k.pl||1)-m.pit)",1)
# ---- collision boxes by size ----
r("const lim=WALL-Math.abs(Math.sin(c.h-TH[c.idx]))*1.1;","const lim=WALL-(c.k.xw||0)-Math.abs(Math.sin(c.h-TH[c.idx]))*(1.1+(c.k.xl||0));",1)
r("const lim=EDGE-(hf?hf[0]+.13:1.050);","const lim=EDGE-(hf?hf[0]+.13:1.050+(k.xw||0));",1)
r("L=((hf?hf[1]*2:4.4)+q.k.L)/2,Wd=(hf?hf[0]:.92)+H(q)","L=((hf?hf[1]*2:4.4+2*(k.xl||0))+q.k.L)/2,Wd=(hf?hf[0]:.92+(k.xw||0))+H(q)",1)
r("return [Math.abs(Math.cos(p))*.92+Math.abs(Math.sin(p))*2.15,Math.abs(Math.cos(p))*2.2+Math.abs(Math.sin(p))*.92]","const hw=.92+(c.k.xw||0),hl=2.2+(c.k.xl||0);return [Math.abs(Math.cos(p))*hw+Math.abs(Math.sin(p))*(hl-.05),Math.abs(Math.cos(p))*hl+Math.abs(Math.sin(p))*hw]",1)
r("see(me.u,me.s,me.v,4.5)","see(me.u,me.s,me.v,4.5+2*(me.k.xl||0))",1)
r("{u:me.u,z:me.s,v:me.v,k:{L:4.5}}","{u:me.u,z:me.s,v:me.v,k:{L:4.5+2*(me.k.xl||0)}}",1)
r("V.set(0,.95,1.500)","V.set(0,.95,1.500+(me.k.xl||0))",1)
r("const m=q.t>3&&q.t<6?.85:.6,v=q.v;","const m0=q.t>3&&q.t<6?.85:.6,m=m0/(m0+(1-m0)*(c.k.mass||1)),v=q.v;",1)
r("ps?Math.min(2,amt*.1):amt,","ps?Math.min(2,amt*.1):amt/Math.pow(c.k.mass||1,.4),",1)
r("ps?clamp(amt*2,8,18):amt*","ps?clamp(amt*2,8,18):Math.pow(c.k.mass||1,.25)*amt*",1)
r("skid.put(0,wx(.82),c.y+.045,wz(.82)","const tw=c.k.pv?c.k.TR:.82;skid.put(0,wx(tw),c.y+.045,wz(tw)",1)
r("skid.put(1,wx(-.82),c.y+.045,wz(-.82)","skid.put(1,wx(-tw),c.y+.045,wz(-tw)",1)
# ---- start speed, rivals and police that match a slow vehicle ----
r("u:opt.way&&E1.rh()?1.8:-1.8,lv:0,v:17,","u:opt.way&&E1.rh()?1.8:-1.8,lv:0,v:Math.min(17,topV()*.55),",1)
r("*c.skill*Math.sqrt(c.k.mu),want=LD","*c.skill*Math.sqrt(c.k.mu),want=LD",1)
r(" if(c.fin)tv=Math.min(tv,24);"," if(me.k.pv&&!opt.mode)tv=Math.min(tv,vTop(me.k)*((me.k.hv?.56:.70)+c.skill*.3));if(c.fin)tv=Math.min(tv,24);",1)
r("const topV=()=>{const v=Math.cbrt((me.k?.P||0)/(me.k?.D||1));return isFinite(v)&&v>20?v:62};","",1)
r("const police=dt=>{","const topV=()=>{const v=me.k?.pv?vTop(me.k):Math.cbrt((me.k?.P||0)/(me.k?.D||1));return isFinite(v)&&v>8?v:62};const police=dt=>{",1)
r("Math.cbrt(me.k.P/me.k.D)*(1+.04*H2)","topV()*(1+.04*H2)",1)
r("if(d<12&&D3.spd()<9)","if(d<12+(me.k.xl||0)&&D3.spd()<(me.k.hv?4.5:Math.min(9,topV()*.3)))",1)
r("run.dead||me.v<9?(k?3:0)","run.dead||me.v<Math.min(9,topV()*.35)?(k?3:0)",1)
r("pol.bust+=dt/2.600;","pol.bust+=dt/(me.k.hv?4:2.600);",1)
# nobody parks in front of eleven tonnes: police stay behind or beside a bus or truck
r("?(k?3:0):k%3,","?(k?3:0):me.k.hv?[0,1,3][k%3]:k%3,",1)
r("tz=[-5.600,.6,8.500,-7][role]","xl=me.k.xl||0,xw=Math.max(0,me.k.xw||0),tz=[-5.600-xl,.6,8.500+xl,-7-xl][role]",1)
r("side*(c.ram<0?1.200:2.700)","side*(c.ram<0?1.200+xw:2.700+xw)",1)
r("me.u:me.u+side*2.4;","me.u:me.u+side*(2.4+xw);",1)
r("c.lost>2.5||","c.lost>2.5||",1)
r("if(!c.wait0&&gapz>210)","if(!c.wait0&&gapz>210*clamp(topV()/55,.4,1))",1)
r("run.flat?15.5:run.limp?23:1e9","run.flat?Math.min(15.5,topV()*.6):run.limp?Math.min(23,topV()*.75):1e9",1)
r("me.u+c.k*2.6","me.u+c.k*(2.6+Math.max(0,me.k.xw||0))",3)
r("Math.abs(car.u-me.u)>2.6)","Math.abs(car.u-me.u)>2.6+Math.max(0,me.k.xw||0))",1)
r("car.z=me.s-8;","car.z=me.s-8-(me.k.xl||0);",1)
r("me.v<18?3.1:2.6;let tu=","me.v<18?3.1:2.6)+Math.max(0,me.k.xw||0);let tu=",1)
r("const lat=rmg?","const lat=(rmg?",1)
r("me.v<18?.8:c.film?8.2:11;","me.v<18?.8:(me.k.xl||0)+(c.film?8.2:11);",1)
r("car.z=Math.min(car.z,me.s-4.6)","car.z=Math.min(car.z,me.s-4.6-(me.k.xl||0))",1)
r("Math.abs(car.u-me.u)<1.9&&c.ram","Math.abs(car.u-me.u)<1.9+Math.max(0,me.k.xw||0)&&c.ram",1)
r("const close=Math.abs(gapz)<12.5&&Math.abs(car.u-me.u)<4.5;","const close=Math.abs(gapz)<12.5+(me.k.xl||0)&&Math.abs(car.u-me.u)<4.5+Math.max(0,me.k.xw||0);",1)
r("near=!c.wait0&&!rmg&&gapz<16&&gapz>2;","near=!c.wait0&&!rmg&&gapz<16+(me.k.xl||0)&&gapz>2;",1)
r("me.s-1.35)","me.s+(me.k.pv?me.k.AX[0]:-1.35))",4)
r("m.g.position.z-1.35)","m.g.position.z+(me.k.pv?me.k.AX[0]:-1.35))",1)
r("mx+s*.95,.08","mx+s*(me.k.pv?me.k.TR:.95),.08",3)
r("me.v>10&&gapz<15&&","me.v>10&&gapz<15+(me.k.xl||0)&&",1)
# ---- cameras by size ----
r("me.s-6.2-camV*1.200)","me.s-6.2-(me.k.cd||0)-camV*1.200)",1)
r("2.35+Math.sin(clock*89)*j","2.35+(me.k.cy||0)+Math.sin(clock*89)*j",1)
r("V2.set(-mix(cam0,me.u,.5),1.200,me.s+8)","V2.set(-mix(cam0,me.u,.5),1.200+(me.k.cy||0)*.45,me.s+8)",1)
r("D=por?8.5:6.400;cam.position.set(-me.u+Math.sin(a)*D,1.900,","D=(por?8.5:6.400)+(me.k.cd||0);cam.position.set(-me.u+Math.sin(a)*D,1.900+(me.k.cy||0)*.5,",1)
r("else{const D=5.5+camV*.9","else{const cy=c.m.k.cy||0,D=5.5+(c.m.k.cd||0)+camV*.9",1)
r("c.ry+1.95+jy-","c.ry+1.95+cy+jy-",1)
r("c.ry+.95+slo(c)*6","c.ry+.95+cy*.5+slo(c)*6",1)
r("rcam.position.set(0,1.35,-1.900)","rcam.position.set(0,1.35+(c.m.k.hv?.9:0),-1.900-(c.m.k.xl||0))",1)
r("b.position.set(c.rx+s*2.2,y+.8,c.rz+k*2.2)","const xl=2.2+(c.m?.k.xl||c.k?.xl||0);b.position.set(c.rx+s*xl,y+.8,c.rz+k*xl)",1)
# ---- garage: a bigger hall for the big ones ----
r("D=por?11.6:8.900,y=1.250;","gs=me.m.k.gs||1,D=(por?11.6*Math.min(1.12,gs):8.900*gs),y=1.250+(gs-1)*1.6;hall.scale.setScalar(Math.max(1,gs*1.02));fl.scale.setScalar(Math.max(1,gs));ring.scale.setScalar(gs>1.2?gs*1.05:1);k1.position.set(3.5*gs,7.5+(gs-1)*5,4*gs);k1.intensity=120*gs**1.7;k2.intensity=60*gs**1.6;",1)
r("V2.set(0,por?-1.150:.5,0);if(!por){V2.x-=Math.cos(a)*3.100;V2.z+=Math.sin(a)*3.100}","V2.set(0,por?-1.150*gs:.5+(gs-1)*1.6,0);if(!por){V2.x-=Math.cos(a)*3.100*gs;V2.z+=Math.sin(a)*3.100*gs}",1)
r("cam.fov=por?50:40;","cam.fov=por?gs>1.2?72:50:40;",1)
r("{const r=new T.Mesh(new T.RingGeometry(3.350,","let ring;{const r=ring=new T.Mesh(new T.RingGeometry(3.350,",1)
# ---- horn and engine ----
r(":HORN[opt.car],",":KIT[opt.car].hn||HORN[opt.car],",1)
r("let eng=null;const engine=(on,rpm,load,ev)=>{if(!A||!ready())return;","let eng=null,ownV=null;const engine=(on,rpm,load,ev)=>{if(!A||!ready())return;{const k=KIT[opt.car];if(ownV&&ownV.k!==k.n){ownV.v.stop();ownV=null}if(k.own){ownV??={k:k.n,v:voice([[k.fam,1,1],...(k.hv?[[k.fam,.502,.5]]:[])],0,{echo:.04,rand:1})};ownV.v.set(on?(.3+.32*load)*(.7+.3*rpm):0,0,k.hv?k.pit*(.52+rpm*.72):k.pit*(.62+rpm*1.05),1100+rpm*5200+load*2200);on=0}}",1)
r("SFX.engine(on&&!paused&&!(RSND.ready&&!c.k.ev),","SFX.engine(on&&!paused&&(c.k.own||!(RSND.ready&&!c.k.ev)),",1)
r("set(S.eg.gain,on&&!rec?","set(S.eg.gain,on&&!rec&&!(c.k.own&&SFX.ready())?",1)
r("if(!layers(f).length)return false;","if(!layers(f).length){if(eng)eng.g.gain.setTargetAtTime(0,A.currentTime,.05);return false}",1)
# ---- textures are decoded before the first car is built ----
r("extra('PVT','pveh-tex.js')","extra('PVT','pveh-tex.js').then(()=>Promise.all(Object.entries(window.PVT||{}).map(async([k,d])=>{const i=new Image();i.src='data:image/webp;base64,'+d;try{await i.decode();PVT[k]=i}catch(e){delete PVT[k]}})))",1)
# ---- cockpits ----
r("const rcam=new T.PerspectiveCamera(20,3.4,.5,4000);",open('pvcock.js').read()+"\nconst rcam=new T.PerspectiveCamera(20,3.4,.5,4000);",1)
r("const k=c.m.k;cockWheel(k);const R0=Math.max(...k.CT.map(a=>a[1])),ey=R0-.2,ez=k.side[1]-.62;","const k=c.m.k;cockWheel(k);PVC(k);const R0=Math.max(...k.CT.map(a=>a[1])),ey=k.eye?k.eye[1]:R0-(k.pv?.3:.2),ez=k.eye?k.eye[2]:k.side[1]-.62,ex=k.eye?k.eye[0]-cl.E:0;",1)
r("cock.position.set(0,ey,ez);c.m.g.updateMatrixWorld(true);cam.position.set(cl.E,ey,ez);","cock.position.set(ex,ey,ez);c.m.g.updateMatrixWorld(true);cam.position.set(cl.E+ex,ey,ez);",1)
r("cl.w.rotation.z=-whS*Math.PI/180;","cl.w.rotation.z=-whS*Math.PI/180*(k.bar?.17:1);",1)
r("const SW={","const SW={'Tuktuki':{t:'round',r:.18,rim:.012,c:'#1f9a4a'},'Sagar Bus':{t:'big',r:.25,rim:.0145,c:'#b3222f'},'Raja HD':{t:'big',r:.255,rim:.0165,c:'#c98f1a'},'Himal X':{t:'four',r:.19,rim:.017,c:'#5a6a74'},'Shimul':{t:'round',r:.185,rim:.0155,c:'#39454c'},'Tota':{t:'round',r:.18,rim:.016,c:'#1f6b38'},'Jhilik E':{t:'flat',r:.178,rim:.017,c:'#1fb5a8'},",1)
# the on-screen wheel: a handlebar for the auto
r("[k.n]||['round','#ff4a2e'],[t,c]=q;","[k.n]||k.tw||['round','#ff4a2e'],[t,c]=q;if(t==='bar'){el.innerHTML='<circle cx=\"100\" cy=\"100\" r=\"92\" fill=\"#0a0f1238\" stroke=\"#ffffff2e\" stroke-width=\"3\"/><g fill=\"none\" stroke-linecap=\"round\"><path d=\"M22 86Q60 78 82 98H118Q140 78 178 86\" stroke=\"#ffffff3a\" stroke-width=\"17\"/><path d=\"M22 86Q60 78 82 98H118Q140 78 178 86\" stroke=\"#c3cacf\" stroke-width=\"12\"/><path d=\"M14 86L50 82M150 82L186 86\" stroke=\"#15191b\" stroke-width=\"25\"/><path d=\"M26 64L62 70M138 70L174 64\" stroke=\"#c3cacf\" stroke-width=\"7\"/></g><path d=\"M76 78h48l10 26-14 34H80L66 104z\" fill=\"#1b2226\" stroke=\"#5a6a6e\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"102\" r=\"19\" fill=\"'+c+'\"/><path d=\"M100 92v20M92 100l8-9 8 9\" stroke=\"#fff\" stroke-width=\"4\" fill=\"none\"/>';return}",1)
# ---- emblems ----
r("const EMB={","const EMB={'Tuktuki':['#12813a',g=>{for(const [x,y] of [[-20,16],[20,16],[0,-18]]){g.moveTo(x+12,y);g.arc(x,y,12,0,7)}}],'Sagar Bus':['#7d1620',g=>{for(const y of [-10,10]){g.moveTo(-32,y);g.quadraticCurveTo(-16,y-18,0,y);g.quadraticCurveTo(16,y+18,32,y)}},1],'Raja HD':['#8c1a14',g=>{g.moveTo(-32,20);g.lineTo(-32,-16);g.lineTo(-14,2);g.lineTo(0,-24);g.lineTo(14,2);g.lineTo(32,-16);g.lineTo(32,20);g.closePath()}],'Himal X':['#1b2a38',g=>{g.moveTo(-36,22);g.lineTo(-12,-14);g.lineTo(0,4);g.lineTo(14,-24);g.lineTo(36,22);g.closePath()}],'Shimul':['#4a1420',g=>{for(let i=0;i<5;i++){const a=i*Math.PI*.4-Math.PI/2;g.moveTo(0,0);g.ellipse(Math.cos(a)*18,Math.sin(a)*18,15,8,a,0,7)}}],'Tota':['#1c5a2c',g=>{g.moveTo(-10,28);g.quadraticCurveTo(-30,-10,2,-26);g.quadraticCurveTo(26,-26,28,-4);g.lineTo(12,-6);g.quadraticCurveTo(10,16,-10,28)}],'Jhilik E':['#0f4a50',g=>{g.moveTo(8,-30);g.lineTo(-20,6);g.lineTo(-2,6);g.lineTo(-8,30);g.lineTo(20,-6);g.lineTo(2,-6);g.closePath()}],",1)
# ---- garage: three shelves ----
r('id="p-car"><div class="hd">','id="p-car"><div class="seg" id="cats" role="group" aria-label="Vehicle type"><button type="button" data-c="0">Cars</button><button type="button" data-c="1">Everyday</button><button type="button" data-c="2">Heavy</button></div><div class="hd">',1)
r(".seg{display:flex;","#cats{margin-bottom:calc(var(--w)*8);flex:none}#cats button{min-height:calc(var(--w)*34);font-size:calc(var(--w)*14)}.seg{display:flex;",1)
r("const card=()=>{const k=KIT[opt.car];","const catOf=i=>KIT[i].cat||0,shelf=c=>KIT.map((k,i)=>i).filter(i=>catOf(i)===c),lastIn={},nextCar=d=>{const l=shelf(catOf(opt.car)),i=l.indexOf(opt.car);setCar(l[(i+d+l.length)%l.length])};const card=()=>{const k=KIT[opt.car],ct=catOf(opt.car),sl=shelf(ct);lastIn[ct]=opt.car;$('cats').hidden=!shelf(1).length;for(const b of $('cats').children)b.setAttribute('aria-pressed',+b.dataset.c===ct);document.querySelector('.sw').hidden=$('stR').hidden=!!k.pv&&!k.col;",1)
r("(opt.car+1)+'/'+KIT.length","(sl.indexOf(opt.car)+1)+'/'+sl.length",1)
r("$('prev').onclick=()=>setCar(opt.car-1);$('next').onclick=()=>setCar(opt.car+1);","$('prev').onclick=()=>nextCar(-1);$('next').onclick=()=>nextCar(1);for(const b of $('cats').children)b.onclick=()=>{const c=+b.dataset.c;if(c!==catOf(opt.car))setCar(lastIn[c]??shelf(c)[0])};",1)
r("$('credit').hidden=!k.real&&k.pc==null||state!=='menu';","$('credit').hidden=!k.real&&k.pc==null&&!k.pv||state!=='menu';",1)
r("!KIT[opt.car].real&&KIT[opt.car].pc==null;","!KIT[opt.car].real&&KIT[opt.car].pc==null&&!KIT[opt.car].pv;",1)
r("upgrade any of ten cars","upgrade any of 17 vehicles",1)
# ---- the arrest: long vehicles, high cabs and an open auto ----
r("zs=clamp((one.min.z+one.max.z)/2,-.6,.6);else bb.union(one)});","zs=clamp((one.min.z+one.max.z)/2,-.6,.6);else bb.union(one)});if(PK.seat)zs=PK.seat[2];else if(PK.pv)zs=PK.side[1]-.75;",1)
r("const cutStart=()=>{","const cutStart=()=>{const PK=me.m.k,far=(PK.xl||0)>1.2,lift=PK.door?PK.seat[1]-.42:0;",1)
r("const pz=cz-8.6,px=cx+sx*.25;","const pz=cz-8.6-(PK.xl||0),px=cx+sx*.25;",1)
r("const W2=clamp(Math.min(bb.max.x,-bb.min.x),.75,1.15),H=clamp(bb.max.y,1,1.8);","const W2=PK.pv?clamp(PK.W/2,.66,1.3):clamp(Math.min(bb.max.x,-bb.min.x),.75,1.15),H=clamp(bb.max.y,1,1.8);",1)
r("const mine=carve(me.m.g,sx,W2,H,[[zs-.55,zs+.62]],H*.24,H*.93,","const mine=PK.bar?{open(){},close(){},handle:()=>new T.Vector3(cx+sx*.45,1.15,cz+zs-.1)}:carve(me.m.g,sx,W2,H,[[zs-(far?.42:.55),zs+(far?.55:.62)]],PK.door?PK.door[0]:H*.24,PK.door?PK.door[1]:H*.93,",1)
r("cut={t:0,cx,cz,","cut={far,lift,open:!!PK.bar,t:0,cx,cz,",1)
r("else if(t<A0)go(cop,[pf,[X(2.9),pz+4],","else if(t<A0)go(cop,[c.far?[X(2.9),cz+zs-7.2]:pf,c.far?[X(2.9),cz+zs-5]:[X(2.9),pz+4],",1)
r("else if(t<W1+.4)look(","else if(t<W1+(c.far?0:.4))look(",1)
r("go(man,[man1,[X(2.7),cz+zs-2.2],","go(man,[c.far?[X(2.6),pz+7]:man1,c.far?[X(2.7),pz+5]:[X(2.7),cz+zs-2.2],",1)
r("o=[m.x-Math.sin(f)*.36+Math.cos(f)*.34*sx,m.z-Math.cos(f)*.36-Math.sin(f)*.34*sx];const u=smooth(t2,t2+.5,t);","o=[m.x-Math.sin(f)*.36+Math.cos(f)*.34*sx,m.z-Math.cos(f)*.36-Math.sin(f)*.34*sx];const u=c.far?1:smooth(t2,t2+.5,t);",1)
r("look(lim(X(4.3)),1.65,cz-3,","look(lim(X(4.3)),1.65,c.far||c.open?cz+zs-3:cz-3,",1)
r(" man.smooth(dt);duck(c,man,dt);"," if(c.lift&&t<UP)man.g.position.y=c.lift*(1-smooth(OUT+.15,UP-.35,t));man.smooth(dt);if(!c.lift||t>UP)duck(c,man,dt);",1)
r("[[O1,'open'],[W1+.2,'shut'],[A0+.1,'open'],[CL+.65,'shut'],","[[O1,'open'],[W1+.2,'shut'],[A0+.1,c.open?'step':'open'],[CL+.65,c.open?'step':'shut'],",1)
# ---- a real person at the handlebar of the open auto (the arrest scene's driver, posed once and frozen) ----
r("const UPV=new T.Vector3(0,1,0);","""const rideG={},seatDriver=m=>{const k=m.k;if(!k.bar||!PPL)return;const w=opt.driver===2?'woman':'man';if(m.rider===w)return;for(const o of m.b.children.filter(o=>o.userData.rider)){o.removeFromParent();m.ext=m.ext.filter(q=>q!==o)}m.rider=w;
 const L=rideG[w]??=(()=>{const p=PPL.make(w),t=new T.Vector3(),out=[];p.g.scale.setScalar(.93);p.g.position.set(0,0,k.seat[2]);p.pose('sit',0);p.aim('Bip01_Spine1','Bip01_Spine2',0,1,.32);seat(p,1,k.seat[1]+.13,()=>.33,.4);p.g.position.y=0;for(const n of ['L','R'])reach(p,n,new T.Vector3(n==='L'?.29:-.29,1.15,.42),1);for(const n of ['L','R'])p.aim(`Bip01_${n}_Hand`,`Bip01_${n}_Finger2`,0,-.55,1);for(const n of ['L','R'])p.by[`Bip01_${n}_Hand`].quaternion.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),n==='L'?Math.PI*.8:-Math.PI*.8));for(const n of ['L','R'])for(const f of [1,2,3,4])for(const e of ['','1','2']){const o=p.by[`Bip01_${n}_Finger${f}${e}`];if(o)o.quaternion.multiply(Q.setFromAxisAngle(ZA,-.75))}p.aim('Bip01_Neck','Bip01_Head',0,1,.05);p.g.updateMatrixWorld(true);
  p.g.traverse(s=>{if(!s.isSkinnedMesh)return;s.skeleton.update();const g=s.geometry.clone(),a=g.attributes.position;for(let i=0;i<a.count;i++){t.fromBufferAttribute(s.geometry.attributes.position,i);s.applyBoneTransform(i,t);t.applyMatrix4(s.matrixWorld);a.setXYZ(i,t.x,t.y,t.z)}g.deleteAttribute('skinIndex');g.deleteAttribute('skinWeight');g.computeVertexNormals();g.boundingSphere=g.boundingBox=null;out.push([g,s.material,s.renderOrder])});p.g.removeFromParent();return out})();
 for(const [g,mt,ro] of L){const o=new T.Mesh(g,mt);o.castShadow=!mt.transparent;o.renderOrder=ro;o.userData.pilot=o.userData.rider=1;m.b.add(o);m.ext.push(o)}};
const UPV=new T.Vector3(0,1,0);""",1)
r("E1,WETB,D3,plates:","E1,WETB,seatDriver,D3,plates:",1)
r("const adopt=()=>{if(!on)return;const m=me.m;","const adopt=()=>{if(!on)return;const m=me.m;HW.seatDriver(m);",1)
r("driver:()=>{pchip();pval()}","driver:()=>{pchip();pval();HW.seatDriver(me.m)}",1)
# ---- the drift button is a hand brake in heavy vehicles ----
r("const begin=()=>{","const begin=()=>{{const e=[...document.querySelectorAll('#bD,#bDr,#bH')].find(e=>/Drift|Hand ?brake/.test(e.dataset.w||e.textContent)||e.dataset.w);if(e){e.dataset.w=1;const t=[...e.childNodes].reverse().find(n=>n.textContent.trim())||e;t.textContent=me.m.k.hv?'Hand brake':'Drift'}}",1)
# ---- Hindi and Bengali ----
# ---- snow conifers made of real needle sprays instead of cones ----
r("const treeM=mat({vertexColors:true,roughness:.95,side:T.DoubleSide});treeM.name='hb2-tree';","""const treeM=[mat({vertexColors:true,roughness:.95,side:T.DoubleSide}),mat({vertexColors:true,roughness:.9,side:T.DoubleSide,alphaTest:.38})];treeM[0].name=treeM[1].name='hb2-tree';
 const fir=(snowy,v)=>{const N=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x)},H=9.5+v*1.4,P=[],Nn=[],U=[],Cl=[],I=[],q=(x,y,z,nx,ny,nz,u,w,c)=>{P.push(x,y,z);Nn.push(nx,ny,nz);U.push(u,w);Cl.push(...c);return P.length/3-1};
  // trunk and a dark core so that no light falls straight through
  const ring=(r0,r1,y0,y1,s,c)=>{for(let i=0;i<=s;i++){const a=i/s*Math.PI*2,x=Math.cos(a),z=Math.sin(a);q(x*r0,y0,z*r0,x,.2,z,0,0,c);q(x*r1,y1,z*r1,x,.2,z,0,0,c);if(i<s){const b=P.length/3-2;I.push(b,b+1,b+2,b+1,b+3,b+2)}}};ring(.24,.05,-.3,H*.96,6,[.13,.085,.055]);ring(.62,.03,1.6,H*.9,7,[.022,.04,.026]);const g1=I.length;
  const tiers=15;for(let k=0;k<tiers;k++){const t=k/(tiers-1),y=1.15+(H-1.5)*Math.pow(t,.93),R1=(2.5*Math.pow(1-t,.85)+.32)*(.9+.2*N(k,v)),n=Math.round(9-4*t);
   for(let i=0;i<n;i++){const a=i/n*6.283+k*2.4+(N(i,k+v)-.5)*.5,L=R1*(.82+.36*N(i+3,k)),dr=(.12+.3*(1-t))*L*(.7+.6*N(k,i)),w=L*.46+.12,ca=Math.cos(a),sa=Math.sin(a),sn=snowy?.35+.65*N(i+k*7,v+2):0,sh=.62+.38*t;
    const pt=(l,s,u,vv)=>{const f=l/L,yy=y+.16*L*Math.sin(f*2.2)-dr*f*f-(Math.abs(s)>0?.1*w*f:0),x=ca*l-sa*s,z=sa*l+ca*s,c=sn>.45&&f>.18&&f<.97?[.8+.14*sn,.84+.12*sn,.9]:sn>.45?[.5,.58,.56]:[.2*sh,.36*sh,.25*sh];return q(x,yy,z,ca*.5,.82,sa*.5,u,vv,c)};
    const c0=pt(.05,-w,0,0),c1=pt(.05,w,1,0),c2=pt(L*.55,-w,0,.55),c3=pt(L*.55,w,1,.55),c4=pt(L,-w,0,1),c5=pt(L,w,1,1);I.push(c0,c1,c2,c1,c3,c2,c2,c3,c4,c3,c5,c4)}}
  const g=new T.BufferGeometry();for(const [n,d,s] of [['position',P,3],['normal',Nn,3],['uv',U,2],['color',Cl,3]])g.setAttribute(n,new T.Float32BufferAttribute(d,s));g.setIndex(I);g.addGroup(0,g1,0);g.addGroup(g1,I.length-g1,1);return g};""",1)
r("cache['tree'+snowy+v]??=conifer(snowy,v));","{if(!treeM[1].map){treeM[1].map=tNeed;treeM[1].needsUpdate=true}return cache['tree'+snowy+v]??=fir(snowy,v)});",1)
