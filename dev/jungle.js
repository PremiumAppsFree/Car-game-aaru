/* ---------- jungle: a big open forest with hills that can be climbed from any side ---------- */
const JG=(()=>{
const S=new T.Scene(),HALF=600,CEL=4,N=HALF*2/CEL,W1=N+1,EDGE=555,CH=75,NC=HALF*2/CH;
/* x, z, radius, height */
const HILLS=[[230,250,300,80],[-300,190,200,46],[-190,-320,240,60],[330,-210,190,42],[60,-430,130,24],[-430,-90,150,30],[430,90,140,28],[-90,340,160,32],[150,-110,90,12],[-170,40,80,9]];
const POND={x:-105,z:-135,r:46},WL=-.45;
let built=false,q=1,H=null,chunks=[],trunks=new Map(),protos=null,atlas=null,found=new Set(),run={d:0,peaks:0},mm=null,mmc=null,flags=[],water=null,flock=null,ridges=[],motes=null,leaves=null,dustT=0,wT=0;
const LV=[];
const R2=s=>()=>((s=(s*16807)%2147483647)/2147483647);
const sm=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const hsh=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),fx=x-i,fz=z-j,u=fx*fx*(3-2*fx),w=fz*fz*(3-2*fz),a=hsh(i,j),b=hsh(i+1,j),c=hsh(i,j+1),d=hsh(i+1,j+1);return a+(b-a)*u+(c-a)*w+(a-b-c+d)*u*w};
const shape=(x,z)=>{let top=0,sum=0;for(const [hx,hz,r,h] of HILLS){const ang=Math.atan2(x-hx,z-hz),d=Math.hypot(x-hx,z-hz)*(1+(vn(Math.cos(ang)*2.2+hx,Math.sin(ang)*2.2+hz)-.5)*.42);if(d<r){const v=h*.5*(1+Math.cos(Math.PI*d/r));sum+=v;top=Math.max(top,v)}}
 let y=top+(sum-top)*.2+(vn(x/130,z/130)-.5)*5+(vn(x/38,z/38)-.5)*1.700+(vn(x/15,z/15)-.5)*.35+(vn(x/55+7,z/55+2)-.5)*9*Math.min(1,top/30);const d0=Math.hypot(x,z);y*=sm(22,90,d0);
 const e=Math.max(0,Math.max(Math.abs(x),Math.abs(z),d0*.93)-520);y+=Math.min(e*e*.009,34+vn(x/90,z/90)*30);
 const dp=Math.hypot(x-POND.x,z-POND.z);if(dp<95){y=mix(Math.max(y,.3),y,sm(60,95,dp));y=mix(-1.350,y,sm(POND.r*.5,POND.r+14,dp))}return y};
const height=(x,z)=>{if(!H)return 0;const gx=clamp((x+HALF)/CEL,0,N-.001),gz=clamp((z+HALF)/CEL,0,N-.001),i=gx|0,j=gz|0,fx=gx-i,fz=gz-j,k=j*W1+i,a=H[k],b=H[k+1],c=H[k+W1],d=H[k+W1+1];return fx+fz<=1?a+(b-a)*fx+(c-a)*fz:d+(c-d)*(1-fx)+(b-d)*(1-fz)};
const slopeAt=(x,z)=>Math.hypot(height(x+3,z)-height(x-3,z),height(x,z+3)-height(x,z-3))/6;
/* dirt tracks: a loop round the clearing and a track to every hill top */
const TRAILS=(()=>{const L=[],r=R2(91);const loop=[];for(let i=0;i<=40;i++){const a=i/40*6.283,d=170+Math.sin(a*3)*34+Math.sin(a*5+1)*16;loop.push([Math.sin(a)*d,Math.cos(a)*d])}L.push(loop);
 const way=(x0,z0,x1,z1,w)=>{const p=[],dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz),n=Math.max(8,Math.round(l/14));for(let i=0;i<=n;i++){const t=i/n,o=Math.sin(t*Math.PI*w)*l*.07*Math.sin(t*Math.PI);p.push([x0+dx*t-dz/l*o,z0+dz*t+dx/l*o])}return p};
 HILLS.slice(0,8).forEach(([x,z],i)=>L.push(way(0,0,x,z,i%2?3:2)));L.push(way(230,250,-90,340,2),way(-300,190,-430,-90,3),way(330,-210,430,90,2),way(-190,-320,60,-430,2));return L})();
