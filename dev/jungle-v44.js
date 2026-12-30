/* ---------- jungle: open forest, hills, a river with fish, ruts, torn grass and trees that can be knocked over ---------- */
const JG=(()=>{
const S=new T.Scene(),HALF=600,CEL=4,N=HALF*2/CEL,W1=N+1,EDGE=560,WL=-.45;
/* x, z, radius, height */
const HILLS=[[235,255,310,72],[-300,200,230,44],[-215,-370,230,52],[350,-190,200,38],[60,-450,120,16],[-455,-60,140,24],[450,80,150,24],[-90,350,190,32],[150,-60,90,9],[-190,60,95,9]];
const LAKE={x:-105,z:-150,r:50};
const RIVER=[[-660,-215],[-520,-205],[-410,-235],[-320,-185],[-215,-150],[-105,-150],[10,-172],[85,-215],[160,-225],[205,-300],[195,-390],[255,-480],[250,-660]];
let built=false,q=1,H=null,Rv=null,found=new Set(),run={d:0,peaks:0},mm=null,mmc=null,flags=[],flock=null,ridges=[],K=null,veg0=null,wT=0;
const R2=s=>()=>((s=(s*16807)%2147483647)/2147483647);
const sm=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const hsh=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),fx=x-i,fz=z-j,u=fx*fx*(3-2*fx),w=fz*fz*(3-2*fz),a=hsh(i,j),b=hsh(i+1,j),c=hsh(i,j+1),d=hsh(i+1,j+1);return a+(b-a)*u+(c-a)*w+(a-b-c+d)*u*w};
/* smooth river line, then the distance to it */
const RV=(()=>{const p=[];for(let i=1;i<RIVER.length-2;i++)for(let k=0;k<12;k++){const t=k/12,[a,b,c,d]=[RIVER[i-1],RIVER[i],RIVER[i+1],RIVER[i+2]],f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);p.push([f(0),f(1)])}p.unshift(RIVER[0]);p.push(RIVER[RIVER.length-2],RIVER[RIVER.length-1]);return p})();
const rivD=(x,z)=>{let m=1e9;for(let i=1;i<RV.length;i++){const [ax,az]=RV[i-1],[bx,bz]=RV[i],dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1),d=(x-ax-dx*t)**2+(z-az-dz*t)**2;if(d<m)m=d}return Math.min(Math.sqrt(m),Math.hypot(x-LAKE.x,z-LAKE.z)-LAKE.r+9)};
/* dirt tracks: a loop round the clearing and a track to every hill top */
const TRAILS=(()=>{const L=[],loop=[];for(let i=0;i<=48;i++){const a=i/48*6.283,d=118+Math.sin(a*3)*18+Math.sin(a*5+1)*9;loop.push([Math.sin(a)*d,Math.cos(a)*d*.92+18])}L.push(loop);
 const way=(x0,z0,x1,z1,w)=>{const p=[],dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz),n=Math.max(8,Math.round(l/12));for(let i=0;i<=n;i++){const t=i/n,o=Math.sin(t*Math.PI*w)*l*.065*Math.sin(t*Math.PI);p.push([x0+dx*t-dz/l*o,z0+dz*t+dx/l*o])}return p};
 HILLS.slice(0,8).forEach(([x,z],i)=>L.push(way(0,0,x,z,i%2?3:2)));L.push(way(235,255,-90,350,2),way(-300,200,-455,-60,3),way(350,-190,450,80,2),way(-215,-370,60,-450,2));return L})();
let trk=null;const MS=600;
const trailAt=(x,z)=>trk[clamp((z+HALF)/2|0,0,MS-1)*MS+clamp((x+HALF)/2|0,0,MS-1)]/255;
const stroke=(g,k,w,col)=>{g.strokeStyle=col;g.lineWidth=w*k;g.lineCap=g.lineJoin='round';for(const p of TRAILS){g.beginPath();p.forEach(([x,z],i)=>i?g.lineTo((x+HALF)*k,(z+HALF)*k):g.moveTo((x+HALF)*k,(z+HALF)*k));g.stroke()}};
const shape=(x,z,rd)=>{let top=0,sum=0;for(const [hx,hz,r,h] of HILLS){const a=Math.atan2(x-hx,z-hz),d=Math.hypot(x-hx,z-hz)*(1+(vn(Math.cos(a)*2.2+hx,Math.sin(a)*2.2+hz)-.5)*.36);if(d<r){const v=h*.5*(1+Math.cos(Math.PI*d/r));sum+=v;top=Math.max(top,v)}}
 let y=top+(sum-top)*.2+vn(x/130,z/130)*5+(vn(x/38,z/38)-.5)*1.6+(vn(x/13,z/13)-.5)*.4+(vn(x/60+7,z/60+2)-.5)*7*Math.min(1,top/30);const d0=Math.hypot(x,z);y=mix(.55,y,sm(26,95,d0));
 const e=Math.max(0,Math.max(Math.abs(x),Math.abs(z))-530);y+=Math.min(e*e*.012,30+vn(x/70,z/70)*26);
 y=Math.max(y,.35);
 /* the river and the lake are cut into the land; tracks cross at shallow fords */
 const bank=mix(.25+vn(x/9,z/9)*.5,y,sm(10,62,rd));if(rd<62)y=Math.min(y,bank);
 if(rd<13){const bed=mix(-1.75,-2.7,sm(-8,-34,rd))+(vn(x/7,z/7)-.5)*.35,ford=trailAt(x,z)*(rd>-9?1:0);y=mix(mix(bed,-.82,ford),y,sm(4.5+vn(x/16,z/16)*3,12.5,rd))}return y};
const height=(x,z)=>{if(!H)return 0;const gx=clamp((x+HALF)/CEL,0,N-.001),gz=clamp((z+HALF)/CEL,0,N-.001),i=gx|0,j=gz|0,fx=gx-i,fz=gz-j,k=j*W1+i,a=H[k],b=H[k+1],c=H[k+W1],d=H[k+W1+1];return fx+fz<=1?a+(b-a)*fx+(c-a)*fz:d+(c-d)*(1-fx)+(b-d)*(1-fz)};
const slopeAt=(x,z)=>Math.hypot(height(x+3,z)-height(x-3,z),height(x,z+3)-height(x,z-3))/6;
const dens=(x,z)=>sm(.16,.5,vn(x/62+3,z/62+8))*sm(24,46,Math.hypot(x,z));
let pendT=0,picOK=false,shoot=null;const loadT=(u,srgb,rep=true)=>{pendT++;const d=()=>{pendT--},t=new T.TextureLoader().load(u,d,undefined,d);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=q?8:2;return t};
const U={jt:{value:0},rutT:{value:null},rutC:{value:new T.Vector2()},hT:{value:null},spl:{value:null},eye:{value:new T.Vector3()},carP:{value:new T.Vector4()},sunV:{value:new T.Vector3()},carB:{value:new T.Vector4()},lit:{value:1}};
const RW=64;

