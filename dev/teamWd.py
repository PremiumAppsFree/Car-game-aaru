# the whole world, place by place: famous buildings, the streets of each Indian region, the round Earth
import json as _J
exec(open('lmn.py').read())
RGX=open('rgX.js').read();LMXJ=open('lmX.js').read();GLBJ=open('globeX.js').read();LMSZ=open('lmsz.json').read()
# ---- landmark module next to the small helpers
r("const mat=(o)=>bendy(new T.MeshStandardMaterial(o));","const mat=(o)=>bendy(new T.MeshStandardMaterial(o));\nconst LMS="+LMSZ+",LMN="+_J.dumps({k:list(v) for k,v in LMN.items()},ensure_ascii=False,separators=(",",":"))+";\n@@LMX@@")
# ---- E1: regional kits
r(" const CE={}; // cells in a 2048 sheet: [x,y,w,h]",RGX+" const CE={}; // cells in a 2048 sheet: [x,y,w,h]")
r("const sheet=k=>{R1=k.length*97+11;const D=TXT[k],","const sheet=k=>{const D=TXT[k];R1=k.length*97+11+(D.sd||0);const ")
r("q.fillText(k==='dhaka'?'দোকান ভাড়া':'दुकान नं. '+(3+i),w/2,H*.55)","q.fillText(D.no?D.no+(3+i):k==='dhaka'?'দোকান ভাড়া':'दुकान नं. '+(3+i),w/2,H*.55)")
r("q.fillText(k==='dhaka'?'পাখি':'शुभ',w/2,h/2+14)","q.fillText(D.art||(k==='dhaka'?'পাখি':'शुभ'),w/2,h/2+14)")
r("both(CE['b'+i],(q,w,h)=>{const E=q===e;if(!E){q.fillStyle='#efe9dd';","both(CE['b'+i],(q,w,h)=>{const E=q===e;if(D.st){UP(q,w,h,E,i,D.st,dirt);return}if(!E){q.fillStyle='#efe9dd';")
r("  return {Q,B,get n(){return ix.length/3},geo(){","""  const Tr=(a,b2,c2,cell,col=W1)=>{const b=p.length/3,q=CE[cell]||cell,u1=[b2[0]-a[0],b2[1]-a[1],b2[2]-a[2]],v1=[c2[0]-a[0],c2[1]-a[1],c2[2]-a[2]];for(const f of [1,-1]){const b3=b+(f>0?0:3);let x=u1[1]*v1[2]-u1[2]*v1[1],y=u1[2]*v1[0]-u1[0]*v1[2],z=u1[0]*v1[1]-u1[1]*v1[0];const l=(Math.hypot(x,y,z)||1)*f;for(const e of [a,b2,c2]){p.push(...e);n.push(x/l,y/l,z/l);c.push(...col)}const X0=(q[0]+2)/2048,X1=(q[0]+q[2]-2)/2048,Y0=1-(q[1]+q[3]-2)/2048,Y1=1-(q[1]+2)/2048;u.push(X0,Y0,X1,Y0,(X0+X1)/2,Y1);f>0?ix.push(b3,b3+1,b3+2):ix.push(b3,b3+2,b3+1)}};
  return {Q,B,T:Tr,get n(){return ix.length/3},geo(){""")