let mask=null;const MS=600;
const trailAt=(x,z)=>mask[clamp((z+HALF)/2|0,0,MS-1)*MS+clamp((x+HALF)/2|0,0,MS-1)];
const strokeTrails=(g,k,w,col)=>{g.strokeStyle=col;g.lineWidth=w*k;g.lineCap=g.lineJoin='round';for(const p of TRAILS){g.beginPath();p.forEach(([x,z],i)=>i?g.lineTo((x+HALF)*k,(z+HALF)*k):g.moveTo((x+HALF)*k,(z+HALF)*k));g.stroke()}};
const ground=()=>{H=new Float32Array(W1*W1);for(let j=0;j<W1;j++)for(let i=0;i<W1;i++)H[j*W1+i]=shape(i*CEL-HALF,j*CEL-HALF);
 {const c=cv(MS,MS,g=>{strokeTrails(g,MS/1200,11,'#fff');g.fillStyle='#fff';for(const [x,z,r] of [[0,0,26],[POND.x,POND.z,POND.r+9],...HILLS.map(h=>[h[0],h[1],13])]){g.beginPath();g.arc((x+HALF)/2,(z+HALF)/2,r/2,0,7);g.fill()}});const d=c.getContext('2d').getImageData(0,0,MS,MS).data;mask=new Uint8Array(MS*MS);for(let i=0;i<mask.length;i++)mask[i]=d[i*4+3]>60?1:0}
 /* one painted colour map for the whole forest floor */
 const B=512,base=cv(B,B,g=>{const im=g.createImageData(B,B),d=im.data;for(let j=0;j<B;j++)for(let i=0;i<B;i++){const x=(i+.5)/B*1200-HALF,z=(j+.5)/B*1200-HALF,y=height(x,z),sl=slopeAt(x,z),n=vn(x/23,z/23),m=vn(x/7,z/7),o=(j*B+i)*4;
  let c=[62+n*34,82+n*30,36+n*14];const soil=sm(.52,.74,vn(x/55+9,z/55+4));c=c.map((v,a)=>mix(v,[104,82,52][a],soil*.75));const rock=Math.max(sm(.48,.66,sl+(m-.5)*.16),sm(72,92,y+(n-.5)*16)*.8);c=c.map((v,a)=>mix(v,[128,120,106][a],rock));const wet=sm(.7,-.1,y)*(Math.hypot(x-POND.x,z-POND.z)<80?1:0);c=c.map((v,a)=>mix(v,[92,78,54][a],wet));
  const dens=sm(.28,.55,vn(x/70+3,z/70+8))*sm(30,70,Math.hypot(x,z))*(1-rock);c=c.map((v,a)=>mix(v,[34,52,24][a]+m*22,dens*.45));const k=.86+m*.28;d[o]=c[0]*k;d[o+1]=c[1]*k;d[o+2]=c[2]*k;d[o+3]=255}g.putImageData(im,0,0)});
 const M=q?2048:1024,map=cv(M,M,g=>{g.imageSmoothingQuality='high';g.drawImage(base,0,0,M,M);const k=M/1200;g.globalAlpha=.55;strokeTrails(g,k,8.500,'#7a5c3a');g.globalAlpha=.8;strokeTrails(g,k,5,'#8a6a45');g.globalAlpha=.55;strokeTrails(g,k,.9,'#5e482e');g.globalAlpha=1;
  const r=R2(5),C=['#57702c','#6d7f35','#3f5224','#8a6b3c','#a08c62','#4a3a24','#7b8c46'];for(let i=0,n=M*M/90;i<n;i++){g.fillStyle=C[r()*C.length|0];g.globalAlpha=.3+r()*.4;g.fillRect(r()*M,r()*M,1+r()*2,1+r()*2)}g.globalAlpha=1});
 mm=cv(256,256,g=>{g.drawImage(base,0,0,256,256);g.globalAlpha=.9;strokeTrails(g,256/1200,7,'#c9a877');g.globalAlpha=1;g.fillStyle='#3f86a8';g.beginPath();g.arc((POND.x+HALF)*256/1200,(POND.z+HALF)*256/1200,POND.r*256/1200,0,7);g.fill()});
 const det=tex(cv(256,256,g=>{g.fillStyle='rgb(126,126,126)';g.fillRect(0,0,256,256);const r=R2(17);for(let i=0;i<2600;i++){const x=r()*256,y=r()*256,a=r()*6.283,l=3+r()*9,v=(r()<.5?60:150)+r()*60|0;g.strokeStyle=`rgb(${v},${v},${v})`;g.globalAlpha=.55;g.lineWidth=1+r()*1.500;for(const ox of [-256,0,256])for(const oy of [-256,0,256]){g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+ox+Math.cos(a)*l,y+oy+Math.sin(a)*l);g.stroke()}}g.globalAlpha=1}),1,1,false);
 const mat0=mat({map:tex(map),roughness:.97,envMapIntensity:.35});mat0.map.wrapS=mat0.map.wrapT=T.ClampToEdgeWrapping;
 mat0.onBeforeCompile=sh=>{sh.uniforms.det={value:det};sh.fragmentShader='uniform sampler2D det;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=(.45+1.1*texture2D(det,vMapUv*310.).r)*(.7+.6*texture2D(det,vMapUv*47.).r);')};mat0.customProgramCacheKey=()=>'jgfloor';
 const CN=8,step=N/CN;for(let cj=0;cj<CN;cj++)for(let ci=0;ci<CN;ci++){const n=Math.ceil(step)+1,i0=Math.round(ci*step),i1=Math.round((ci+1)*step),j0=Math.round(cj*step),j1=Math.round((cj+1)*step),w=i1-i0+1,P=[],Nn=[],U=[],I=[];
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i*CEL-HALF,z=j*CEL-HALF;P.push(x,H[j*W1+i],z);const l=H[j*W1+Math.max(0,i-1)],r=H[j*W1+Math.min(N,i+1)],u=H[Math.max(0,j-1)*W1+i],d=H[Math.min(N,j+1)*W1+i],nl=Math.hypot(l-r,2*CEL,u-d);Nn.push((l-r)/nl,2*CEL/nl,(u-d)/nl);U.push(i/N,1-j/N)}
  for(let j=0;j<j1-j0;j++)for(let i=0;i<i1-i0;i++){const a=j*w+i,b=a+1,c=a+w,d=c+1;I.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);const o=new T.Mesh(g,mat0);o.receiveShadow=true;S.add(o)}};
