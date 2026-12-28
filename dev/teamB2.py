# ===== TEAM B2: houses for snow, village (lake) and coast; conifers; mountains; smoke; verge scatter =====
# The house kit is global so the circuit coast can use it too.
r("const mV=mat({vertexColors:true,roughness:.9});","const mV=mat({vertexColors:true,roughness:.9});\n"+open('housesB2.js').read(),1)

# --- circuit coast: hillside houses from the kit instead of boxes with a pyramid on top
r("const hm=mat({map:tWin,roughness:.9}),hg=box(8,8,9);many(hg,hm,Hs);const rf=new T.ConeGeometry(6.9,2.6,4);rf.rotateY(Math.PI/4);Object.assign(veg,{houseG:hg,houseM:hm,roofG:rf,roofM:mat({roughness:.85})});many(rf,veg.roofM,Rf.map(a=>({...a,y:a.y+1.1})))",
  "{const g=new T.Group(),by=[[],[],[],[],[]];Hs.forEach((a,i)=>by[i%5].push({x:a.x,y:a.y-2.2,z:a.z,r:a.r}));by.forEach((l,v)=>HB2.place(g,'villa',v,l));scene.add(g)}",1)

# --- particles: more of them, bent with the road, soft cloudy edges lit from above
r("const puff=(()=>{const M=260,","const puff=(()=>{const M=900,",1)
r("g.setAttribute('z',new T.BufferAttribute(z,1));\n const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{H:{value:800},hdr},vertexShader:'attribute vec4 q;attribute float z;varying vec4 c;uniform float H;void main(){c=q;vec4 m=modelViewMatrix*vec4(position,1.);",
  "g.setAttribute('z',new T.BufferAttribute(z,1));g.setAttribute('sd',new T.BufferAttribute(Float32Array.from({length:M},()=>Math.random()*6.28),1));\n const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{H:{value:800},hdr,bend},vertexShader:'attribute vec4 q;attribute float z;attribute float sd;varying vec4 c;varying float vs;uniform float H;uniform vec2 bend;void main(){c=q;vs=sd;vec4 m=modelViewMatrix*vec4(position,1.);{float bz=max(0.,-m.z-4.);m.xy+=bend*bz*bz;}",1)
r("fragmentShader:'varying vec4 c;uniform float hdr;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(mix(c.rgb,pow(c.rgb,vec3(2.2))*(1.+step(.99,c.r)*5.),hdr),c.a*(1.-smoothstep(.1,1.,r)));}'",
  "fragmentShader:'varying vec4 c;varying float vs;uniform float hdr;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.,sp=step(.99,c.r);float cs=cos(vs),sn=sin(vs);vec2 q=mat2(cs,-sn,sn,cs)*p*3.2+vs;float n=vn(q)*.6+vn(q*2.3+3.)*.4;float a=(1.-smoothstep(.1,1.,r))*mix(.45+.75*n,1.,sp)*(1.-smoothstep(.55,1.,r+(1.-n)*.35*(1.-sp)));vec3 col=c.rgb*mix(.78+.34*(1.-gl_PointCoord.y)+.12*n,1.,sp);gl_FragColor=vec4(mix(col,pow(col,vec3(2.2))*(1.+sp*5.),hdr),c.a*a);}'",1)
# damaged engine: bigger, longer-lived steam and smoke
r("const smoke=(c,w,v,dt)=>{const f=c.dm?c.dm.front:0;if(f<55||rnd()>dt*(f>85?26:12))return;const k=f>85?.17:.75;puff.add(w.x+rnd()*.6-.3,w.y,w.z+rnd()*.4-.2,v.x*.55,1.300,v.z*.55,.4,1.500,[k,k,k],f>85?.5:.3)};",
  "const smoke=(c,w,v,dt)=>{const f=c.dm?c.dm.front:0;if(f<55||Math.random()>dt*(f>85?34:18))return;const k=f>85?.16+Math.random()*.08:.82+Math.random()*.1;puff.add(w.x+Math.random()*.6-.3,w.y,w.z+Math.random()*.4-.2,v.x*.6+(Math.random()-.5)*.6,1.1+Math.random()*.7,v.z*.6,.55+Math.random()*.25,f>85?2.6:1.8,[k,k,k*1.02],f>85?.5:.32)};",1)