r("let lastS=0,lastN=0;const block=(G,D,k,s,X,z0,w,fl,pools)=>{","let lastS=0,lastN=0;const block=(G,D,k,s,X,z0,w,fl,pools,XT)=>{")
r("  G.B(Math.min(s*X,s*(X+d)),H,z0,Math.max(s*X,s*(X+d)),H+.75,z0+w,'plain',wc,'plain','b');return H+.75};","  if(D.rf&&XT)return roofs(G,D,s,X,z0,w,H,d,wc,XT);G.B(Math.min(s*X,s*(X+d)),H,z0,Math.max(s*X,s*(X+d)),H+.75,z0+w,'plain',wc,'plain','b');return H+.75};")
r("fl=dh?3+Math.floor(r()**1.3*5):2+Math.floor(r()**1.5*4)","fl=dh?3+Math.floor(r()**1.3*5):D.fl?D.fl[0]+Math.floor(r()**1.4*(D.fl[1]-D.fl[0]+1)):2+Math.floor(r()**1.5*4)")
# the street: room for a famous building or a bridge, sea side by region
r("fr=[],dh=k==='dhaka';R1=i*7919+k.length*313+5;","fr=[],XT=[],dh=k==='dhaka',LD=kitOnly?null:D.lm?.[i]||null,LB=LD&&LMS[LD.k]?.[0],gw=LD?LD.br?95:(LB[3]-LB[0])/2+5:0,gx=LD&&!LD.br&&!(D.sea===i&&LD.s<0)&&!(k==='mumbai')?50:0,g0=300-gw-gx,g1=300+gw+(gx?6:0),gp=s=>LD&&(LD.br||s===LD.s),ing=(x,z,e=0)=>LD&&z>g0-e&&z<g1+e&&gp(x>0?1:-1);R1=i*7919+k.length*313+5+(D.sd||0);")
r("  const sea=!dh&&i===1,fly=dh&&i===1,X=dh?13.4:14;","  const sea=D.sea===undefined?k==='mumbai'&&i===1:D.sea===i,fly=dh&&i===1,X=dh?13.4:14;")
r("while(z<CH-6){let w=Math.min(CH-z,ri(8,17));if(CH-z-w<7)w=CH-z;const lane=","while(z<CH-6){let w=Math.min(CH-z,ri(8,17));if(CH-z-w<7)w=CH-z;if(gp(s)&&z<g1&&z+w>g0-7){if(z<g0-7)w=g0-z;else{z=g1;continue}}const lane=")
r("const h=block(G,D,k,s,X1,z,w-(r()<.3?.5:0),fl,pools);if(r()<.75)","const h=block(G,D,k,s,X1,z,w-(r()<.3?.5:0),fl,pools,XT);if(r()<(D.rf==='tile'||D.rf==='tin'?0:.75))")
r("return {x:s*ri(46,120),z:j*15+r()*8,sx:ri(12,20),sz:ri(12,18),sy:dh?ri(16,38):ri(14,70),s:1}}).filter(Boolean));","return {x:s*ri(46,120),z:j*15+r()*8,sx:ri(12,20),sz:ri(12,18),sy:dh?ri(16,38):D.sky?ri(...D.sky):ri(14,70),s:1}}).filter(a=>a&&!(LD&&(LD.br?Math.abs(a.z-300)<122:gp(a.x>0?1:-1)&&Math.abs(a.z-300)<gw+14&&Math.abs(a.x)<30+LB[5]-LB[2]))));")
r("    if(!pr&&n%4===1&&!fz){tr.push({","    if(!pr&&n%4===1&&!fz&&D.palm&&r()<.6){pal.push({x:s*(11+r()*.4),y:.1,z,r:r()*6,s:1+r()*.35});z+=5}\n    else if(!pr&&n%4===1&&!fz){tr.push({")
r("  if(sea){ // promenade:","  if(D.bare)tr.length=0;if(D.au0)au.length=0;if(LD){const cut=(l,e=0)=>{for(let j=l.length;j--;)if(ing(l[j].x,l[j].z,e))l.splice(j,1)};cut(tr,3);for(const l of [st,ca,au,rk,sc])cut(l,2);if(sea&&LD.s<0)cut(pal,6);if(LD.br){cut(pe);cut(pal);cut(pools);cut(po);/* open water on both sides of the bridge */const wm=P.riv??=mat({color:0x46523f,normalMap:JG.waveT,normalScale:new T.Vector2(.4,.4),roughness:.15,envMapIntensity:.9});for(const s of [1,-1]){const w=new T.PlaneGeometry(430,184,12,12);w.rotateX(-Math.PI/2);{const u=w.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*17,u.getY(i)*7.3)}const q=flat(o,w,wm,0);q.position.set(s*(9.8+215),-.02+.05,300);q.userData.noMir=1;for(const e of [1,-1])for(let x=15.4;x<150;x+=27)for(let j=0;j<5;j++)G.B(Math.min(s*x,s*(x+27)),.02,300+e*(92+j*1.1)-.56,Math.max(s*x,s*(x+27)),.14+j*.17,300+e*(92+j*1.1)+.56,'plain',[.62-.03*j,.55-.03*j,.45-.02*j],'plain','b')}}else if(!(sea&&LD.s<0)){const s=LD.s,D1=17+LB[5]-LB[2]+6;/* an open garden in front of it, so that it is seen from far down the road */for(let x=19,n=Math.floor((D1-22)/15),a=0;a<n;a++,x+=15){for(const [z0,z1] of [[g0+3,g0+gx/2-1],[g0+gx/2+2,g0+gx-3]]){G.B(Math.min(s*x,s*(x+12.5)),.01,z0,Math.max(s*x,s*(x+12.5)),.16,z1,'plain',[.72,.68,.6],'plain','b');G.Q(s>0?[x+12.1,.19,z0+.4]:[-x-.4,.19,z0+.4],[-11.7,0,0],[0,0,z1-z0-.8],'plain',[.2,.34,.12])}}for(let a=0;a<3;a++)(D.palm?pal:tr).push({x:s*(D1-4-a*2),y:.1,z:g0+6+a*17,r:a*2,s:1.1+a*.1});for(let z=g0;z<g1-1;z+=(g1-g0)/6)G.Q(s>0?[D1,.012,z]:[-13,.012,z],[-(D1-13),0,0],[0,0,(g1-g0)/6],'plain',[.8,.74,.64])}else G.B(-17-(LB[5]-LB[2])-2,-2.4,g0+3,-16.9,.17,g1-3,'plain',[.7,.62,.52],'plain','b');lmPut(o,LD,i)}\n  if(sea){ // promenade:")
r("  if(!sea)for(const s of [1,-1])for(let z=0;z<CH;z+=30)G.Q(","  if(!sea)for(const s of [1,-1])for(let z=0;z<CH;z+=30)if(!(LD?.br&&z>=210&&z<390))G.Q(")
r("  o.add(inst(tank(),mV,tk));o.add(inst(poleG(),mV,po));","  if(XT.length)o.add(inst(chhG(),mV,XT));if(tk.length)o.add(inst(tank(),mV,tk));o.add(inst(poleG(),mV,po));")
r(" const street=(k,i)=>{const D=TXT[k],"," let kitOnly=false;/* a famous building beside the road, its front to the road; it comes as soon as its file is here */\n const lmPut=(o,L,i)=>{const b=LMS[L.k][0],g=new T.Group(),x=L.br?0:L.s*((L.x||17)+b[5]);g.position.set(x,L.br?0:.015,300);g.rotation.y=L.br?0:-L.s*Math.PI/2;o.add(g);g.userData.lmk=L.k;LMX.get(L.k).then(q=>{const m=LMX.mesh(q,!opt.q);g.add(m);LMX.hold(L.k,1);g.userData.held=1}).catch(()=>{})};\n const street=(k,i)=>{const D=TXT[k],")
r(" return {street,ms,MS,kerbs,CE,maker,"," const drop=k=>{const m=MS[k];if(!m)return;for(const t of [m.map,m.emissiveMap,m.normalMap])t?.dispose();m.dispose();delete MS[k]};\n return {street,ms,MS,kerbs,CE,maker,regOf,TXT,drop,lmPut,set kit(v){kitOnly=v},")
r("const parked=(o,l,k)=>{const v=l.length&&vehKind('auto-rickshaw');if(!v)return;const m=k==='mumbai'?","const parked=(o,l,k)=>{const v=l.length&&vehKind('auto-rickshaw');if(!v)return;const m=k==='mumbai'||TXT[k].sd&&!['delhi','agra','amritsar','jaipur','varanasi','kolkata'].includes(k)?")
r("if(mAutoY||n==='mumbai')for(const c of fleet)","const aY=n==='mumbai'||TH3[n].aY;if(mAutoY||aY)for(const c of fleet)")
r("const th=TH3[n],nt=t.stars?1:0;kerbs(th.kerb);","const th=TH3[n],nt=t.stars?1:0;LMX.night(nt?(opt.dusk&&!opt.night?.35:.55):0);kerbs(th.kerb);")
r("...(['coast','mumbai'].includes(opt.loc)?['fish-kit']:[])","...(['coast','mumbai'].includes(opt.loc)||HW.E1.TXT[opt.loc]?.sea!==undefined?['fish-kit']:[])")
r("m.material=n==='mumbai'?autoMat(m.userData.m0):m.userData.m0}","m.material=aY?autoMat(m.userData.m0):m.userData.m0}")
# ---- the new maps
r("BUILD.dhaka=i=>E1.street('dhaka',i||0);","""BUILD.dhaka=i=>E1.street('dhaka',i||0);
/* more towns and lands of India, each with the building it is known for. Left: east of the road is +1 */
{const X=E1.TXT,M=TH3.mumbai,N=(k,t,lm,o={})=>{X[k].lm=lm;if(o.sea!==undefined)X[k].sea=o.sea;if(o.sky)X[k].sky=o.sky;if(o.fl)X[k].fl=o.fl;if(o.bare)X[k].bare=1;if(o.au===0)X[k].au0=1;TH3[k]={...M,sea:o.sea===undefined?0:1,mix:{0:3,1:5,2:2.4,3:1,4:1.4,5:2.4,6:o.au??5},...t};BUILD[k]=i=>E1.street(k,i||0)};
X.mumbai.lm={1:{k:'gateway',s:-1}};X.dhaka.lm={2:{k:'ahsan',s:1}};
N('kolkata',{top:'#6f95ac',hor:'#dcd6c6',fog:'#c9c4b4',f:[90,600],signs:[['Victoria Memorial','ভিক্টোরিয়া · 1 km'],['Howrah Bridge','হাওড়া ব্রিজ · 1 km'],['Park Street','Keep left']]},{0:{k:'victoria',s:1},1:{k:'howrah',br:1}},{sky:[12,44]});
N('delhi',{top:'#5f8fbd',hor:'#e2d6c0',fog:'#d0c4ae',f:[100,680],signs:[['India Gate','इंडिया गेट · 1 km'],['Red Fort','लाल क़िला · 1 km'],['Qutub Minar','क़ुतुब मीनार · 1 km']]},{0:{k:'indiagate',s:1},1:{k:'redfort',s:-1},2:{k:'qutub',s:1}},{sky:[12,40]});
N('agra',{top:'#5b90c4',hor:'#ecdcc4',fog:'#dccdb4',f:[110,760],sunC:'#ffe2b8',signs:[['Agra','आगरा · 6 km'],['Taj Mahal','ताज महल · 1 km'],['Yamuna Road','Keep left']]},{1:{k:'taj',s:1}},{sky:[9,20]});
N('jaipur',{top:'#4b8bcb',hor:'#f0d9c0',fog:'#e2c8ae',f:[110,760],sunC:'#ffe0b4',ground:[.72,.5,.38],signs:[['Pink City','गुलाबी नगर · 2 km'],['Hawa Mahal','हवा महल · 1 km'],['Johari Bazaar','Keep left']]},{1:{k:'hawa',s:1}},{fl:[2,3],sky:[9,20]});
N('varanasi',{top:'#7fa2bb',hor:'#f0d8b4',fog:'#dccaac',f:[90,620],sunC:'#ffdca6',signs:[['Kashi','काशी · 2 km'],['The Ghats','घाट · 1 km'],['Godowlia','Keep left']]},{1:{k:'ghats',s:-1}},{fl:[2,4],sky:[9,22],au:7});
N('amritsar',{top:'#5a93c8',hor:'#e6dcc8',fog:'#d6ccb8',f:[110,740],signs:[['Amritsar','ਅੰਮ੍ਰਿਤਸਰ · 3 km'],['Golden Temple','ਹਰਿਮੰਦਰ ਸਾਹਿਬ · 1 km'],['Hall Bazaar','Keep left']]},{1:{k:'golden',s:1}},{sky:[9,24]});
N('hyderabad',{top:'#5b93c6',hor:'#e6dac4',fog:'#d4c8b2',f:[110,740],aY:1,signs:[['Hyderabad','హైదరాబాద్ · 3 km'],['Charminar','చార్మినార్ · 1 km'],['Laad Bazaar','Keep left']]},{1:{k:'charminar',s:1}},{sky:[12,54]});
N('chennai',{top:'#4f92cc',hor:'#e2e0d2',fog:'#cfd2c8',f:[110,760],aY:1,signs:[['Chennai','சென்னை · 3 km'],['Kapaleeshwarar Temple','கோபுரம் · 1 km'],['Marina Beach','கடற்கரை · 1 km']]},{1:{k:'gopuram',s:1}},{sea:2,sky:[12,46]});
N('bengaluru',{top:'#5796cf',hor:'#dfe4dc',fog:'#ccd4cc',f:[120,800],aY:1,ground:[.4,.48,.3],signs:[['Bengaluru','ಬೆಂಗಳೂರು · 3 km'],['Vidhana Soudha','ವಿಧಾನ ಸೌಧ · 1 km'],['MG Road','Keep left']]},{1:{k:'soudha',s:1}},{sky:[20,74]});
N('puri',{top:'#4a94cc',hor:'#e6e0cc',fog:'#d2cebc',f:[110,760],aY:1,signs:[['Puri','ପୁରୀ · 2 km'],['Jagannath Temple','ଶ୍ରୀମନ୍ଦିର · 1 km'],['Golden Beach','ସମୁଦ୍ର କୂଳ · 1 km']]},{1:{k:'kalinga',s:1}},{fl:[1,3],sea:2,sky:[9,20],au:7});
X.darjeeling={...X.himalaya,sd:601};X.ladakh={...X.himalaya,sd:602,rf:undefined,wall:['#dcdad2','#cfc6b4','#e2ddd0','#c9b898','#d6c8b4']};X.srinagar={...X.himalaya,sd:603,rf:'tin',wall:['#b66a55','#c8a06c','#d8c7a2','#9a7a5c','#c9d2cf']};X.udaipur={...X.jaipur,sd:604,wall:['#e9e4d8','#ded6c6','#e6dcc2','#d9cdb4','#efe9dc']};X.lucknow={...X.delhi,sd:605,wall:['#d8cba6','#cdb98c','#e0d5b8','#bfa97c','#d4c6a0','#c99a7a'],st:'raj'};
N('kochi',{top:'#4f8fb8',hor:'#d5dfd2',fog:'#c2cec0',f:[100,680],aY:1,ground:[.34,.48,.24],signs:[['Kochi','കൊച്ചി · 2 km'],['Fishing Nets','ചീനവല · 1 km'],['Spice Market','Keep left']]},{1:{k:'kochi',s:-1}},{fl:[1,2],sea:1,sky:[8,18]});
N('goa',{top:'#3f8fd0',hor:'#dfe8e0',fog:'#cbd9d4',f:[120,800],aY:1,signs:[['Panaji','पणजी · 2 km'],['Old Church','1 km'],['Beach Road','Keep left']]},{1:{k:'goa',s:1}},{fl:[1,2],sea:2,sky:[8,18]});
N('darjeeling',{top:'#6f9cc0',hor:'#dfe6e6',fog:'#cdd6d6',f:[80,560],flat:0,hill:'#5f7f6a',ground:[.3,.46,.22],sunC:'#fff0dc',signs:[['Darjeeling','दार्जिलिङ · 2 km'],['Toy Train','Batasia · 1 km'],['Tea Garden','Keep left']]},{1:{k:'toytrain',s:1}},{fl:[1,3],sky:[8,16],au:0});
N('ladakh',{top:'#2f6fb8',hor:'#dfe3e6',fog:'#cfd2d2',f:[140,900],flat:0,hill:'#9c8468',ground:[.72,.6,.46],sunC:'#fff2e0',si:3.7,signs:[['Leh','ལེ · लेह · 2 km'],['Monastery','Gompa · 1 km'],['Mountain Pass','Keep left']]},{1:{k:'gompa',s:1}},{fl:[1,2],bare:1,sky:[7,13],au:0});
N('srinagar',{top:'#5f97c4',hor:'#dfe7e8',fog:'#cdd8da',f:[110,760],flat:0,hill:'#7d93a0',ground:[.34,.5,.24],signs:[['Srinagar','श्रीनगर · 2 km'],['Dal Lake','Shikara · 1 km'],['Boulevard Road','Keep left']]},{1:{k:'dal',s:-1}},{fl:[2,3],sky:[8,16],au:3});
N('udaipur',{top:'#4b8fc8',hor:'#ecdfc8',fog:'#dacdb6',f:[110,760],flat:0,hill:'#a08f72',signs:[['City of Lakes','उदयपुर · 2 km'],['Lake Palace','लेक पैलेस · 1 km'],['Old Town','Keep left']]},{1:{k:'lakepalace',s:-1}},{fl:[2,4],sky:[9,20]});
N('jaisalmer',{top:'#3f86c8',hor:'#f0dcb4',fog:'#e2caa0',f:[130,860],sunC:'#ffe2ac',ground:[1.15,.88,.56],signs:[['Golden City','जैसलमेर · 2 km'],['Golden Fort','सोनार क़िला · 1 km'],['Sand Dunes','Keep left']]},{1:{k:'fort',s:1}},{fl:[1,3],bare:1,sky:[7,13],au:3});
N('lucknow',{top:'#6294bf',hor:'#e6dac2',fog:'#d6c9b0',f:[100,700],signs:[['Lucknow','लखनऊ · 3 km'],['Rumi Gate','रूमी दरवाज़ा · 1 km'],['Hazratganj','Keep left']]},{1:{k:'rumi',s:1}},{sky:[11,40]});
for(const k in X)if(!TH3[k]){TH3[k]={...M,sea:0};BUILD[k]??=i=>E1.street(k,i||0)}}
""")
r("build:k=>{seed=k.length*991+3;return BUILD[k](0)}","build:k=>{seed=k.length*991+3;E1.kit=true;try{return BUILD[k](0)}finally{E1.kit=false}}")
# ---- only a few maps stay in memory at the same time
r("if(!cache[n]){seed=n.length*991+3;cache[n]=","trimC(n);if(!cache[n]){seed=n.length*991+3;cache[n]=")
r("cache[n][ek]=pm.fromScene(q,0,1,4000).texture}","const rt=pm.fromScene(q,0,1,4000);(cache[n].rt??=[]).push(rt);cache[n][ek]=rt.texture}")
r("const cache={};let chunks=[],loc='';","""const cache={};let chunks=[],loc='';const cacheL=[],trimC=n=>{const i=cacheL.indexOf(n);if(i>=0)cacheL.splice(i,1);cacheL.push(n);while(cacheL.length>(MEM<3?1:MEM<6?2:4)){const k=cacheL.shift(),L=cache[k];if(!L)continue;delete cache[k];for(const g of L){WG.remove(g);g.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.userData.held)LMX.hold(o.userData.lmk,-1);else if(o.geometry&&!o.userData.lm)o.geometry.dispose()})}for(const t of L.rt||[])t.dispose();E1.drop(k)}};""")
s=s.replace("@@LMX@@",LMXJ+"\n"+GLBJ)
r("window.game={dmgTest","window.game={LMX,GLB,LMS,dmgTest")