/* ---------- ground ---------- */
let WT=null;const waveT=()=>{if(WT)return WT;const c=256,nm=cv(c,c,g=>{const im=g.createImageData(c,c),r=R2(7),W=Array.from({length:26},()=>{const a=r()*6.283,k=2+Math.floor(r()*13);return [Math.round(Math.cos(a)*k),Math.round(Math.sin(a)*k),r()*6.283,1/Math.pow(k,.75)]});for(let y=0;y<c;y++)for(let x=0;x<c;x++){let dx=0,dy=0;for(const [a,b,p,w] of W){const t=(a*x+b*y)/c*6.283+p,s=Math.cos(t)*w;dx+=a*s;dy+=b*s}const o=(y*c+x)*4;im.data[o]=128+clamp(dx*9,-127,127);im.data[o+1]=128+clamp(dy*9,-127,127);im.data[o+2]=255;im.data[o+3]=255}g.putImageData(im,0,0)});return WT=tex(nm,1,1,false)};
/* fallen leaves, drawn so that the picture repeats without a seam */
const litterTex=()=>{const n=q?1024:512,t=tex(cv(n,n,g=>{const r=R2(23);g.fillStyle='#4a3b29';g.fillRect(0,0,n,n);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${r()<.5?'24,18,11':'104,84,58'},.25)`;const w=n*(.002+r()*.006);g.fillRect(r()*n,r()*n,w,w)}
 const C=[[112,82,46],[134,101,58],[88,62,36],[150,122,72],[70,52,33],[96,92,50],[120,72,40],[160,138,92]];for(let i=0;i<1900;i++){const x=r()*n,y=r()*n,a=r()*6.283,l=n*(.016+r()*.026),w=l*(.3+r()*.26),c=C[r()*C.length|0],k=(.42+.62*i/1900)*(.8+r()*.4),bend2=(r()-.5)*w;for(const ox of [-n,0,n])for(const oy of [-n,0,n]){if(x+ox<-l*2||x+ox>n+l*2||y+oy<-l*2||y+oy>n+l*2)continue;g.save();g.translate(x+ox,y+oy);g.rotate(a);const p=()=>{g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(-l*.1,-w+bend2,l,0);g.quadraticCurveTo(-l*.1,w+bend2,-l,0);g.closePath()};g.fillStyle='rgba(8,5,2,.42)';g.translate(l*.07,l*.09);p();g.fill();g.translate(-l*.07,-l*.09);const gd=g.createLinearGradient(0,-w,0,w);gd.addColorStop(0,`rgb(${c.map(v=>v*k*1.15|0)})`);gd.addColorStop(.5,`rgb(${c.map(v=>v*k*.8|0)})`);gd.addColorStop(1,`rgb(${c.map(v=>v*k|0)})`);g.fillStyle=gd;p();g.fill();g.strokeStyle=`rgba(${c.map(v=>v*k*.5|0)},.8)`;g.lineWidth=n/900;g.beginPath();g.moveTo(-l*1.15,0);g.quadraticCurveTo(0,bend2*.5,l*.9,0);g.stroke();g.restore()}}}));t.anisotropy=q?8:2;return t};
let splat=null;const SP=()=>q?768:512;let spD=null;
const ground=()=>{trk=(()=>{const d=cv(MS,MS,g=>{const k=MS/1200;for(const [w,a] of [[15,.16],[12,.3],[9,.6],[7,1]])stroke(g,k,w,`rgba(255,255,255,${a})`);g.fillStyle='#fff';for(const [x,z,r] of [[0,0,8],...HILLS.slice(0,8).map(h=>[h[0],h[1],10])]){g.beginPath();g.arc((x+HALF)*k,(z+HALF)*k,r*k,0,7);g.fill()}}).getContext('2d').getImageData(0,0,MS,MS).data,o=new Uint8Array(MS*MS);for(let i=0;i<o.length;i++)o[i]=d[i*4+3];return o})();
 H=new Float32Array(W1*W1);Rv=new Float32Array(W1*W1);for(let j=0;j<W1;j++)for(let i=0;i<W1;i++){const x=i*CEL-HALF,z=j*CEL-HALF,d=Rv[j*W1+i]=rivD(x,z);H[j*W1+i]=shape(x,z,d)}
 const ht=new T.DataTexture(H,W1,W1,T.RedFormat,T.FloatType);ht.minFilter=ht.magFilter=T.NearestFilter;ht.needsUpdate=true;U.hT.value=ht;
 /* what covers the ground: grass, track, rock, shade under the trees */
 const n=SP();spD=new Uint8Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=(i+.5)/n*1200-HALF,z=(j+.5)/n*1200-HALF,y=height(x,z),o=(j*n+i)*4,m=vn(x/8,z/8),t=trailAt(x,z),dn=dens(x,z);
  const rock=sm(.52,.74,slopeAt(x,z)+(m-.5)*.18)*.9,wet=1-sm(-.3,.55,y),soil=sm(.42,.72,vn(x/27+9,z/27+4)*.6+m*.35+dn*.2);
  spD[o]=255*clamp((1-soil*.62)*(1-t)*(1-rock)*(1-wet),0,1);spD[o+1]=255*clamp(t*(.75+m*.4),0,1);spD[o+2]=255*rock;spD[o+3]=255*dn}
 splat=new T.DataTexture(spD,n,n,T.RGBAFormat);splat.minFilter=splat.magFilter=T.LinearFilter;splat.needsUpdate=true;U.spl.value=splat;
 mm=cv(256,256,g=>{const im=g.createImageData(256,256);for(let j=0;j<256;j++)for(let i=0;i<256;i++){const x=(i+.5)/256*1200-HALF,z=(j+.5)/256*1200-HALF,o=(j*256+i)*4,y=height(x,z),s=.62+clamp((height(x-6,z-6)-height(x+6,z+6))*.09,-.3,.35)+y*.004,w=y<WL,t=trailAt(x,z);const c=w?[70,128,150]:t>.5?[206,172,122]:[64+dens(x,z)*-16,92-dens(x,z)*10,46];im.data[o]=c[0]*(w?1:s*1.35);im.data[o+1]=c[1]*(w?1:s*1.35);im.data[o+2]=c[2]*(w?1:s*1.35);im.data[o+3]=255}g.putImageData(im,0,0)});
 const gm=new T.MeshStandardMaterial({color:0xffffff,roughness:1,envMapIntensity:.3}),gr=loadT(K.gr,true),di=loadT(K.di,true),dn=loadT(K.dn,false),ro=window.PHT?.rock?loadT(PHT.rock,true):di;
 gm.onBeforeCompile=sh=>{for(const k of ['rutT','rutC','spl','jt'])sh.uniforms[k]=U[k];Object.assign(sh.uniforms,{tG:{value:gr},tD:{value:di},tN:{value:dn},tR:{value:ro},tW:{value:waveT()},tL:{value:litterTex()}});
  sh.vertexShader='varying vec3 vW;varying vec3 vNw;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;vNw=normal;');
  sh.fragmentShader=`varying vec3 vW;varying vec3 vNw;uniform sampler2D rutT,spl,tG,tD,tN,tR,tL,tW;uniform vec2 rutC;uniform float jt;
vec4 gR=vec4(0.);
float rh(vec2 p){vec4 r=texture2D(rutT,p/${RW}.);return r.b*.55-r.r;}
`+sh.fragmentShader.replace('#include <map_fragment>',`
vec4 sp=texture2D(spl,(vW.xz+600.)/1200.);float far=smoothstep(18.,90.,-vViewPosition.z*-1.);
vec2 p1=vW.xz*.31,p2=vW.zx*.083+.37;
vec3 g1=vec3(1.06,.98,.9)*mix(texture2D(tG,p1).rgb,texture2D(tG,p2).rgb,.35+.4*far)*vec3(1.35,1.42,1.05);
vec3 d1=mix(texture2D(tD,p1*1.15).rgb,texture2D(tD,p2).rgb,.3+.4*far);
vec3 r1=mix(texture2D(tR,vW.xz*.16+vW.y*.11).rgb,texture2D(tR,vW.zy*.05).rgb,.35);
float mac=texture2D(tD,vW.xz*.011).g*1.2+texture2D(tG,vW.zx*.0043).g*1.4;
float e=dot(d1,vec3(.6))-.16;
float gw=smoothstep(.28,.62,sp.r+e*.9),tw=smoothstep(.3,.62,sp.g+e*.5);
{float dl=dot(d1,vec3(.35,.5,.15));d1=mix(d1,dl*vec3(1.22,1.,.74),.72)*1.12;}
vec3 lt=mix(texture2D(tL,vW.xz*.42).rgb,texture2D(tL,vW.zx*.137+.3).rgb,.25+.45*far);vec3 lit=mix(d1*vec3(1.,1.02,.8),lt*vec3(1.05,1.,.92),smoothstep(.12,.5,sp.a+mac*.45-.18));
vec3 c=mix(lit,g1,gw);c=mix(c,d1*vec3(2.0,1.78,1.5),tw);c=mix(c,r1*.8,smoothstep(.3,.7,sp.b+e*.6));
c*=mix(.82,1.18,clamp(mac,0.,1.))*(1.-.2*sp.a*(1.-tw*.5));
float wet=1.-smoothstep(-.42,.12,vW.y),und=1.-smoothstep(-1.1,-.5,vW.y);c=mix(c,d1*vec3(2.5,2.25,1.75),und*.8);c*=mix(1.,.62,wet);
{vec2 q1=vW.xz*.16+jt*vec2(.013,.009),q2=vW.zx*.19-jt*vec2(.011,.015);float ca=1.-abs(texture2D(tW,q1).x+texture2D(tW,q2).y-1.)*3.2;c*=1.+und*(pow(max(ca,0.),5.)*1.5-.12);}
vec2 rd=abs(vW.xz-rutC);float ri=1.-smoothstep(24.,30.,max(rd.x,rd.y));
gR=texture2D(rutT,vW.xz/${RW}.)*ri;
c=mix(c,d1*vec3(1.25,.95,.72),clamp(gR.g*.75,0.,1.));
c=mix(c,d1*vec3(1.9,1.45,1.05),clamp(gR.b*1.1,0.,1.));
c=mix(c,d1*vec3(.62,.47,.36),clamp(gR.r*1.15,0.,1.));
diffuseColor.rgb*=c;`).replace('#include <normal_fragment_maps>',`
{float nf=1.-smoothstep(12.,70.,length(vViewPosition));vec3 t1=texture2D(tN,vW.xz*.42).xyz*2.-1.,t2=texture2D(tN,vW.zx*.09).xyz*2.-1.;
vec2 dh=-(t1.xy*nf*.85+t2.yx*.35);
if(ri>.01){float te=${RW}./${q?1024:512}.;float hx=rh(vW.xz+vec2(te,0.))-rh(vW.xz-vec2(te,0.)),hz=rh(vW.xz+vec2(0.,te))-rh(vW.xz-vec2(0.,te));dh+=vec2(hx,hz)*.13/(2.*te)*ri*1.15;}
normal=normalize(normal+mat3(viewMatrix)*vec3(-dh.x,0.,-dh.y));}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness*mix(1.,.45,(1.-smoothstep(-.42,.1,vW.y)));roughnessFactor=mix(roughnessFactor,.72,clamp(gR.r,0.,1.));')};
 const CN=10,step=N/CN;for(let cj=0;cj<CN;cj++)for(let ci=0;ci<CN;ci++){const i0=ci*step,i1=i0+step,j0=cj*step,j1=j0+step,w=step+1,P=[],Nn=[],I=[];
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){P.push(i*CEL-HALF,H[j*W1+i],j*CEL-HALF);const l=H[j*W1+Math.max(0,i-1)],r=H[j*W1+Math.min(N,i+1)],u=H[Math.max(0,j-1)*W1+i],d=H[Math.min(N,j+1)*W1+i],nl=Math.hypot(l-r,2*CEL,u-d);Nn.push((l-r)/nl,2*CEL/nl,(u-d)/nl)}
  for(let j=0;j<step;j++)for(let i=0;i<step;i++){const a=j*w+i,b=a+1,c=a+w,d=c+1;I.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setIndex(I);const o=new T.Mesh(g,gm);o.receiveShadow=true;S.add(o)}};

/* ---------- ruts: a picture of the ground round the car that wheels press into ---------- */
const RUT=(()=>{let rt=null,sc=null,cm=null,mC=null,mS=null,gC=null,gS=null,own=null;const CELL=4,NCL=RW/CELL,hash=new Map(),st=[];let pend=[];const MAXQ=900;
 const VS='attribute vec2 quv;attribute vec4 k;varying vec2 u;varying vec4 vk;void main(){u=quv;vk=k;gl_Position=vec4(position.xy,0.,1.);}';
 const mk=()=>{const g=new T.BufferGeometry(),ix=[];for(let i=0;i<MAXQ;i++)ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);g.setIndex(ix);for(const [n,s] of [['position',3],['quv',2],['k',4]]){const a=new T.BufferAttribute(new Float32Array(MAXQ*4*s),s);a.setUsage(T.DynamicDrawUsage);g.setAttribute(n,a)}return g};
 const init=()=>{const n=q?1024:512;rt=new T.WebGLRenderTarget(n,n,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});U.rutT.value=rt.texture;own=new Int32Array(NCL*NCL*2).fill(1e6);hash.clear();st.length=0;pend=[];sc=new T.Scene();cm=new T.Camera();
  gC=mk();gS=mk();mC=new T.Mesh(gC,new T.ShaderMaterial({vertexShader:VS,fragmentShader:'void main(){gl_FragColor=vec4(0.);}',depthTest:false,depthWrite:false,side:T.DoubleSide}));
  mS=new T.Mesh(gS,new T.ShaderMaterial({vertexShader:VS,fragmentShader:`varying vec2 u;varying vec4 vk;float n(float x){return fract(sin(x*91.7)*437.5);}
void main(){vec4 o=vec4(0.);float d=vk.x,w=vk.y;
 if(vk.z<.5){float a=abs(u.x)*w,s=u.x*w;float r=smoothstep(.155,.10,a);float lug=smoothstep(.25,.6,abs(fract(u.y*3.1+sign(s)*a*2.2)-.5)*2.);float rib=smoothstep(.012,.03,abs(a-.045));
  float j=floor(u.y*7.),jn=mix(n(j+sign(s)*3.),n(j+1.+sign(s)*3.),fract(u.y*7.));
  o.r=r*d*(.55+.45*lug*rib);o.b=smoothstep(.12,.17,a)*smoothstep(.17+.17*jn+.03,.16,a)*d*(.45+.75*jn);o.g=smoothstep(.36,.2,a)*min(1.,d*1.35);}
 else if(vk.z<1.5){o.g=.5*smoothstep(1.,.8,abs(u.x));}
 else{float a=length(u),an=atan(u.y,u.x);float e=.62+.12*sin(an*5.+vk.w)+.07*sin(an*11.+vk.w*3.);o.r=smoothstep(e,e*.45,a)*d;o.b=smoothstep(e*.92,e*1.05,a)*smoothstep(1.,e*1.1,a)*d;o.g=smoothstep(1.,.75,a);}
 gl_FragColor=vec4(o.rgb,1.);}`,depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendEquation:T.MaxEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,side:T.DoubleSide}));
  mC.frustumCulled=mS.frustumCulled=false;mS.renderOrder=1;sc.add(mC,mS);const o=R.getRenderTarget(),c=R.getClearColor(new T.Color()),a=R.getClearAlpha();R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.setRenderTarget(o);R.setClearColor(c,a)};
 const quad=(g,n,pts,uv,k)=>{const p=g.attributes.position,u=g.attributes.quv,kk=g.attributes.k;for(let i=0;i<4;i++){p.setXYZ(n*4+i,pts[i*2],pts[i*2+1],0);u.setXY(n*4+i,uv[i*2],uv[i*2+1]);kk.setXYZW(n*4+i,k[0],k[1],k[2],k[3])}};
 const key=(i,j)=>(i+4096)*8192+j+4096;
 const add=(x0,z0,x1,z1,w,d,type=0,len=0)=>{const id=st.push([x0,z0,x1,z1,w,d,type,len])-1,m=w+.05;for(let i=Math.floor((Math.min(x0,x1)-m)/CELL);i<=Math.floor((Math.max(x0,x1)+m)/CELL);i++)for(let j=Math.floor((Math.min(z0,z1)-m)/CELL);j<=Math.floor((Math.max(z0,z1)+m)/CELL);j++){const k=key(i,j);(hash.get(k)||hash.set(k,[]).get(k)).push(id)}pend.push(id);if(st.length>60000){hash.clear();st.length=0;pend=[]}};
 const flush=(x,z)=>{if(!rt)return;const ci=Math.floor(x/CELL),cj=Math.floor(z/CELL);U.rutC.value.set((ci+.5)*CELL,(cj+.5)*CELL);let nc=0;const want=new Set(pend);pend=[];
  for(let a=0;a<NCL;a++)for(let b=0;b<NCL;b++){const i=ci-NCL/2+((a-ci+NCL/2)%NCL+NCL)%NCL,j=cj-NCL/2+((b-cj+NCL/2)%NCL+NCL)%NCL,o=(b*NCL+a)*2;if(own[o]!==i||own[o+1]!==j){own[o]=i;own[o+1]=j;const l=a/NCL*2-1,t=b/NCL*2-1,s=2/NCL;quad(gC,nc++,[l,t,l+s,t,l+s,t+s,l,t+s],[0,0,0,0,0,0,0,0],[0,0,0,0]);const L=hash.get(key(i,j));if(L)for(const id of L)want.add(id)}}
  let ns=0;for(const id of want){const e=st[id];if(!e)continue;if(ns>=MAXQ-4){pend.push(id);continue}const [x0,z0,x1,z1,w,d,type,len]=e,cx=(x0+x1)/2,cz=(z0+z1)/2;if(Math.abs(cx-U.rutC.value.x)>RW/2+1||Math.abs(cz-U.rutC.value.y)>RW/2+1)continue;let dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const r=type===2,ex=r?w:.04,nx=-dz*w,nz=dx*w,P=[x0-dx*ex+nx,z0-dz*ex+nz,x0-dx*ex-nx,z0-dz*ex-nz,x1+dx*ex-nx,z1+dz*ex-nz,x1+dx*ex+nx,z1+dz*ex+nz],uv=r?[1,-1,-1,-1,-1,1,1,1]:[1,len,-1,len,-1,len+l,1,len+l];
   const bx=Math.floor(cx/RW)*RW,bz=Math.floor(cz/RW)*RW,m=w+l;for(const ox of [0,cx-bx<m?-RW:cx-bx>RW-m?RW:null])for(const oz of [0,cz-bz<m?-RW:cz-bz>RW-m?RW:null]){if(ox===null||oz===null||ns>=MAXQ)continue;quad(gS,ns++,P.map((v,i)=>((v-(i%2?bz+oz:bx+ox))/RW)*2-1),uv,[d,w,type,cx%6])}}
  if(!nc&&!ns)return;for(const [g,n] of [[gC,nc],[gS,ns]]){g.setDrawRange(0,n*6);for(const k in g.attributes)g.attributes[k].needsUpdate=true}
  const o=R.getRenderTarget(),ac=R.autoClear;R.autoClear=false;R.setRenderTarget(rt);R.render(sc,cm);R.setRenderTarget(o);R.autoClear=ac};
 return {init,add,flush,n:()=>st.length}})();