/* plants: which kinds exist and where each one stands */
const plantAll=()=>{chunks=[];trunks=new Map();for(let i=0;i<NC*NC;i++)chunks.push({i,x:(i%NC+.5)*CH-HALF,z:(Math.floor(i/NC)+.5)*CH-HALF,T:[],near:null,far:null});
 const r=R2(77),STEP=q?8.200:9.500;for(let gz=-HALF+4;gz<HALF-4;gz+=STEP)for(let gx=-HALF+4;gx<HALF-4;gx+=STEP){const x=gx+(r()-.5)*STEP*.8,z=gz+(r()-.5)*STEP*.8,a=r(),b=r(),s=r(),k0=r();
  if(trailAt(x,z)||Math.hypot(x,z)<30)continue;const y=height(x,z),sl=slopeAt(x,z),dens=vn(x/70+3,z/70+8);if(a>.35+dens*.95||y<WL+.5||(sl>.55&&a>.3)||(y>76&&a>.35))continue;
  const k=y>30&&k0<.45?'cyp':y<8&&k0<.16?'palm':k0<.22?'palm':k0<.28?'ban':k0<.55?'ash':'oak',sc=(k==='ban'?.9:1.150)+s*(k==='palm'?.5:.9)+(dens>.6&&b<.06?.8:0);
  const t={k,x,y:y-.15,z,r:b*6.283,s:sc,c:.78+r()*.32};const ci=clamp((x+HALF)/CH|0,0,NC-1),cj=clamp((z+HALF)/CH|0,0,NC-1);chunks[cj*NC+ci].T.push(t);
  if(k!=='ban'){const key=(x/12+64|0)*1000+(z/12+64|0);(trunks.get(key)||trunks.set(key,[]).get(key)).push({x,z,r:(k==='oak'?.24:k==='ash'?.19:.17)*sc+.04})}}};
const kinds=()=>{const v=veg;protos={oak:[[v.oak[0],mK],[v.oak[1],v.mL]],ash:[[v.ash[0],mK],[v.ash[1],v.mA]],cyp:[[v.cyp[0],mK],[v.cyp[1],v.mN]],palm:[[v.palm[0],mK],[v.palm[1],v.mF]],ban:[[v.banana[0],mK],[v.banana[1],v.mB]]}};
/* a picture of each tree, used for the far forest */
const KN=['oak','ash','cyp','palm','ban'];
const pictures=()=>{const P=256,c=cv(P*KN.length,P,()=>{}),g=c.getContext('2d'),rt=new T.WebGLRenderTarget(P,P),sc=new T.Scene(),px=new Uint8Array(P*P*4),dim={};const l=new T.DirectionalLight(0xfff0d8,2.2);l.position.set(-.5,1,.8);sc.add(l,new T.HemisphereLight(0xd8e8ff,0x55603a,1.500));
 const old=R.getClearColor(new T.Color()),oa=R.getClearAlpha(),ort=R.getRenderTarget(),om=R.shadowMap.enabled;R.setClearColor(0x000000,0);
 KN.forEach((k,n)=>{const ms=protos[k].map(([geo,m])=>new T.Mesh(geo,m)),bb=new T.Box3();for(const m of ms){sc.add(m);m.geometry.computeBoundingBox();bb.union(m.geometry.boundingBox)}const w=Math.max(bb.max.x,-bb.min.x,bb.max.z,-bb.min.z)*2,h=bb.max.y,cam2=new T.OrthographicCamera(-w/2,w/2,h,0,1,200);cam2.position.set(0,0,60);dim[k]=[w,h];
  R.setRenderTarget(rt);R.clear();R.render(sc,cam2);R.readRenderTargetPixels(rt,0,0,P,P,px);const im=g.createImageData(P,P);for(let y=0;y<P;y++)for(let x=0;x<P;x++){const a=((P-1-y)*P+x)*4,b=(y*P+x)*4;for(let j=0;j<3;j++)im.data[b+j]=255*Math.pow(px[a+j]/255,1/2.2);im.data[b+3]=px[a+3]}g.putImageData(im,n*P,0);for(const m of ms)sc.remove(m)});
 R.setRenderTarget(ort);R.setClearColor(old,oa);R.shadowMap.enabled=om;rt.dispose();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 atlas={dim,mat:new T.MeshLambertMaterial({map:t,alphaTest:.45,side:T.DoubleSide,vertexColors:true})}};