# --- highway: mountains for the snow road, chimney smoke, tyre smoke and exhaust puffs
r("const hillM=new T.MeshBasicMaterial({side:T.DoubleSide,fog:false}),hills=new T.Mesh(hillG,hillM);hills.frustumCulled=false;S.add(hills);",
  "const hillM=new T.MeshBasicMaterial({side:T.DoubleSide,fog:false}),hills=new T.Mesh(hillG,hillM);hills.frustumCulled=false;S.add(hills);const alps=HB2.alps();S.add(alps);",1)
r("hills.position.set(cam.position.x,0,cam.position.z);","hills.position.set(cam.position.x,0,cam.position.z);alps.position.copy(hills.position);alps.rotation.y=head;",1)
r("cl.night(t.stars?1:.25);","cl.night(t.stars?1:.25);hills.visible=n!=='snow';alps.visible=n==='snow';alps.userData.m.color.set(t.stars?0x27304a:0xffffff);HB2.night(!!t.stars);",1)
r("1-Math.exp(-12*d));sound(d);","1-Math.exp(-12*d));if(d)B2smoke(d);sound(d);",1)
r("const BUILD={",r'''// chimney smoke from the houses near you, tyre smoke and a puff of exhaust on each upshift
let b2t=0,b2g=2;const B2smoke=d=>{b2t+=d;if(b2t<.1)return;const k=b2t;b2t=0;const M2=Math.random,sn=opt.loc==='snow',wx=sn?.55:.35;
 for(const c of chunks){const L=c.userData.chim;if(!L)continue;const cz=c.position.z;for(const [x,y,z] of L){const wz=cz+z;if(wz<me.s-30||wz>me.s+190||M2()>k*2.6)continue;puff.add(x+(M2()-.5)*.2,y,wz+(M2()-.5)*.2,wx+(M2()-.5)*.35,.7+M2()*.35,(M2()-.5)*.35,1+M2()*.6,7,opt.night?[.2,.21,.25]:[.84,.85,.88],.2)}}
 const t2=Math.max(0,tyre-(opt.loc==="snow"?.7:.6))*(opt.loc==="snow"?.6:1);if(me.v>2&&t2>0&&!run.dead){const n=Math.min(8,Math.round(k*80*t2+M2()));for(let i=0;i<n;i++){const s2=M2()<.5?1:-1,w=opt.wet?.35:1;puff.add(-me.u+s2*.8+(M2()-.5)*.3,.25,me.s-1.35+(M2()-.5)*.6,(M2()-.5)*1.2,.45+M2()*.5,me.v*.22,.8+M2()*.5,2.3+M2()*1.2,sn?[.95,.96,.98]:[.86,.86,.86],Math.min(.5,.36*t2*2.2)*w)}}
 if(!me.k.ev&&me.gear>b2g&&me.v>3)for(let i=0;i<4;i++)puff.add(-me.u+.45+(M2()-.5)*.15,.33,me.s-2.35,(M2()-.5)*.5,.35,me.v*.55,.32+M2()*.15,.8,[.32,.32,.33],.28);b2g=me.gear};
const BUILD={''',1)

# --- the coast road lowers its ground for the sea; the village road now has a lake on that side
r("const shore=on=>{const p=right.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=-p.getX(i);p.setY(i,on&&x>60?-9:on&&x>9.500?-.03-(x-9)*.02:right.userData.y0[i])}p.needsUpdate=true;right.geometry.computeVertexNormals()};",
  "const shore=on=>{const p=right.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=-p.getX(i);p.setY(i,on===2?(x>47?-2.4:x>37?-.02-(x-37)*.12:right.userData.y0[i]):on&&x>60?-9:on&&x>9.500?-.03-(x-9)*.02:right.userData.y0[i])}p.needsUpdate=true;right.geometry.computeVertexNormals()};",1)
r("shore(opt.loc==='coast')","shore(opt.loc==='coast'?1:opt.loc==='village'?2:0)",1)