r('<div id="veil" hidden><img alt=""><b>Loading</b><i></i></div>','<div id="veil" hidden><img alt=""><b>Loading</b><i></i><u></u></div>')
r("animation:vl 1.1s linear infinite}","overflow:hidden;background:#fff3}#veil i::after{content:'';position:absolute;inset:0;width:40%;background:#fff;border-radius:inherit;animation:vl2 1.1s linear infinite;will-change:transform}@keyframes vl2{from{transform:translateX(-110%)}to{transform:translateX(260%)}}#veil u{position:relative;width:calc(var(--w)*180);height:calc(var(--w)*4);margin-top:calc(var(--w)*7);border-radius:calc(var(--w)*2);background:var(--hot);transform:scaleX(0);transform-origin:0 50%}")
# ---- the globe and its way in
GLU=open('globeU.js').read()
r("const loop=t=>{if(!run){HOLD.live=0;return}requestAnimationFrame(loop);HOLD.live=1;","let GLOBE=null;const loop=t=>{if(!run){HOLD.live=0;return}requestAnimationFrame(loop);HOLD.live=1;if(GLOBE?.on){GLOBE.frame(t);last=t;return}")
r("const homeMap=()=>","@@GLOBE@@\nconst homeMap=()=>")
s=s.replace("@@GLOBE@@",GLU.replace("const GLOBE=(()=>{","GLOBE=(()=>{",1))
r("e.stopPropagation();e.preventDefault();MAP.open()})","e.stopPropagation();e.preventDefault();GLOBE.open()})")
r('''<path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div><div class="wmc" hidden>''','''<path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button><button type="button" class="wm3">3D</button></div><div class="wmc" hidden>''')
r("el.querySelector('.wmx').onclick=close;","el.querySelector('.wmx').onclick=close;el.querySelector('.wm3').onclick=()=>{close();GLOBE.open()};")
r(".wmt svg,.wmz svg{",".wmz .wm3{font-size:16px;font-weight:700}.wmt svg,.wmz svg{")
r("window.game={LMX,GLB,LMS,","window.game={LMX,GLB,LMS,get GLOBE(){return GLOBE},HOLD,")
# ---- the page of maps: the Earth first, then India, the other countries, the open country, the tracks
import base64 as _b,io as _io,re as _re,os as _os
from PIL import Image as _I
NEW=[('kolkata','Kolkata','कोलकाता','কলকাতা'),('delhi','Delhi','दिल्ली','দিল্লি'),('agra','Agra','आगरा','আগ্রা'),('jaipur','Jaipur','जयपुर','জয়পুর'),('varanasi','Varanasi','वाराणसी','বারাণসী'),('amritsar','Amritsar','अमृतसर','অমৃতসর'),('hyderabad','Hyderabad','हैदराबाद','হায়দরাবাদ'),('chennai','Chennai','चेन्नई','চেন্নাই'),('bengaluru','Bengaluru','बेंगलुरु','বেঙ্গালুরু'),('puri','Puri','पुरी','পুরী'),('kochi','Kochi','कोच्चि','কোচি'),('goa','Goa','गोवा','গোয়া'),('darjeeling','Darjeeling','दार्जिलिंग','দার্জিলিং'),('ladakh','Ladakh','लद्दाख','লাদাখ'),('srinagar','Srinagar','श्रीनगर','শ্রীনগর'),('udaipur','Udaipur','उदयपुर','উদয়পুর'),('jaisalmer','Jaisalmer','जैसलमेर','জয়সলমের'),('lucknow','Lucknow','लखनऊ','লখনউ')]
def _th(k):
    f=f'thumbs/{k}.webp'
    if not _os.path.exists(f): return ''
    return 'data:image/webp;base64,'+_b.b64encode(open(f,'rb').read()).decode()
