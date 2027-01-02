# ---------- 6.0: every famous town has its real landmark, bridges over water, journeys that never freeze ----------
import json
s=open('jungle.js').read()
def r(a,b,c=1):
    global s; assert s.count(a)==c,(a[:100],s.count(a)); s=s.replace(a,b)
PL=json.load(open('places.json'))
# which town it is, the room a building needs, and how long the road runs straight past it
r("  /* roads: curved from the end of one main street to the end of another */","""  /* famous towns and what stands there */
  const BRK={howrah:1,towerbridge:1,goldengate:1,harbour:1},free9=new Map();for(let i=0;i<w.road.length;i+=2){const a=city[w.road[i]],b=city[w.road[i+1]],s=b.z>=a.z?1:-1;free9.set(a.i*2+(s>0?1:0),1);free9.set(b.i*2+(s>0?0:1),1)}
  const fam=[];for(const [n,lo,la,co,ks] of FAMOUS){let c=null,b=4e5;for(const o of city)if(o.n===n){const d=Math.hypot(o.x-lo*1000,o.z+la*1000);if(d<b){b=d;c=o}}if(!c)continue;c.fam=ks;c.lm=[];c.s0=c.s1=130;fam.push(c);const brk=ks.find(k=>BRK[k]),L=ks.filter(k=>!BRK[k]);
   if(brk){c.cl=1.9;c.s0=290;c.br={k:brk,x:c.x,z:c.z-440};c.lm.push({k:brk,br:1,x:c.x,z:c.z-440,ry:0,px:c.x,pz:c.z-440,hx:13,hz:122})}
   L.forEach((k,j)=>{const B=LMS[k][0],W=B[3]-B[0],D=B[5]-B[2],put=(x,z,ry,hx,hz,cx,cz)=>c.lm.push({k,x,z,ry,px:cx,pz:cz,hx,hz});
    /* an end of the main street without a road: the building closes the view down the street */
    if(!j&&!brk&&!free9.get(c.i*2)&&L.length<2){c.ax=-1;put(c.x,c.z-332-B[5],0,W/2+10,D/2+8,c.x,c.z-332-B[5]+(B[5]+B[2])/2);return}
    if(!j&&!free9.get(c.i*2+1)&&L.length<2){c.ax=1;put(c.x,c.z+438+B[5],Math.PI,W/2+10,D/2+8,c.x,c.z+438+B[5]-(B[5]+B[2])/2);return}
    const m=brk?j+2:j,sd=m%2?-1:1,lo2=m<2,q=lo2?-(330+W/2+6):432+W/2+8;/* beside the road, its front to the road */if(lo2)c.s0=Math.max(c.s0,W+95);else c.s1=Math.max(c.s1,W+150);const sg=(c.sd||1)*sd,x=c.x+sg*(15+B[5]);put(x,c.z+q,-sg*Math.PI/2,D/2+6,W/2+8,x-sg*(B[5]+B[2])/2,c.z+q)})}
  /* roads: curved from the end of one main street to the end of another */""")
