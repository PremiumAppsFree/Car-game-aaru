/* ---------- Team E2: Dubai, London and New York ----------
   Every wall, shopfront, sign and piece of street furniture of a city samples one painted atlas
   (colour, height, roughness and night light), so each building design is one mesh, drawn instanced.
   All names and designs are invented for this game. */
const E2=(()=>{
 const V3=T.Vector3,hiQ=()=>opt.q>0;let sd=7;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},pick=a=>a[Math.floor(rr()*a.length)],ri=(a,b)=>a+rr()*(b-a);
 const sh=(c,k)=>{const q=new T.Color(c).convertLinearToSRGB();return `rgb(${clamp(q.r*k,0,1)*255|0},${clamp(q.g*k,0,1)*255|0},${clamp(q.b*k,0,1)*255|0})`};
 // ---- painter: draws colour, night light, height and roughness at the same time, in a 2048 x 2048 space
 const painter=()=>{const Z=hiQ()?1:.5,mk=k=>{const c=document.createElement('canvas');c.width=c.height=2048*k;const g=c.getContext('2d',{willReadFrequently:k<1});g.scale(k,k);return [c,g]};
  const [cc,C]=mk(Z),[ce,E]=mk(.5),[ch,H]=mk(hiQ()?.5:.25),[cr,R1]=mk(.5);
  C.fillStyle='#888';E.fillStyle='#000';H.fillStyle='#808080';R1.fillStyle='rgb(0,225,0)';for(const g of [C,E,H,R1])g.fillRect(0,0,2048,2048);
  const P={C,E,H,R:R1,
   r(x,y,w,h,c,{e,z,ro,me}={}){if(c){C.fillStyle=c;C.fillRect(x,y,w,h)}E.fillStyle=e||'#000';E.fillRect(x,y,w,h);if(z!=null){H.fillStyle=`rgb(${z},${z},${z})`;H.fillRect(x,y,w,h)}if(ro!=null){R1.fillStyle=`rgb(0,${ro*255|0},${(me||0)*255|0})`;R1.fillRect(x,y,w,h)}},
   grad(x,y,w,h,a,b,o){P.r(x,y,w,h,a,o);const l=C.createLinearGradient(0,y,0,y+h);l.addColorStop(0,a);l.addColorStop(1,b);C.fillStyle=l;C.fillRect(x,y,w,h)},
   dirt(x,y,w,h,n,k=.07){for(let i=0;i<n;i++){C.fillStyle=`rgba(${rr()<.65?'20,18,15':'235,228,215'},${k*rr()})`;C.fillRect(x+rr()*w,y+rr()*h,2+rr()*10,6+rr()*46)}},
   text(t,x,y,f,c,{e,al='center',max,dir}={}){for(const [g,q] of [[C,c],[E,e]]){if(!q)continue;g.save();g.font=f;g.textAlign=al;g.textBaseline='middle';if(dir)g.direction=dir;g.fillStyle=q;g.fillText(t,x,y,max);g.restore()}},
   // bricks in running bond, each a little different
   brick(x,y,w,h,base,mortar,bw=12,bh=4.3){P.r(x,y,w,h,mortar,{z:96,ro:.95});let row=0;for(let b=y;b<y+h-.5;b+=bh,row++)for(let a=x-(row%2?bw/2:0);a<x+w;a+=bw){const l=Math.max(x,a),q=Math.min(x+w,a+bw-1.1);if(q<=l)continue;const k=.8+rr()*.36+(rr()<.05?-.22:0);C.fillStyle=sh(base,k);C.fillRect(l,b,q-l,bh-1);const z=132+rr()*24|0;H.fillStyle=`rgb(${z},${z},${z})`;H.fillRect(l,b,q-l,bh-1)}P.dirt(x,y,w,h,w*h/1800)},
   // cut stone or stucco blocks
   stone(x,y,w,h,base,bw=64,bh=26,j=2,v=.1){P.r(x,y,w,h,sh(base,.62),{z:92,ro:.9});let row=0;for(let b=y;b<y+h-.5;b+=bh,row++)for(let a=x-(row%2?bw/2:0);a<x+w;a+=bw){const l=Math.max(x,a),q=Math.min(x+w,a+bw-j),d=Math.min(y+h,b+bh-j);if(q<=l||d<=b)continue;C.fillStyle=sh(base,1-v+rr()*v*2);C.fillRect(l,b,q-l,d-b);const z=140+rr()*12|0;H.fillStyle=`rgb(${z},${z},${z})`;H.fillRect(l,b,q-l,d-b)}P.dirt(x,y,w,h,w*h/1400)},
   // a window set back into the wall: shadowed reveal, frame, reflecting glass, blinds or curtains, lit at night
   win(x,y,w,h,{fr='#ece8df',gl=['#1b252c','#5f7686'],cols=2,rows=2,lit=.4,sill='#cfc8ba',lint,rv=5,cur=.5}={}){if(lint)P.r(x-rv-5,y-rv-13,w+rv*2+10,12,lint,{z:205,ro:.8});P.r(x-rv,y-rv,w+rv*2,h+rv*2,'#2a2725',{z:26,ro:.9});P.r(x,y,w,h,fr,{z:62,ro:.5});
    const t=3.2,cw2=(w-t*(cols+1))/cols,rh=(h-t*(rows+1))/rows,on=rr()<lit,wm=rr(),L=wm<.65?[255,190,112]:wm<.88?[255,226,178]:[176,206,255],kk=.55+rr()*.45,cu=rr()<cur?rr()*.4:0,bl=rr()<.35?rr()*.7:0;
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const a=x+t+i*(cw2+t),b=y+t+j*(rh+t);P.grad(a,b,cw2,rh,j?sh(gl[0],1.1):gl[1],gl[0],{e:on?`rgb(${L.map(v=>v*kk*(j?.8:1)|0)})`:'#010203',z:40,ro:.07,me:.55})}
    if(bl){C.fillStyle='rgba(222,214,196,.72)';C.fillRect(x+t,y+t,w-2*t,(h-2*t)*bl);R1.fillStyle='rgb(0,120,60)';R1.fillRect(x+t,y+t,w-2*t,(h-2*t)*bl);if(on){E.fillStyle='rgba(255,214,150,.25)';E.fillRect(x+t,y+t,w-2*t,(h-2*t)*bl)}}
    if(cu)for(const s of [0,1]){C.fillStyle='rgba(205,196,180,.6)';C.fillRect(s?x+w-t-w*cu*.5:x+t,y+t,w*cu*.5,h-2*t)}
    C.fillStyle='rgba(0,0,0,.42)';C.fillRect(x,y,w,5);C.fillRect(x,y,4,h);if(sill)P.r(x-rv-3,y+h+rv-1,w+rv*2+6,7,sill,{z:215,ro:.8})}};
  P.done=o=>{const F=(c,s)=>{const t=new T.CanvasTexture(c);t.anisotropy=hiQ()?8:4;if(s)t.colorSpace=T.SRGBColorSpace;return t};let nm=null;
   if(hiQ()){const n=ch.width,d=H.getImageData(0,0,n,n).data,out=new Uint8ClampedArray(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,a=d[(y*n+Math.max(0,x-1))*4],b=d[(y*n+Math.min(n-1,x+1))*4],c=d[(Math.max(0,y-1)*n+x)*4],e=d[(Math.min(n-1,y+1)*n+x)*4],dx=(a-b)/90,dy=(e-c)/90,l=1/Math.sqrt(dx*dx+dy*dy+1);out[i]=(dx*l*.5+.5)*255;out[i+1]=(dy*l*.5+.5)*255;out[i+2]=(l*.5+.5)*255;out[i+3]=255}const q=document.createElement('canvas');q.width=q.height=n;q.getContext('2d').putImageData(new ImageData(out,n,n),0,0);nm=F(q)}
   const rm=F(cr);return mat({map:F(cc,1),emissiveMap:F(ce,1),emissive:0xffffff,emissiveIntensity:.1,roughnessMap:rm,metalnessMap:rm,roughness:1,metalness:1,vertexColors:true,envMapIntensity:.9,...(nm?{normalMap:nm,normalScale:new T.Vector2(.9,.9)}:{}),...o})};
  return P};
 // ---- mesh builder: quads and boxes that point into the atlas. SW holds one plain patch per material (iron, paint, stone, lamp glass)
 const SWN=['iron','white','stone','wood','lamp','red','green','amber','black','steel','slate','concrete','rust','leaf','cream','glass'],SWC=['#191b1d','#e6e3da','#b3aa9a','#5a3a24','#ffe2ab','#a3221b','#1d4a36','#ff9a1e','#0c0d0e','#8b949a','#474d55','#a5a29b','#5d3f31','#3e5a26','#d9cdb2','#26343d'];
 const swatches=(P,X,Y)=>SWC.forEach((c,i)=>P.r(X+(i%8)*64,Y+(i>>3)*64,64,64,c,{e:{4:'#ffe2ab',5:'#ff2a16',6:'#2dff8a',7:'#ff9a1e'}[i]&&i===4?'#ffe0a4':i===7?'#ff9a1e':null,z:128,ro:[.45,.6,.9,.7,.3,.45,.45,.3,.6,.3,.7,.95,.7,.9,.7,.05][i],me:[.5,0,0,0,0,.1,.1,0,0,.9,0,0,.3,0,0,.6][i]}));
 const Mesh=(sx0,sy0)=>{const p=[],n=[],u=[],c=[],B={
   sw:k=>{const i=SWN.indexOf(k),x=sx0+(i%8)*64+32,y=sy0+(i>>3)*64+32;return [x-9,y-9,x+9,y+9]},
   uv:k=>typeof k==='string'?B.sw(k):k,
   // corners seen from outside: bottom left, bottom right, top right, top left. uv = [x0, y0, x1, y1] in atlas pixels, y down
   q(a,b,cc,d,k,t=1,nn){const w=B.uv(k),N=nn||new V3().crossVectors(new V3().subVectors(new V3(...b),new V3(...a)),new V3().subVectors(new V3(...d),new V3(...a))).normalize().toArray(),U=[[w[0],w[3]],[w[2],w[3]],[w[2],w[1]],[w[0],w[1]]].map(([x,y])=>[x/2048,1-y/2048]),A=[a,b,cc,d],T4=Array.isArray(t)?t:[t,t,t];for(const i of [0,1,2,0,2,3]){p.push(...A[i]);n.push(...N);u.push(...U[i]);c.push(...T4)}return B},
   // axis box; k is one uv or {f,b,l,r,t}: front +z, back, left -x, right +x, top
   box(x0,x1,y0,y1,z0,z1,k,t=1,o={}){const g=f=>k&&k.constructor===Object?k[f]??k.d:k;const f=o.skip||'';
    if(!f.includes('f')&&g('f'))B.q([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],g('f'),t);if(!f.includes('b')&&g('b'))B.q([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],g('b'),t);
    if(!f.includes('l')&&g('l'))B.q([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],g('l'),t);if(!f.includes('r')&&g('r'))B.q([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],g('r'),t);
    if(!f.includes('t')&&g('t'))B.q([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],g('t'),t);if(o.under&&g('u')!==null)B.q([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],g('u')??g('t'),t);return B},
   // any three.js shape in one plain material
   geo(g0,k,x=0,y=0,z=0,rx=0,ry=0,rz=0,t=1){const g=g0.index?g0.toNonIndexed():g0,m=new T.Matrix4().compose(new V3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new V3(1,1,1)),nm=new T.Matrix3().getNormalMatrix(m),w=B.uv(k),v=new V3(),A=g.attributes;for(let i=0;i<A.position.count;i++){v.fromBufferAttribute(A.position,i).applyMatrix4(m);p.push(v.x,v.y,v.z);v.fromBufferAttribute(A.normal,i).applyMatrix3(nm).normalize();n.push(v.x,v.y,v.z);u.push((w[0]+w[2])/4096,1-(w[1]+w[3])/4096);c.push(t,t,t)}return B},
   bar(a,b,r,k,t=1){const A=new V3(...a),D=new V3(...b).sub(A),l=D.length(),q=new T.Quaternion().setFromUnitVectors(new V3(0,1,0),D.clone().normalize()),e=new T.Euler().setFromQuaternion(q);A.addScaledVector(D,.5);return B.geo(new T.CylinderGeometry(r,r,l,5,1,true),k,A.x,A.y,A.z,e.x,e.y,e.z,t)},
   done(){const g=new T.BufferGeometry();for(const [k,a,z] of [['position',p,3],['normal',n,3],['uv',u,2],['color',c,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,z));g.userData.tris=p.length/9;return g}};return B};
 // ---- instancing in cells of 200 m, so what is behind you is not drawn; plain boxes cast the shadows
 const cells=(g,geo,m,list,shadow)=>{const by={};for(const a of list)(by[Math.floor(a.z/200)]??=[]).push(a);for(const k in by){const o=inst(geo,m,by[k],0);o.computeBoundingSphere();o.boundingSphere.radius+=70;o.frustumCulled=true;g.add(o)}
  if(shadow){const [w,h,d]=shadow,b=box(w,h,d);b.translate(0,h/2,-d/2-.2);const o=inst(b,shM,list,1);o.receiveShadow=false;g.add(o)}};
 const shM=bendy(new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));
 // ---- ground
 const paveT=()=>tex(cv(256,256,(g)=>{g.fillStyle='#8b8a86';g.fillRect(0,0,256,256);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const v=128+rr()*34|0;g.fillStyle=`rgb(${v},${v-1},${v-5})`;g.fillRect(x*64+1.5+(y%2?32:0),y*64+1.5,61,61);if(y%2&&x===3)g.fillRect(-30.5,y*64+1.5,61,61)}for(let i=0;i<900;i++){g.fillStyle=`rgba(${rr()<.5?'0,0,0':'255,255,255'},${rr()*.09})`;g.fillRect(rr()*256,rr()*256,1+rr()*3,1+rr()*3)}}));
 let GM=null;const ground=()=>GM??={pave:mat({map:paveT(),roughness:.9}),kerb:mat({color:0x9b978f,roughness:.85}),tar:mat({map:tRoad,color:0x55565a,roughness:.9}),dark:mat({color:0x4b4a48,roughness:1}),wa:(m=>{waterize(m,0);return m})(mat({color:0x1d3a40,roughness:.1,metalness:.1,normalMap:tWave})),
  white:mat({color:0xd9d7cf,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),yel:mat({color:0xd9a21c,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})};
 // flat rectangles on the ground merged into one mesh: [x0,x1,z0,z1,y]; uv in metres / s
 const flat=(g,l,m,s=4,seg=12)=>{const p=[],n=[],u=[];for(const [x0,x1,z0,z1,y] of l){const k=Math.max(1,Math.ceil((z1-z0)/seg));for(let i=0;i<k;i++){const a=z0+(z1-z0)*i/k,b=z0+(z1-z0)*(i+1)/k;for(const [x,z] of [[x0,a],[x0,b],[x1,b],[x0,a],[x1,b],[x1,a]]){p.push(x,y,z);n.push(0,1,0);u.push(x/s,z/s)}}}const q=new T.BufferGeometry();for(const [k,a,z] of [['position',p,3],['normal',n,3],['uv',u,2]])q.setAttribute(k,new T.Float32BufferAttribute(a,z));const o=new T.Mesh(q,m);o.receiveShadow=true;o.frustumCulled=false;g.add(o);return o};
 const kerbs=(g,l)=>{const p=[],n=[],u=[];const Q=(A,N)=>{for(const i of [0,1,2,0,2,3]){p.push(...A[i]);n.push(...N);u.push(0,0)}};for(const [x,z0,z1,s] of l)for(let a=z0;a<z1-.01;a+=12){const b=Math.min(z1,a+12),f=x,k=x+s*.28,h=.13;
   s>0?Q([[f,0,b],[f,0,a],[f,h,a],[f,h,b]].reverse(),[-1,0,0]):Q([[f,0,a],[f,0,b],[f,h,b],[f,h,a]].reverse(),[1,0,0]);const l0=Math.min(f,k),l1=Math.max(f,k);Q([[l0,h,a],[l0,h,b],[l1,h,b],[l1,h,a]],[0,1,0])}
  const q=new T.BufferGeometry();for(const [k,a,z] of [['position',p,3],['normal',n,3],['uv',u,2]])q.setAttribute(k,new T.Float32BufferAttribute(a,z));const m=ground().kerb;m.side=T.DoubleSide;const o=new T.Mesh(q,m);o.receiveShadow=true;o.frustumCulled=false;g.add(o)};
 // ---- light on the ground at night: soft coloured pools, stretched towards you when the road is wet
 let poolM=null;const pools=(g,l)=>{poolM??=lampMul(bendy(new T.MeshBasicMaterial({map:new T.CanvasTexture(cv(64,64,g=>{const l=g.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,'rgba(255,255,255,.8)');l.addColorStop(.4,'rgba(255,255,255,.3)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.fillRect(0,0,64,64)})),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.3,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.DstColorFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor})),8.);
  const pl=new T.PlaneGeometry(1,1);pl.rotateX(-Math.PI/2);const o=new T.InstancedMesh(pl,poolM,l.length),M=new T.Matrix4(),q=new T.Quaternion();l.forEach(([x,z,w,d,c],i)=>{M.compose(new V3(x,.045,z),q,new V3(w,1,d));o.setMatrixAt(i,M);o.setColorAt(i,new T.Color(c))});o.frustumCulled=false;o.renderOrder=1;o.userData.pool=1;g.add(o);PO.push(o)};
 const PO=[],MV=[];
 // simple car for the other carriageway
 let carG=null;const farCar=()=>carG??=(()=>{const prof=[[-2.1,.35],[2.15,.35],[2.2,.75],[1.25,.95],[.55,1.42],[-.95,1.45],[-1.75,1.0],[-2.15,.92]],s=new T.Shape();prof.forEach(([a,b],i)=>i?s.lineTo(a,b):s.moveTo(a,b));const b=new T.ExtrudeGeometry(s,{depth:1.7,bevelEnabled:true,bevelSize:.06,bevelThickness:.08,bevelSegments:1,steps:1});b.translate(0,0,-.85);b.rotateY(-Math.PI/2);const w=[];for(const z of [1.35,-1.35])for(const x of [.82,-.82])w.push([cyl(.33,.33,.22,12),'#141414',x,.33,z,0,0,Math.PI/2]);
  return join([[b,'#ffffff'],[box(1.5,.36,.05),'#10161b',0,1.18,.93,-.95],[box(1.5,.36,.05),'#10161b',0,1.2,-1.36,.98],[box(1.88,.3,1.25),'#10161b',0,1.2,-.15],...w,[box(.42,.13,.05),'#fff6da',.62,.72,2.22],[box(.42,.13,.05),'#fff6da',-.62,.72,2.22],[box(.42,.13,.05),'#ff2a16',.62,.8,-2.2],[box(.42,.13,.05),'#ff2a16',-.62,.8,-2.2]])})();
 // freeze a chunk: the shared green sign is not added to these cities, they bring their own
 const seal=g=>{g.add=()=>g;return g};
 const MATS=[];const reg=m=>{MATS.push(m);return m};
 let T0=0;
 const API={rr,pick,ri,sh,painter,swatches,Mesh,cells,flat,kerbs,pools,ground,farCar,seal,reg,MV,shM,hiQ,seed:n=>{sd=n},n:{},
  tick(d){T0+=d;for(const f of MV)f(T0)},
  apply(n,night,wet){const t=TH3[n]||{},own=!!t.e2;mG.visible=t.e2!=='own';mRl.visible=!t.norail;if(own){hills.visible=!t.nohill;if(t.ymid){mid1.visible=false;mid2.visible=true}}E2[n]?.night?.(night);for(const m of MATS){m.emissiveIntensity=night?(opt.q>=1?m.userData.ni||1.5:1):m.userData.di??.07;m.envMapIntensity=night?.55:m.userData.env||.9}
   for(const o of PO)o.visible=!!night||!!wet&&0;if(poolM)poolM.opacity=wet?.4:.42;if(GM){GM.pave.roughness=wet?.28:.9;GM.tar.roughness=wet?.25:.9;const k=wet?.62:1;GM.pave.color.setRGB(k,k,k);GM.kerb.color.set(0x9b978f).multiplyScalar(k)}}};
 return API})();