const farMesh=ch=>{const P=[],U=[],Nn=[],C=[],I=[];for(const t of ch.T){const n=KN.indexOf(t.k),[w,h]=atlas.dim[t.k],W2=w*t.s/2,Hh=h*t.s,u0=n/KN.length+.002,u1=(n+1)/KN.length-.002;for(const a of [t.r,t.r+1.571]){const dx=Math.cos(a)*W2,dz=Math.sin(a)*W2,b=P.length/3;P.push(t.x-dx,t.y,t.z-dz,t.x+dx,t.y,t.z+dz,t.x+dx,t.y+Hh,t.z+dz,t.x-dx,t.y+Hh,t.z-dz);U.push(u0,0,u1,0,u1,1,u0,1);for(let j=0;j<4;j++){Nn.push(0,1,0);C.push(t.c,t.c,t.c)}I.push(b,b+1,b+2,b,b+2,b+3)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeBoundingSphere();const o=new T.Mesh(g,atlas.mat);S.add(o);return o};
let rockGeo=null,rockMt=null;
const rocks=()=>{rockGeo=new T.IcosahedronGeometry(1,1);const p=rockGeo.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=.7+vn(v.x*2.3+5,v.y*2.3+v.z*1.7)*.65;p.setXYZ(i,v.x*k,v.y*k*.7,v.z*k)}rockGeo.computeVertexNormals();
 const u=window.PHT?.rock;let m=null;if(u){m=new T.TextureLoader().load(u);m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(2,2);m.colorSpace=T.SRGBColorSpace}rockMt=new T.MeshStandardMaterial({map:m,color:m?0xb9b3a6:0x77736a,roughness:.95})};
const M4=new T.Matrix4(),QT=new T.Quaternion(),EU=new T.Euler(),P3=new T.Vector3(),S3=new T.Vector3(),CL=new T.Color();
const many2=(grp,geo,m,l,shadow,tint)=>{if(!geo||!l.length)return;const o=new T.InstancedMesh(geo,m,l.length);l.forEach((a,i)=>{M4.compose(P3.set(a.x,a.y,a.z),QT.setFromEuler(EU.set(a.rx||0,a.r,a.rz||0)),S3.set(a.s*(a.sx||1),a.s*(a.sy||1),a.s*(a.sx||1)));o.setMatrixAt(i,M4);if(tint&&a.c)o.setColorAt(i,CL.setScalar(a.c))});o.castShadow=shadow;o.receiveShadow=true;o.computeBoundingSphere();grp.add(o)};
const nearGroup=ch=>{const g=new T.Group(),r=R2(1000+ch.i*13);for(const k of KN){const l=ch.T.filter(t=>t.k===k);protos[k].forEach(([geo,m],j)=>many2(g,geo,m,l,q>0,j>0))}
 const tuft=[],bush=[],fern=[],leaf=[],rk=[];const put=(list,n,f)=>{for(let i=0;i<n;i++){const x=ch.x+(r()-.5)*CH,z=ch.z+(r()-.5)*CH,a=r(),b=r(),c=r();if(Math.abs(x)>EDGE+20||Math.abs(z)>EDGE+20)continue;const y=height(x,z);if(y<WL+.15)continue;const o=f(x,y,z,a,b,c);if(o)list.push(o)}};
 const D=[.45,.8,1][q];
 put(tuft,Math.round(900*D),(x,y,z,a,b,c)=>trailAt(x,z)&&a<.94?null:y>55&&a<.8?null:{x,y:y-.05,z,r:b*6,s:.3+c*.55,sx:1.500,c:.75+a*.4});
 put(bush,Math.round(110*D),(x,y,z,a,b,c)=>trailAt(x,z)||y>52?null:{x,y:y-.25,z,r:b*6,s:.45+c*.8,c:.7+a*.4});
 put(fern,Math.round(130*D),(x,y,z,a,b,c)=>trailAt(x,z)||y>45?null:{x,y:y-6.900*(.2+c*.14),z,r:b*6,s:.2+c*.14,c:.8+a*.4});
 put(leaf,Math.round(28*D),(x,y,z,a,b,c)=>trailAt(x,z)||y>30?null:{x,y:y-.5,z,r:b*6,s:.35+c*.3,c:.8+a*.3});
 put(rk,q?16:8,(x,y,z,a,b,c)=>{if(trailAt(x,z))return null;const s=.25+c*c*c*1.100;return {x,y:y+s*.12,z,r:b*6,rx:a*.4,rz:c*.4,s}});
 many2(g,veg.tuft,veg.mT,tuft,false,true);many2(g,veg.bush[1],veg.mL,bush,q>1,true);many2(g,veg.palm[1],veg.mF,fern,false,true);many2(g,veg.banana[1],veg.mB,leaf,false,true);many2(g,rockGeo,rockMt,rk,q>0,false);S.add(g);return g};
const NEAR=()=>[60,85,125][q],FARD=()=>[270,420,560][q];
let lastX=1e9,lastZ=1e9;
const drop=ch=>{if(ch.near){S.remove(ch.near);for(const o of ch.near.children)o.dispose();ch.near=null}};
/* keeps only the chunks around the car built and visible; builds a few each frame */
const stream=(x,z,all)=>{let budget=all?999:1;const nd=NEAR(),fd=FARD();const order=[];for(const ch of chunks){const d=Math.hypot(ch.x-x,ch.z-z)-CH*.5;order.push([d,ch])}order.sort((a,b)=>a[0]-b[0]);
 for(const [d,ch] of order){const near=d<nd+(ch.near&&ch.near.visible?14:0);if(near&&!ch.near&&budget>0){ch.near=nearGroup(ch);budget--}
  if(ch.near){ch.near.visible=near;if(d>nd+160)drop(ch)}
  const far=d<fd&&!(near&&ch.near);if(far&&!ch.far&&ch.T.length)ch.far=farMesh(ch);if(ch.far)ch.far.visible=far}};
const scenery=()=>{
 const w=new T.Mesh(new T.CircleGeometry(POND.r+16,48),mat({color:0x1f4a44,roughness:.22,metalness:.1,transparent:true,opacity:.84,envMapIntensity:.45}));w.rotation.x=-Math.PI/2;w.position.set(POND.x,WL,POND.z);w.receiveShadow=true;S.add(w);water=w;
 /* far ridges beyond the edge of the map */
 ridges=[];for(const [rad,hh,col] of [[900,120,0x4f6a58],[1150,200,0x718a8c]]){const n=240,P=[],I=[];for(let i=0;i<=n;i++){const a=i/n*6.283,h=hh*(.45+vn(Math.cos(a)*3+rad,Math.sin(a)*3)*.8+vn(Math.cos(a)*9,Math.sin(a)*9+rad)*.25+vn(Math.cos(a)*40,Math.sin(a)*40)*.06);P.push(Math.sin(a)*rad,-10,Math.cos(a)*rad,Math.sin(a)*rad,h,Math.cos(a)*rad);if(i<n){const b=i*2;I.push(b,b+1,b+2,b+1,b+3,b+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);const o=new T.Mesh(g,new T.MeshBasicMaterial({color:col,fog:false,side:T.DoubleSide}));o.frustumCulled=false;o.userData.c=col;ridges.push(o);S.add(o)}
 /* a flag on every hill top */
 const pole=cyl(.06,.08,6,6),cloth=new T.PlaneGeometry(2,1.200,6,1);cloth.translate(1,0,0);flags=HILLS.slice(0,8).map(([x,z],i)=>{let bx=x,bz=z,by=height(x,z);for(let a=-24;a<=24;a+=6)for(let b=-24;b<=24;b+=6){const y=height(x+a,z+b);if(y>by){by=y;bx=x+a;bz=z+b}}const g=new T.Group(),p=new T.Mesh(pole,mat({color:0xd9d4c8,roughness:.6}));p.position.y=3;p.castShadow=true;const f=new T.Mesh(cloth,mat({color:0xc4251b,roughness:.8,side:T.DoubleSide}));f.position.y=5.300;g.add(p,f);g.position.set(bx,by,bz);S.add(g);return {x:bx,z:bz,y:by,f,i}});
 /* birds circling above the trees */
 {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,.25,1.1,0,-.2,0,0,-.15,0,0,.25,0,0,-.15,-1.1,0,-.2],3));flock=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0x14161a,side:T.DoubleSide}),24);flock.frustumCulled=false;S.add(flock)}};
