# puts the parts of the endless forest world together: jungle-v44.js is the forest itself, world-*.js the Earth round it
s=open('jungle-v44.js').read();A=open('world-a.js').read();B=open('world-b.js').read();C=open('world-c.js').read()
def r(a,b,c=1):
    global s; assert s.count(a)==c,(a[:90],s.count(a)); s=s.replace(a,b)
def cut(a,b,new,keep=True):
    global s; i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j if keep else j+len(b):]
r("HALF=600,CEL=4,N=HALF*2/CEL,W1=N+1,EDGE=560,WL=-.45;","CEL=4,EDGE=1e9,WL=-.45;")
cut("/* x, z, radius, height */","let built=false","")
r("let built=false,q=1,H=null,Rv=null,","let built=false,q=1,H=null,")
cut("/* smooth river line","let pendT=0",A)
r("spl:{value:null},","spl:{value:null},bT:{value:null},oo:{value:new T.Vector2()},")
i=s.index(" gm.onBeforeCompile=sh=>{");j=s.index(" const CN=10,step=N/CN;",i);SH=s[i:j]
SH=SH.replace("['rutT','rutC','spl','jt']","['rutT','rutC','spl','jt','bT']").replace("(vW.xz+600.)/1200.","vW.xz/1200.").replace("uniform vec2 rutC;uniform float jt;\nvec4 gR","uniform sampler2D bT;uniform vec2 rutC;uniform float jt;\nvec4 gR")
a="d1=mix(d1,dl*vec3(1.22,1.,.74),.72)*1.12;}";assert SH.count(a)==1
SH=SH.replace(a,"d1=mix(d1,dl*vec3(1.22,1.,.74),.72)*1.12;}\nvec4 bio=texture2D(bT,vW.xz/1200.);vec3 tn=bio.rgb*3.1875;d1*=tn;r1*=mix(vec3(1.),tn,.35);g1*=mix(vec3(1.),vec3(2.3,1.55,.8),bio.a);")
assert "tn" in SH and "bio.a" in SH
cut("let splat=null;const SP=()","/* ---------- ruts:",B.replace("@@SHADER@@",SH)+"\n")
# ruts keep their place on the Earth
r("const add=(x0,z0,x1,z1,w,d,type=0,len=0)=>{","const add=(x0,z0,x1,z1,w,d,type=0,len=0)=>{x0+=O.x;x1+=O.x;z0+=O.z;z1+=O.z;")
r("const flush=(x,z)=>{if(!rt)return;const ci=Math.floor(x/CELL),cj=Math.floor(z/CELL);U.rutC.value.set((ci+.5)*CELL,(cj+.5)*CELL);","const flush=(x,z)=>{if(!rt)return;x+=O.x;z+=O.z;const ci=Math.floor(x/CELL),cj=Math.floor(z/CELL),RX=(ci+.5)*CELL,RZ=(cj+.5)*CELL;U.rutC.value.set(RX-O.x,RZ-O.z);")
r("const key=(i,j)=>(i+4096)*8192+j+4096;","const key=(i,j)=>i*1e5+j;")
r("Math.abs(cx-U.rutC.value.x)>RW/2+1||Math.abs(cz-U.rutC.value.y)>RW/2+1","Math.abs(cx-RX)>RW/2+1||Math.abs(cz-RZ)>RW/2+1")
r("own=new Int32Array(NCL*NCL*2).fill(1e6)","own=new Int32Array(NCL*NCL*2).fill(1e8)")
# trees
r("TR=null,cells=new Map(),near=[]","near=[]");r("const CS=16;","const CS=15;")
r("[330,520,800][q]","[330,500,545][q]")
cut("const plantAll=()=>{","/* pictures of the trees","")
r("const a=new Float32Array(TR.length*4),b=new Float32Array(TR.length*3);TR.forEach((o,i)=>{a.set([o.x,o.y,o.z,o.s],i*4);b.set([o.k,o.c,o.rot>3.14?1:-1],i*3)});","const NI=NT*CN*CN,a=new Float32Array(NI*4),b=new Float32Array(NI*3);")
r("impG.setAttribute('ia',new T.InstancedBufferAttribute(a,4));impG.setAttribute('ib',new T.InstancedBufferAttribute(b,3));impG.instanceCount=TR.length;","impG.setAttribute('ia',new T.InstancedBufferAttribute(a,4));impG.setAttribute('ib',new T.InstancedBufferAttribute(b,3));impG.attributes.ia.setUsage(T.DynamicDrawUsage);impG.instanceCount=NI;")
r("M4.compose(P3.set(o.x,o.y,o.z),QT.setFromEuler(EU.set(0,o.rot,0)),S3.setScalar(o.s));for(let j=0;j<2;j++)","M4.compose(P3.set(o.x-O.x,o.y,o.z-O.z),QT.setFromEuler(EU.set(0,o.rot,0)),S3.setScalar(o.s));for(let j=0;j<2;j++)")
r("const ex=cam.position.x,ez=cam.position.z,D1=L1D(),D0=L0D();","const ex=cam.position.x+O.x,ez=cam.position.z+O.z,D1=L1D(),D0=L0D();")
r("ci=ex/CS+64|0,cj=ez/CS+64|0;for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const l=cells.get((ci+a)*1000+cj+b);","ci=Math.floor(ex/CS),cj=Math.floor(ez/CS);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const l=getCell(ci+a,cj+b);")
# grass
r("uniform sampler2D hT,spl,rutT;uniform vec3 eye;","uniform sampler2D hT,spl,rutT,bT;uniform vec3 eye;")
r("float gH(vec2 p){vec2 g=clamp((p+600.)/${CEL}.,vec2(0.),vec2(${N}.-.001));ivec2 i=ivec2(floor(g));vec2 f=fract(g);float a=texelFetch(hT,i,0).r,b=texelFetch(hT,i+ivec2(1,0),0).r,c=texelFetch(hT,i+ivec2(0,1),0).r,d=texelFetch(hT,i+ivec2(1,1),0).r;","float tH(ivec2 i){return texelFetch(hT,((i%300)+300)%300,0).r;}\nfloat gH(vec2 p){vec2 g=p/${CEL}.;ivec2 i=ivec2(floor(g));vec2 f=fract(g);float a=tH(i),b=tH(i+ivec2(1,0)),c=tH(i+ivec2(0,1)),d=tH(i+ivec2(1,1));")
r("const RG=[46,72,92][q];","const RG=[48,75,96][q];")
r("['hT','spl','rutT','eye','carP','rutC','jt','sunV','lit']","['hT','spl','rutT','eye','carP','rutC','jt','sunV','lit','bT']")
r("vec4 sp=texture2D(spl,(b+600.)/1200.);float y=gH(b);","vec4 sp=texture2D(spl,b/1200.);float dry=texture2D(bT,b/1200.).a;float y=gH(b);")
r("mix(1.,.84,sp.a)*(.42+.58*uv.y);`","mix(1.,.84,sp.a)*(.42+.58*uv.y)*mix(vec3(1.),vec3(1.75,1.25,.7),dry);`")
r("dens:'(.18+.5*sp.a)*","dens:'(.05+.62*sp.a)*(1.-dry)*");r("dens:'(.12+.55*sp.a)*","dens:'(.03+.62*sp.a)*(1.-dry)*");r("dens:'(.1+.42*sp.a)*","dens:'(.02+.5*sp.a)*(1.-dry)*")
# boulders live with their square
i=s.index(" const r=R2(19),l=[];for(let i=0,n=q?900:420;");j=s.index("let shove=null;",i)
s=s[:i]+""" rockI=new T.InstancedMesh(geo,m,NR*CN*CN);for(let i=0;i<NR*CN*CN;i++)rockI.setMatrixAt(i,M4.makeScale(0,0,0));RK=new Array(NR*CN*CN).fill(null);rockI.castShadow=q>0;rockI.receiveShadow=true;rockI.frustumCulled=false;S.add(rockI);
 /* a boulder gives way slowly when it is pushed for long */
 shove=(t,dx,dz)=>{t.x+=dx;t.z+=dz;const a=t.a;a.x=t.x;a.z=t.z;a.y=height(t.x-O.x,t.z-O.z)+a.s*.05;a.rx+=.02;rockI.setMatrixAt(t.n,M4.compose(P3.set(a.x-O.x,a.y,a.z-O.z),QT.setFromEuler(EU.set(a.rx,a.ry,a.rz)),S3.setScalar(a.s)));rockI.instanceMatrix.needsUpdate=true}};
const NR=9;let rockI=null,RK=[];
"""+s[j:]
# water reaches to the horizon
r("float hh(vec2 p){vec2 g=(p+600.)/${CEL}.;ivec2 i=ivec2(floor(g));vec2 f=fract(g);float a=texelFetch(hT,i,0).r,b=texelFetch(hT,i+ivec2(1,0),0).r,c=texelFetch(hT,i+ivec2(0,1),0).r,d=texelFetch(hT,i+ivec2(1,1),0).r;","uniform vec2 oo;float tH(ivec2 i){return texelFetch(hT,((i%300)+300)%300,0).r;}\nfloat hh(vec2 p){vec2 cc=floor(p/120.)-oo;if(cc.x<-5.||cc.x>=5.||cc.y<-5.||cc.y>=5.)return -4.;vec2 g=p/${CEL}.;ivec2 i=ivec2(floor(g));vec2 f=fract(g);float a=tH(i),b=tH(i+ivec2(1,0)),c=tH(i+ivec2(0,1)),d=tH(i+ivec2(1,1));")
r("Object.assign(m.uniforms,{hT:U.hT,","Object.assign(m.uniforms,{oo:U.oo,hT:U.hT,")
r("new T.PlaneGeometry(1196,1196)","new T.PlaneGeometry(5000,5000)")
# fish: look for water near the car
r("if(Math.abs(X)<EDGE&&Math.abs(Z)<EDGE&&depthAt(X,Z)>.55)return [X,Z]","if(depthAt(X,Z)>.55)return [X,Z]")
# sun beams
r("float y=texelFetch(hT,ivec2(clamp((b+600.)/${CEL}.,0.,${N}.)),0).r;","float y=texelFetch(hT,((ivec2(floor(b/${CEL}.))%300)+300)%300,0).r;")
r("texture2D(spl,(b+600.)/1200.).a*(.55","texture2D(spl,b/1200.).a*(.55")
# distance, flags on the nearest hill tops
cut("const scenery=()=>{","\n const pole=","const scenery=()=>{ridges=[];{const n=240,P=[],I=[];for(let i=0;i<=n;i++){const a=i/n*6.283,h=330*(.35+vn(Math.cos(a)*3+9,Math.sin(a)*3)*.8+vn(Math.cos(a)*9,Math.sin(a)*9+9)*.25);P.push(Math.sin(a)*2700,-30,Math.cos(a)*2700,Math.sin(a)*2700,h,Math.cos(a)*2700);if(i<n){const b=i*2;I.push(b,b+1,b+2,b+1,b+3,b+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);const o=new T.Mesh(g,new T.MeshBasicMaterial({color:0x6d8686,fog:false,side:T.DoubleSide}));o.frustumCulled=false;o.userData.c=0x7d9496;ridges.push(o);S.add(o)}")
r("flags=HILLS.slice(0,8).map(([x,z],i)=>{","flags=Array.from({length:9},(_,i)=>{")
r("const y=height(x+3,z+3);g.position.set(x+3,y,z+3);S.add(g);return {x,z,y,f,i}});","g.visible=false;S.add(g);return {g,f,i,k:null}});")
r("ground();RUT.init();kinds();plantAll();pictures();cover();rocks();water();BIT.init();FISH.init();air();scenery();","gpu=false;kitC=null;kitG=null;school=null;HS=null;jobs.length=0;farC=farJob=null;ground();RUT.init();kinds();pictures();cover();rocks();water();BIT.init();FISH.init();air();scenery();houses();TF.init();for(const c of TF.list())S.add(c.m.g);R.initTexture(splat);R.initTexture(bioT);gpu=true;")
r("S.fog=new T.Fog(0xb9c4c1,60,[620,950,1300][q]);","S.fog=new T.Fog(0xb9c4c1,70,[950,1700,2300][q]);")
cut("const mmap=()=>{","const start=()=>{",C)
cut(" for(const o of down.splice(0)){","const stop=()=>{"," LW.length=0;found=new Set();run={d:0,peaks:0,trees:0};WD.E.rh=__kit.E1.rh();const wp=opt.wp&&Number.isFinite(opt.wp[0])?opt.wp:home();placeAt(...wp);me.nos=.7;mmc.hidden=false;document.body.dataset.ar=1;document.body.dataset.jg=1};\n")
r("if(mmc)mmc.hidden=true;delete","MAP.close();if(built){opt.wp=[Math.round(me.x+O.x),Math.round(me.z+O.z),+me.h.toFixed(2)];save()}if(mmc)mmc.hidden=true;delete")
# a felled tree
r("pv.rotation.y=t.rot;g.add(pv);g.scale.setScalar(t.s);g.position.set(t.x,t.y,t.z);","pv.rotation.y=t.rot;g.add(pv);g.scale.setScalar(t.s);t={...t,x:t.x-O.x,z:t.z-O.z};g.position.set(t.x,t.y,t.z);")
r("const fell=(t,c,dx,dz,p)=>{t.up=false;","const fell=(t,c,dx,dz,p)=>{t.up=false;impG.attributes.ia.addUpdateRange(t.i*4,4);")
r("const base=o.t.y+(h-height(o.t.x,o.t.z));","const base=h-.12;")
# collisions
i=s.index("const x=c.x+s*lz,z=c.z+k*lz,gx=x/CS+64|0,gz=z/CS+64|0;");j=s.index("const nx=dx/d,nz=dz/d,p=-(c.vx*nx+c.vz*nz),sp=",i)
s=s[:i]+"""const x=c.x+O.x+s*lz,z=c.z+O.z+k*lz,gx=Math.floor(x/CS),gz=Math.floor(z/CS);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const l=getCell(gx+a,gz+b);if(l)for(const t of l){if(!t.up&&!t.rock)continue;if(t.bx){if(!a&&!b||1)boxHit(c,t,lz,s,k,rad);continue}const dx=c.x+O.x+s*lz-t.x,dz=c.z+O.z+k*lz-t.z,d=Math.hypot(dx,dz),m=rad+t.r*.85;if(d>=m||d<1e-4)continue;"""+s[j:]
r("&&Math.abs(t.x)<EDGE&&Math.abs(t.z)<EDGE)shove","&&t.a)shove")
r("const solid=c=>{","""const boxHit=(c,t,lz,s,k,rad)=>{const dx=c.x+O.x+s*lz-t.x,dz=c.z+O.z+k*lz-t.z,l=dx*t.s+dz*t.c,w=dx*t.c-dz*t.s,cl=clamp(l,-t.l,t.l),cw=clamp(w,-t.w,t.w),el=l-cl,ew=w-cw,d=Math.hypot(el,ew);if(d<rad&&d>1e-4){const a=el/d,b=ew/d;push(c,a*t.s+b*t.c,a*t.c-b*t.s,rad-d,s,k)}else if(d<=1e-4){const a=t.w-Math.abs(w),b=t.l-Math.abs(l);if(a<b){const g=Math.sign(w)||1;push(c,t.c*g,-t.s*g,a+rad,s,k)}else{const g=Math.sign(l)||1;push(c,t.s*g,t.c*g,b+rad,s,k)}}};
let tuck=0;const SBX={s:0,c:1};const streets=(c,s,k,half,rad)=>{if(!kitG)return;const X=c.x+O.x-kitC.x,Z=c.z+O.z-kitC.z;if(Math.abs(X)>160||Z<-340||Z>440)return;const m=kitG.m;/* a car wedged between stalls is eased back to the street */if(tuck>200&&Z<304){c.x-=Math.sign(X)*.03;if(Math.abs(X)<7.6)tuck=0;return}let hitN=0;for(const lz of [half,0,-half]){const x=X+s*lz,z=Z+k*lz;if(z>300){for(const b of SB)boxHit({...c,x:c.x},{x:b.x+kitC.x,z:b.z+kitC.z,w:b.w,l:b.l,s:0,c:1},0,0,0,0);for(const b of SB){const w=x-b.x,l=z-b.z;if(Math.abs(w)<b.w+rad&&Math.abs(l)<b.l+rad){SBX.x=b.x+kitC.x;SBX.z=b.z+kitC.z;SBX.w=b.w;SBX.l=b.l;boxHit(c,SBX,lz,s,k,rad)}}continue}
  const a=Math.floor(x/1.5+100),b=Math.floor((z+300)/1.5);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const A=a+i,B2=b+j;if(A<0||A>=200||B2<0||B2>=420||!m[B2*200+A])continue;const dx=x-(A-99.5)*1.5,dz=z+300-(B2+.5)*1.5,d=Math.hypot(dx,dz),R1=rad+.55;if(d<R1&&d>1e-3){hitN++;push(c,dx/d,dz/d,(R1-d)*.8,s,k)}}}tuck=hitN&&Math.hypot(c.vx,c.vz)<1.2&&(c.thr>.2||c.brk||inp.b||inp.g)?tuck+3:Math.max(0,tuck-1)};
const solid=c=>{""")
r("for(const b of SB)boxHit({...c,x:c.x},{x:b.x+kitC.x,z:b.z+kitC.z,w:b.w,l:b.l,s:0,c:1},0,0,0,0);","")
cut(" for(const ax of ['x','z'])if(Math.abs(c[ax])>EDGE)","};\nconst fly="," streets(c,s,k,half,rad);TF.touch(c,s,k)")
r("const post=(c,dt)=>{let g=height(c.x,c.z);","const post=(c,dt)=>{let g=height(c.x,c.z);if(pavedAt(c.x,c.z))g+=.09;")
# paved roads: no ruts, no flying soil
r("if(hy>WL+.06){const soft","if(hy>WL+.06&&!pavedAt(x,zz)){const soft")
r("if(g>WL)RUT.add(bodyL[0]","if(g>WL&&!pavedAt(c.x,c.z))RUT.add(bodyL[0]")
r("if(g<=WL||sp<1.5&&!slip)return;","if(g<=WL||sp<1.5&&!slip||pavedAt(c.x,c.z))return;")
cut("gx=clamp((c.x+HALF)/1200*SP()|0","gs=spD[","")
r("gs=spD[(gz*SP()+gx)*4]/255*(1-t);","gs=spD[spI(c.x,c.z)*4]/255*(1-t);")
r("(.35+wd*.9)*Math.min(1,sp*.16)","(.35+Math.min(wd,.8)*.9)*Math.min(1,sp*.16)")
# hill tops, countries
cut("for(const f of flags)if(!found.has(f.i)&&","};\nconst roll=","""TF.step(dt);town1-=dt;if(town1<0){town1=.4;town();const p=where(),X=me.x+O.x,Z=me.z+O.z;if(p.c&&run.c&&p.c!==run.c){const n=WD.names[p.c-1],nw=!WD.vis.has(p.c);WD.vis.add(p.c);if(nw){opt.wc=[...WD.vis];opt.coins+=100;save()}say(I18N.tr('Welcome to')+' '+n+(nw?'  +100':''),3)}else if(p.city&&p.d<1&&run.pl&&run.pl.city===p.city&&run.pl.d>=1)say(p.city.n,2.2);if(p.c){run.c=p.c;if(!WD.vis.has(p.c)){WD.vis.add(p.c);opt.wc=[...WD.vis];save()}}run.pl=p;run.seen=WD.vis.size;
  const a=Math.floor(X/HT),b=Math.floor(Z/HT);let n=0;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const h=hills(a+i,b+j),f=flags[n++],y=h.h>14?worldY(h.x,h.z):0;f.g.visible=y>12;f.on=y>12;f.h=h;if(f.on)f.g.position.set(h.x+3-O.x,worldY(h.x+3,h.z+3),h.z+3-O.z)}}
 for(const f of flags)if(f.on&&!found.has(f.h.k)&&Math.hypot(me.x+O.x-f.h.x,me.z+O.z-f.h.z)<14){found.add(f.h.k);run.peaks=found.size;opt.coins+=100;save();say('Hill top reached  +100 coins',2.5);thud(.3)}rebase()""")