# --- new scenery builders
a=s.index(' village(){',s.index('const BUILD={'));b=s.index(' snow(){',a);c=s.index(' coast(){',b)
old_v=s[a:b];old_s=s[b:c]
assert 'const hut=join' in old_v and 'const cb=join' in old_s
new_v=r''' village(){const g=new T.Group(),pd=new T.PlaneGeometry(1,1);pd.rotateX(-Math.PI/2);const f=[],w=[],chim=[];
  // paddy fields stay on the far side; the near side (towards the sea side of the map) is a lake shore
  for(let z=0;z<CH;z+=30)for(let k=0;k<4;k++){const x=27+k*27,y=-.12-k*.12;if(rnd()<.14)w.push({x,z:z+15,y:y+.03,sx:24,sz:27,s:1});else f.push({x,z:z+15,y:y+.04,sx:24.500,sz:27.500,s:1,c:new T.Color().setHSL(.2+rnd()*.08,.62,.3+rnd()*.16)})}
  for(let z=0;z<CH;z+=30)f.push({x:-25,z:z+15,y:-.08,sx:24,sz:30.5,s:1,c:new T.Color().setHSL(.23+rnd()*.05,.45,.3+rnd()*.08)});
  const pm2=mat({map:tGrass,roughness:1});g.add(inst(pd,pm2,f,0),inst(pd,mat({color:0x5b7f86,roughness:.08,metalness:.2}),w,0));
  // the lake: open water, a muddy bank and reeds
  const lake=new T.Mesh(new T.PlaneGeometry(1700,CH+2),mat({color:0x2b5560,roughness:.05,metalness:.15,envMapIntensity:1.15}));lake.rotation.x=-Math.PI/2;lake.position.set(-42-850,-.32,CH/2);lake.receiveShadow=true;g.add(lake);
  
  g.add(inst(HB2.reedG,HB2.plantM,HB2.scatter(180,38,47,CH).filter(a=>a.x<0).map(a=>({...a,y:-.32,r:rnd()*6,s:1.1+rnd()*.9})),0));
  // houses: a row along the lake side, a few farmhouses beyond the road on the other side
  const D=['twostorey','flat','verandah'],by={},TN=()=>new T.Color(...[[1,1,1],[1,.93,.84],[.9,.96,1],[1,.9,.9],[.94,1,.92],[1,.97,.8]][Math.floor(rnd()*6)]);const add=(k,v,a)=>((by[k+'|'+v]??=[]).push(a));const hs=[];
  for(let z=10;z<CH-10;z+=rnd()<.5?26:40){if(rnd()<.18)continue;const x=-(21+rnd()*8);hs.push({x,z});add(D[Math.floor(rnd()*3)],Math.floor(rnd()*2),{x,z,r:Math.PI/2+(rnd()-.5)*.25,s:.95+rnd()*.1,c:TN()})}
  for(let i=0;i<5;i++){const x=17+rnd()*5,z=i*118+rnd()*60;hs.push({x,z});add(rnd()<.6?'flat':'verandah',Math.floor(rnd()*2),{x,z,r:-Math.PI/2+(rnd()-.5)*.3,c:TN()})}
  for(const k in by){const [d,v]=k.split('|');chim.push(...HB2.place(g,d,+v,by[k],-.05))}
  // jetties into the lake, a boathouse at the end of some, boats tied up
  const jet=HB2.get('jetty'),jl=[],bh=[],bt=[];for(let z=40;z<CH;z+=95+rnd()*60){jl.push({x:-52,z,r:0,y:0});if(rnd()<.55)bh.push({x:-64,z:z+4,r:-Math.PI/2});else bt.push({x:-60,z:z+2.5,r:(rnd()-.5)*.4});bt.push({x:-49+rnd()*6,z:z-2.6,r:(rnd()-.5)*.5})}
  HB2.place(g,'jetty',0,jl);HB2.place(g,'boathouse',0,bh,-.2);HB2.place(g,'boat',0,bt.map(a=>({...a,y:-.36})));
  // haystacks on the farm side, trees round the houses and along the water
  g.add(inst(join([[cyl(.9,1.200,1.500,12),'#c9a658',0,.75,0],[new T.ConeGeometry(1.300,1.300,12),'#b8944a',0,2.100,0]]),mV,spread(9,14,24,(x,z)=>x<0?null:{x,z,y:-.1,s:.8+rnd()*.5})));
  const pl=[],bn3=[],ok=[];for(const h of hs)for(let i=0;i<3;i++){const a=rnd()*6,x=h.x+Math.sin(a)*7.5,z=h.z+Math.cos(a)*7.5;if(Math.abs(x)<12.500||(x<0&&x<-37))continue;(i<2?bn3:pl).push({x,z,y:-.2,r:rnd()*6,s:.8+rnd()*.5,c:tone()})}
  for(let z=6;z<CH;z+=22+rnd()*22)pl.push({x:-37-rnd()*3,z,y:-.25,r:rnd()*6,s:.9+rnd()*.5,c:tone()});
  for(let i=0;i<20;i++)ok.push({x:12.8+rnd()*2,z:rnd()*CH,y:-.4,r:rnd()*6,s:.8+rnd()*.7,c:tone()});for(let i=0;i<14;i++)pl.push({x:13+rnd()*110,z:rnd()*CH,y:-.5,r:rnd()*6,s:.9+rnd()*.5,c:tone()});
  for(const [v,m,l] of [[veg.palm,veg.mF,pl],[veg.banana,veg.mB,bn3],[veg.oak,veg.mL,ok]])g.add(inst(v[0],mV,bare(l)),inst(v[1],m,l));
  g.add(inst(veg.tuft,veg.mT,spread(220,9.800,20,(x,z)=>({x,z,y:-.1,r:rnd()*6,s:.4+rnd()*.5,sx:.8,c:tone()})),0));
  g.add(inst(HB2.flowerG,HB2.plantM,HB2.scatter(60,10,34,CH).map(a=>({...a,y:-.12,r:rnd()*6,s:.8+rnd()*.7})),0));
  g.add(inst(HB2.rockCol(HB2.rockG,0),HB2.rockM,HB2.scatter(50,36,44,CH).filter(a=>a.x<0).map(a=>({...a,y:-.45,r:rnd()*6,s:.3+rnd()*.8}))));
  g.add(inst(join([[cyl(.11,.16,7.500,7),'#8d8a82',0,3.700,0],[box(1.700,.1,.1),'#8d8a82',0,7,0]]),mV,Array.from({length:12},(_,i)=>({x:11.500,z:i*50+20}))));
  g.userData.chim=chim;return g},
'''
new_s=r''' snow(){const g=new T.Group(),chim=[];
  // a few hamlets: chalets, stone cottages, log houses and an A-frame, each on a cleared plot
  const D=[['chalet',2],['cottage',2],['logs',2],['aframe',1]],by={},hs=[];
  for(let z=30;z<CH;z+=70+rnd()*80){const s=rnd()<.5?1:-1,n=1+Math.floor(rnd()*3);for(let j=0;j<n;j++){const x=s*(21+j*13+rnd()*4),zz=z+(rnd()-.5)*14,[d,nv]=D[Math.floor(rnd()*D.length)];hs.push({x,z:zz,s});((by[d+'|'+Math.floor(rnd()*nv)])??=[]).push({x,z:zz,r:s>0?-Math.PI/2+(rnd()-.5)*.3:Math.PI/2+(rnd()-.5)*.3})}}
  for(const k in by){const [d,v]=k.split('|');chim.push(...HB2.place(g,d,+v,by[k],-.15))}
  // fences on the road side of each plot, a car parked by some
  const fl=[];for(const h of hs){const fx=h.x-h.s*7.5;for(let i=-3;i<=3;i++)if(i!==0)fl.push({x:fx,z:h.z+i*2.5,r:0})}HB2.place(g,'fence',1,fl,-.1);
  if(kinds){const pc=[];for(const h of hs)if(rnd()<.5)pc.push({x:h.x-h.s*4.2,z:h.z+6.5,r:rnd()<.5?0:Math.PI,c:new T.Color(['#d9dcdc','#23282b','#8d2020','#23507f','#b7bcbf'][Math.floor(rnd()*5)])});
   const k0=kinds[0];if(pc.length){g.add(inst(k0.paint,mat({color:0xffffff,roughness:.35,metalness:.3,envMapIntensity:1.1}),pc));g.add(inst(k0.rest,mRest,pc.map(({c,...a})=>a)));const snowR=box(1.45,.14,1.9);snowR.translate(0,(k0.H||1.4)+.06,-.15);g.add(inst(snowR,mat({color:0xf4f8fb,roughness:.9}),pc.map(({c,...a})=>a)))}}
  // conifers in groves, thinner near the road, none on the plots
  const TR=HB2.trees(1),L=[[],[],[]];for(const a of HB2.scatter(145,12.5,150,CH,(x,z)=>!hs.some(h=>Math.hypot(h.x-x,h.z-z)<10.5)))L[Math.floor(rnd()*3)].push({...a,y:-.4,r:rnd()*6,s:.6+rnd()*.85});
  L.forEach((l,i)=>g.add(inst(TR[i],HB2.treeM,l.filter(a=>Math.abs(a.x)<40)),inst(TR[i],HB2.treeM,l.filter(a=>Math.abs(a.x)>=40),0)));
  // ploughed snow banks along both edges, drifts, rocks breaking through
  const dr=new T.SphereGeometry(1,9,3,0,Math.PI*2,0,Math.PI/2),sm2=mat({color:0xeef3f7,roughness:.85});
  const bk=[];for(const s of [1,-1])for(let z=0;z<CH;z+=4.6)bk.push({x:s*(EDGE+1.7+rnd()*.5),z:z+rnd(),y:-.12,r:(rnd()-.5)*.2,sx:1.3+rnd()*.4,sy:.45+rnd()*.35,sz:3.4,s:1});
  g.add(inst(dr,sm2,bk,0),inst(dr,sm2,spread(70,13,70,(x,z)=>hs.some(h=>Math.hypot(h.x-x,h.z-z)<9)?null:{x,z,y:-.15,r:rnd()*6,sx:1.5+rnd()*3.5,sy:.35+rnd()*.7,s:1})));
  g.add(inst(HB2.rockCol(HB2.rockG,1),HB2.rockM,HB2.scatter(70,12,60,CH).map(a=>({...a,y:-.25,r:rnd()*6,s:.35+rnd()**2*1.6}))));
  g.add(inst(veg.tuft,veg.mT,HB2.scatter(160,11.5,26,CH).map(a=>({...a,y:-.05,r:rnd()*6,s:.35+rnd()*.35,sx:.6,c:new T.Color(.78,.66,.45)})),0));
  g.add(inst(join([[cyl(.05,.05,1.800,6),'#c4251b',0,.8,0],[cyl(.055,.055,.3,6),'#f4f1ea',0,1.300,0]]),mV,Array.from({length:60},(_,i)=>({x:(i%2?1:-1)*9.700,z:i*10}))));
  g.userData.chim=chim;return g},
'''
s=s[:a]+new_v+new_s+s[c:]