/* ---------- trees ---------- */
let KD=[],TR=null,cells=new Map(),near=[],lastN=[1e9,1e9],impG=null,down=[];const CS=16;
const L0D=()=>[17,27,42][q],L1D=()=>[50,85,135][q],FAR=()=>[330,520,800][q];
const dith='if(length(vViewPosition)<4.2){float dd=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(dd>smoothstep(1.2,4.2,length(vViewPosition)))discard;}';
const kinds=()=>{const {Tree,TreePreset}=EZT,bark=(c,n,rep)=>{const f=u=>{const t=loadT(u,u===c);t.repeat.set(1,rep);return t};const m=new T.MeshStandardMaterial({map:f(c),normalMap:q?f(n):null,roughness:1,envMapIntensity:.3,vertexColors:true});m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+dith)};return windy(m,0)};
 const leaf=(u,tint,cut=.42)=>{const m=new T.MeshStandardMaterial({map:loadT(u,true,false),color:tint,alphaTest:cut,side:T.DoubleSide,roughness:.75,envMapIntensity:.35,vertexColors:true});m.onBeforeCompile=sh=>{sh.uniforms.sunV=U.sunV;sh.uniforms.lit=U.lit;sh.fragmentShader='uniform vec3 sunV;uniform float lit;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+dith).replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;','')).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{float bk=pow(max(0.,dot(normalize(-vViewPosition),-sunV)*-1.),3.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.1,1.25,.45)*(.10+.75*bk)*lit;}`)};return windy(m,1)};
 const B={o:bark(K.bo,K.bon,.1),w:bark(K.bw,K.bwn,.14),p:bark(K.bp,K.bpn,.25)},L={oak:leaf(K.oak,0xb9cf98),ash:leaf(K.ash,0xa9c793),ash2:leaf(K.ash,0xc6d79a),pine:leaf(K.pine,0xa7bd8c,.32)};
 const D0=[{sectionStride:3,segmentFactor:.6,leafStride:3,leafScale:1.65},{sectionStride:2,segmentFactor:.75,leafStride:2,leafScale:1.38},{sectionStride:1,segmentFactor:1,leafStride:1,leafScale:1.05}][q],D1=[{sectionStride:5,segmentFactor:.34,leafStride:9,leafScale:2.7},{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:2.3},{sectionStride:3,segmentFactor:.5,leafStride:4,leafScale:1.9}][q];
 const paint=(g,s,leafy,R0,top)=>{g.scale(s,s,s);g.computeBoundingBox();const p=g.attributes.position,c=new Float32Array(p.count*3),n=g.attributes.normal,cy=top*.62;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(leafy){const d=Math.hypot(x/R0,(y-cy)/(top*.42),z/R0),v=clamp(.34+d*.72,.36,1.12)*(.93+.14*hsh(Math.round(i/4),3));c[i*3]=v*(1+.05*d);c[i*3+1]=v;c[i*3+2]=v*.9;let a=x/R0,b=(y-cy)/(top*.42)*.8+.35,e=z/R0,l=Math.hypot(a,b,e)||1;n.setXYZ(i,mix(n.getX(i),a/l,.75),mix(n.getY(i),b/l,.75),mix(n.getZ(i),e/l,.75))}else{const v=mix(.5,1,sm(0,2.5,y))*mix(1,.62,sm(top*.35,top*.8,y));c[i*3]=c[i*3+1]=c[i*3+2]=v}}g.setAttribute('color',new T.BufferAttribute(c,3));return g};
 /* roots that widen into the soil */
 const flare=(g,r)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<r*3.2&&Math.hypot(p.getX(i),p.getZ(i))<r*2.4){const a=Math.atan2(p.getZ(i),p.getX(i)),k=1+Math.pow(1-clamp(y/(r*3.2),0,1),2.4)*(.75+.45*Math.sin(a*5+1));p.setXYZ(i,p.getX(i)*k,y-(y<.05?.35:0),p.getZ(i)*k)}}};
 const make=(name,preset,s,bk,lf,ed)=>{const t=new Tree();t.options.copy?t.loadPreset(preset):t.loadPreset(preset);ed?.(t.options);t.skeleton=null;const f=(d,j)=>{const g=t.createGeometry(d);g.leaves.computeBoundingBox();const bb=g.leaves.boundingBox,R0=Math.max(bb.max.x,-bb.min.x,bb.max.z,-bb.min.z)*s,top=bb.max.y*s,r=t.options.branch.radius[0]*s;paint(g.branches,s,0,R0,top);if(r>.12)flare(g.branches,r);paint(g.leaves,s,1,R0,top);return {g:[g.branches,g.leaves],R0,top,r}};const a=f(D0),b=f(D1);return {name,L:[a.g,b.g],m:[bk,lf],R0:a.R0,top:a.top,r:a.r}};
 const st=o=>{o.bark.textured=true};
 KD=[make('giant','Oak Large',.215,B.o,L.oak),make('ash','Ash Large',.2,B.w,L.ash,o=>{o.branch.length[0]=54}),make('ashM','Ash Medium',.19,B.o,L.ash2),make('oakM','Oak Medium',.2,B.w,L.oak),make('slim','Aspen Large',.185,B.w,L.ash,o=>{o.branch.radius[0]=Math.max(1.3,o.branch.radius[0])}),make('pine','Pine Large',.27,B.p,L.pine),make('sap','Ash Small',.13,B.w,L.ash2)];
 const v=veg,pg=[v.palm[0],v.palm[1]];KD.push({name:'palm',L:[pg,pg],m:[mK,v.mF],R0:3.6,top:7.8,r:.2,raw:1});
 const cap=[[14,46],[26,110],[46,240]][q];for(const k of KD)k.I=[0,1].map(l=>k.L[l].map((g,j)=>{const o=new T.InstancedMesh(g,k.m[j],cap[l]);o.count=0;o.castShadow=l===0||q>0;o.receiveShadow=j===0||q>1;o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);if(j===1){o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(cap[l]*3).fill(1),3);o.instanceColor.setUsage(T.DynamicDrawUsage)}S.add(o);return o}))};
const plantAll=()=>{const X=[],r=R2(77),STEP=q?10.2:11.6;cells=new Map();for(let gz=-HALF+6;gz<HALF-6;gz+=STEP)for(let gx=-HALF+6;gx<HALF-6;gx+=STEP){const x=gx+(r()-.5)*STEP*.86,z=gz+(r()-.5)*STEP*.86,a=r(),b=r(),s=r(),k0=r();const y=height(x,z);if(trailAt(x,z)>.12||y<.02||Math.hypot(x,z)<27)continue;const d=dens(x,z);if(a>.16+d*.9)continue;if(slopeAt(x,z)>.62)continue;
  const wetl=y<2.2;let k=y>34&&k0<.55?5:k0<.16?0:k0<.36?1:k0<.52?2:k0<.66?3:k0<.82?4:6;if(wetl&&b<.4)k=7;const sc=(k===7?1:.78)+s*.44;X.push([x,y-.12,z,k,sc,b*6.283,.8+r()*.34])}
 /* smaller growth along the edges of the tracks */
 for(let i=0,n=q?1500:700;i<n;i++){const x=(r()*2-1)*EDGE,z=(r()*2-1)*EDGE,t=trailAt(x,z),y=height(x,z),s=r(),b=r();if(t>.02||y<.05||Math.hypot(x,z)<26)continue;X.push([x,y-.1,z,b<.25?7:6,b<.25?.55+s*.4:.55+s*.6,b*6.283,.85+r()*.3])}
 TR=X.map((t,i)=>{const [x,y,z,k,s,rot,c]=t,o={i,x,y,z,k,s,rot,c,r:KD[k].r*s,up:true,g:[1,1,1]};o.g=[c*(.95+hsh(i,1)*.16),c,c*(.86+hsh(i,2)*.2)];const key=(x/CS+64|0)*1000+(z/CS+64|0);(cells.get(key)||cells.set(key,[]).get(key)).push(o);return o})};
/* pictures of the trees for the far forest */
const pictures=()=>{const P=q?256:192,n=KD.length,c=cv(P*n,P,()=>{}),dim=[];const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.generateMipmaps=true;KD.forEach(k=>dim.push(k.R0*2.12,k.top*1.04));picOK=false;
 shoot=()=>{picOK=true;const g=c.getContext('2d',{willReadFrequently:true}),rt=new T.WebGLRenderTarget(P,P,{samples:4}),sc=new T.Scene(),px=new Uint8Array(P*P*4);const l=new T.DirectionalLight(0xfff0d8,2.9);l.position.set(-.7,1,.6);sc.add(l,new T.HemisphereLight(0xcfe2ff,0x3c4a26,1.25));
 const old=R.getClearColor(new T.Color()),oa=R.getClearAlpha(),ort=R.getRenderTarget(),om=R.shadowMap.enabled;R.shadowMap.enabled=false;R.setClearColor(0x2c3a1c,0);
 KD.forEach((k,i)=>{const ms=k.L[0].map((geo,j)=>{const m=new T.InstancedMesh(geo,k.m[j],1);m.setMatrixAt(0,new T.Matrix4());m.frustumCulled=false;return m});ms.forEach(m=>sc.add(m));const w=k.R0*2.12,h=k.top*1.04,cm=new T.OrthographicCamera(-w/2,w/2,h-.1,-.1,1,300);cm.position.set(0,0,120);
  R.setRenderTarget(rt);R.clear();R.render(sc,cm);R.readRenderTargetPixels(rt,0,0,P,P,px);const im=g.createImageData(P,P);let sr=0,sg=0,sb=0,sn=0;for(let a=0;a<P*P;a++)if(px[a*4+3]>200){sr+=px[a*4];sg+=px[a*4+1];sb+=px[a*4+2];sn++}sr/=sn||1;sg/=sn||1;sb/=sn||1;
  for(let y=0;y<P;y++)for(let x=0;x<P;x++){const a=((P-1-y)*P+x)*4,b=(y*P+x)*4,al=px[a+3]/255,F=(v,m)=>255*Math.pow(clamp((al>.02?mix(m,v/Math.max(al,.3),al>.5?1:0):m)/255,0,1),1/2.2);im.data[b]=F(px[a],sr);im.data[b+1]=F(px[a+1],sg);im.data[b+2]=F(px[a+2],sb);im.data[b+3]=Math.max(3,px[a+3])}g.putImageData(im,i*P,0);ms.forEach(m=>sc.remove(m))});
 R.setRenderTarget(ort);R.setClearColor(old,oa);R.shadowMap.enabled=om;rt.dispose();t.needsUpdate=true};
 impG=new T.InstancedBufferGeometry();impG.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));impG.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));impG.setIndex([0,1,2,0,2,3]);const a=new Float32Array(TR.length*4),b=new Float32Array(TR.length*3);TR.forEach((o,i)=>{a.set([o.x,o.y,o.z,o.s],i*4);b.set([o.k,o.c,o.rot>3.14?1:-1],i*3)});impG.setAttribute('ia',new T.InstancedBufferAttribute(a,4));impG.setAttribute('ib',new T.InstancedBufferAttribute(b,3));impG.instanceCount=TR.length;
 const m=new T.MeshBasicMaterial({map:t,alphaTest:.38,side:T.DoubleSide});m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{eye:U.eye,jt:U.jt,lit:U.lit,dim:{value:dim}});sh.vertexShader=`attribute vec4 ia;attribute vec3 ib;uniform vec3 eye;uniform float jt;uniform float dim[${n*2}];varying float vC;varying float vF;\n`+sh.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
int ki=int(ib.x+.5);vMapUv=vec2((ib.x+(ib.z>0.?uv.x:1.-uv.x)*.99+.005)/${n}.,uv.y);`).replace('#include <begin_vertex>',`vec2 dv=ia.xz-eye.xz;float dl=length(dv);float on=step(${L1D()}.,dl)*step(dl,${FAR()}.)*step(.01,ia.w);dv/=max(dl,.01);
vec3 transformed=ia.xyz+vec3(-dv.y,0.,dv.x)*position.x*dim[ki*2]*ia.w*on+vec3(0.,position.y*dim[ki*2+1]*ia.w*on,0.);transformed.x+=sin(jt*1.1+ia.x*.05+ia.z*.03)*.25*position.y*on;vC=ib.y*(.7+.42*position.y);vF=smoothstep(0.,.35,position.y);`);
  sh.fragmentShader='uniform float lit;varying float vC;varying float vF;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=vC*lit*mix(.55,1.,vF)*1.12;')};
 const o=new T.Mesh(impG,m);o.frustumCulled=false;S.add(o)};
