s=open('jungle-v51.js').read()
def r(a,b,c=1):
    global s; assert s.count(a)==c,(a[:100],s.count(a)); s=s.replace(a,b)
def cut(a,b,new):
    global s; i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# --- fast noise
cut("const vn=(x,z)=>{","\n","""const VT=(()=>{let a=1234567;const t=new Float32Array(65536);for(let i=0;i<65536;i++){a=Math.imul(a^a>>>15,a|1);a^=a+Math.imul(a^a>>>7,a|61);t[i]=((a^a>>>14)>>>0)/4294967296;a=(a+0x6D2B79F5)|0}return t})();
const vn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),fx=x-i,fz=z-j,u=fx*fx*(3-2*fx),w=fz*fz*(3-2*fz),i0=(i&255)<<8,i1=(i+1&255)<<8,j0=j&255,j1=j+1&255,a=VT[i0|j0],b=VT[i1|j0],c=VT[i0|j1],d=VT[i1|j1];return a+(b-a)*u+(c-a)*w+(a-b-c+d)*u*w};
/* LD: how much is drawn, 1 .. .35. The frame-rate governor turns it, nothing has to be rebuilt */
let LD=1;const lodSet=v=>{v=clamp(v,.35,1);if(Math.abs(v-LD)<.01)return;LD=v;lastN=[1e9,1e9];for(const o of COV)o.g.instanceCount=Math.max(20,Math.round(o.n*LD));U.lod.value.set(L1D(),FAR())};const COV=[];
/* below Ultra the land and the plants use a lighter kind of shading: no reflections of the sky on every leaf */
const MSTD=o=>{if(q>1)return new T.MeshStandardMaterial(o);const {roughness,envMapIntensity,metalness,roughnessMap,...p}=o;if(!q)delete p.normalMap;const m=new T.MeshLambertMaterial(p);m.color.multiplyScalar(1.12);return m};""")
r("lit:{value:1}};","lit:{value:1},lod:{value:new T.Vector2(80,500)},wetU:{value:0}};")
# --- distances
r("const L0D=()=>[17,27,42][q],L1D=()=>[50,85,135][q],FAR=()=>[330,500,545][q];","const L0D=()=>[13,19,40][q]*mix(.7,1,LD),L1D=()=>[36,58,130][q]*mix(.6,1,LD),FAR=()=>[330,470,545][q]*mix(.55,1,LD);")
r("float on=step(${L1D()}.,dl)*step(dl,${FAR()}.)*step(.01,ia.w);","float on=step(lod.x,dl)*step(dl,lod.y)*step(.01,ia.w);")
r("uniform vec3 eye;uniform float jt;uniform float dim[","uniform vec3 eye;uniform vec2 lod;uniform float jt;uniform float dim[")
r("{eye:U.eye,jt:U.jt,lit:U.lit,dim:{value:dim}}","{eye:U.eye,lod:U.lod,jt:U.jt,lit:U.lit,dim:{value:dim}}")
r("const D0=[{sectionStride:3,segmentFactor:.6,leafStride:3,leafScale:1.65},{sectionStride:2,segmentFactor:.75,leafStride:2,leafScale:1.38}","const D0=[{sectionStride:4,segmentFactor:.5,leafStride:4,leafScale:1.9},{sectionStride:3,segmentFactor:.6,leafStride:3,leafScale:1.65}")
r("D1=[{sectionStride:5,segmentFactor:.34,leafStride:9,leafScale:2.7},{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:2.3}","D1=[{sectionStride:6,segmentFactor:.3,leafStride:12,leafScale:3.1},{sectionStride:5,segmentFactor:.34,leafStride:9,leafScale:2.7}")
r("o.castShadow=l===0||q>0;o.receiveShadow=j===0||q>1;","o.castShadow=l===0||q>1;o.receiveShadow=j===0||q>1;")
# --- lighter shading
i=s.index("const kinds=()=>{");j=s.index("/* pictures of the trees",i);b=s[i:j].replace("new T.MeshStandardMaterial(","MSTD(");s=s[:i]+b+s[j:]
r("const m=new T.MeshStandardMaterial({map,alphaTest:opt2.cut||.4","const m=MSTD({map,alphaTest:opt2.cut||.4")
# --- ground: far fewer pictures are read for each point
i=s.index("  sh.fragmentShader=`varying vec3 vW;varying vec3 vNw;uniform sampler2D rutT,spl,tG");j=s.index(".replace('#include <normal_fragment_maps>'",i);old=s[i:j]
lite=r'''  sh.uniforms.wetU=U.wetU;if(q<2)sh.fragmentShader=`varying vec3 vW;varying vec3 vNw;uniform sampler2D rutT,spl,tG,tD,tN,tR,tL,tW;uniform sampler2D bT;uniform vec2 rutC;uniform float jt,wetU;
vec4 gR=vec4(0.);float dN=0.;
float rh(vec2 p){vec4 r=texture2D(rutT,p/${RW}.);return r.b*.55-r.r;}
`+sh.fragmentShader.replace('#include <map_fragment>',`
dN=length(vViewPosition);vec4 sp=texture2D(spl,vW.xz/1200.);float far=smoothstep(18.,90.,dN);
vec2 p1=vW.xz*.31,p2=vW.zx*.083+.37;vec3 gB=texture2D(tG,p2).rgb,dB=texture2D(tD,p2).rgb,gA=texture2D(tG,p1).rgb,dA=texture2D(tD,p1*1.15).rgb;
vec3 g1=mix(gA,gB,.35+.4*far)*vec3(1.43,1.39,.95),d1=mix(dA,dB,.3+.4*far);
float mac=dB.g*1.1+gB.g*1.2,e=dot(d1,vec3(.6))-.16;
float gw=smoothstep(.28,.62,sp.r+e*.9),tw=smoothstep(.3,.62,sp.g+e*.5);
{float dl=dot(d1,vec3(.35,.5,.15));d1=mix(d1,dl*vec3(1.22,1.,.74),.72)*1.12;}
vec4 bio=texture2D(bT,vW.xz/1200.);vec3 tn=bio.rgb*3.1875;d1*=tn;g1*=mix(vec3(1.),vec3(2.3,1.55,.8),bio.a);
vec3 lt=texture2D(tL,vW.xz*.42).rgb;vec3 lit=mix(d1*vec3(1.,1.02,.8),lt*vec3(1.05,1.,.92),smoothstep(.12,.5,sp.a+mac*.45-.18)*(1.-.5*far));
vec3 c=mix(lit,g1,gw);c=mix(c,d1*vec3(2.0,1.78,1.5),tw);if(sp.b>.03){vec3 r1=texture2D(tR,vW.xz*.16+vW.y*.11).rgb*mix(vec3(1.),tn,.35);c=mix(c,r1*.8,smoothstep(.3,.7,sp.b+e*.6));}
c*=mix(.82,1.18,clamp(mac,0.,1.))*(1.-.2*sp.a*(1.-tw*.5));
if(vW.y<.12){float wet=1.-smoothstep(-.42,.12,vW.y),und=1.-smoothstep(-1.1,-.5,vW.y);c=mix(c,d1*vec3(2.5,2.25,1.75),und*.8);c*=mix(1.,.62,wet);
if(und>.01&&dN<60.){vec2 q1=vW.xz*.16+jt*vec2(.013,.009),q2=vW.zx*.19-jt*vec2(.011,.015);float ca=1.-abs(texture2D(tW,q1).x+texture2D(tW,q2).y-1.)*3.2;c*=1.+und*(pow(max(ca,0.),5.)*1.5-.12);}}
vec2 rd=abs(vW.xz-rutC);float ri=1.-smoothstep(24.,30.,max(rd.x,rd.y));
if(ri>0.){gR=texture2D(rutT,vW.xz/${RW}.)*ri;c=mix(c,d1*vec3(1.25,.95,.72),clamp(gR.g*.75,0.,1.));c=mix(c,d1*vec3(1.9,1.45,1.05),clamp(gR.b*1.1,0.,1.));c=mix(c,d1*vec3(.62,.47,.36),clamp(gR.r*1.15,0.,1.));}
c*=1.-wetU*.36*(1.-gw*.5);
diffuseColor.rgb*=c;`).replace('#include <normal_fragment_maps>',`
if(dN<70.){float nf=1.-smoothstep(12.,70.,dN);vec3 t1=texture2D(tN,vW.xz*.42).xyz*2.-1.;vec2 dh=-t1.xy*nf*.95;
if(ri>.01&&gR.r+gR.g+gR.b>.02){float te=${RW}./${q?1024:512}.;float hx=rh(vW.xz+vec2(te,0.))-rh(vW.xz-vec2(te,0.)),hz=rh(vW.xz+vec2(0.,te))-rh(vW.xz-vec2(0.,te));dh+=vec2(hx,hz)*.13/(2.*te)*ri*1.15;}
normal=normalize(normal+mat3(viewMatrix)*vec3(-dh.x,0.,-dh.y));}`);else '''
s=s[:i]+lite+old.lstrip()+s[j:]
r("const gm=gmat=new T.MeshStandardMaterial({","const gm=gmat=MSTD({")
# full version darkens in rain as well
r("diffuseColor.rgb*=c;`).replace('#include <normal_fragment_maps>',`\n{float nf","c*=1.-wetU*.36*(1.-gw*.5);\ndiffuseColor.rgb*=c;`).replace('#include <normal_fragment_maps>',`\n{float nf")
r("uniform sampler2D bT;uniform vec2 rutC;uniform float jt;\nvec4 gR","uniform sampler2D bT;uniform vec2 rutC;uniform float jt,wetU;\nvec4 gR")
# --- grass
r("const RG=[48,75,96][q];","const RG=[40,60,96][q],lt4=q<2;")
r("for(const [u,v] of [[0,0],[1,0],[0,.5],[1,.5],[0,1],[1,1]]){","for(const [u,v] of lt4?[[0,0],[1,0],[0,1],[1,1]]:[[0,0],[1,0],[0,.5],[1,.5],[0,1],[1,1]]){")
r("I.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4,b+3,b+5,b+4)}\n  const g=new T.InstancedBufferGeometry()","lt4?I.push(b,b+1,b+2,b+1,b+3,b+2):I.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4,b+3,b+5,b+4)}\n  const g=new T.InstancedBufferGeometry()")
r("g.instanceCount=n;\n","g.instanceCount=Math.max(20,Math.round(n*LD));COV.push({g,n});\n")
r("float cut=max(texture2D(rutT,b/${RW}.).g,max(texture2D(rutT,(b+vec2(.13,.0))/${RW}.).g,texture2D(rutT,(b+vec2(0.,.13))/${RW}.).g))*rin;","float cut=${lt4?`texture2D(rutT,b/${RW}.).g`:`max(texture2D(rutT,b/${RW}.).g,max(texture2D(rutT,(b+vec2(.13,.0))/${RW}.).g,texture2D(rutT,(b+vec2(0.,.13))/${RW}.).g))`}*rin;")
r("mk([3600,13000,26000][q],[[0,0,1.5,.95],[1.05,.12,1.5,.95],[2.1,-.12,1.5,.95]]","mk([2000,5600,22000][q],lt4?[[0,.06,1.7,.95],[1.57,-.06,1.7,.95]]:[[0,0,1.5,.95],[1.05,.12,1.5,.95],[2.1,-.12,1.5,.95]]")
r("mk([420,1400,2800][q],Array.from({length:7}","mk([140,480,2400][q],Array.from({length:lt4?5:7}")
r("mk([380,1250,2500][q],Array.from({length:9}","mk([120,420,2100][q],Array.from({length:lt4?6:9}")
r("mk([160,520,1100][q],Array.from({length:6}","mk([60,190,950][q],Array.from({length:lt4?4:6}")
s=s.replace("_,i)=>[i*.9,","_,i)=>[i*(lt4?1.257:.9),").replace("_,i)=>[i*.7,","_,i)=>[i*(lt4?1.05:.7),").replace("_,i)=>[i*1.05,.5","_,i)=>[i*(lt4?1.57:1.05),.5")
# --- boulders: few triangles, and only the ones nearby
r("new T.IcosahedronGeometry(1,q?4:3)","new T.IcosahedronGeometry(1,q>1?3:1)")
r("rockI=new T.InstancedMesh(geo,m,NR*CN*CN);for(let i=0;i<NR*CN*CN;i++)rockI.setMatrixAt(i,M4.makeScale(0,0,0));","rockI=new T.InstancedMesh(geo,m,[70,130,300][q]);rockI.count=0;rockI.instanceMatrix.setUsage(T.DynamicDrawUsage);")
r("a.rx+=.02;rockI.setMatrixAt(t.n,M4.compose(P3.set(a.x-O.x,a.y,a.z-O.z),QT.setFromEuler(EU.set(a.rx,a.ry,a.rz)),S3.setScalar(a.s)));rockI.instanceMatrix.needsUpdate=true}};","a.rx+=.02;layRocks()}};\nconst layRocks=()=>{const X=cam.position.x+O.x,Z=cam.position.z+O.z,D=[70,105,190][q]*mix(.6,1,LD),L=[];for(const a of RK)if(a&&a.s){const d=(a.x-X)**2+(a.z-Z)**2;if(d<D*D*(.35+Math.min(1,a.s)))L.push([d,a])}L.sort((a,b)=>a[0]-b[0]);const n=Math.min(L.length,rockI.instanceMatrix.count);for(let i=0;i<n;i++){const a=L[i][1];rockI.setMatrixAt(i,M4.compose(P3.set(a.x-O.x,a.y,a.z-O.z),QT.setFromEuler(EU.set(a.rx,a.ry,a.rz)),S3.setScalar(a.s)))}rockI.count=n;rockI.instanceMatrix.needsUpdate=true};")
r("rockI.setMatrixAt(k,M4.compose(P3.set(x-O.x,o.y,z-O.z),QT.setFromEuler(EU.set(...rr)),S3.setScalar(o.s)));RK[k]=o;","RK[k]=o;")
r("rockI.instanceMatrix.needsUpdate=true}yield;","}yield;")
r("for(let i=0;i<RK.length;i++){const a=RK[i];if(a)rockI.setMatrixAt(i,M4.compose(P3.set(a.x-O.x,a.y,a.z-O.z),QT.setFromEuler(EU.set(a.rx,a.ry,a.rz)),S3.setScalar(a.s)))}rockI.instanceMatrix.needsUpdate=true;","layRocks();")
r("near.sort((a,b)=>(a.x-ex)**2+(a.z-ez)**2-(b.x-ex)**2-(b.z-ez)**2)}","near.sort((a,b)=>(a.x-ex)**2+(a.z-ez)**2-(b.x-ex)**2-(b.z-ez)**2);layRocks()}")
# --- trees: write only when something changed
r("cs=Math.cos(Math.min(1.45,(cam.fov*Math.max(1,cam.aspect)*.5+16)*Math.PI/180))","cs=Math.cos(Math.min(1.45,(cam.fov*Math.max(1,cam.aspect)*.5+24)*Math.PI/180));if(!force&&fN&&Math.hypot(ex-fN[0],ez-fN[1])<1.2&&fx*fN[2]+fz*fN[3]>.992&&!treeDirty)return;fN=[ex,ez,fx,fz];treeDirty=false;const zz=0")
r("const forest=(force)=>{","let fN=null,treeDirty=false;const forest=(force)=>{")
r("t.up=false;impG.attributes.ia.addUpdateRange(t.i*4,4);","t.up=false;treeDirty=true;impG.attributes.ia.addUpdateRange(t.i*4,4);")
s=s.replace("lastN=[1e9,1e9]","lastN=[1e9,1e9],fN=null")
r("near=[],lastN=[1e9,1e9],fN=null,impG=null","near=[],lastN=[1e9,1e9],impG=null")
# --- shadows
r("[1024,2048,2048][q],[1024,2048,2048][q]","[1024,1536,2048][q],[1024,1536,2048][q]");r("w=[26,34,44][q]","w=[22,28,44][q]")
r("[10,14,18][q];V.z+=Math.cos(me.rh)*[10,14,18][q]}","[8,11,18][q];V.z+=Math.cos(me.rh)*[8,11,18][q]}")
r("mV);m.castShadow=q>0;m.receiveShadow=true;m.userData.own=1;g.add(m)}","mV);m.castShadow=q>1;m.receiveShadow=true;m.userData.own=1;g.add(m)}")
open('jungle.js','w').write(s)
print(s.count('near.length'),s.count('fN=null'))
