# supercars built from separate parts, class-correct top speeds, and an engine recording of its own for each car
sc_js=r'''
const SCG={};const makeSC=(ki,col)=>{const k=KIT[ki],D=window.SCAR[k.sc],g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';
 const G=SCG[k.sc]??=(()=>{const o={};for(const n of ['paint','glass','metal','matte','gloss','head','tail'])if(D[n])o[n]=bkGeo(D[n]);for(const [n,w] of [['fw','FL'],['rw','RL']]){const q=bkGeo(D[n]||D.wheel);if(D[n])q.translate(-D.w[w][0],-D.w[w][1],-D.w[w][2]);o[n]=[q,q.clone().rotateY(Math.PI)]}return o})();
 const MT=SCG.mt??={metal:mat({vertexColors:true,roughness:.26,metalness:.88,envMapIntensity:1.3,side:T.DoubleSide}),matte:mat({vertexColors:true,roughness:.5,metalness:.12,side:T.DoubleSide}),gloss:new T.MeshPhysicalMaterial({vertexColors:true,roughness:.25,metalness:.2,clearcoat:.9,clearcoatRoughness:.06,envMapIntensity:1.1,side:T.DoubleSide}),wheel:mat({vertexColors:true,roughness:.4,metalness:.45,side:T.DoubleSide})};
 const paint=paintMat(col);paint.side=T.DoubleSide;const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute([],3));const M=(ge,m,sh=1)=>{const q=new T.Mesh(ge,m);q.castShadow=!!sh;b.add(q);return q};
 const body=M(G.paint.clone(),paint);body.userData.keep=1;const cab=M(G.glass.clone(),mat({color:0x0a0f12,roughness:.04,metalness:.2,transparent:true,opacity:.62,envMapIntensity:1.5,side:T.DoubleSide}),0);cab.renderOrder=2;M(G.metal.clone(),MT.metal);M(G.matte.clone(),MT.matte);
 M(G.head.clone(),mat({color:0xe8eef2,roughness:.08,emissive:0xf2f6ff,emissiveIntensity:1.1,side:T.DoubleSide}),0);const tail=mat({color:0x6a0c08,roughness:.2,emissive:0xff1606,emissiveIntensity:.7,side:T.DoubleSide});M(G.tail.clone(),tail,0);
 if(G.gloss)M(G.gloss.clone(),MT.gloss);const ext=b.children.slice(),hood=new T.Mesh(E,paint);hood.visible=false;hood.frustumCulled=false;b.add(hood);if(!k.g){k.g={};flames(k,k.g)}const fl=new T.Mesh(k.g.flame,mFlame);fl.position.z=k.g.fz;fl.visible=false;fl.renderOrder=4;b.add(fl);
 const wh=[];for(const [n,w,fr] of [['rw','RL',false],['fw','FL',true]])for(const s of [1,-1]){const c=D.w[w],h=new T.Group(),q=new T.Mesh(G[n][s>0?0:1],MT.wheel);q.castShadow=true;h.position.set(s*c[0],c[1]+.012,c[2]);h.userData.dy=c[1]-k.WR;h.userData.r=c[3];h.add(q);g.add(h);wh.push([h,q,fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(3.1,5.5),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,0);bl.renderOrder=1;g.add(bl);g.add(b);scene.add(g);
 return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
'''
r("const makeCar=(ki,col,no,lo)=>{if(KIT[ki].bike)return makeBike(ki,col);const m=dress(","const makeCar=(ki,col,no,lo)=>{if(KIT[ki].bike)return makeBike(ki,col);const m=dress(KIT[ki].sc?makeSC(ki,col):")
r("const vTop=k=>{",sc_js+"const vTop=k=>{")
r("extra('BIKE2','bike2-model.js'),","extra('BIKE2','bike2-model.js'),extra('SCAR','super-cars.js'),")
r("if(m.k.real||m.k.pc!=null||m.k.pv||m.k.bike){","if(m.k.real||m.k.pc!=null||m.k.pv||m.k.bike||m.k.sc){")
r("if(window.BIKE2){const i=KIT.length,","""if(window.SCAR)window.__sc=()=>{const add=(o,eng)=>{const D=SCAR[o.sc];if(!D)return;const i=KIT.length;ENG[o.n]=eng;KIT.push({...KIT[0],g:null,pc:null,cat:0,AX:[D.w.RL[2],D.w.FL[2]],WR:D.w.FL[1],TR:D.w.FL[0],BT:[[D.b[0][2],.95,.2,.6,.9,.7],[D.b[1][2],.95,.2,.6,.9,.7]],CT:[[D.b[0][2],D.b[1][1],.8,.6],[D.b[1][2],D.b[1][1],.8,.6]],ex:[[.2,.34,D.b[0][2]+.05],[-.2,.34,D.b[0][2]+.05]],...o});delete KIT[i].pc;delete KIT[i].g;gearing(KIT[i]);PLY[i]=o.ply||[[.42,.24],[.72,.4]];BGY[i]=o.ply?[Math.min(1.1,D.b[1][1]*.72),.55]:[.84,.6]};
  const C=(sc,n,c,tx,st,o,eng)=>add({sc,n,c,t:tx,st,nos:1,snd:1.1,wh:.42,dirt:.5,mu:1,tr:.78,bk:1.04,...o,D:o.P/Math.pow(o.v/3.6,3)},eng);
  C('mid','Trishul V10','Mid-engine supercar','Low, wide and loud. The engine sits behind the seats and pulls hard to 340 km/h.',[94,93,95,70,46],{P:205,v:340,mu:1.08,tr:.84,bk:1.12,nos:.95,snd:1.2},[8700,1000,7,.05,.6,1.04,'v8',1.12]);
  C('rear','Baaz R','Rear-engine sports car','A flat six behind the rear axle. Huge grip out of slow bends.',[88,92,97,66,60],{P:178,v:318,mu:1.1,tr:.92,bk:1.14,ply:[[.44,.26],[.6,.34]]},[9000,950,7,.05,.6,1.03,'ss',1.06]);
  C('muscle','Bahadur 427','Muscle coupe','Seven litres up front, drive at the back, and plenty of smoke.',[82,86,74,78,82],{P:158,v:292,mu:.95,tr:.66,wh:.7,ply:[[.46,.3],[.66,.36]]},[6600,750,6,.16,.25,1.08,'ds8',.92]);
  C('volt','Bijli GT','Electric super saloon','Two motors, no gears and silent launches that push you into the seat.',[90,98,86,72,30],{P:190,v:325,mu:1.02,tr:.94,ply:[[.5,.3],[.74,.42]]},[15000,0,1,0,0,1.04,'ev',.92]);
  C('sport','Vikram S','Sports saloon','Four doors, a twin-turbo six and room for the family.',[85,84,87,66,48],{P:142,v:300,mu:1.02,tr:.8,ply:[[.5,.3],[.76,.42]]},[7200,800,8,.08,.35,1.1,'lo',1.08]);
  C('hatch','Titli R','Hot hatch','Small, light and eager. Best on twisty roads.',[70,74,86,62,44],{P:104,v:262,mu:1,tr:.68,ply:[[.5,.32],[.82,.46]]},[7600,850,6,.12,.42,1.05,'oe',1.16]);
  C('exec','Nawab L','Executive saloon','Quiet, heavy and very quick when you ask.',[74,70,72,58,22],{P:112,v:268,mu:.94,tr:.7,wh:.2,rl:1.2,ply:[[.5,.3],[.8,.46]]},[6400,700,8,.12,.3,1.12,'i6',.84]);
  C('limo','Maharaja V12','Grand limousine','Two and a half tonnes of comfort with twelve cylinders.',[70,62,60,56,14],{P:96,v:255,mu:.9,tr:.66,wh:.12,rl:1.4,mass:1.4,cy:.1,cd:.4,ply:[[.56,.34],[.92,.52]]},[6000,650,8,.14,.22,1.12,'v12',.74]);
  C('off','Sher 4x4','Off-road wagon','Boxy, tall and unstoppable on dirt.',[58,60,58,60,24],{P:82,v:215,mu:.88,tr:.7,wh:.16,rl:1.6,dirt:.85,mass:1.5,cy:.35,cd:.6,ply:[[.66,.42],[.95,.6]]},[6000,700,8,.14,.2,1.1,'ctv',.82]);
  C('lt','Cheetah LT','Long-tail hypercar','Lower, longer and slipperier than anything else here. Made for one thing: top speed.',[100,96,96,72,40],{P:262,v:412,mu:1.12,tr:.88,bk:1.18,snd:1.25,ply:[[.42,.24],[.72,.4]]},[9200,1000,7,.04,.62,1.03,'v12',1.12]);
  C('trk','Baaz R Track','Track sports car','Wide hips, high wing and hardly any trim. Corners flat out.',[90,95,100,68,52],{P:196,v:312,mu:1.2,tr:.96,bk:1.22,ply:[[.44,.26],[.6,.34]]},[9400,1000,7,.04,.62,1.03,'ss',1.14]);
  C('mid2','Trishul S','Mid-engine coupe','The road version of the V10: no wing, softer springs, same noise.',[92,90,90,70,46],{P:188,v:328,mu:1.04,tr:.82,ply:[[.42,.24],[.72,.4]]},[8500,950,7,.06,.58,1.04,'gv8',1.14]);
  C('suv5','Garud X','Performance SUV','Tall, wide and far quicker than it looks.',[76,80,74,64,30],{cat:1,P:128,v:278,mu:.96,tr:.86,wh:.2,rl:1.3,dirt:.78,mass:1.4,cy:.3,cd:.5,ply:[[.6,.36],[.95,.6]]},[6800,700,8,.1,.25,1.08,'bv8',1.02]);
  C('suv7','Parivar 7','Seven-seat SUV','Room for the whole family and their bags.',[60,54,60,56,18],{cat:1,P:74,v:212,mu:.88,tr:.7,wh:.12,rl:1.5,dirt:.75,mass:1.5,cy:.25,cd:.7,ply:[[.6,.36],[.95,.6]]},[5000,700,8,.16,.18,1.08,'i6',.78]);
  C('pick','Bhalu Pickup','Crew-cab pickup','Five seats, a long bed and plenty of pull.',[56,58,52,60,26],{cat:1,P:80,v:205,mu:.86,tr:.7,wh:.2,rl:1.6,dirt:.85,mass:1.6,cy:.35,cd:1,ply:[[.7,.42],[1,.6]]},[5600,650,8,.15,.18,1.08,'ds8',.8]);
  C('retro','Bachcha 600','Classic city car','Small, round and full of charm. Fits through any gap.',[34,30,62,44,16],{cat:1,P:36,v:128,mu:.82,tr:.55,wh:.1,rl:1.5,mass:.7,cd:-.5,ply:[[.5,.32],[.75,.45]]},[5600,900,4,.28,.3,1.02,'sz',1.22]);
  C('sev','Purano 72','Seventies hatchback','Square lights, thin pillars and a light back end.',[48,46,66,48,28],{cat:1,P:58,v:172,mu:.86,tr:.6,wh:.2,rl:1.4,mass:.85,ply:[[.5,.32],[.8,.46]]},[6200,850,5,.22,.35,1.03,'oe',.94])};
if(window.BIKE2){const i=KIT.length,""")
r("PLY[i]=[[.6,-1.0],[.72,.9]];BGY[i]=[.95,.7]}\n","PLY[i]=[[.6,-1.0],[.72,.9]];BGY[i]=[.95,.7]}\n",2)
import re as _re
_k=s.index("ENG['Toofan X1100']=");_e=s.index("BGY[i]=[.95,.7]}\n",_k)+len("BGY[i]=[.95,.7]}\n");s=s[:_e]+"window.__sc?.();\n"+s[_e:]
# each car its own recording
for _n,_f in [('Kestrel GT','gv8'),('Ridge RS','tsu'),('Bison V8','bv8'),('Monarch S','bi6'),('Yak 4x4','sz'),('Comet 68','ctv'),('Aurora One','tsp'),('Toofan X1100','exh')]:
  _m=_re.search(_re.escape("'"+_n+"'")+r"(?:\]=|:)\[[^\]]*?'(v8|v12|i6)'",s);assert _m,_n
  s=s[:_m.start(1)]+_f+s[_m.end(1):]
# hypercars reach the speeds of their class (km/h)
r("KIT.forEach(gearing);KIT0.forEach(gearing);","for(const [n,v] of [['Aurora One',420],['Zephyr X',385],['Kestrel GT',318],['Monarch S',305],['Varuna S6',290]])for(const L of [KIT,KIT0]){const k=L.find(q=>q.n===n);if(k)k.D=k.P/Math.pow(v/3.6,3)}\nKIT.forEach(gearing);KIT0.forEach(gearing);")