const M4=new T.Matrix4(),QT=new T.Quaternion(),EU=new T.Euler(),P3=new T.Vector3(),S3=new T.Vector3(),CL=new T.Color(),FW=new T.Vector3();
const setOne=(o,l,n)=>{const k=KD[o.k];M4.compose(P3.set(o.x,o.y,o.z),QT.setFromEuler(EU.set(0,o.rot,0)),S3.setScalar(o.s));for(let j=0;j<2;j++){const m=k.I[l][j];m.setMatrixAt(n,M4);if(j)m.instanceColor.setXYZ(n,o.g[0],o.g[1],o.g[2])}};
const forest=(force)=>{const ex=cam.position.x,ez=cam.position.z,D1=L1D(),D0=L0D();if(force||Math.hypot(ex-lastN[0],ez-lastN[1])>3){lastN=[ex,ez];near=[];const n=Math.ceil((D1+4)/CS),ci=ex/CS+64|0,cj=ez/CS+64|0;for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const l=cells.get((ci+a)*1000+cj+b);if(l)for(const o of l)if(o.up&&Math.hypot(o.x-ex,o.z-ez)<D1+4)near.push(o)}near.sort((a,b)=>(a.x-ex)**2+(a.z-ez)**2-(b.x-ex)**2-(b.z-ez)**2)}
 cam.getWorldDirection(FW);const fl=Math.hypot(FW.x,FW.z)||1,fx=FW.x/fl,fz=FW.z/fl,cs=Math.cos(Math.min(1.45,(cam.fov*Math.max(1,cam.aspect)*.5+16)*Math.PI/180)),all=q&&opt.cam===2&&state!=='menu',ct=KD.map(()=>[0,0]);
 for(const o of near){if(!o.up)continue;const dx=o.x-ex,dz=o.z-ez,d=Math.hypot(dx,dz);if(d>=D1)continue;if(!all&&d>16&&(dx*fx+dz*fz)/d<cs)continue;const k=KD[o.k];let l=d<D0?0:1;if(ct[o.k][l]>=k.I[l][0].instanceMatrix.count){if(l||ct[o.k][1]>=k.I[1][0].instanceMatrix.count)continue;l=1}setOne(o,l,ct[o.k][l]++)}
 KD.forEach((k,i)=>{for(let l=0;l<2;l++)for(let j=0;j<2;j++){const m=k.I[l][j];m.count=ct[i][l];m.visible=m.count>0;m.instanceMatrix.needsUpdate=true;if(j)m.instanceColor.needsUpdate=true}})};

/* ---------- grass, saplings and ferns: placed and bent on the graphics chip ---------- */
const GH=`
uniform sampler2D hT,spl,rutT;uniform vec3 eye;uniform vec4 carP;uniform vec2 rutC;uniform float jt;
float gH(vec2 p){vec2 g=clamp((p+600.)/${CEL}.,vec2(0.),vec2(${N}.-.001));ivec2 i=ivec2(floor(g));vec2 f=fract(g);float a=texelFetch(hT,i,0).r,b=texelFetch(hT,i+ivec2(1,0),0).r,c=texelFetch(hT,i+ivec2(0,1),0).r,d=texelFetch(hT,i+ivec2(1,1),0).r;return f.x+f.y<=1.?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y);}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
`;
const grassTex=()=>cv(512,512,(g,w,h)=>{const r=R2(41);g.clearRect(0,0,w,h);for(let i=0;i<150;i++){const t=i/150,x=w*(.5+(r()-.5)*.62),L=h*(.35+r()*.6)*(1-.25*Math.abs(x/w-.5)*2),b=(x/w-.5)*w*.9+(r()-.5)*w*.42,wd=3+r()*5.5,v=.55+t*.5,dry=r()<.16,c=dry?[150,132,74]:[86+r()*36,108+r()*32,46+r()*18];const X=x+b,Y=h-L,cx=x+b*.18,cy=h-L*.72,nx=wd;const gd=g.createLinearGradient(0,h,0,Y);gd.addColorStop(0,`rgb(${c.map(a=>a*.3*v|0)})`);gd.addColorStop(.45,`rgb(${c.map(a=>a*.85*v|0)})`);gd.addColorStop(1,`rgb(${c.map(a=>Math.min(255,a*1.25*v)|0)})`);g.fillStyle=gd;g.beginPath();g.moveTo(x-nx,h);g.quadraticCurveTo(cx-nx*.9,cy,X,Y);g.quadraticCurveTo(cx+nx*.9,cy,x+nx,h);g.closePath();g.fill();g.strokeStyle='rgba(20,34,8,.28)';g.lineWidth=.8;g.stroke()}});
const cover=()=>{const RG=[46,72,92][q];
 const mk=(n,quads,map,opt2)=>{const P=[],Uv=[],I=[];for(const [a,tilt,w,h,y0] of quads){const b=P.length/3,ca=Math.cos(a),sa=Math.sin(a);for(const [u,v] of [[0,0],[1,0],[0,.5],[1,.5],[0,1],[1,1]]){const x=(u-.5)*w,o=Math.sin(tilt)*v*h,y=(y0||0)+Math.cos(tilt)*v*h-(tilt>.5?v*v*h*.28:0);P.push(ca*x+sa*o,y,-sa*x+ca*o);Uv.push(u,v)}I.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4,b+3,b+5,b+4)}
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(Uv,2));g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3));g.setIndex(I);const r=R2(opt2.seed),a=new Float32Array(n*4);for(let i=0;i<n;i++)a.set([r()*RG,r()*RG,r()*6.283,r()],i*4);g.setAttribute('ia',new T.InstancedBufferAttribute(a,4));g.instanceCount=n;
  const m=new T.MeshStandardMaterial({map,alphaTest:opt2.cut||.4,side:T.DoubleSide,roughness:.9,envMapIntensity:.25,color:opt2.col});m.onBeforeCompile=sh=>{for(const k of ['hT','spl','rutT','eye','carP','rutC','jt','sunV','lit'])sh.uniforms[k]=U[k];
   sh.vertexShader='attribute vec4 ia;varying vec3 vT;'+GH+sh.vertexShader.replace('#include <begin_vertex>',`
vec2 b=ia.xy+${RG}.*floor((eye.xz-ia.xy)/${RG}.+.5);vec4 sp=texture2D(spl,(b+600.)/1200.);float y=gH(b);float d=length(b-eye.xz);float k=h1(floor(b*3.)+ia.zw);
float dn=${opt2.dens};float sc=step(k,dn)*(1.-smoothstep(${(RG*.36).toFixed(2)},${(RG*.5).toFixed(2)},d))*step(${opt2.min||-.2},y);
vec2 rd=abs(b-rutC);float rin=step(max(rd.x,rd.y),${(RW/2-2).toFixed(1)});float cut=max(texture2D(rutT,b/${RW}.).g,max(texture2D(rutT,(b+vec2(.13,.0))/${RW}.).g,texture2D(rutT,(b+vec2(0.,.13))/${RW}.).g))*rin;
sc*=(1.-smoothstep(.62,.8,cut))*mix(1.,.42,smoothstep(.2,.5,cut));sc*=${opt2.size}*(.62+.75*ia.w);
float cs=cos(ia.z),sn=sin(ia.z);vec3 transformed=vec3(cs*position.x+sn*position.z,position.y,-sn*position.x+cs*position.z)*sc;float hh=position.y*sc;
float gu=.6+.4*sin(jt*.6+b.x*.05+b.y*.04);transformed.xz+=hh*hh*${opt2.wind||.35}*gu*vec2(.35+.5*sin(jt*2.1+b.x*.5+b.y*.3),.25*sin(jt*1.7+b.y*.6));
vec2 cd=b-carP.xy;float cl=length(cd);float pu=(1.-smoothstep(.9,2.3,cl))*carP.w;transformed.xz+=cd/max(cl,.1)*hh*pu*.9;transformed.y*=1.-pu*.55;
transformed+=vec3(b.x,y-.03,b.y);vT=mix(vec3(.8,.92,.72),vec3(1.18,1.05,.8),h1(floor(b*.7)))*mix(1.,.84,sp.a)*(.42+.58*uv.y);`);
   sh.fragmentShader='varying vec3 vT;uniform vec3 sunV;uniform float lit;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=vT;').replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;','')).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float bk=pow(max(0.,dot(normalize(-vViewPosition),sunV)),3.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,1.15,.4)*(.05+.6*bk)*lit;}')};m.customProgramCacheKey=()=>'jgc'+opt2.seed+q;
  const o=new T.Mesh(g,m);o.frustumCulled=false;o.receiveShadow=true;S.add(o)};
 const gt=tex(grassTex());gt.wrapS=gt.wrapT=T.ClampToEdgeWrapping;
 mk([3600,13000,26000][q],[[0,0,1.5,.95],[1.05,.12,1.5,.95],[2.1,-.12,1.5,.95]],gt,{seed:11,col:0xe6dfb0,dens:'clamp(sp.r*1.25-.12,0.,1.)*(1.-sp.g)*(1.-sp.b)',size:'.62'});
 mk([420,1400,2800][q],Array.from({length:7},(_,i)=>[i*.9,.75+.18*(i%3),.62,.95,.02]),loadT(K.ash,true,false),{seed:12,col:0x9dbb84,dens:'(.18+.5*sp.a)*(1.-smoothstep(.05,.3,sp.g))*(1.-sp.b)',size:'.8',wind:.22,min:'.05'});
 mk([380,1250,2500][q],Array.from({length:9},(_,i)=>[i*.7,1.02+.12*(i%2),.5,1.05,.04]),loadT(K.pine,true,false),{seed:13,col:0x93b070,cut:.3,dens:'(.12+.55*sp.a)*(1.-smoothstep(.05,.3,sp.g))*(1.-sp.b)',size:'.8',wind:.18,min:'.05'});
 mk([160,520,1100][q],Array.from({length:6},(_,i)=>[i*1.05,.5+.22*(i%3),.9,1.15,.0]),loadT(K.oak,true,false),{seed:14,col:0x9fb98a,dens:'(.1+.42*sp.a)*(1.-smoothstep(.02,.2,sp.g))*(1.-sp.b)',size:'.85',wind:.2,min:'.1'})};
const rocks=()=>{const geo=new T.IcosahedronGeometry(1,q?4:3),p=geo.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=.72+vn(v.x*1.7+5,v.y*1.7+v.z*1.3)*.5+(vn(v.x*5+2,v.z*5+v.y*4)-.5)*.16;p.setXYZ(i,v.x*k,v.y*k*.72,v.z*k)}geo.computeVertexNormals();const m=new T.MeshStandardMaterial({map:window.PHT?.rock?loadT(PHT.rock,true):null,color:0xaaa596,roughness:.96,envMapIntensity:.3});
 m.onBeforeCompile=sh=>{sh.vertexShader='varying float mU;varying vec3 mP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmU=normalize(mat3(instanceMatrix)*normal).y;mP=(instanceMatrix*vec4(position,1.)).xyz;');sh.fragmentShader='varying float mU;varying vec3 mP;\n'+sh.fragmentShader.replace('#include <map_fragment>','vec3 rc=texture2D(map,mP.xz*.45+mP.y*.3).rgb;float ms=smoothstep(.35,.85,mU+(rc.g-.35)*1.1);diffuseColor.rgb*=mix(rc,vec3(.075,.105,.028)*(1.+rc.g*2.),ms*.85);diffuseColor.rgb*=mix(1.,.45,1.-smoothstep(-.4,.15,mP.y));')};
 const r=R2(19),l=[];for(let i=0,n=q?900:420;i<n*3&&l.length<n;i++){const x=(r()*2-1)*EDGE,z=(r()*2-1)*EDGE,s0=r(),by=rivD(x,z);if(trailAt(x,z)>.03||Math.hypot(x,z)<24)continue;if(by>16&&r()>.4)continue;const s=by<14?.18+s0*s0*.7:.2+s0*s0*s0*1.5,y=height(x,z);l.push({x,y:y+s*.05,z,s,rx:r()*.5,ry:r()*6,rz:r()*.5});if(s>.62){const key=(x/CS+64|0)*1000+(z/CS+64|0);(cells.get(key)||cells.set(key,[]).get(key)).push({x,z,y,r:s*.72,up:false,rock:true,a:l[l.length-1],n:l.length-1})}}
 /* bed and banks along the river */
 const o=new T.InstancedMesh(geo,m,l.length);l.forEach((a,i)=>o.setMatrixAt(i,M4.compose(P3.set(a.x,a.y,a.z),QT.setFromEuler(EU.set(a.rx,a.ry,a.rz)),S3.setScalar(a.s))));o.castShadow=q>0;o.receiveShadow=true;o.frustumCulled=false;S.add(o);
 /* a boulder gives way slowly when it is pushed for long */
 shove=(t,dx,dz)=>{t.x+=dx;t.z+=dz;const a=t.a;a.x=t.x;a.z=t.z;a.y=height(t.x,t.z)+a.s*.05;a.rx+=.02;o.setMatrixAt(t.n,M4.compose(P3.set(a.x,a.y,a.z),QT.setFromEuler(EU.set(a.rx,a.ry,a.rz)),S3.setScalar(a.s)));o.instanceMatrix.needsUpdate=true}};
let shove=null;