const air=()=>{const n=q?900:400,p=new Float32Array(n*3),r=R2(33);for(let i=0;i<n;i++){p[i*3]=r()*40;p[i*3+1]=r()*9;p[i*3+2]=r()*40}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));
 const dot=tex(cv(32,32,c=>{const gr=c.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,244,214,1)');gr.addColorStop(1,'rgba(255,244,214,0)');c.fillStyle=gr;c.fillRect(0,0,32,32)}));
 const u={t:{value:0},eye:{value:new T.Vector3()}};const m=new T.PointsMaterial({map:dot,size:.07,transparent:true,opacity:.55,depthWrite:false});
 m.onBeforeCompile=sh=>{sh.uniforms.t=u.t;sh.uniforms.eye=u.eye;sh.vertexShader='uniform float t;uniform vec3 eye;\n'+sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;transformed.x+=t*.55+sin(t*.7+position.z)*.6;transformed.z+=t*.2+cos(t*.6+position.x)*.6;transformed.y+=sin(t*.9+position.x*2.)*.35;transformed.xz=mod(transformed.xz-eye.xz,40.)-20.+eye.xz;transformed.y+=eye.y-3.5;')};m.customProgramCacheKey=()=>'jgmote';
 motes=new T.Points(g,m);motes.frustumCulled=false;motes.userData.u=u;S.add(motes);
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute([0,0,.09,.045,0,0,0,0,-.09,0,0,.09,0,0,-.09,-.045,0,0],3));lg.computeVertexNormals();const nl=q?110:50;leaves=new T.InstancedMesh(lg,new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide}),nl);leaves.frustumCulled=false;const C=[0x8a9a3a,0xb59a42,0x7a5a2c,0x5f7a2e];LV.length=0;for(let i=0;i<nl;i++){leaves.setColorAt(i,new T.Color(C[i%4]));LV.push({x:r()*36,y:r()*9,z:r()*36,p:r()*6.28,v:.5+r()*.7})}S.add(leaves)};
const breeze=dt=>{wT+=dt;const u=motes.userData.u;u.t.value=wT;u.eye.value.copy(cam.position);const ex=cam.position.x,ez=cam.position.z,wrap=(v,e)=>((v-e)%36+36)%36-18+e;
 LV.forEach((l,i)=>{l.y-=l.v*dt;const x=wrap(l.x+wT*.8+Math.sin(wT*1.3+l.p)*.9,ex),z=wrap(l.z+wT*.3+Math.cos(wT*1.1+l.p)*.9,ez),g=height(x,z);if(l.y<0)l.y+=9;BM.compose(BP.set(x,g+l.y,z),BQ.setFromEuler(BE.set(wT*2.2+l.p,l.p+wT,Math.sin(wT*3+l.p))),B1.set(1,1,1));leaves.setMatrixAt(i,BM)});leaves.instanceMatrix.needsUpdate=true};
