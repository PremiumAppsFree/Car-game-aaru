/* ---------- Team E3: everyday vehicles you can drive ----------
   Auto rickshaw, bus, decorated truck, SUV, sedan, hatchback and small electric car, from the CC0 traffic models (mint.gg),
   with sharper textures, their own parts, engines, gearboxes, horns, cockpits and sizes. */
// gs: garage size, cd/cy: chase camera further back and higher, xl/xw: half length and half width beyond a normal car,
// nb: nitro push, rl/pl: roll and pitch, sa: highway steering, tc: circuit turning, hv: heavy (handbrake only brakes), dk: slide amount
const PV=[
{pv:'auto-rickshaw',cat:1,n:'Tuktuki',c:'Auto rickshaw',t:'Three wheels, a handlebar and a very small engine. Slips through any gap.',st:[14,18,46,20,8],P:26,D:.0038,mu:.74,tr:.42,bk:.62,nos:1,nb:1.1,snd:1.3,wh:0,rl:2.1,pl:1.7,sa:1,tc:.34,dk:.75,cd:-.7,cy:.15,gs:1,mass:.42,own:1,top:65,
 eng:[5200,1100,4,.28,.25,.93,'e4',1.35],hn:[['h7',1,1]]},
{pv:'indian-state-transport-bus',cat:2,n:'Sagar Bus',c:'City bus',t:'Eleven tonnes of diesel. Slow to start and slow to stop, but traffic bounces off.',st:[26,14,30,26,4],P:17,D:.00053,mu:.72,tr:.3,bk:.56,nos:1,nb:1.2,snd:.6,wh:0,hv:1,rl:1.5,pl:1.3,sa:.62,tc:.13,dk:0,cd:6.2,cy:1.75,gs:1.62,mass:6,own:1,
 eng:[2600,600,6,.45,.12,.9,'e3',.95],hn:[['h1',.53,1],['h1',.67,.8]]},
{pv:'indian-decorated-truck',cat:2,n:'Raja HD',c:'Decorated truck',t:'A painted highway truck with a big wheel, big horns and a lot of weight.',st:[22,12,32,28,4],P:14,D:.0005,mu:.72,tr:.28,bk:.55,nos:1,nb:1.1,snd:.55,wh:0,hv:1,rl:1.8,pl:1.4,sa:.66,tc:.15,dk:0,cd:5,cy:1.85,gs:1.45,mass:7,own:1,
 eng:[2400,550,6,.5,.1,.86,'e3',.82],hn:[['h2',.68,1],['h1',.62,.6]]},
{pv:'black-suv',cat:1,n:'Himal X',c:'Family SUV',t:'High seat, strong diesel and four driven wheels. Leans in fast bends.',st:[58,48,66,46,24],P:50,D:.00032,mu:.88,tr:.6,bk:.92,nos:1,nb:4.2,dirt:.78,snd:.8,wh:.12,rl:1.6,pl:1.3,sa:.9,tc:.22,dk:.85,cd:.55,cy:.3,gs:1.05,mass:1.4,col:1,
 eng:[4600,750,6,.2,.15,1.04,'i6',.8],hn:[['h1',.84,1]]},
{pv:'green-sedan-car',cat:1,n:'Shimul',c:'City sedan',t:'The sensible family four-door. Light, honest and easy to drive.',st:[60,46,68,48,20],P:50,D:.000268,mu:.88,tr:.52,bk:.92,nos:1,nb:4.4,dirt:.55,snd:1,wh:.1,rl:1.2,pl:1.2,sa:1,tc:.24,dk:1,cd:0,cy:.05,gs:1,mass:1,col:1,
 eng:[6200,800,5,.22,.4,1.05,'i6',1.02],hn:[['h4',.94,1]]},
{pv:'beige-hatchback-car',cat:1,n:'Tota',c:'Hatchback',t:'Small, nippy and cheap to run. Best in tight traffic.',st:[52,42,72,44,24],P:43,D:.00034,mu:.9,tr:.52,bk:.92,nos:1,nb:4.2,dirt:.55,snd:1.12,wh:.14,rl:1.25,pl:1.25,sa:1.04,tc:.26,dk:1,cd:-.2,cy:0,gs:1,mass:.8,col:1,
 eng:[6400,850,5,.22,.45,1.05,'i6',1.18],hn:[['h6',1,1]]},
{pv:'white-electric-car',cat:1,n:'Jhilik E',c:'Small electric car',t:'Quiet, smooth and quick away from the lights. One gear.',st:[56,62,72,40,16],P:62,D:.00041,mu:.9,tr:.62,bk:.96,nos:.9,nb:4,dirt:.5,snd:1.3,wh:.1,ev:1,rl:1,pl:1,sa:1,tc:.24,dk:1,cd:0,cy:0,gs:1,mass:1.2,col:1,
 eng:[13000,0,1,0,0,1.02,'ev',1],hn:[['h2',1,1]]}];