/* ---------- water ---------- */
let wat=null,rings=[],ringM=null;
const water=()=>{
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:true,uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),nT:{value:waveT()},sky:{value:new T.Color(.55,.68,.78)},sunC:{value:new T.Color(1,.85,.62)}},vertexShader:`varying vec3 vP;varying float fogDepth2;
#include <fog_pars_vertex>
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform sampler2D nT,hT;uniform float jt,lit;uniform vec3 sky,sunC,sunW,eye;uniform vec4 carB;varying vec3 vP;
#include <common>
#include <fog_pars_fragment>
float hh(vec2 p){vec2 g=(p+600.)/${CEL}.;ivec2 i=ivec2(floor(g));vec2 f=fract(g);float a=texelFetch(hT,i,0).r,b=texelFetch(hT,i+ivec2(1,0),0).r,c=texelFetch(hT,i+ivec2(0,1),0).r,d=texelFetch(hT,i+ivec2(1,1),0).r;return f.x+f.y<=1.?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y);}
void main(){float dep=vP.y-hh(vP.xz);if(dep<-.02)discard;vec2 cb=vP.xz-carB.xy;if(abs(cb.x*carB.w-cb.y*carB.z)<.88&&abs(cb.x*carB.z+cb.y*carB.w)<2.05)discard;vec3 V=eye-vP;float dl=length(V);V/=dl;float nf=1./(1.+dl*.018);
vec2 a=texture2D(nT,vP.xz*.11+jt*vec2(.03,.018)).xy*2.-1.,b=texture2D(nT,vP.zx*.043-jt*vec2(.014,.02)).xy*2.-1.,c=texture2D(nT,vP.xz*.37+jt*vec2(-.05,.07)).xy*2.-1.;
vec3 n=normalize(vec3((a+b*1.3+c*.5)*.11*nf,1.).xzy);float f=.03+.97*pow(1.-max(dot(n,V),0.),5.);vec3 r=reflect(-V,n);
vec3 rf=mix(vec3(.045,.062,.036),vec3(.12,.15,.095),smoothstep(.0,.16,r.y));rf=mix(rf,sky,smoothstep(.08,.5,r.y+a.x*.04));
float s=pow(max(dot(r,sunW),0.),420.)*6.+pow(max(dot(r,sunW),0.),60.)*.08;
float cl=1.-exp(-dep*.5);vec3 body=mix(vec3(.13,.15,.10),vec3(.045,.085,.075),cl);
float al=mix(.03,.42,cl)*mix(1.25,.62,clamp(V.y*1.25,0.,1.));float foam=smoothstep(.16,.0,dep)*smoothstep(.35,.75,texture2D(nT,vP.xz*.6+jt*.04).x+.25*sin(jt*1.2+vP.x*.6));
vec3 col=mix(body,rf,clamp(f*1.05,0.,1.))+sunC*s;al=max(al,clamp(f*1.3+s,0.,1.));col=mix(col,vec3(.62,.63,.55),foam*.55);al=max(al,foam*.5)*smoothstep(-.02,.05,dep);
gl_FragColor=vec4(col*lit,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`});Object.assign(m.uniforms,{hT:U.hT,jt:U.jt,lit:U.lit,eye:U.eye,carB:U.carB,sunW:{value:SUN}});
 const g=new T.PlaneGeometry(1196,1196);g.rotateX(-Math.PI/2);wat=new T.Mesh(g,m);wat.position.y=WL;wat.renderOrder=2;S.add(wat);
 const rg=new T.PlaneGeometry(2,2);rg.rotateX(-Math.PI/2);ringM=new T.InstancedMesh(rg,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{lit:U.lit},vertexShader:'varying vec2 u;varying float a;void main(){u=uv*2.-1.;a=instanceColor.r;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}'.replace('varying vec2','attribute vec3 instanceColor2;varying vec2').replace('instanceColor.r','instanceColor2.r'),fragmentShader:'uniform float lit;varying vec2 u;varying float a;void main(){float r=length(u);float k=smoothstep(.86,.93,r)*smoothstep(1.,.95,r)+.6*smoothstep(.62,.69,r)*smoothstep(.77,.71,r)+.35*smoothstep(.36,.43,r)*smoothstep(.5,.45,r);gl_FragColor=vec4(vec3(.85,.93,.95)*lit,k*a*.17);}'}),40);ringM.geometry.setAttribute('instanceColor2',new T.InstancedBufferAttribute(new Float32Array(120),3));ringM.frustumCulled=false;ringM.renderOrder=3;S.add(ringM);rings=Array.from({length:40},()=>({t:9,x:0,z:0,s:1}))};
let ri=0;const ring=(x,z,s=1)=>{Object.assign(rings[ri++%40],{t:0,x,z,s})};
const splash=(x,y,z,k)=>{ring(x,z,k);for(let i=0;i<26*k;i++)puff.add(x+rnd()*.4-.2,y+.05,z+rnd()*.4-.2,(rnd()-.5)*2.4*k,1.2+rnd()*2.8*k,(rnd()-.5)*2.4*k,.02+rnd()*.035,.5+rnd()*.4,[.86,.93,.95],.55,9)};
const ripple=dt=>{const a=ringM.geometry.attributes.instanceColor2;rings.forEach((r,i)=>{r.t+=dt;const l=clamp(r.t/1.7,0,1);M4.makeScale(l<1?.15+l*1.9*r.s:0,1,l<1?.15+l*1.9*r.s:0).setPosition(r.x,WL+.015,r.z);ringM.setMatrixAt(i,M4);a.setX(i,(1-l)**1.5)});ringM.instanceMatrix.needsUpdate=true;a.needsUpdate=true};
const depthAt=(x,z)=>WL-height(x,z);

/* ---------- things thrown up by the car: soil, torn grass, leaves ---------- */
const BIT=(()=>{let C=null,G=null,ci=0,gi=0;const c=[],g=[];
 const init=()=>{const nc=[140,260,420][q],ng=[90,190,320][q];c.length=g.length=0;ci=gi=0;const geo=new T.IcosahedronGeometry(1,1),p=geo.attributes.position;for(let i=0;i<p.count;i++){const k=.62+hsh(Math.round(p.getX(i)*50),Math.round(p.getY(i)*50+p.getZ(i)*31))*.62;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k*.7,p.getZ(i)*k)}geo.computeVertexNormals();
  C=new T.InstancedMesh(geo,new T.MeshStandardMaterial({map:loadT(K.di,true),color:0xffffff,roughness:1,envMapIntensity:.2}),nc);const bl=new T.BufferGeometry();bl.setAttribute('position',new T.Float32BufferAttribute([-.018,0,0,.018,0,0,-.014,0,.12,.014,.0,.12,0,.05,.26],3));bl.setIndex([0,1,2,1,3,2,2,3,4]);bl.computeVertexNormals();G=new T.InstancedMesh(bl,new T.MeshStandardMaterial({color:0xffffff,roughness:.9,side:T.DoubleSide}),ng);
  for(const [m,l,n] of [[C,c,nc],[G,g,ng]]){m.frustumCulled=false;m.castShadow=m===C&&q>0;m.receiveShadow=true;for(let i=0;i<n;i++){l.push({t:0,on:0,x:0,y:-50,z:0,vx:0,vy:0,vz:0,a:0,b:0,wa:0,wb:0,s:0});m.setMatrixAt(i,M4.makeScale(0,0,0));m.setColorAt(i,CL.set(0x555555))}S.add(m)}};
 const put=(m,l,i,x,y,z,vx,vy,vz,s,col)=>{Object.assign(l[i],{on:1,t:0,x,y,z,vx,vy,vz,a:rnd()*6,b:rnd()*6,wa:rnd()*14-7,wb:rnd()*14-7,s});m.setColorAt(i,CL.setRGB(...col));m.instanceColor.needsUpdate=true};
 return {init,clod:(x,y,z,vx,vy,vz,s)=>{const k=.7+rnd()*.5;put(C,c,ci=(ci+1)%c.length,x,y,z,vx,vy,vz,s,[.72*k,.74*k,.7*k])},blade:(x,y,z,vx,vy,vz,s=1,lf)=>{const k=.7+rnd()*.6;put(G,g,gi=(gi+1)%g.length,x,y,z,vx,vy,vz,s,lf?[.11*k,.2*k,.045*k]:[.17*k,.24*k,.06*k])},
  step:dt=>{for(const [m,l,air] of [[C,c,0],[G,g,1]]){let any=false;l.forEach((o,i)=>{if(!o.on)return;any=true;o.t+=dt;o.vy-=(air?4.2:9.8)*dt;if(air){const f=Math.exp(-1.9*dt);o.vx*=f;o.vz*=f;o.vy=Math.max(o.vy,-1.9)}o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;o.a+=o.wa*dt;o.b+=o.wb*dt;const h=height(o.x,o.z);if(o.y<h+o.s*.3){if(h<WL){o.on=0;o.s=0;if(!air&&rnd()<.3)ring(o.x,o.z,.4)}else if(!air&&o.vy<-1.6){o.y=h+o.s*.3;o.vy*=-.28;o.vx*=.5;o.vz*=.5}else{o.y=h+(air?.02:o.s*.25);if(air)o.a=o.b=.1*(i%5);o.on=0}}m.setMatrixAt(i,M4.compose(P3.set(o.x,o.y,o.z),QT.setFromEuler(EU.set(o.a,i,o.b)),S3.setScalar(o.s)))});if(any)m.instanceMatrix.needsUpdate=true}}}})();