const build=()=>{built=true;q=clamp(opt.q|0,0,2);const sk=new T.Mesh(sky.geometry,skyM);sk.frustumCulled=false;sk.renderOrder=-1;S.add(sk);S.userData.sky=sk;S.fog=new T.Fog(0xb9c4c1,90,[760,1100,1450][q]);
 ground();kinds();pictures();rocks();plantAll();scenery();air();
 const su=new T.DirectionalLight(0xffe2b8,3.6),he=new T.HemisphereLight(0xbfd8ee,0x4a5232,.8),bm=new T.SpotLight(0xfff0d2,0,190,.42,.75,1.700);su.castShadow=true;su.shadow.mapSize.set(q?1536:1024,q?1536:1024);{const c=su.shadow.camera;c.left=c.bottom=-40;c.right=c.top=40;c.near=20;c.far=260;su.shadow.bias=-.0004;su.shadow.normalBias=.06}S.add(su,su.target,he,bm,bm.target);Object.assign(S.userData,{su,he,bm});mmap()};
/* round map in the corner */
const mmap=()=>{if(mmc)return;mmc=document.createElement('canvas');mmc.id='jmap';mmc.width=mmc.height=220;document.body.appendChild(mmc)};
const drawMap=()=>{const g=mmc.getContext('2d'),k=256/1200,Z=2.2,px=(me.x+HALF)*k,pz=(me.z+HALF)*k;g.clearRect(0,0,220,220);g.save();g.beginPath();g.arc(110,110,106,0,7);g.clip();g.fillStyle='#24301c';g.fillRect(0,0,220,220);g.translate(110,110);g.rotate(me.h-Math.PI);g.scale(Z,Z);g.translate(-px,-pz);g.drawImage(mm,0,0);for(const f of flags){g.fillStyle=found.has(f.i)?'#6fd08c':'#ff5a3c';g.beginPath();g.arc((f.x+HALF)*k,(f.z+HALF)*k,2.6,0,7);g.fill()}g.restore();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=4;g.beginPath();g.arc(110,110,106,0,7);g.stroke();g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=2.500;g.beginPath();g.moveTo(110,92);g.lineTo(122,124);g.lineTo(110,117);g.lineTo(98,124);g.closePath();g.fill();g.stroke()};
const place0=()=>{Object.assign(me,{x:0,z:-8,px:0,pz:-8,h:0,ph:0,vx:0,vz:0,v:0,r:0,vy:0,air:0,pt:0,rl:0,wa:0,wt:0,steer:0,gear:1,d:0,idx:0,nos:.7});me.y=me.py=me.ry=height(0,-8)};
const start=()=>{if(built&&q!==clamp(opt.q|0,0,2)){for(const ch of chunks)drop(ch);S.clear();built=false}if(!built)build();act=S;S.add(me.m.g,puff.o,skid.o);S.environment=scene.environment;const u=S.userData;u.su.color.copy(sun.color);u.su.intensity=sun.intensity;u.he.color.copy(hemi.color);u.he.groundColor.copy(hemi.groundColor);u.he.intensity=hemi.intensity;S.fog.color.copy(scene.fog.color);u.bm.visible=!!opt.night;atlas.mat.color.setScalar(opt.night?.18:1);motes.visible=!opt.wet;for(const o of ridges)o.material.color.set(o.userData.c).multiplyScalar(opt.night?.08:1);
 found=new Set();run={d:0,peaks:0,total:flags.length};place0();stream(0,-8,true);mmc.hidden=false;document.body.dataset.ar=1;document.body.dataset.jg=1};