r("const roll=()=>{};","let town1=0;const roll=()=>{};")
r("RUT.flush(me.x,me.z);forest();","""{const X=me.x+O.x,Z=me.z+O.z,sp2=Math.hypot(me.vx,me.vz);stream(state==='count'?9:Math.min(9,2.5+sp2*.06));farStep(X,Z);if(hsDirty)layHouses();wat.position.x=Math.round(me.x/40)*40;wat.position.z=Math.round(me.z/40)*40;const m=bioAt(X,Z)[1];ridges[0].position.set(cam.position.x,0,cam.position.z);ridges[0].scale.y=mix(ridges[0].scale.y,.02+m*1.1,.02)}RUT.flush(me.x,me.z);forest();""")
r("for(const o of ridges)o.material.color.set(o.userData.c)","for(const o of ridges)o.material.color.copy(S.fog.color).lerp(CL.set(o.userData.c),.45)")
i=s.index("for(let i=0;i<24;i++){const g=i/8|0,a=wT*.09")
r("cx=[0,230,-190][g],cz=[60,250,-320][g],y=[36,110,88][g]+Math.sin(wT+i)*2;","cx=me.x+[0,170,-150][g],cz=me.z+[60,150,-190][g],y=me.y+[40,70,58][g]+Math.sin(wT+i)*2;")
r("place0,run:()=>run,get trees(){return TR},","MAP,TF,O,placeAt,goTo,where,stream,height,load:loadWorld,get W(){return WD},ctx,worldY,cidAt,town,get kit(){return kitG},get slots(){return slots},run:()=>run,get trees(){return slots.flatMap(s=>s.T).map(t=>({...t,x:t.x-O.x,z:t.z-O.z}))},")
r("tick,light,height,tilt","tick,light,tilt")
r("RUT,FISH,WL,HILLS,flags","RUT,FISH,WL,flags")
r("if(opt.ow==='jungle'){JG.start();cur=JG}","if(opt.ow==='jungle'&&JG.W){JG.start();cur=JG}")
r("(t.pu=c.thr>.3||p>.5?","(t.pu=c.thr>.3||inp.b&&Math.abs(c.v)<1||p>.5?")
r("(t.pu=c.thr>.3?(t.pu||0)+1:0)>70","(t.pu=c.thr>.3||inp.b&&Math.abs(c.v)<1?(t.pu||0)+1:0)>70")
r('float sc=step(k,dn)*','float sc=step(k,dn)*step(.015,dn)*')
open('jungle.js','w').write(s)
import re
print('left', [m for m in ['HALF','TR.','TR)','SP()','HILLS','cells.','EDGE'] if m in s])