// real top speed: where the engine's push equals drag and rolling
const vTop=k=>{let v=k.pv?30:Math.cbrt(k.P/k.D);if(k.pv)for(let i=0;i<30;i++)v=mix(v,Math.sqrt(Math.max(4,(k.P/v-.2)/k.D)),.4);return v};
const pvM={},pvT={};
const pvTex=n=>pvT[n]??=(()=>{const s=window.PVT?.[n];if(!s)return null;const t=new T.Texture(s);t.needsUpdate=true;t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;return t})();
// a wheel pair from the traffic model becomes two wheels of its own
const pvHalf=(g,s)=>{const p=g.attributes.position,ix=g.index.array,L=[];let a=9,b=-9;for(let i=0;i<ix.length;i+=3){const x=(p.getX(ix[i])+p.getX(ix[i+1])+p.getX(ix[i+2]))/3;if(s&&x*s<=0)continue;for(let e=0;e<3;e++){L.push(ix[i+e]);const v=p.getX(ix[i+e]);a=Math.min(a,v);b=Math.max(b,v)}}
 const map=new Map(),nx=L.map(v=>{let q=map.get(v);if(q===undefined)map.set(v,q=map.size);return q}),o=new T.BufferGeometry(),c=(a+b)/2;for(const n in g.attributes){const A=g.attributes[n],z=A.itemSize,B=new A.array.constructor(map.size*z);for(const [v,q] of map)for(let e=0;e<z;e++)B[q*z+e]=A.array[v*z+e]-(n==='position'&&!e?c:0);o.setAttribute(n,new T.BufferAttribute(B,z,A.normalized))}o.setIndex(nx);return {g:o,x:c}};
PV.forEach(k=>{if(window.VEH?.[k.pv]){ENG[k.n]=k.eng;KIT.push(k)}});
PV[0].bar=1;PV[0].tw=['bar','#1f9a4a'];PV[1].tw=['big','#c8323f'];PV[2].tw=['big','#f2c230'];PV[3].tw=['four','#8f9aa3'];PV[4].tw=['round','#8f9aa3'];PV[5].tw=['round','#2f9a52'];PV[6].tw=['flat','#2fd0c0'];
//PARTS
const pvKit=k=>{if(k.kitD)return k.kitD;const v=vehicle(k.pv);if(!k.col&&pvTex(k.pv))v.m.map=pvTex(k.pv);const l=vehLamps(v),H2=v.H,zh=v.L/2,w=v.whl,one=k.pv==='auto-rickshaw',f=one?[pvHalf(w[0].g,0)]:[pvHalf(w[0].g,1),pvHalf(w[0].g,-1)],r=[pvHalf(w[1].g,1),pvHalf(w[1].g,-1)];
 v.g.computeBoundingBox();const bb=v.g.boundingBox,X=PVX[k.pv]?.(v,l)||{};
 const hood=new T.BufferGeometry(),zW=X.zW??9,ix=v.g.index.array,q=v.g.attributes.position,L=[];for(let i=0;i<ix.length;i+=3)if(Math.min(q.getZ(ix[i]),q.getZ(ix[i+1]),q.getZ(ix[i+2]))>zW&&Math.min(q.getY(ix[i]),q.getY(ix[i+1]),q.getY(ix[i+2]))>.5&&Math.max(q.getY(ix[i]),q.getY(ix[i+1]),q.getY(ix[i+2]))<(X.hy||1.02))L.push(ix[i],ix[i+1],ix[i+2]);for(const n in v.g.attributes)hood.setAttribute(n,v.g.attributes[n]);hood.setIndex(L);
 let hy=.8;for(const i of L)hy=Math.max(hy,q.getY(i));
 Object.assign(k,{L:v.L,W:v.W,H:H2,AX:[w[1].z,w[0].z],WR:w[0].y,WRr:w[1].y,TR:Math.abs(r[0].x),by:.8,xl:v.L/2-2.25,xw:Math.max(-.3,v.W/2-.95),side:[-1.2,zW<9?.8:.6],pil:9,back:-9,no:0,sp:5,
  BT:[[bb.min.z,v.W/2*.97,.2,.6,.9,.7],[bb.max.z,v.W/2*.97,.2,.6,.9,.7]],CT:[[bb.min.z,H2,.8,.6],[bb.max.z,H2,.8,.6]],ex:X.ex||[[.4,.3,bb.min.z-.02]],bc:X.bc||[hy+.22,zW+.1],eye:X.eye,seat:X.seat});
 if(!k.g){k.g={};flames(k,k.g)}
 return k.kitD={v,l,f,r,hood,X,bb}};