/* ---------- fish ---------- */
const FISH=(()=>{
 /* a real barramundi (bhetki): measured body, scales, gill plate and fin rays. Three natural tones. */
 let G0=null,TX=null;const TONE=[[1.75,1.7,1.6],[2.15,1.75,1.1],[1.5,1.56,1.58]],FORM=[[1,1],[.92,.9],[1.08,1.06]];
 const geo=()=>{if(G0)return G0;const k=window.JFISH,un=(t,A)=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new A(u.buffer)},g=new T.BufferGeometry(),at=(t,n,d)=>new T.BufferAttribute(Float32Array.from(un(t,Int16Array),v=>v/d),n);g.setAttribute('position',at(k.p,3,30000));g.setAttribute('normal',at(k.n,3,32000));g.setAttribute('uv',at(k.u,2,32000));g.setIndex(new T.BufferAttribute(un(k.i,Uint16Array),1));return G0=g};
 const maps=()=>TX??=['c','b','m'].map((n,i)=>{const t=loadT(JFISH[n],!i,false);t.flipY=false;t.anisotropy=8;return t});
 const school=(n,scene,t0)=>{const [c,b,m0]=maps();return [0,1,2].map(k=>{const m=new T.MeshStandardMaterial({map:c,normalMap:b,roughnessMap:m0,roughness:.62,metalness:.12,envMapIntensity:1.1,side:T.DoubleSide,color:new T.Color(...TONE[k])});
   /* fa: stroke of the tail, its strength, and how far the body is curved into a turn */
   m.onBeforeCompile=sh=>{sh.vertexShader='attribute vec3 fa;\nfloat fz(float z){float l=clamp((.45-z)/.9,0.,1.);return fa.y*(.012+.085*l*l)*sin(fa.x-l*4.6)+fa.z*(l-.35)*(l-.35)*.42;}\n'+sh.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n{float dz=(fz(position.z+.02)-fz(position.z-.02))/.04;objectNormal=normalize(vec3(objectNormal.x,objectNormal.y,objectNormal.z-objectNormal.x*dz));}').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=fz(position.z);')};
   const g=geo().clone();g.scale(FORM[k][0],FORM[k][1],1);g.setAttribute('fa',new T.InstancedBufferAttribute(new Float32Array(n*3),3));const o=new T.InstancedMesh(g,m,n);o.count=0;o.frustumCulled=false;scene.add(o);return o})};
 let ms=null,F=[];const E=new T.Euler(0,0,0,'YXZ');
 const spot=(x,z,r)=>{for(let i=0;i<14;i++){const a=rnd()*6.283,d=r*(.25+.75*Math.sqrt(rnd())),X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;if(Math.abs(X)<EDGE&&Math.abs(Z)<EDGE&&depthAt(X,Z)>.55)return [X,Z]}return null};
 const init=()=>{const n=[16,34,60][q];ms=school(n,S,U.jt);F=Array.from({length:n},(_,i)=>({k:[0,0,1,2,2][i%5],s:.42+rnd()*rnd()*.8,q:rnd()*6,on:false,x:0,y:-9,z:0,h:0,v:0,tv:.5,w:0,jp:0,vy:0,p:0,t:rnd()*3,g:i/6|0}))};
 const step=dt=>{const cx=me.x,cz=me.z,ct=[0,0,0];let lead=null;for(const f of F){f.t-=dt;const dc=Math.hypot(f.x-cx,f.z-cz);
   if(!f.on||dc>75){f.on=false;if(f.t<0){f.t=.4+rnd();const s=lead&&lead.g===f.g&&lead.on?[lead.x+rnd()*2-1,lead.z+rnd()*2-1]:spot(cx,cz,60);if(s&&depthAt(...s)>.5){f.on=true;f.x=s[0];f.z=s[1];f.y=WL-.3;f.h=rnd()*6.283;f.v=.5;f.t=2+rnd()*9}}if(!f.on)continue}
   if(!lead||lead.g!==f.g)lead=f;
   if(f.jp){f.vy-=9.81*dt;f.y+=f.vy*dt;f.x+=Math.sin(f.h)*f.v*dt;f.z+=Math.cos(f.h)*f.v*dt;f.p=Math.atan2(f.vy,f.v);if(f.y<WL&&f.vy<0){f.jp=0;splash(f.x,WL,f.z,1+f.s*.6);if(dc<30)thud(.06);f.y=WL-.1;f.t=5+rnd()*14}}
   else{const dep=depthAt(f.x,f.z),L=1.3+f.v*.5,ah=depthAt(f.x+Math.sin(f.h)*L,f.z+Math.cos(f.h)*L);let tw=(vn(f.x*.35+f.g*9,wT*.25)-.5)*1.7;f.tv=.35+vn(wT*.3,f.g*5+f.k)*.8;
    if(lead!==f&&lead.on&&!lead.jp){const dx=lead.x-f.x,dz=lead.z-f.z,d=Math.hypot(dx,dz);if(d<14&&d>1)tw+=wrapA(Math.atan2(dx,dz)-f.h)*.7}
    if(dc<4.5){tw=wrapA(Math.atan2(f.x-cx,f.z-cz)-f.h)*4;f.tv=3.4}
    if(ah<.5){const l=depthAt(f.x+Math.sin(f.h+1)*L,f.z+Math.cos(f.h+1)*L),r=depthAt(f.x+Math.sin(f.h-1)*L,f.z+Math.cos(f.h-1)*L);tw=(l>r?1:-1)*3.4;f.tv=Math.min(f.tv,.8)}
    f.w=mix(f.w,tw,1-Math.exp(-5*dt));f.h=wrapA(f.h+f.w*dt);f.v=mix(f.v,f.tv,1-Math.exp(-2.5*dt));const nx=f.x+Math.sin(f.h)*f.v*dt,nz=f.z+Math.cos(f.h)*f.v*dt;if(depthAt(nx,nz)>.3){f.x=nx;f.z=nz}else f.h=wrapA(f.h+2.5*dt);
    const ty=WL-clamp(dep*(.12+.22*vn(f.g*3+1,wT*.12)),.12,.6);f.p=clamp((ty-f.y)*.6,-.35,.35);f.y=mix(f.y,ty,1-Math.exp(-1.4*dt));
    if(f.t<0&&dep>.8&&f.s>.5){f.jp=1;f.v=1.6+rnd()*1.4;f.vy=3.3+rnd()*2.1;f.y=WL;splash(f.x,WL,f.z,.7+f.s*.4)}else if(f.y>WL-.2&&rnd()<dt*.12)ring(f.x,f.z,.45)}
   const o=ms[f.k],i=ct[f.k]++;M4.compose(P3.set(f.x,f.y,f.z),QT.setFromEuler(E.set(-f.p,f.h,f.jp?Math.sin(wT*9)*.35:-f.w*.12)),S3.setScalar(f.s));o.setMatrixAt(i,M4);f.q+=dt*(f.jp?21:(3.2+f.v*5.2)/Math.sqrt(f.s));o.geometry.attributes.fa.setXYZ(i,f.q,f.jp?1.5:clamp(.45+f.v*.45,.4,1.5),f.jp?Math.sin(f.q*.5)*.5:clamp(-f.w*.4,-.8,.8))}
  ms.forEach((o,k)=>{o.count=ct[k];o.instanceMatrix.needsUpdate=true;o.geometry.attributes.fa.needsUpdate=true})};
 /* bigger fish that leap out of the sea beside the coast roads */
 let sm3=null,L=[],lt=0;const sea=(grp,g,x0,y0,fw)=>{if(!window.JFISH)return;if(!sm3){sm3=school(9,grp,U.jt);L=Array.from({length:9},(_,i)=>({on:false,t:i*.5,k:i%3}))}const now=clock,dt=clamp(now-lt,0,.05);lt=now;U.jt.value=now;if(x0==null){for(const o of sm3)o.visible=false;return}const c=[0,0,0];
  for(const f of L){f.t-=dt;if(!f.on){if(f.t<0){f.on=true;f.s=1.5+rnd()*1.3;f.x=x0-rnd()*26;f.z=g+25+rnd()*110;f.h=(rnd()<.5?.3:2.7)+rnd()*.4;f.v=5+rnd()*3;f.vy=6+rnd()*2.4;f.y=y0-.3;if(fw)for(let i=0;i<9;i++)puff.add(f.x+rnd()-.5,y0+.1,f.z+rnd()-.5,rnd()*3-1.5,2+rnd()*3,rnd()*3-1.5,.22,.7,[.9,.95,.97],.6,9)}continue}
   f.vy-=9.81*dt;f.y+=f.vy*dt;f.x+=Math.sin(f.h)*f.v*dt*.35;f.z+=Math.cos(f.h)*f.v*dt;if(f.y<y0-.5&&f.vy<0){f.on=false;f.t=.8+rnd()*3.5;if(fw)for(let i=0;i<14;i++)puff.add(f.x+rnd()-.5,y0+.1,f.z+rnd()-.5,rnd()*4-2,2.5+rnd()*3.5,rnd()*4-2,.25,.8,[.9,.95,.97],.6,9);continue}
   const i=c[f.k]++;M4.compose(P3.set(f.x,f.y,f.z),QT.setFromEuler(E.set(-Math.atan2(f.vy,f.v),f.h,Math.sin(now*7+f.x)*.25)),S3.setScalar(f.s));sm3[f.k].setMatrixAt(i,M4);sm3[f.k].geometry.attributes.fa.setXYZ(i,now*17+f.s*9,1.5,Math.sin(now*9+f.s*5)*.5)}
  sm3.forEach((o,k)=>{o.visible=true;o.count=c[k];o.instanceMatrix.needsUpdate=true;o.geometry.attributes.fa.needsUpdate=true})};
 return {init,step,sea,seaN:()=>L.filter(f=>f.on).length,geo,school,list:()=>F}})();