i=s.index('<div id="maps">');j=s.index('</div></div>',i);old=s[i+len('<div id="maps">'):j]
B={m.group(1):m.group(0) for m in _re.finditer(r'<button type="button" data-l="(\w+)">.*?</button>',old,_re.S)}
assert len(B)==17,len(B)
for k,n,_,_2 in NEW:B[k]=f'<button type="button" data-l="{k}"><img alt="" loading="lazy" src="{_th(k)}"><b>{n}</b></button>'
B['world']=f'<button type="button" data-l="world"><img alt="" src="{_th("world")}"><b>World map</b></button>'
GR=[(None,['world','jungle']),('India',['kolkata','mumbai']+[a[0] for a in NEW if a[0]!='kolkata']),('Countries',['dhaka','dubai','london','newyork','cairo','kyoto','provence']),('Nature',['coast','village','city','desert','volcano','snow']),('Tracks',['circuit','arena'])]
assert sorted(sum((b for a,b in GR),[]))==sorted(B)
s=s[:i]+'<div id="maps">'+''.join((f'<h3>{a}</h3>' if a else '')+''.join(B[k] for k in b) for a,b in GR)+s[j:]
r("#maps b{position:absolute;","#maps h3{grid-column:1/-1;margin:calc(var(--w)*8) 0 calc(var(--w)*-4);font-size:calc(var(--w)*16);font-weight:700;color:var(--soft)}#maps b{position:absolute;")
r("$('maps').onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=b.dataset.l;","$('maps').onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=b.dataset.l;if(l==='world'){audio();GLOBE.open();return}")
r('<button data-v="mumbai">Mumbai</button>','<button data-v="mumbai">Mumbai</button>'+''.join(f'<button data-v="{a[0]}">{a[1]}</button>' for a in NEW))
exec(open('lmt.py').read())
r("const E={\n","const E={\n"+''.join(f'{_J.dumps(k,ensure_ascii=False)}:["{h}","{b}"],' for k,(h,b) in LMT.items() if f'"{k}":[' not in s)+''.join(f'"{n}":["{h}","{b}"],' for _,n,h,b in NEW)+'"World map":["दुनिया का नक्शा","পৃথিবীর ম্যাপ"],"Countries":["देश","দেশ"],"Nature":["प्रकृति","প্রকৃতি"],"Tracks":["ट्रैक","ট্র্যাক"],"Distance":["दूरी","দূরত্ব"],"World":["दुनिया","পৃথিবী"],"India":["भारत","ভারত"],"Yes":["हाँ","হ্যাঁ"],"Close":["बंद करें","বন্ধ করো"],\n')

r('const SIZE={"world-kit":440,','const SIZE={"earth":1310,"world-kit":373,')
