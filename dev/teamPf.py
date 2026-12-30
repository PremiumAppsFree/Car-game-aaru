# smooth on small phones: draw only what can be seen, light stand-ins for far traffic, no stall at the start of a drive
r("const setLoc=n=>{",r"""/* What lies behind the camera or beyond the fog is not sent to the graphics chip. Rows of trees, lamps and stalls
   are packed again a few times a second, near ones first, so the shadow pass can stop after those. */
const CULL=(()=>{let L=[],at=0,G=[];const f=new T.Vector3(),v=new T.Vector3();
 const prep=ch=>{L=[];G=ch;at=0;for(const g of ch)g.traverse(o=>{if(!o.isInstancedMesh||o.userData.nocull)return;const cu=o.userData.cu;if(cu){if(cu.ver===o.instanceMatrix.version)L.push(o);return}if(o.count<5||Object.values(o.geometry.attributes).some(a=>a.isInstancedBufferAttribute))return;const b=o.geometry.boundingSphere||(o.geometry.computeBoundingSphere(),o.geometry.boundingSphere),n=o.count,A=o.instanceMatrix.array;let s=0;for(let i=0;i<n;i+=Math.max(1,n>>5))s=Math.max(s,Math.hypot(A[i*16],A[i*16+1],A[i*16+2]),Math.hypot(A[i*16+4],A[i*16+5],A[i*16+6]));
   o.userData.cu={full:A.slice(0,n*16),col:o.instanceColor?o.instanceColor.array.slice(0,n*3):null,n,r:(b.radius+b.center.length())*s,ver:o.instanceMatrix.version,near:n};o.onBeforeShadow=()=>{o.count=o.userData.cu.near};o.onAfterShadow=()=>{o.count=o.userData.cu.now??n};L.push(o)})};
 const pack=(o,far,back)=>{const c=o.userData.cu;if(c.ver!==o.instanceMatrix.version){c.dead=1;return}o.updateWorldMatrix(true,false);const M=o.matrixWorld.elements,A=o.instanceMatrix.array,F=c.full,C=c.col,K=o.instanceColor?.array;let w=0;
  const px=cam.position.x,pz=cam.position.z,sh=46+c.r;const put=i=>{const a=i*16,b=w*16;for(let k=0;k<16;k++)A[b+k]=F[a+k];if(C){K[w*3]=C[i*3];K[w*3+1]=C[i*3+1];K[w*3+2]=C[i*3+2]}w++};const rest=[];
  for(let i=0;i<c.n;i++){const a=i*16,x=M[0]*F[a+12]+M[8]*F[a+14]+M[12]-px,z=M[2]*F[a+12]+M[10]*F[a+14]+M[14]-pz,d=x*f.x+z*f.z;if(d>far+c.r||d<-back-c.r)continue;if(x*x+z*z<sh*sh)put(i);else rest.push(i)}
  c.near=w;for(const i of rest)put(i);o.count=c.now=w;o.instanceMatrix.needsUpdate=true;c.ver=o.instanceMatrix.version;if(C)o.instanceColor.needsUpdate=true};
 let far=700,q=-1;const step=()=>{if(!L.length)return;cam.getWorldDirection(f);f.y=0;f.normalize();far=S.fog.far*1.03+45;const back=opt.hcam===0||me.dr?150:36;
  for(const g of G){g.updateWorldMatrix(true,false);v.set(0,0,CH/2).applyMatrix4(g.matrixWorld);const d=(v.x-cam.position.x)*f.x+(v.z-cam.position.z)*f.z,h=CH/2*Math.max(.35,Math.abs(f.z))+20;g.visible=d-h<far&&d+h>-back}
  // a part of the list each frame
  const n=Math.ceil(L.length/clamp(14-Math.abs(me.v)*.09,3,14));for(let i=0;i<n;i++){const o=L[at++%L.length];if(o.userData.cu.dead)continue;let p=o.parent;while(p&&p.visible!==false&&p!==S)p=p.parent;if(p===S)pack(o,far,back)}};
 const all=()=>{WG.updateMatrixWorld(true);cam.updateMatrixWorld();cam.getWorldDirection(f);f.y=0;f.normalize();for(const o of L)if(!o.userData.cu.dead)pack(o,S.fog.far*1.03+45,150)};
 return {prep,step,all}})();
/* far traffic: one light body in the car's colour and one for everything else, made from the real model */
const FAR=(()=>{const px=new Map(),mP=new Map();let mR=null;const pic=m=>{if(!m)return null;if(px.has(m))return px.get(m);let d=null;const im=m.image;try{if(im&&im.width){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d',{willReadFrequently:true});if(m.flipY){g.translate(0,64);g.scale(1,-1)}g.drawImage(im,0,0,64,64);d=g.getImageData(0,0,64,64).data}}catch(e){}px.set(m,d);return d};
 const thin=(list,cell)=>{const P=[],C=[],N=[],I=[],K=new Map(),seen=new Set(),cnt=[],a=new T.Vector3();
  for(const [g,m,own,off] of list){const p=g?.attributes?.position;if(!p?.count)continue;const n=g.attributes.normal,c=g.attributes.color,u=g.attributes.uv,t=pic(m.map),k0=own?{r:1,g:1,b:1}:m.color||{r:1,g:1,b:1},gl=m.transparent&&!m.map,ix=g.index?.array,cntI=ix?ix.length:p.count,ids=[0,0,0];
   for(let i=0;i<cntI;i+=3){for(let q=0;q<3;q++){const j=ix?ix[i+q]:i+q,x=p.getX(j),y=p.getY(j)+(off?.[0]||0),z=p.getZ(j)+(off?.[1]||0),key=Math.round(x/cell)*1048576+Math.round(y/cell)*1024+Math.round(z/cell)+(gl?.5:0);let id=K.get(key);if(id===undefined){id=P.length/3;K.set(key,id);P.push(x,y,z);N.push(n?n.getX(j):0,n?n.getY(j):1,n?n.getZ(j):0);cnt.push(1);let r=k0.r,G=k0.g,b=k0.b;if(m.vertexColors&&c){r*=c.getX(j);G*=c.getY(j);b*=c.getZ(j)}if(t&&u){const X=((u.getX(j)%1+1)%1*63)|0,Y=((u.getY(j)%1+1)%1*63)|0,o=((m.map.flipY?63-Y:Y)*64+X)*4;r*=(t[o]/255)**2.2;G*=(t[o+1]/255)**2.2;b*=(t[o+2]/255)**2.2}if(gl){r=.02;G=.026;b=.03}C.push(r,G,b)}else if(cnt[id]<9){const w=cnt[id]++;P[id*3]=(P[id*3]*w+x)/(w+1);P[id*3+1]=(P[id*3+1]*w+y)/(w+1);P[id*3+2]=(P[id*3+2]*w+z)/(w+1)}ids[q]=id}
    const [A,B,D]=ids;if(A===B||B===D||A===D)continue;const s=[A,B,D].sort((x,y)=>x-y),h=s[0]*4e9+s[1]*65536+s[2];if(seen.has(h))continue;seen.add(h);I.push(A,B,D)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);return g};
 const build=k=>k.far??=(()=>{const m=k.mats?k.mats[0]:k.mat||mPaint[0],cl=k.H>2.6?.17:.125,own=!!k.mats||!k.mat,w=(k.whl||[]).map(q=>[q.g,k.mat||mRest,0,[q.y,q.z]]);return {p:thin([[k.paint,m,own]],cl),r:thin([[k.rest,mRest],[k.head,{color:{r:.75,g:.78,b:.8}}],[k.tail,{color:{r:.5,g:.02,b:.02}}],...(k.more||[]),...w],cl)}})();
 const mat=c=>{const h=c.getHexString();if(!mP.has(h))mP.set(h,bendy(new T.MeshStandardMaterial({color:c.clone(),vertexColors:true,roughness:.35,metalness:.25,side:T.DoubleSide,envMapIntensity:1})));return mP.get(h)};
 const set=(c,on)=>{if(c.lod===on)return;c.lod=on;if(on&&!c.farG){const f=build(c.k),q=c.farG=new T.Group();mR??=mat(new T.Color(1,1,1));q.add(new T.Mesh(f.p,c.k.mats||!c.k.mat?mat((c.body[0].material.color||mR.color)):mR),new T.Mesh(f.r,mR));c.g.add(q)}
  c.farG&&(c.farG.visible=on);for(const o of c.g.children)if(o!==c.farG&&o!==c.pool)o.traverse(x=>x.layers.set(on?1:0))};
 return {set,build}})();
const setLoc=n=>{""")
r("[S.fog.near,S.fog.far]=t.f;","[S.fog.near,S.fog.far]=t.f;if(!opt.q){const w=WEAK?.62:.8;S.fog.far*=w;S.fog.near*=w}")
# after the map is laid out
r("setLoc(opt.loc);shore(","setLoc(opt.loc);CULL.prep(chunks);shore(")
r("if(!fleet.length)makeFleet();","if(!fleet.length){makeFleet();for(const k of kinds)FAR.build(k)}")
r("c.g.children[0].castShadow=c.g.children[1].castShadow=n}}","c.g.children[0].castShadow=c.g.children[1].castShadow=n}FAR.set(c,!c.wreck&&!c.limp&&!c.dm&&Math.hypot(c.z-cam.position.z,0)>(opt.q>1?120:opt.q?85:48))}")
r("bits(d);if(run.caught","CULL.step();bits(d);if(run.caught")
# far wheels, plates and lamps belong to the hidden near body
r("const clean=c=>{","const clean=c=>{if(c.lod)FAR.set(c,false);")
# shaders are prepared for the picture that is really drawn, and without stopping the phone
r("if(!cl.warm){cl.warm=1;R.compile(S,cam)}};","CULL.all();warm()};\nconst hot={};const warm=()=>{const k=[opt.loc,opt.night,opt.dusk,opt.wet,opt.q,opt.hcam===0].join();if(hot[k]||!HOLD.live)return;hot[k]=1;HOLD.on=1;FX.bind();let end=0;const go=()=>{if(end)return;end=1;HOLD.on=0;$('veil').hidden=true};try{(R.compileAsync?R.compileAsync(S,cam):Promise.resolve()).then(go,go)}catch(e){go()}R.setRenderTarget(null);setTimeout(go,5000)};")
r("return {on:true,get s(){return s},","return {on:true,bind(){R.setRenderTarget(FX.on&&rt?rt:null)},get s(){return s},")
r("const loop=t=>{if(!run)return;requestAnimationFrame(loop);","const HOLD={on:0,live:0};\nconst loop=t=>{if(!run){HOLD.live=0;return}requestAnimationFrame(loop);HOLD.live=1;if(HOLD.on){last=t;return}")
r("const begin=()=>{if(gate())return;","const veil=()=>{const i=document.querySelector(`#maps [data-l=\"${opt.mode===4?'arena':opt.mode<2?'circuit':opt.loc}\"] img`);$('veil').firstChild.src=i?i.src:'';$('veil').hidden=false};\nconst begin=()=>{if(gate())return;if(HOLD.live&&!HOLD.go){veil();audio();setTimeout(()=>{HOLD.go=1;try{begin()}finally{HOLD.go=0;if(!HOLD.on)$('veil').hidden=true}},40);return}")
r('<div id="cut" hidden>','<div id="veil" hidden><img alt=""><b>Loading</b><i></i></div>\n<div id="cut" hidden>')
r("/* settings screen */","""/* between the garage and the road */
#veil{position:fixed;inset:0;z-index:40;background:#06080a;display:grid;place-content:end center;padding-bottom:12vh;overflow:hidden}#veil[hidden]{display:none}#veil img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55;filter:blur(calc(var(--w)*2))}#veil b{position:relative;font-size:calc(var(--w)*20);text-align:center}
#veil i{position:relative;width:calc(var(--w)*180);height:calc(var(--w)*4);margin-top:calc(var(--w)*10);border-radius:calc(var(--w)*2);background:linear-gradient(90deg,#fff3 35%,#fff 50%,#fff3 65%) 0/300% 100%;animation:vl 1.1s linear infinite}@keyframes vl{from{background-position:120% 0}to{background-position:-20% 0}}
#start:disabled{background:linear-gradient(90deg,var(--hot) calc(var(--lp,0)*100%),#5a231a 0);color:#fff;opacity:1}
/* settings screen */""")
# picture size and defaults that suit the phone
r("[2.4e6,4.4e6,9.2e6][opt.q]/ar","[WEAK?1.05e6:1.9e6,WEAK?2.4e6:4e6,9.2e6][opt.q]/ar",1)
r("else if(pr>1){pr=Math.max(1,pr*.9);","else if(pr>(WEAK?.75:1)){pr=Math.max(WEAK?.75:1,pr*.9);")
r("shd:1,mbl:1,","shd:MEM<=3?0:1,mbl:1,")
r("hScore:1,hNav:0,hMsg:1,hDmg:1,hMap:1,hDial:1,hLab:1,map3:1,","hScore:1,hNav:0,hMsg:1,hDmg:1,hMap:1,hDial:1,hLab:1,map3:MEM<=2?0:1,") if s.count("hDial:1,hLab:1,map3:1,")==1 else None
r("window.game={wind,windK,FX,","window.game={files:i=>needAll(carFiles(i,opt.q>0)),ready:()=>needAll(driveFiles()),wind,windK,FX,")