/* ---------- light through the leaves, dust, falling leaves, birds, flags ---------- */
let motes=null,leaves=null,shafts=null;const LV=[];
const air=()=>{const n=[350,800,1300][q],p=new Float32Array(n*3),r=R2(33);for(let i=0;i<n;i++){p[i*3]=r()*40;p[i*3+1]=r()*9;p[i*3+2]=r()*40}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const dot=tex(cv(32,32,c=>{const gr=c.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,244,214,1)');gr.addColorStop(1,'rgba(255,244,214,0)');c.fillStyle=gr;c.fillRect(0,0,32,32)}));const m=new T.PointsMaterial({map:dot,size:.05,transparent:true,opacity:.5,depthWrite:false});
 m.onBeforeCompile=sh=>{sh.uniforms.t=U.jt;sh.uniforms.eye=U.eye;sh.vertexShader='uniform float t;uniform vec3 eye;\n'+sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;transformed.x+=t*.45+sin(t*.7+position.z)*.6;transformed.z+=t*.2+cos(t*.6+position.x)*.6;transformed.y+=sin(t*.9+position.x*2.)*.35;transformed.xz=mod(transformed.xz-eye.xz,40.)-20.+eye.xz;transformed.y+=eye.y-3.5;')};m.customProgramCacheKey=()=>'jgmote';motes=new T.Points(g,m);motes.frustumCulled=false;S.add(motes);
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute([0,0,.09,.045,.012,0,0,0,-.09,-.045,.012,0],3));lg.setIndex([0,1,2,0,2,3]);lg.computeVertexNormals();const nl=[40,90,150][q];leaves=new T.InstancedMesh(lg,new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide}),nl);leaves.frustumCulled=false;const C=[0x6f8a35,0x9d8a3a,0x6a5026,0x4d6a28];LV.length=0;for(let i=0;i<nl;i++){leaves.setColorAt(i,CL.set(C[i%4]));LV.push({x:r()*36,y:r()*10,z:r()*36,p:r()*6.28,v:.5+r()*.6})}S.add(leaves);
 /* soft beams of sun between the trunks */
 if(q){const b=new T.InstancedBufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));b.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));b.setIndex([0,1,2,0,2,3]);const n=q>1?46:26,a=new Float32Array(n*4);for(let i=0;i<n;i++)a.set([r()*90,r()*90,.8+r()*2.2,r()],i*4);b.setAttribute('ia',new T.InstancedBufferAttribute(a,4));b.instanceCount=n;
  const sm2=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{eye:U.eye,jt:U.jt,lit:U.lit,hT:U.hT,spl:U.spl,sunW:{value:SUN}},vertexShader:`attribute vec4 ia;uniform vec3 eye,sunW;uniform float jt;uniform sampler2D spl;varying vec2 u;varying float k;uniform sampler2D hT;
void main(){u=uv;vec2 b=ia.xy+90.*floor((eye.xz-ia.xy)/90.+.5);float y=texelFetch(hT,ivec2(clamp((b+600.)/${CEL}.,0.,${N}.)),0).r;vec3 p0=vec3(b.x,y,b.y),s=normalize(sunW);vec3 V=normalize(eye-p0);vec3 sd=normalize(cross(s,V));vec3 p=p0+s*position.y*(15.+ia.w*8.)+sd*position.x*ia.z*(.55+.6*position.y);
 float d=length(b-eye.xz);k=smoothstep(7.,16.,d)*smoothstep(45.,30.,d)*texture2D(spl,(b+600.)/1200.).a*(.55+.45*sin(jt*.35+ia.w*20.));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:'uniform float lit;varying vec2 u;varying float k;void main(){float a=pow(sin(u.x*3.14159),2.)*smoothstep(0.,.25,u.y)*smoothstep(1.,.5,u.y);gl_FragColor=vec4(vec3(1.,.9,.66)*a*k*.045*lit,1.);}'});shafts=new T.Mesh(b,sm2);shafts.frustumCulled=false;shafts.renderOrder=4;S.add(shafts)}};
const BM=new T.Matrix4(),BQ=new T.Quaternion(),BE=new T.Euler(),BP=new T.Vector3(),B1=new T.Vector3(1,1,1);
const breeze=dt=>{const ex=cam.position.x,ez=cam.position.z,wrap=(v,e)=>((v-e)%36+36)%36-18+e;LV.forEach((l,i)=>{l.y-=l.v*dt;const x=wrap(l.x+wT*.7+Math.sin(wT*1.3+l.p)*.9,ex),z=wrap(l.z+wT*.3+Math.cos(wT*1.1+l.p)*.9,ez),g=height(x,z);if(l.y<0)l.y+=10;leaves.setMatrixAt(i,BM.compose(BP.set(x,g+l.y,z),BQ.setFromEuler(BE.set(wT*2.2+l.p,l.p+wT,Math.sin(wT*3+l.p))),B1))});leaves.instanceMatrix.needsUpdate=true};
const scenery=()=>{ridges=[];for(const [rad,hh,col] of [[900,120,0x40583f],[1150,200,0x6d8686]]){const n=240,P=[],I=[];for(let i=0;i<=n;i++){const a=i/n*6.283,h=hh*(.45+vn(Math.cos(a)*3+rad,Math.sin(a)*3)*.8+vn(Math.cos(a)*9,Math.sin(a)*9+rad)*.25+vn(Math.cos(a)*40,Math.sin(a)*40)*.06);P.push(Math.sin(a)*rad,-10,Math.cos(a)*rad,Math.sin(a)*rad,h,Math.cos(a)*rad);if(i<n){const b=i*2;I.push(b,b+1,b+2,b+1,b+3,b+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);const o=new T.Mesh(g,new T.MeshBasicMaterial({color:col,fog:false,side:T.DoubleSide}));o.frustumCulled=false;o.userData.c=col;ridges.push(o);S.add(o)}
 const pole=cyl(.06,.08,6,6),cloth=new T.PlaneGeometry(2,1.2,6,1);cloth.translate(1,0,0);flags=HILLS.slice(0,8).map(([x,z],i)=>{const g=new T.Group(),p=new T.Mesh(pole,mat({color:0xd9d4c8,roughness:.6}));p.position.y=3;p.castShadow=true;const f=new T.Mesh(cloth,mat({color:0xc4251b,roughness:.8,side:T.DoubleSide}));f.position.y=5.3;g.add(p,f);const y=height(x+3,z+3);g.position.set(x+3,y,z+3);S.add(g);return {x,z,y,f,i}});
 {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,.25,1.1,0,-.2,0,0,-.15,0,0,.25,0,0,-.15,-1.1,0,-.2],3));flock=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0x14161a,side:T.DoubleSide}),24);flock.frustumCulled=false;S.add(flock)}};
const build=()=>{built=true;q=clamp(opt.q|0,0,2);K=window.JKIT;S.clear();down=[];const sk=new T.Mesh(sky.geometry,skyM);sk.frustumCulled=false;sk.renderOrder=-1;S.add(sk);S.userData.sky=sk;S.fog=new T.Fog(0xb9c4c1,60,[620,950,1300][q]);
 ground();RUT.init();kinds();plantAll();pictures();cover();rocks();water();BIT.init();FISH.init();air();scenery();
 const su=new T.DirectionalLight(0xffe2b8,3.6),he=new T.HemisphereLight(0xbfd8ee,0x4a5232,.8),bm=new T.SpotLight(0xfff0d2,0,190,.42,.75,1.7);su.castShadow=true;su.shadow.mapSize.set([1024,2048,2048][q],[1024,2048,2048][q]);{const c=su.shadow.camera,w=[26,34,44][q];c.left=c.bottom=-w;c.right=c.top=w;c.near=10;c.far=260;su.shadow.bias=-.0005;su.shadow.normalBias=.06}S.add(su,su.target,he,bm,bm.target);Object.assign(S.userData,{su,he,bm});mmap()};
const mmap=()=>{if(mmc)return;mmc=document.createElement('canvas');mmc.id='jmap';mmc.width=mmc.height=220;document.body.appendChild(mmc)};
const drawMap=()=>{const g=mmc.getContext('2d'),k=256/1200,Z=2.2,px=(me.x+HALF)*k,pz=(me.z+HALF)*k;g.clearRect(0,0,220,220);g.save();g.beginPath();g.arc(110,110,106,0,7);g.clip();g.fillStyle='#24301c';g.fillRect(0,0,220,220);g.translate(110,110);g.rotate(me.h-Math.PI);g.scale(Z,Z);g.translate(-px,-pz);g.drawImage(mm,0,0);for(const f of flags){g.fillStyle=found.has(f.i)?'#6fd08c':'#ff5a3c';g.beginPath();g.arc((f.x+HALF)*k,(f.z+HALF)*k,2.6,0,7);g.fill()}g.restore();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=4;g.beginPath();g.arc(110,110,106,0,7);g.stroke();g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=2.5;g.beginPath();g.moveTo(110,92);g.lineTo(122,124);g.lineTo(110,117);g.lineTo(98,124);g.closePath();g.fill();g.stroke()};
const place0=()=>{Object.assign(me,{x:0,z:-8,px:0,pz:-8,h:0,ph:0,vx:0,vz:0,v:0,r:0,vy:0,air:0,pt:0,rl:0,wa:0,wt:0,steer:0,gear:1,d:0,idx:0,nos:.7});me.y=me.py=me.ry=height(0,-8)};
const start=()=>{if(!built||q!==clamp(opt.q|0,0,2))build();act=S;S.add(me.m.g,puff.o,skid.o);skid.o.visible=false;S.environment=scene.environment;const u=S.userData;u.su.color.copy(sun.color);u.su.intensity=sun.intensity*1.05;u.he.color.copy(hemi.color);u.he.groundColor.set(0x5a6440);u.he.intensity=opt.night?hemi.intensity*1.05:hemi.intensity*2.2+.7;S.fog.color.copy(scene.fog.color);u.bm.visible=!!opt.night;U.lit.value=opt.night?.13:opt.wet?.72:1;for(const o of ridges)o.material.color.set(o.userData.c).multiplyScalar(opt.night?.08:1);motes.visible=!opt.wet;if(shafts)shafts.visible=!opt.night&&!opt.wet;
 for(const o of down.splice(0)){S.remove(o.g);o.t.up=true;impG.attributes.ia.setW(o.t.i,o.t.s)}impG.attributes.ia.needsUpdate=true;lastN=[1e9,1e9];LW.length=0;
 found=new Set();run={d:0,peaks:0,total:flags.length,trees:0};place0();mmc.hidden=false;document.body.dataset.ar=1;document.body.dataset.jg=1};
const stop=()=>{if(mmc)mmc.hidden=true;delete document.body.dataset.jg;me.rl=0;windK.value=1;skid.o.visible=true};

/* ---------- driving ---------- */
const push=(c,nx,nz,ov,s,k,soft)=>{c.x+=nx*ov;c.z+=nz*ov;const v=c.vx*nx+c.vz*nz;if(v<0){c.vx-=nx*v*(soft?1:1.2);c.vz-=nz*v*(soft?1:1.2);const lf=nx*s+nz*k,p=-v;if(p>7&&c.hitT<=0&&!soft)DMG.hitCar(c,Math.abs(lf)>.6?(lf<0?'front':'rear'):(nx*k-nz*s>0?'right':'left'),Math.min(22,(p-6)*.8),0);if(p>1.2&&!soft)bump(c,p*.7,c.x-nx,c.z-nz)}};
/* a tree torn out with its roots: it jumps out of the ground, then topples the way the car was going */
const fell=(t,c,dx,dz,p)=>{t.up=false;run.trees++;impG.attributes.ia.setW(t.i,0);impG.attributes.ia.needsUpdate=true;const k=KD[t.k],g=new T.Group(),pv=new T.Group();k.L[k.raw?0:Math.min(1,q?0:1)].forEach((geo,j)=>{const m=new T.InstancedMesh(geo,k.m[j],1);m.setMatrixAt(0,M4.identity());if(j)m.setColorAt(0,CL.setRGB(...t.g));m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;pv.add(m)});
 /* root ball */if(!RB)RB=rootBall();const rb=new T.Mesh(RB[0],RB[1]);const rr=Math.max(.35,k.r*2.1);rb.scale.setScalar(rr);rb.castShadow=true;pv.add(rb);pv.rotation.y=t.rot;g.add(pv);g.scale.setScalar(t.s);g.position.set(t.x,t.y,t.z);S.add(g);
 const l=Math.hypot(dx,dz)||1;const o={t,g,ax:new T.Vector3(dz/l,0,-dx/l),dx:dx/l,dz:dz/l,a:.02,w:Math.min(1.5,.25+p*.055),y:0,vy:Math.min(4.6,1.5+p*.13),vx:dx/l*Math.min(3,p*.16),vz:dz/l*Math.min(3,p*.16),end:1.52,rest:0,H:k.top*t.s,r:Math.max(.12,k.r*t.s),rr:rr*t.s,b:0};down.push(o);while(down.length>(q?9:5)){const f=down.shift();S.remove(f.g)}
 RUT.add(t.x-.01,t.z,t.x+.01,t.z,Math.min(2.2,rr*t.s*1.45),1,2);const n=Math.round(10+o.rr*22);for(let i=0;i<n;i++){const a=rnd()*6.283,d=rnd()*o.rr;BIT.clod(t.x+Math.sin(a)*d,t.y+.2,t.z+Math.cos(a)*d,o.dx*p*.18+Math.sin(a)*(1+rnd()*2.5),2+rnd()*4.5,o.dz*p*.18+Math.cos(a)*(1+rnd()*2.5),.035+rnd()*rnd()*.13)}
 for(let i=0;i<(q?70:30);i++){const a=rnd()*6.283,d=rnd()*k.R0*t.s*.7;BIT.blade(t.x+Math.sin(a)*d,t.y+o.H*(.35+rnd()*.5),t.z+Math.cos(a)*d,rnd()*3-1.5,rnd()*1.5,rnd()*3-1.5,.9+rnd()*.7,1)}
 for(let i=0;i<12;i++)puff.add(t.x+rnd()*2-1,t.y+.3,t.z+rnd()*2-1,rnd()*3-1.5,1+rnd(),rnd()*3-1.5,.6,1.5,[.36,.27,.18],.4);thud(Math.min(1,.45+p*.03));buzz(70);crack()};
let RB=null;const rootBall=()=>{const g=new T.SphereGeometry(1,22,14),p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=.62+vn(v.x*2.4+4,v.y*2.4+v.z*2)*.5+vn(v.x*7+4,v.y*7+v.z*6)*.24;p.setXYZ(i,v.x*k,v.y*k*.62-.3,v.z*k)}const L=[[g,'#9c9a90',0,0,0]];const r=R2(3);for(let i=0;i<30;i++){const a=i/30*18.85+r()*.3,b=.2+r()*.7,c=new T.CylinderGeometry(.018,.085,1.1+r()*.6,5,2);c.translate(0,.55,0);c.rotateX(1.7+b*.5);c.rotateY(a);c.translate(Math.sin(a)*.5,-.3-r()*.3,Math.cos(a)*.5);L.push([c,'#a08a70',0,0,0])}for(const l of L)l[0].computeVertexNormals();return [join(L),new T.MeshStandardMaterial({map:(t=>(t.repeat.set(2,1.5),t))(loadT(K.di,true)),vertexColors:true,roughness:1,envMapIntensity:.2})]};
/* wood breaking */
const crack=()=>{try{const C=window.game?.A;if(!C||C.state!=='running'||opt.snd===0)return;const n=C.sampleRate*.7|0,b=C.createBuffer(1,n,C.sampleRate),d=b.getChannelData(0);let e=0;for(let i=0;i<n;i++){if(Math.random()<.004*(1-i/n))e=1;e*=.993;d[i]=(Math.random()*2-1)*e*(1-i/n)}const s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();f.type='bandpass';f.frequency.value=900;f.Q.value=.6;g.gain.value=.55*(opt.vol??1);s.buffer=b;s.connect(f);f.connect(g);g.connect(C.destination);s.start()}catch(e){}};
const falling=dt=>{for(const o of down){if(o.rest>1.5)continue;const h=height(o.g.position.x,o.g.position.z);o.vy-=9.81*dt;o.y+=o.vy*dt;o.g.position.x+=o.vx*dt;o.g.position.z+=o.vz*dt;const base=o.t.y+(h-height(o.t.x,o.t.z));if(o.y<0&&o.vy<0){o.y=0;o.vy*=-.2;o.vx*=.75;o.vz*=.75}
  /* the crown stops on the ground, whatever the slope */const fx=o.g.position.x+o.dx*o.H*.75,fz=o.g.position.z+o.dz*o.H*.75;o.end=clamp(Math.PI/2-Math.atan2(height(fx,fz)-h+o.H*.025,o.H*.75),.9,2.1);
  o.w+=Math.sin(o.a)*9.81*1.5/o.H*2*dt;o.a+=o.w*dt;if(o.a>o.end){o.a=o.end;if(o.w>.35){if(!o.b){o.b=1;thud(.7);shake=Math.max(shake,.25*clamp(1-Math.hypot(o.g.position.x-me.x,o.g.position.z-me.z)/40,0,1));for(let i=0;i<(q?40:16);i++){const d=o.H*(.35+rnd()*.6),x=o.g.position.x+o.dx*d+rnd()*4-2,z=o.g.position.z+o.dz*d+rnd()*4-2;BIT.blade(x,height(x,z)+.6+rnd()*1.5,z,rnd()*4-2,1+rnd()*2,rnd()*4-2,.9+rnd()*.6,1);if(i%3===0)puff.add(x,height(x,z)+.3,z,rnd()*2-1,.6,rnd()*2-1,.8,1.6,[.45,.36,.24],.3)}}o.w*=-.16}else{o.w=0;o.rest+=dt}}
  o.g.position.y=base+o.y+Math.sin(Math.min(o.a,1.57))*o.r*.8;o.g.quaternion.setFromAxisAngle(o.ax,o.a)}};
const solid=c=>{const s=Math.sin(c.h),k=Math.cos(c.h),bike=c.m?.k.bike,half=bike?.7:1.4,rad=bike?.35:.86;
 for(const lz of [half,0,-half]){const x=c.x+s*lz,z=c.z+k*lz,gx=x/CS+64|0,gz=z/CS+64|0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const l=cells.get((gx+a)*1000+gz+b);if(l)for(const t of l){if(!t.up&&!t.rock)continue;const dx=c.x+s*lz-t.x,dz=c.z+k*lz-t.z,d=Math.hypot(dx,dz),m=rad+t.r*.85;if(d>=m||d<1e-4)continue;const nx=dx/d,nz=dz/d,p=-(c.vx*nx+c.vz*nz),sp=Math.hypot(c.vx,c.vz);
   if(!t.rock&&(t.pu=c.thr>.3||p>.5?(t.pu||0)+1:0)>90||!t.rock&&p>1.6+t.r*9){const f=1-clamp(.05+t.r*.62,.07,.46);t.pu=0;fell(t,c,mix(-nx,c.vx/(sp||1),.6),mix(-nz,c.vz/(sp||1),.6),Math.max(p,3));c.vx*=f;c.vz*=f;c.m.pv+=.8+p*.05;hit=Math.max(hit,Math.min(.8,.15+t.r));if(p>24&&t.r>.4&&c.hitT<=0)DMG.hitCar(c,'front',Math.min(8,(p-22)*.4),0)}else{if(t.rock&&(t.pu=c.thr>.3?(t.pu||0)+1:0)>70&&Math.abs(t.x)<EDGE&&Math.abs(t.z)<EDGE)shove(t,-nx*(m-d+.012),-nz*(m-d+.012));else push(c,nx,nz,m-d,s,k)}}}}
 /* trunks on the ground are shoved along */
 for(const o of down){if(o.a<.9)continue;const px=o.g.position.x,pz=o.g.position.z,t=clamp((c.x-px)*o.dx+(c.z-pz)*o.dz,0,o.H*.5),dx=c.x-px-o.dx*t,dz=c.z-pz-o.dz*t,d=Math.hypot(dx,dz),m=1.05+o.r;if(d<m&&d>1e-3){const nx=dx/d,nz=dz/d,p=-(c.vx*nx+c.vz*nz),ov=m-d;o.g.position.x-=nx*ov*.8;o.g.position.z-=nz*ov*.8;o.rest=Math.min(o.rest,1);if(p>0){const f=clamp(o.r*.9,.05,.4);c.vx+=nx*p*f*.25;c.vz+=nz*p*f*.25}push(c,nx,nz,ov*.2,s,k,1)}}
 for(const ax of ['x','z'])if(Math.abs(c[ax])>EDGE){const sg=Math.sign(c[ax]);push(c,ax==='x'?-sg:0,ax==='z'?-sg:0,Math.abs(c[ax])-EDGE,s,k,1)}};
const fly=(c,dt)=>{if(!c.air)return false;LW.length=0;c.air+=dt;c.vy-=9.81*dt;c.x+=c.vx*dt;c.z+=c.vz*dt;c.y+=c.vy*dt;c.h=wrapA(c.h-c.r*dt*.5);c.pt=mix(c.pt,clamp(Math.atan2(c.vy,Math.hypot(c.vx,c.vz)+4),-.4,.5),1-Math.exp(-1.8*dt));c.rl=mix(c.rl||0,0,1-Math.exp(-2*dt));c.slip=0;c.drift=false;c.stunt=true;c.spin=c.burnout=false;tank(c,false,dt);
 const g=height(c.x,c.z);if(c.y<=g){const sl=(height(c.x+c.vx*.1,c.z+c.vz*.1)-g)/.1,p=Math.max(0,sl-c.vy);c.y=g;if(c.air>.25){hit=Math.max(hit,Math.min(1,p/10));thud(Math.min(1,.2+p/12));buzz(40);c.m.pv+=p*.2;if(p>10)DMG.hitCar(c,'front',(p-10)*5,0);for(let i=0;i<16;i++)BIT.clod(c.x+rnd()*2-1,c.y+.1,c.z+rnd()*3-1.5,c.vx*.4+rnd()*3-1.5,1.5+rnd()*2.5,c.vz*.4+rnd()*3-1.5,.03+rnd()*.06);for(let i=0;i<10;i++)puff.add(c.x+rnd()*2-1,c.y+.15,c.z+rnd()*3-1.5,c.vx*.4,.7,c.vz*.4,.5,.9,[.45,.36,.25],.4)}c.air=0;c.vy=sl}solid(c);return true};
/* every wheel presses its own line, throws soil and cuts the grass */
const LW=[];let cd=0,gd=0,bodyL=null,dist=0;
const wheels=(c,g,sp,s,k,dt)=>{const AX=c.m?.k.AX||[-1.3,1.3],bike=c.m?.k.bike,hw=bike?0:clamp((c.m?.k.tw||1.56)/2,.55,1.15),slip=clamp(Math.abs(c.slip||0)*2+(c.spin||c.burnout||c.drift?1:0),0,1),t=trailAt(c.x,c.z);dist+=sp*dt;
 let n=0;for(const z of bike?AX:[AX[0],AX[1]])for(const sd of bike?[0]:[-1,1]){const i=n++,x=c.x+s*z+k*sd*hw,zz=c.z+k*z-s*sd*hw,o=LW[i],hy=height(x,zz);if(!o||Math.hypot(x-o[0],zz-o[1])>3){LW[i]=[x,zz,dist];continue}const d=Math.hypot(x-o[0],zz-o[1]);if(d<.3)continue;if(hy>WL+.06){const soft=mix(1,.6,t)*(opt.wet?1.15:1);RUT.add(o[0],o[1],x,zz,(bike?.28:.36)*(1+slip*.25),Math.min(1,(.62+slip*.5)*soft),0,o[2])}LW[i]=[x,zz,dist]}
 if(!bike){if(!bodyL||Math.hypot(c.x-bodyL[0],c.z-bodyL[1])>3)bodyL=[c.x,c.z];else if(Math.hypot(c.x-bodyL[0],c.z-bodyL[1])>.8){if(g>WL)RUT.add(bodyL[0],bodyL[1],c.x,c.z,hw+.12,.5,1);bodyL=[c.x,c.z]}}
 if(g<=WL||sp<1.5&&!slip)return;const dry=!opt.wet,gx=clamp((c.x+HALF)/1200*SP()|0,0,SP()-1),gz=clamp((c.z+HALF)/1200*SP()|0,0,SP()-1),gs=spD[(gz*SP()+gx)*4]/255*(1-t);
 const from=()=>{const sd=rnd()<.5?-1:1,z=AX[0]-.25;return [c.x+s*z+k*sd*hw,c.z+k*z-s*sd*hw]};
 cd+=dt*(Math.min(34,sp*.9)+slip*55)*(q?1:.5)*mix(1,.75,t);while(cd>1){cd--;const [x,z]=from(),v=(.18+rnd()*.35)*(sp+slip*9);BIT.clod(x+rnd()*.2-.1,height(x,z)+.08,z+rnd()*.2-.1,c.vx*.55-s*v+rnd()*1.6-.8,.8+rnd()*(1.4+Math.min(3,sp*.09+slip*2)),c.vz*.55-k*v+rnd()*1.6-.8,.012+rnd()*rnd()*(.045+slip*.05))}
 gd+=dt*gs*(Math.min(46,sp*2.2)+slip*40)*(q?1:.5);while(gd>1){gd--;const [x,z]=from(),v=(.1+rnd()*.3)*sp;BIT.blade(x+rnd()*.3-.15,height(x,z)+.12,z+rnd()*.3-.15,c.vx*.5-s*v+rnd()*2.4-1.2,1.2+rnd()*2.6,c.vz*.5-k*v+rnd()*2.4-1.2,.7+rnd()*.8)}
 dustT+=dt*Math.min(34,sp*(t>.4?1.4:.45)+slip*14);while(dustT>1){dustT--;const [x,z]=from();puff.add(x,height(x,z)+.15,z,c.vx*.25+rnd()-.5,.35+rnd()*.6,c.vz*.25+rnd()-.5,.35+Math.min(.5,sp*.012),1.3+rnd(),dry?[.52,.41,.28]:[.24,.19,.14],t>.4?.32:.15)}};
let dustT=0;
const post=(c,dt)=>{let g=height(c.x,c.z);const wd=WL-g;/* deep water carries the car */if(wd>.62)g=WL-.62-Math.min(.25,(wd-.62)*.3);const pred=c.y+c.vy*dt-4.9*dt*dt,sp=Math.hypot(c.vx,c.vz);if(sp>14&&pred-g>.035){c.air=.001}else{const vy=clamp((g-c.y)/dt,-30,30);c.vy=mix(c.vy,vy,1-Math.exp(-30*dt));c.y=g}
 const s=Math.sin(c.h),k=Math.cos(c.h),hf=(x,z)=>Math.max(height(x,z),WL-.8),f=hf(c.x+s*1.3,c.z+k*1.3),b=hf(c.x-s*1.3,c.z-k*1.3),lf=hf(c.x+k*.85,c.z-s*.85),rt=hf(c.x-k*.85,c.z+s*.85),ee=1-Math.exp(-12*dt);c.pt=mix(c.pt,Math.atan2(f-b,2.6),ee);c.rl=mix(c.rl||0,Math.atan2(lf-rt,1.7),ee);
 /* engines pull a little harder uphill, so no hill stops the car */
 if(!c.air&&c.pt>.1&&c.thr>.2&&c.v<11){const a=Math.min(5.5,c.pt*13)*dt;c.vx+=s*a;c.vz+=k*a}
 if(wd>.06&&!c.air){const dr=Math.exp(-(.35+wd*.9)*Math.min(1,sp*.16)*dt);c.vx*=dr;c.vz*=dr;wk+=dt*Math.min(30,sp*2.2);while(wk>1){wk--;const sd=rnd()<.5?-1:1,z=(rnd()-.3)*2.4,x=c.x+s*z+k*sd*.9,zz=c.z+k*z-s*sd*.9;puff.add(x,WL+.1,zz,c.vx*.35+k*sd*(1+sp*.12),1.2+rnd()*Math.min(4,sp*.28),c.vz*.35-s*sd*(1+sp*.12),.12+rnd()*.16,.55+rnd()*.4,[.78,.86,.86],.42,8)}if(sp>1&&(rk+=dt*5)>1){rk=0;ring(c.x-s,c.z-k,1.6)}}
 if(!c.air)wheels(c,g,sp,s,k,dt);solid(c)};
let wk=0,rk=0,px0=null,pz0=0,mmT=0;
const tick=dt=>{if(px0!==null){const d=Math.hypot(me.x-px0,me.z-pz0);if(d<8)run.d+=d}px0=me.x;pz0=me.z;falling(dt);for(const f of flags)if(!found.has(f.i)&&Math.hypot(me.x-f.x,me.z-f.z)<14){found.add(f.i);run.peaks=found.size;opt.coins+=100;save();say(found.size===flags.length?'Every hill climbed  +100 coins':'Hill top reached  +100 coins',2.5);thud(.3)}};
const roll=()=>{};
const up=new T.Vector3(),fw=new T.Vector3(),rtv=new T.Vector3(),mt=new T.Matrix4();
const tilt=(g,c,h)=>{const pt=c.pt||0,rl=c.rl||0;fw.set(Math.sin(h)*Math.cos(pt),Math.sin(pt),Math.cos(h)*Math.cos(pt));rtv.set(Math.cos(h)*Math.cos(rl),Math.sin(rl),-Math.sin(h)*Math.cos(rl));up.crossVectors(fw,rtv).normalize();rtv.crossVectors(up,fw).normalize();g.quaternion.setFromRotationMatrix(mt.makeBasis(rtv,up,fw))};
const look=(p,at,c)=>{const gy=height(p.x,p.z)+1.15;if(p.y<gy)p.y=gy;for(const f of [.33,.66]){const x=mix(p.x,c.rx,f),z=mix(p.z,c.rz,f),need=height(x,z)+.7,y=mix(p.y,c.ry+1,f);if(y<need)p.y+=(need-y)/(1-f)}p.y=Math.max(p.y,WL+.6);at.y+=Math.sin(clamp(c.pt||0,-.5,.5))*3.5};
let lc=null;const light=()=>{if(!built||act!==S)return;const u=S.userData,dt=clamp(clock-(lc??clock),0,.05);lc=clock;wT+=dt;U.jt.value=wT;U.eye.value.copy(cam.position);const sp=Math.hypot(me.vx,me.vz);U.carP.value.set(me.rx,me.rz,sp,me.air?0:1);{const bk=me.m?.k.bike;U.carB.value.set(bk?1e5:me.rx,me.rz,Math.sin(me.rh),Math.cos(me.rh))}cam.updateMatrixWorld();U.sunV.value.copy(SUN).transformDirection(cam.matrixWorldInverse);
 u.sky.position.copy(cam.position);V.set(Math.round(me.rx),me.ry,Math.round(me.rz));if(state!=='menu'){V.x+=Math.sin(me.rh)*[10,14,18][q];V.z+=Math.cos(me.rh)*[10,14,18][q]}u.su.target.position.copy(V);u.su.position.copy(V).addScaledVector(SUN,130);aim(u.bm,me);windK.value=1.7;
 if(!picOK&&!pendT)shoot();RUT.flush(me.x,me.z);forest();BIT.step(dt);FISH.step(dt);ripple(dt);breeze(dt);
 const p=flags[0].f.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin(wT*6-x*3)*.12*x)}p.needsUpdate=true;for(const f of flags)f.f.rotation.y=Math.sin(wT*.6)*.4;
 for(let i=0;i<24;i++){const g=i/8|0,a=wT*.09*(g%2?-1:1)+i*.37+g*2.1,rr=55+g*40+(i%8)*3,cx=[0,230,-190][g],cz=[60,250,-320][g],y=[36,110,88][g]+Math.sin(wT+i)*2;flock.setMatrixAt(i,BM.compose(BP.set(cx+Math.sin(a)*rr,y,cz+Math.cos(a)*rr),BQ.setFromEuler(BE.set(0,a+(g%2?-1.571:1.571),0)),B1))}flock.instanceMatrix.needsUpdate=true;
 if(state!=='menu'&&++mmT%3===0)drawMap()};
return {S,start,stop,fly,post,roll,tick,light,height,tilt,look,place0,run:()=>run,get trees(){return TR},get down(){return down},RUT,FISH,WL,HILLS,flags:()=>flags,solids:[]}})();
/* the open-world mode is either the stunt arena or the jungle */
const AR=(()=>{let cur=null;const o={ramps:AR0.ramps,
 get jung(){return cur===JG},get on(){return !!cur},get S(){return cur===JG?JG.S:AR0.S},get solids(){return AR0.solids},get jg(){return JG},
 run:()=>cur===JG?JG.run():AR0.run(),
 start(){o.stop();if(opt.ow==='jungle'){JG.start();cur=JG}else{AR0.start();cur=AR0}},
 stop(){if(!cur)return;if(cur===JG)JG.stop();cur=null;AR0.stop();if(act===JG.S){act=scene;scene.add(me.m.g,puff.o,skid.o);delete document.body.dataset.ar;me.air=0;me.pt=0}}};
 for(const k of ['fly','post','roll','tick','light','height'])o[k]=(...a)=>(cur===JG?JG:AR0)[k](...a);return o})();