KIT.forEach((k,i)=>{if(!k.pv)return;pvKit(k);gearing(k);PLY[i]=k.kitD.X.ply||[[.5,.28],[.72,.35]];BGY[i]=k.kitD.X.bgy||[.95,.7]});
const makePV=(ki,col)=>{const k=KIT[ki],o=pvKit(k),v=o.v,X=o.X,g=new T.Group(),b=new T.Group(),map=pvTex(k.pv);g.rotation.order='YXZ';
 const m0=pvM[k.pv]??=(()=>{const m=v.m.clone();m.onBeforeCompile=v.m.onBeforeCompile;m.vertexColors=true;if(map&&!k.col)m.map=map;m.envMapIntensity=1.2;m.side=T.DoubleSide;return m})(),pe=pvM.ex??=mat({vertexColors:true,roughness:.42,metalness:.3,side:T.DoubleSide});
 let paint;if(k.col&&map){paint=paintMat(col,map);paint.vertexColors=true;paint.normalMap=v.m.normalMap;paint.normalScale.set(.6,.6);paint.side=T.DoubleSide}else{paint=m0.clone();paint.onBeforeCompile=v.m.onBeforeCompile;paint.color.set('#fff');paint.userData.stk={stk:{value:null},sOn:{value:0},sA:{value:new T.Color()},sB:{value:new T.Color()}};paint.userData.own=1}
 const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute([],3));const M=(ge,m,sh=1)=>{const q=new T.Mesh(ge||E,m);if(!ge)q.frustumCulled=false;q.castShadow=!!sh&&!!ge;b.add(q);return q};
 const body=M(v.g,paint);body.userData.keep=1;const cab=M(X.glass,pvM.gl??=bendy(new T.MeshPhysicalMaterial({color:0x0a0f12,roughness:.04,metalness:.1,transparent:true,opacity:.34,envMapIntensity:1.4,side:T.DoubleSide})),0);cab.renderOrder=2;M(X.ex1,pe);M(X.ex2,pe);
 M(X.head||o.l.head,mat({color:0xe8eef2,roughness:.1,emissive:0xfff3da,emissiveIntensity:.9}),0);const tail=mat({color:0x5a0906,roughness:.2,emissive:0xff1606,emissiveIntensity:.6});M(X.tail||o.l.tail,tail,0);
 for(const a of X.art||[]){const q=M(a[0],a[1],0);q.userData.art=1}
 if(X.pilot){const q=M(X.pilot,pe);q.userData.pilot=1}
 const hood=new T.Mesh(o.hood,paint);hood.visible=false;b.add(hood);const fl=new T.Mesh(k.g.flame,mFlame);fl.position.z=k.g.fz;fl.visible=false;fl.renderOrder=4;b.add(fl);
 const wh=[];for(const [list,z,y,fr] of [[o.r,k.AX[0],k.WRr,false],[o.f,k.AX[1],k.WR,true]])for(const s of list){const h=new T.Group(),w=new T.Mesh(s.g,m0);w.castShadow=true;h.position.set(s.x,y,z);h.userData.dy=y-k.WR-.012;h.userData.r=y;h.add(w);g.add(h);wh.push([h,w,fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(v.W*1.42,v.L*1.2),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,0);bl.renderOrder=1;g.add(bl);g.add(b);const ext=b.children.filter(q=>q!==hood&&q!==fl);scene.add(g);
 return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