# --- highway coast: villas from the kit, plus rocks and flowers on the verge
r("const hs=Array.from({length:9},(_,i)=>({x:34+rnd()*60,z:i*64+rnd()*30,y:2.6,r:rnd()<.5?0:Math.PI/2,c:new T.Color(['#efe3cf','#e8c9a4','#f4efe6','#d9a585','#cfdad6'][i%5])}));g.add(inst(veg.houseG,veg.houseM,hs));g.add(inst(veg.roofG,veg.roofM,hs.map(a=>({...a,y:a.y+5.300,c:new T.Color().setHSL(.035,.5,.36)}))));return g},",
  "const by=[[],[],[],[],[]];for(let i=0;i<9;i++)by[i%5].push({x:34+rnd()*60,z:i*64+rnd()*30,y:-.4,r:-Math.PI/2+(rnd()-.5)*.5});by.forEach((l,v)=>HB2.place(g,'villa',v,l));\n  g.add(inst(HB2.flowerG,HB2.plantM,HB2.scatter(70,10,30,CH,(x)=>x>-30).map(a=>({...a,y:-.12,r:rnd()*6,s:.8+rnd()*.6})),0),inst(HB2.rockCol(HB2.rockG,0),HB2.rockM,HB2.scatter(40,11,40,CH,(x)=>x>-30).map(a=>({...a,y:-.3,r:rnd()*6,s:.3+rnd()*.9}))));return g},",1)
# ===== END TEAM B2 =====