r("P:[c.x,c.z-310,c.x,c.z,c.x,c.z+310]});","P:[c.x,c.z-(c.ax===-1?326:310),c.x,c.z,c.x,c.z+(c.ax===1?432:310)]});")
r("A1=[A[0],A[1]+s*130],B1=[B[0],B[1]-s*130],","dz9=Math.abs(B[1]-A[1]),ea=(s>0?a.s1:a.s0)||130,eb=(s>0?b2.s0:b2.s1)||130,kz=ea+eb>300?Math.min(1,Math.max(.35,(dz9+Math.abs(B[0]-A[0])*.6)/(ea+eb+120))):1,A1=[A[0],A[1]+s*Math.max(Math.min(130,ea),ea*kz)],B1=[B[0],B[1]-s*Math.max(Math.min(130,eb),eb*kz)],")
r("names:w.names,img:mc,","names:w.names,img:mc,fam,")
# green Punjab: five rivers and wheat, not sand
r("  const city=w.city.map(","  for(let j=Math.floor((84-34)*2);j<(84-28)*2;j++)for(let i=Math.floor((71+180)*2);i<(79+180)*2;i++){const lo=i/2+.25-180,la=84-j/2-.25,k=clamp(1.7-Math.hypot((lo-75)/2.2,(la-31)/1.7),0,1),o=(j*bw+i)*3;bio[o]*=1-k;bio[o+2]=Math.max(bio[o+2],105*k)}\n  const city=w.city.map(")
r("const sky9=()=>{if(!built)return;","const sky9=()=>{if(!built)return;LMX.night(opt.night?.5:0);")
# the ground there: level squares, and a river under each great bridge
r("const cityD=(X,Z,c)=>Math.max(Math.abs(X-c.x)-136,Z>c.z?Z-c.z-424:c.z-Z-320);","""const plD=(X,Z,o)=>Math.max(Math.abs(X-o.px)-o.hx,Math.abs(Z-o.pz)-o.hz);
const cityD=(X,Z,c)=>{let d=Math.max(Math.abs(X-c.x)-136,Z>c.z?Z-c.z-424:c.z-Z-320);if(c.lm)for(const o of c.lm){const e=plD(X,Z,o);if(e<d)d=e}return d};
/* how far a point is from the bank of the channel under a great bridge; below 0 is water */
const chan=(X,Z,o)=>{const u=X-o.x,a=Math.abs(u);return a>700?99:Math.abs(Z-o.z-26*Math.sin(u/150)-(vn(X/60,o.z/60)-.5)*18*sm(20,120,a))-47*(1-sm(330,690,a))-3*Math.sin(u/37)*sm(10,60,a)};
let BRC=null;const deckY=(X,Z)=>BRC&&Math.abs(X-BRC.x)<10.2&&Math.abs(Z-BRC.z)<62.5?BRC.cl:-99;""")
r("const shp=(X,Z,c)=>{let dc=1e9,C0=null;","const shp=(X,Z,c)=>{for(const o of c.C)if(o.br){const d=chan(X,Z,o.br);if(d<16){const y=shp0(X,Z,c);return mix(Math.min(y,-3.6+.5*vn(X/9,Z/9)),y,sm(-10,11,d))}}return shp0(X,Z,c)};\nconst shp0=(X,Z,c)=>{let dc=1e9,C0=null;")
r("const height=(x,z)=>{const X=x+O.x,Z=z+O.z,","const height=(x,z)=>{const X=x+O.x,Z=z+O.z;if(BRC&&Math.abs(X-BRC.x)<10.2&&Math.abs(Z-BRC.z)<62.5)return BRC.cl;const ")
r("return Math.abs(x-q0.x)<132&&z>q0.z-300&&z<q0.z+300})?.16:0;","return Math.abs(x-q0.x)<132&&z>q0.z-300&&z<q0.z+300||q0.lm&&q0.lm.some(o=>!o.br&&plD(x,z,o)<-3.9)})?.16:0;")
# nothing tall between the road and the sight
r("if(cy&&cityD(x,z,cy)<6)return -9;return y};","if(cy&&cityD(x,z,cy)<6)return -9;for(const o of c.C)if(o.lm)for(const e of o.lm){if(e.br){if(Math.abs(x-e.x)<85&&Math.abs(z-e.z)<175)return -9}else if(o.ax){if(Math.abs(x-e.px)<e.hx&&Math.abs(z-e.pz)<e.hz+12)return -9}else if(z>e.pz-e.hz-95&&z<e.pz+e.hz+10&&(x-o.x)*(e.x-o.x)>0&&Math.abs(x-o.x)<Math.min(70,Math.abs(e.x-o.x)+10))return -9}return y};")
# the road over the bridge, collisions with the buildings
r("P.push(px-ox,wy(px,pz)+.05+(e.i%5)*.006,pz-oz);","P.push(px-ox,Math.max(wy(px,pz),dk9?deckAt(dk9,px,pz):-99)+.05+(e.i%5)*.006,pz-oz);")
r("const hit=(x,z,w,l,ry)=>{const o={bx:1,","const dk9=c.C.find(o=>o.br),deckAt=(o,x,z)=>Math.abs(x-o.br.x)<12&&Math.abs(z-o.br.z)<62.5?o.cl:-99;const hit=(x,z,w,l,ry)=>{const o={bx:1,")
r(" for(const q0 of near){const e=WD.E[q0[4]],i=q0[5],"," for(const o of c.C)for(const e of o.lm||[]){if(Math.abs(e.px-X0-60)>e.hx+70||Math.abs(e.pz-Z0-60)>e.hz+70)continue;const sn=Math.sin(e.ry),cn=Math.cos(e.ry);for(const h of LMS[e.k][1])hit(e.x+h[0]*cn+h[1]*sn,e.z-h[0]*sn+h[1]*cn,h[2],h[3],e.ry+(h[4]||0))}\n for(const q0 of near){const e=WD.E[q0[4]],i=q0[5],")
r("if(c.V.length&&!e.st&&rivG(x,z,c.V)<7){","if(c.V.length&&!e.st&&rivG(x,z,c.V)<7&&!(dk9&&Math.abs(z-dk9.br.z)<66&&Math.abs(x-dk9.br.x)<12)){")
r("if(c.V.length&&!e.st&&rivG","if(c.V.length&&!e.st&&rivG")
# the town board stands before the building, not in it
r(" for(const o of c.C)for(const sg of [-1,1]){const z=o.z+(sg>0?470:-380),x=o.x+(WD.E.rh?1:-1)*sg*-8.6;"," for(const o of c.C)for(const sg of [-1,1]){if(o.ax===sg)continue;const z=o.z+(sg>0?(o.s1>130?o.s1+325:470):o.br?-560:o.s0>130?-(o.s0+318):-380),x=o.x+(WD.E.rh?1:-1)*sg*-8.6;")
# ---- the buildings themselves come and go with the distance
r("/* ---------- moving about the Earth ---------- */","""/* ---------- famous buildings: fetched when the car comes near, lighter far away, gone when it has left ---------- */
const LMG=[];let pavT=null,rvT=null;const rivT=()=>rvT||(rvT=(()=>{const t=waveT().clone();t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;return t})());const pavM=()=>pavT||(pavT=(()=>{const t=tex(cv(512,512,(g,w,h)=>{const r=R2(41);g.fillStyle='#a59c8c';g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=-1;x<8;x++){const v=150+r()*40;g.fillStyle=`rgb(${v+8},${v},${v-16})`;g.fillRect(x*64+(y&1)*32+1,y*32+1,62,30)}for(let i=0;i<2600;i++){g.fillStyle=`rgba(${r()<.5?'60,52,40':'255,250,235'},${r()*.14})`;g.fillRect(r()*w,r()*h,2+r()*7,1+r()*4)}}));t.anisotropy=8;const m=new T.MeshStandardMaterial({map:t,roughness:.85,envMapIntensity:.35,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});m.onBeforeCompile=roadM.onBeforeCompile;return m})());
const lmPos=e=>e.g.position.set(-O.x,0,-O.z);
const lmDrop=e=>{e.dead=1;S.remove(e.g);e.g.traverse(o=>{if(o.userData.own){o.geometry.dispose();if(o.userData.own>1){o.material.map?.dispose();o.material.dispose()}}});if(e.m)LMX.hold(e.o.k,-1);const i=LMG.indexOf(e);if(i>=0)LMG.splice(i,1)};
const lmStep=()=>{const X=me.x+O.x,Z=me.z+O.z;BRC=null;for(const c of cityNear(X,Z,1700)){if(c.br&&Math.hypot(c.br.x-X,c.br.z-Z)<900){BRC=c.br;BRC.cl=c.cl}for(const o of c.lm||[]){if(Math.hypot(o.px-X,o.pz-Z)>1050||LMG.some(e=>e.o===o))continue;c.cl??=Math.max(1.3,1.1+vn(c.x/260,c.z/260)*4.5);const g=new T.Group(),e={o,c,g,m:null};lmPos(e);LMG.push(e);const at=(m,x,y,z,ry=0)=>{m.position.set(x,y,z);m.rotation.y=ry;g.add(m);return m};
   if(o.br){const d=new T.Mesh(box(20.2,.55,125),new T.MeshStandardMaterial({color:0x6d6a64,roughness:.9}));d.userData.own=2;d.receiveShadow=true;at(d,o.x,c.cl-.33,o.z);const w9=new T.PlaneGeometry(1320,196,1,1);w9.rotateX(-Math.PI/2);const uv=w9.attributes.uv;for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*52,uv.getY(i)*7.7);const wm=new T.MeshStandardMaterial({color:/goldengate|harbour/.test(o.k)?0x174257:0x46523f,roughness:.14,metalness:0,envMapIntensity:opt.night?.5:.95,normalMap:rivT(),normalScale:new T.Vector2(.42,.42),transparent:true,opacity:.94});const w=new T.Mesh(w9,wm);w.userData.own=2;w.receiveShadow=q>0;at(w,o.x,WL+.05,o.z)}
   else{const p9=new T.PlaneGeometry(o.hx*2,o.hz*2);p9.rotateX(-Math.PI/2);const uv=p9.attributes.uv;for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*o.hx/3,uv.getY(i)*o.hz/3);const m=new T.Mesh(p9,pavM());m.userData.own=1;m.receiveShadow=true;at(m,o.px,c.cl+.015,o.pz);
    /* a board with its name by the road */const L9=LMN[o.k]||[c.n],b=()=>board([L9[0],c.n],5.6,1.9,'#5a3a1c'),s=Math.sign(o.x-c.x)||1,bx=c.ax?c.x+17:c.x+s*10.6,bz=c.ax?o.pz-c.ax*(o.hz+1):o.pz-o.hz-3,up=(x,z)=>{const q=new T.Mesh(box(.16,3.6,.16),litP);q.userData.own=1;at(q,x,c.cl+1.7,z)};for(const f of [0,1])at(b(),bx,c.cl+2.7,bz+(f?.05:-.05),f?0:Math.PI);up(bx-2.1,bz);up(bx+2.1,bz)}
   S.add(g);LMX.get(o.k).then(q9=>{if(e.dead)return;LMX.hold(o.k,1);e.m=LMX.mesh(q9,true);e.q=q9;e.far=true;at(e.m,o.x,c.cl+(o.br?0:.02),o.z,o.ry);lmLod(e)}).catch(()=>{e.no=1})}}
  for(const e of LMG.slice()){const d=Math.hypot(e.o.px-X,e.o.pz-Z);if(d>1300)lmDrop(e);else lmLod(e)}};
const litP=new T.MeshStandardMaterial({color:0x8b9196,roughness:.6});
const lmLod=e=>{if(!e.m)return;const d=Math.hypot(e.o.px-me.x-O.x,e.o.pz-me.z-O.z),f=q<1?d>90:d>(q>1?420:230)+(e.far?0:30);if(f!==e.far){e.far=f;e.m.geometry=f?e.q.far:e.q.near}e.m.castShadow=q>0&&d<170};
/* where one arrives in a town: on the road with the sight ahead */
const spawn=c=>{const s=(WD.E.rh?1:-1)*-3;if(c.br)return [c.x+s,c.z-566,0];if(c.ax===-1)return [c.x-s,c.z-170,Math.PI];if(c.ax===1)return [c.x+s,c.z+170,0];if(c.lm&&c.lm.length)return [c.x+s,c.lm[0].pz-c.lm[0].hz-52,0];return [c.x+s,c.z-430,0]};
/* ---------- moving about the Earth ---------- */""")
r("if(school&&kitC)school.position.set(kitC.x-O.x,kitC.cl,kitC.z-O.z);hsDirty=true;","if(school&&kitC)school.position.set(kitC.x-O.x,kitC.cl,kitC.z-O.z);for(const e of LMG)lmPos(e);hsDirty=true;")
# ---- a journey in small steps: a picture, a bar that moves, and no frame that waits
i=s.index("const placeAt=(X,Z,h)=>{");j=s.index("let nw=false,nwT=0,warmed=null;",i);P=s[i:j]
a=P.index("farStep(X,Z,true);show9=null;");b=P.index("me.y=me.py=me.ry=height(x,z);")
pre=P[len("const placeAt=(X,Z,h)=>{"):a]
post=P[b:P.rindex("};")]
mid=P[a:b]
assert "const x=X-O.x,z=Z-O.z;" in pre
NEW="""const leave=(X,Z,h)=>{for(const e of LMG.slice())lmDrop(e);BRC=null;"""+pre+"""show9=null;for(const e of KITS.values())e.g.traverse(o=>o.layers.set(0));lmStep()};
const landed=(X,Z,h)=>{const x=X-O.x,z=Z-O.z;"""+post.replace("warm()","")+"""};
const placeAt=(X,Z,h)=>{leave(X,Z,h);farStep(X,Z,true);while(!stream(1e9,3));town(true);{const n=cityNear(X,Z,5200).sort((a,b)=>Math.hypot(a.x-X,a.z-Z)-Math.hypot(b.x-X,b.z-Z));for(const o of n){if(KITS.size>=2)break;const e=kitMake(kitKey(o));kitReady(e,true)}}landed(X,Z,h);warm()};
let trip=0;const fr9=()=>new Promise(r=>{let d=0;const f=()=>{if(!d){d=1;r()}};requestAnimationFrame(f);setTimeout(f,120)});
const travel=async(X,Z,h,name,start)=>{if(trip)return false;trip=1;const v=$('veil'),t=v.querySelector('b'),bar=v.querySelector('u'),old=t?.textContent,im=v.querySelector('img');let pc=0;const show=p=>{pc=Math.max(pc,p);if(bar)bar.style.transform=`scaleX(${pc.toFixed(3)})`};if(im&&!start){const k=LMG.length,c9=name&&WD.city.find(o=>o.fam&&o.n===name);im.src=c9&&window.EARTH?.pic?.[c9.fam[0]]||document.querySelector('#maps [data-l="jungle"] img')?.src||''}
 v.hidden=false;if(t&&name)t.textContent=name;show(.02);HOLD.on=1;try{await fr9();await fr9();leave(X,Z,h);await fr9();
  const c=cityNear(X,Z,1050).sort((a,b)=>Math.hypot(a.x-X,a.z-Z)-Math.hypot(b.x-X,b.z-Z))[0];
  for(let n=0;n<400;n++){const t0=performance.now();while(farJob&&performance.now()-t0<9)farStep(X,Z);if(!n)farStep(X,Z);if(!farJob&&farC)break;show(.02+.1*Math.min(1,(farJob?.r||0)/(FN*2+1)));await fr9()}
  for(let n=0;n<900;n++){const d=stream(11,3);let ok=0;for(const s of slots)if(s.ok)ok++;show(.12+.43*Math.min(1,ok/36));if(d)break;await fr9()}
  const list=cityNear(X,Z,5200).sort((a,b)=>Math.hypot(a.x-X,a.z-Z)-Math.hypot(b.x-X,b.z-Z)).slice(0,2);for(let i=0;i<list.length;i++){const e=kitMake(kitKey(list[i]));show(.6+i*.12);await fr9();if(i&&!c)continue;for(let n=0;n<600&&!kitReady(e);n++){if(n%2)show(.62+i*.12+.08*(n/40));await fr9()}if(list[i]===c||!c)continue}
  await fr9();town(true);show(.86);await fr9();for(let n=0;n<60&&LMG.some(e=>!e.m&&!e.no);n++){show(.86+.05*n/60);await new Promise(r=>setTimeout(r,60))}
  landed(X,Z,h);layHouses();show(.93);await fr9();warmed=S.userData.su;if(R.compileAsync){const L=TF.list().map(c=>c.m.g);for(const g of L)g.visible=true;const p=R.compileAsync(S,cam);for(const g of L)g.visible=false;await Promise.race([p,new Promise(r=>setTimeout(r,4500))])}show(.97);await fr9();for(let n=0;n<2;n++){try{light();FX.render(S,cam)}catch(x){}await fr9()}show(1)}catch(e){console.warn(e);try{placeAt(X,Z,h)}catch(x){}}finally{HOLD.on=0;trip=0;v.hidden=true;if(t)t.textContent=old;if(bar)bar.style.transform='scaleX(0)';last=performance.now()}return true};
"""
s=s[:i]+NEW+s[j:]
i=s.index("const goTo=c=>{");j=s.index("const sky9=()=>",i)
s=s[:i]+"""const goTo=async c=>{const [x,z,h]=spawn(c);opt.wp=[Math.round(x),Math.round(z),+h.toFixed(2)];save();if(await travel(x,z,h,c.n))say(c.n+', '+WD.names[c.c-1],2.5)};
"""+s[j:]
r("const wp=opt.wp&&Number.isFinite(opt.wp[0])?opt.wp:home();placeAt(...wp);","let nm9=null,wp=opt.wp&&Number.isFinite(opt.wp[0])?opt.wp:home();if(JGD.to){const c=findC(JGD.to);JGD.to=null;if(c){nm9=c.n;wp=spawn(c);opt.wp=[Math.round(wp[0]),Math.round(wp[1]),wp[2]];save()}}if(HOLD.live&&!HOLD.sync){leave(...wp);while(!stream(1e9,1));landed(...wp);setTimeout(()=>travel(...wp,nm9,!nm9),0);HOLD.on=1}else placeAt(...wp);")
r("const start=()=>{if(!built||q!==clamp(opt.q|0,0,2))build();","/* a town by name and place */const JGD={to:null},findC=t=>{let b=1e9,c=null;for(const o of WD.city){if(t.n&&o.n!==t.n)continue;const d=Math.hypot(o.x-(t.lon??o.x/1000)*1000,o.z+(t.lat??-o.z/1000)*1000);if(d<b){b=d;c=o}}return c};\nconst start=()=>{if(!built||q!==clamp(opt.q|0,0,2))build();")
r("town1-=dt;if(town1<0){town1=.4;town();","town1-=dt;if(town1<0){town1=.4;town();lmStep();")
r("const stop=()=>{MAP.close();","const stop=()=>{for(const e of LMG.slice())lmDrop(e);BRC=null;MAP.close();")
r(" const p=flags[0].f.geometry.attributes.position;"," if(BRC&&rvT)rvT.offset.set(wT*.018,wT*.009);const p=flags[0].f.geometry.attributes.position;")
r("placeAt,goTo,where,","get imp(){return impG},get waveT(){return waveT()},placeAt,goTo,travel,spawn,findC,JGD,LMG,get bridge(){return BRC},KITS,where,")
# ---- the streets of each Indian region
r("if(n==='India'&&c.x>86000&&c.x<92500&&c.z<-21400&&c.z>-27200)return 'dhaka';const k=K2C[n]||'city';","if(n==='India')return __kit.E1.regOf(c.x/1000,-c.z/1000);if(n==='Nepal'||n==='Bhutan')return 'himalaya';const k=K2C[n]||'city';")
r("for(const [f,o] of KITS)if(o!==kitG){o.g.traverse(a=>{if(a.isInstancedMesh)a.dispose()});KITS.delete(f);break}","for(const [f,o] of KITS)if(o!==kitG){o.g.traverse(a=>{if(a.isInstancedMesh)a.dispose();a.geometry?.dispose()});KITS.delete(f);__kit.E1.drop(f);break}")
s="const FAMOUS="+json.dumps(PL,ensure_ascii=False,separators=(',',':'))+";\n"+s
open('jungle.js','w').write(s);print('opt6 ok',len(s))