const stop=()=>{if(mmc)mmc.hidden=true;delete document.body.dataset.jg;me.rl=0;windK.value=1};
const push=(c,nx,nz,ov,s,k)=>{c.x+=nx*ov;c.z+=nz*ov;const v=c.vx*nx+c.vz*nz;if(v<0){c.vx-=nx*v*1.250;c.vz-=nz*v*1.250;const lf=nx*s+nz*k,p=-v;if(p>6&&c.hitT<=0)DMG.hitCar(c,Math.abs(lf)>.6?(lf<0?'front':'rear'):(nx*k-nz*s>0?'right':'left'),Math.min(25,(p-5)*.9),0);if(p>.8)bump(c,p,c.x-nx,c.z-nz)}};
const solid=c=>{const s=Math.sin(c.h),k=Math.cos(c.h),bike=c.m?.k.bike,half=bike?.7:1.350,rad=bike?.35:.85;
 for(const lz of [half,0,-half]){const x=c.x+s*lz,z=c.z+k*lz,gx=x/12+64|0,gz=z/12+64|0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const l=trunks.get((gx+a)*1000+gz+b);if(l)for(const t of l){const dx=c.x+s*lz-t.x,dz=c.z+k*lz-t.z,d=Math.hypot(dx,dz),m=rad+t.r;if(d<m&&d>1e-4)push(c,dx/d,dz/d,m-d,s,k)}}}
 for(const ax of ['x','z'])if(Math.abs(c[ax])>EDGE){const sg=Math.sign(c[ax]);push(c,ax==='x'?-sg:0,ax==='z'?-sg:0,Math.abs(c[ax])-EDGE,s,k)}};
const fly=(c,dt)=>{if(!c.air)return false;c.air+=dt;c.vy-=9.81*dt;c.x+=c.vx*dt;c.z+=c.vz*dt;c.y+=c.vy*dt;c.h=wrapA(c.h-c.r*dt*.5);c.pt=mix(c.pt,clamp(Math.atan2(c.vy,Math.hypot(c.vx,c.vz)+4),-.4,.5),1-Math.exp(-1.800*dt));c.rl=mix(c.rl||0,0,1-Math.exp(-2*dt));c.slip=0;c.drift=false;c.stunt=true;c.spin=c.burnout=false;tank(c,false,dt);
 const g=height(c.x,c.z);if(c.y<=g){const sl=(height(c.x+c.vx*.1,c.z+c.vz*.1)-g)/.1,p=Math.max(0,sl-c.vy);c.y=g;if(c.air>.25){hit=Math.max(hit,Math.min(1,p/10));thud(Math.min(1,.2+p/12));buzz(40);c.m.pv+=p*.2;if(p>10)DMG.hitCar(c,'front',(p-10)*6,0);for(let i=0;i<10;i++)puff.add(c.x+rnd()*2-1,c.y+.15,c.z+rnd()*3-1.500,c.vx*.4,.7,c.vz*.4,.5,.9,[.55,.46,.32],.4)}c.air=0;c.vy=sl}solid(c);return true};
const post=(c,dt)=>{const g=height(c.x,c.z),pred=c.y+c.vy*dt-4.900*dt*dt,sp=Math.hypot(c.vx,c.vz);if(sp>14&&pred-g>.035){c.air=.001}else{const vy=clamp((g-c.y)/dt,-30,30);c.vy=mix(c.vy,vy,1-Math.exp(-30*dt));c.y=g}
 const s=Math.sin(c.h),k=Math.cos(c.h),f=height(c.x+s*1.300,c.z+k*1.300),b=height(c.x-s*1.300,c.z-k*1.300),lf=height(c.x+k*.85,c.z-s*.85),rt=height(c.x-k*.85,c.z+s*.85),ee=1-Math.exp(-12*dt);c.pt=mix(c.pt,Math.atan2(f-b,2.600),ee);c.rl=mix(c.rl||0,Math.atan2(lf-rt,1.700),ee);
 if(g<WL-.05&&!c.air){const dr=Math.exp(-1.100*dt);c.vx*=dr;c.vz*=dr;if(sp>3&&Math.random()<sp*.012)puff.add(c.x+rnd()*2-1,WL+.1,c.z+rnd()*2-1,c.vx*.3,1.500+rnd()*2,c.vz*.3,.3,.7,[.8,.88,.9],.45)}
 /* dust thrown up by the wheels */
 if(g>WL&&!c.air&&sp>2.500){dustT+=dt*Math.min(40,sp*(trailAt(c.x,c.z)?1.500:.7));while(dustT>1){dustT--;const w=(Math.random()<.5?-1:1)*(c.m?.k.bike?.1:.8),dx=c.x-s*1.500+k*w,dz=c.z-k*1.500-s*w,dry=opt.wet?0:1;puff.add(dx,height(dx,dz)+.15,dz,c.vx*.25+rnd()-.5,.35+rnd()*.6,c.vz*.25+rnd()-.5,.35+Math.min(.5,sp*.012),1.300+rnd(),dry?[.62,.49,.32]:[.3,.25,.18],trailAt(c.x,c.z)?.34:.2)}}
 solid(c)};
let px0=null,pz0=0,mmT=0;
const tick=dt=>{if(px0!==null){const d=Math.hypot(me.x-px0,me.z-pz0);if(d<8)run.d+=d}px0=me.x;pz0=me.z;for(const f of flags)if(!found.has(f.i)&&Math.hypot(me.x-f.x,me.z-f.z)<12){found.add(f.i);run.peaks=found.size;opt.coins+=100;save();say(found.size===flags.length?'Every hill climbed  +100 coins':'Hill top reached  +100 coins',2.500);thud(.3)}};
const roll=()=>{};
const up=new T.Vector3(),fw=new T.Vector3(),rtv=new T.Vector3(),mt=new T.Matrix4();
/* the car sits on the slope: nose along the ground, roll across it */
const tilt=(g,c,h)=>{const pt=c.pt||0,rl=c.rl||0;fw.set(Math.sin(h)*Math.cos(pt),Math.sin(pt),Math.cos(h)*Math.cos(pt));rtv.set(Math.cos(h)*Math.cos(rl),Math.sin(rl),-Math.sin(h)*Math.cos(rl));up.crossVectors(fw,rtv).normalize();rtv.crossVectors(up,fw).normalize();g.quaternion.setFromRotationMatrix(mt.makeBasis(rtv,up,fw))};
const look=(p,at,c)=>{const gy=height(p.x,p.z)+1.150;if(p.y<gy)p.y=gy;for(const f of [.33,.66]){const x=mix(p.x,c.rx,f),z=mix(p.z,c.rz,f),need=height(x,z)+.7,y=mix(p.y,c.ry+1,f);if(y<need)p.y+=(need-y)/(1-f)}at.y+=Math.sin(clamp(c.pt||0,-.5,.5))*3.500};
const BM=new T.Matrix4(),BQ=new T.Quaternion(),BE=new T.Euler(),BP=new T.Vector3(),B1=new T.Vector3();
let tm=0;const light=()=>{if(!built||act!==S)return;const u=S.userData;u.sky.position.copy(cam.position);V.set(Math.round(me.rx*2)/2,me.ry,Math.round(me.rz*2)/2);u.su.target.position.copy(V);u.su.position.copy(V).addScaledVector(SUN,130);aim(u.bm,me);
 const inMenu=state==='menu';breeze(Math.min(.05,Math.max(0,clock-(light.c||clock))));light.c=clock;stream(cam.position.x,cam.position.z,false);tm+=.016;windK.value=1.700;
 for(const f of flags){f.f.rotation.y=Math.sin(tm*.6)*.4;const p=f.f.geometry.attributes.position;if(f.i===0){for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin(tm*6-x*3)*.12*x)}p.needsUpdate=true}}
 for(let i=0;i<24;i++){const g=i/8|0,a=tm*.09*(g%2?-1:1)+i*.37+g*2.100,rr=55+g*40+(i%8)*3,cx=[0,230,-190][g],cz=[60,250,-320][g],y=[30,110,88][g]+Math.sin(tm+i)*2;BM.compose(BP.set(cx+Math.sin(a)*rr,y,cz+Math.cos(a)*rr),BQ.setFromEuler(BE.set(0,a+(g%2?-1.571:1.571),0)),B1.set(1,1,1));flock.setMatrixAt(i,BM)}flock.instanceMatrix.needsUpdate=true;
 if(!inMenu&&++mmT%3===0)drawMap()};
return {S,start,stop,fly,post,roll,tick,light,height,tilt,look,place0,run:()=>run,get chunks(){return chunks},get trunks(){return trunks},HILLS,flags:()=>flags,solids:[]}})();
/* the open-world mode is either the stunt arena or the jungle */
const AR=(()=>{let cur=null;const o={ramps:AR0.ramps,
 get jung(){return cur===JG},get on(){return !!cur},get S(){return cur===JG?JG.S:AR0.S},get solids(){return AR0.solids},get trunks(){return JG.trunks},
 run:()=>cur===JG?JG.run():AR0.run(),
 start(){o.stop();if(opt.ow==='jungle'){JG.start();cur=JG}else{AR0.start();cur=AR0}},
 stop(){if(!cur)return;if(cur===JG)JG.stop();cur=null;AR0.stop();if(act===JG.S){act=scene;scene.add(me.m.g,puff.o,skid.o);delete document.body.dataset.ar;me.air=0;me.pt=0}}};
 for(const k of ['fly','post','roll','tick','light','height'])o[k]=(...a)=>(cur===JG?JG:AR0)[k](...a);return o})();
