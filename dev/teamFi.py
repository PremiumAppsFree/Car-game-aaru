# nitro fire: it only comes out of the silencer, each vehicle's own pipes, and it looks like fire
r("const mFlame=new T.MeshBasicMaterial(",r"""/* Where the pipes end, measured on every model: x, height, depth (and the way it points). Electric cars have no silencer, so no fire. */
const EXH={0:[[.575,.3,-2.06],[-.575,.3,-2.06]],1:[[.25,.665,-2.1],[-.25,.665,-2.1]],2:[[.41,.335,-2]],3:[[.3,.29,-2.27],[-.305,.29,-2.27]],5:[[.45,.335,-2.3],[-.455,.335,-2.3]],6:[[.515,.46,-2]],7:[[.5,.375,-2.67],[-.49,.375,-2.67]],8:[[.5,.36,-1.97],[-.5,.36,-1.97]],9:[[.585,.31,-2.34],[-.585,.31,-2.34]],
 10:[[.3,.24,-1.34]],11:[[.7,.42,-4.78]],12:[[.47,.42,-3.86]],13:[[-.44,.25,-2.3]],14:[[.45,.335,-2.3],[-.455,.335,-2.3]],15:[[0,.34,-1.85]],17:[[.207,.59,-.66]],18:[[.068,.905,-.915,.2],[-.068,.905,-.915,.2]],19:[[.1,.515,-2.23],[-.1,.515,-2.23]],20:[[.165,.35,-2.11],[.065,.35,-2.11],[-.065,.35,-2.11],[-.165,.35,-2.11]],
 21:[[.53,.345,-2.42],[.4,.345,-2.42],[-.4,.345,-2.42],[-.53,.345,-2.42]],23:[[.515,.385,-2.33],[.4,.385,-2.33],[-.4,.385,-2.33],[-.515,.385,-2.33]],24:[[.43,.345,-2.03],[-.43,.345,-2.03]],25:[[.525,.375,-2.4],[-.515,.375,-2.4]],26:[[.56,.32,-2.66],[-.56,.32,-2.66]],27:[[.62,.38,-2.3],[-.62,.38,-2.3]],28:[[.1,.52,-2.57],[-.1,.52,-2.57]],
 29:[[.165,.35,-2.11],[.065,.35,-2.11],[-.065,.35,-2.11],[-.165,.35,-2.11]],30:[[.1,.515,-2.23],[-.1,.515,-2.23]],31:[[.56,.45,-2.57],[-.56,.45,-2.57]],32:[[.56,.45,-2.81],[-.56,.45,-2.81]],33:[[.6,.37,-2.74],[-.6,.37,-2.74]],34:[[.42,.245,-1.69],[-.42,.245,-1.69]],35:[[.43,.32,-2.08],[-.43,.32,-2.08]]};
// models that came without a visible pipe get one: radius and length
const PIPE={8:[.046,.2],10:[.024,.3],11:[.05,.5],12:[.055,.5],27:[.036,.45],33:[.036,.45]};
const FIRE=(()=>{const T0={value:0},G={},NZ='float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}',BD='{float bz=max(0.,-m.z-4.);m.xy+=bend*bz*bz;}';let mC=null;
 // small turbulent puffs that are born at the pipe, stretch, break up and burn out: white-blue gas first, then yellow, orange, dark red
 const puffs=u=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:u,vertexShader:`attribute vec3 dv;attribute vec4 e;uniform float t,on,H,len,rad;uniform vec2 bend;varying float a,sd;varying float al;
void main(){a=fract(e.x+t*(3.1+e.y*1.3));sd=e.y*37.+floor(e.x+t*(3.1+e.y*1.3))*3.7;float L=len*on*(.82+.18*sin(t*37.+e.y*6.)+.12*sin(t*61.));vec3 p=position+dv*(a*L);float w=a*a;p.xy+=vec2(cos(e.z),sin(e.z))*rad*(.35*(1.-a)+1.5*w)*e.w+vec2(sin(t*27.+sd+a*6.),cos(t*22.+sd*1.7+a*5.))*w*.075*L;p.y+=w*.07*L;
 float s=rad*mix(2.3,5.4,smoothstep(0.,.42,a))*(1.-.62*smoothstep(.45,1.,a))*(.8+.4*e.w)*mix(.6,1.,on);al=on*smoothstep(0.,.05,a)*pow(1.-a,1.15);vec4 m=modelViewMatrix*vec4(p,1.);`+BD+`gl_PointSize=min(s*H/max(.4,-m.z),420.);gl_Position=projectionMatrix*m;}`,
  fragmentShader:'varying float a,sd,al;uniform float t,hdr,off;'+NZ+`void main(){float b=off+(1.-off)*a;vec2 p=gl_PointCoord-.5;float r=length(p)*2.;if(r>1.)discard;float c=cos(sd),s=sin(sd);vec2 q=mat2(c,-s,s,c)*p*4.2+vec2(sd,-t*5.);float n=vn(q)*.55+vn(q*2.3+1.7)*.3+vn(q*4.9)*.15;float d=smoothstep(.12,.82,(1.-r)*1.15+(n-.5)*mix(.5,1.5,a))*al;
 vec3 k=mix(vec3(.42,.66,1.),vec3(1.,.93,.72),smoothstep(.05,.2,b));k=mix(k,vec3(1.,.62,.16),smoothstep(.2,.42,b));k=mix(k,vec3(1.,.27,.03),smoothstep(.4,.68,b));k=mix(k,vec3(.42,.05,.01),smoothstep(.7,1.,b));k*=.55+.9*n;
 vec3 o=mix(k,pow(k,vec3(2.2))*mix(5.5,1.6,b),hdr);gl_FragColor=vec4(o*d,d*mix(.18,.5,b));}`});
 // the hard blue jet right at the pipe, with the bright knots of a fast gas stream
 const jet=u=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:u,vertexShader:'attribute float v;uniform float t,on,len;uniform vec2 bend;varying float y,f;attribute vec3 ax;attribute vec3 o;void main(){y=v;vec3 p=o+(position-o)*(1.+.08*sin(t*70.+v*9.))+ax*v*len*.42*on*(.9+.1*sin(t*53.));vec4 m=modelViewMatrix*vec4(p,1.);f=abs(dot(normalize(normalMatrix*normal),normalize(-m.xyz)));'+BD+'gl_Position=projectionMatrix*m;}',fragmentShader:'varying float y,f;uniform float t,on,hdr;void main(){float k=.55+.45*pow(.5+.5*cos(y*22.-.6),3.);vec3 c=mix(vec3(.35,.6,1.),vec3(.95,.98,1.),k*(1.-y));float a=on*pow(f,1.4)*(1.-y)*(1.-y)*k*1.1;gl_FragColor=vec4(mix(c,pow(c,vec3(2.2))*4.,hdr),a);}'});
 const geo=(i,L)=>G[i]??=(()=>{const N=L.length>2?28:40,P=[],D=[],E=[],JP=[],JN=[],JV=[],JA=[],JO=[],JI=[],r=i===17||i===18?.03:L.length>2?.032:.04;L.forEach(([x,y,z,up=0],j)=>{const q=Math.hypot(1,up),d=[0,up/q,-1/q];for(let k=0;k<N;k++){P.push(x,y,z);D.push(...d);E.push(k/N,Math.random(),Math.random()*6.283,.4+Math.random()*.8)}
   const b=JP.length/3;for(let a=0;a<=12;a++)for(let v=0;v<=6;v++){const A=a/12*6.283,R=r*(.95-.75*(v/6)**1.6);JP.push(x+Math.cos(A)*R,y+Math.sin(A)*R,z);JN.push(Math.cos(A),Math.sin(A),0);JV.push(v/6);JA.push(...d);JO.push(x,y,z)}for(let a=0;a<12;a++)for(let v=0;v<6;v++){const q=b+a*7+v;JI.push(q,q+7,q+1,q+1,q+7,q+8)}});
  const F=(o,n,a,s)=>o.setAttribute(n,new T.Float32BufferAttribute(a,s)),g=new T.BufferGeometry(),h=new T.BufferGeometry();F(g,'position',P,3);F(g,'dv',D,3);F(g,'e',E,4);F(h,'position',JP,3);F(h,'normal',JN,3);F(h,'v',JV,1);F(h,'ax',JA,3);F(h,'o',JO,3);h.setIndex(JI);return {g,h,r}})();
 const make=(k,b)=>{const i=KIT.indexOf(k),g=new T.Group();g.visible=false;g.userData.i=i;const L=EXH[i],p=PIPE[i];if(L&&p){mC??=[mat({color:0xb9bdc1,roughness:.24,metalness:.95,side:T.DoubleSide}),mat({color:0x070707,roughness:1})];for(const [x,y,z] of L){const c=new T.Mesh(new T.CylinderGeometry(p[0],p[0],p[1],18,1,true),mC[0]);c.rotation.x=Math.PI/2;c.position.set(x,y,z+p[1]/2);c.castShadow=true;const q=new T.Mesh(new T.CircleGeometry(p[0]*.96,18),mC[1]);q.rotation.y=Math.PI;q.position.set(x,y,z+.05);b.add(c,q)}}b.add(g);return g};
 // built the first time it burns, so it never gets mixed up with the body
 const light=(m)=>{const i=m.fl.userData.i,L=EXH[i];if(!L)return m.fire={none:1,on:0};const q=geo(i,L),big=i===11||i===12,u={t:T0,on:{value:0},H:puff.m.uniforms.H,hdr:puff.m.uniforms.hdr,bend:puff.m.uniforms.bend,len:{value:(i===17||i===18?.72:big?1.15:L.length>2?1.15:1.45)},rad:{value:q.r*(big?1.5:1)},off:{value:0}},a=new T.Points(q.g,puffs(u)),b=new T.Mesh(q.h,jet(u));a.frustumCulled=b.frustumCulled=false;a.renderOrder=5;b.renderOrder=4;m.fl.add(b,a);return m.fire={u,on:0}};
 // a car on fire: tongues from the bonnet, the wheel arches and the cabin
 const blaze=()=>{const P=[],D=[],E=[],N=84;for(let k=0;k<N;k++){const z=-.5+Math.random()*2.4,x=(Math.random()*2-1)*.72;P.push(x,(z>.7?.62:.95)+Math.random()*.22,z);D.push(x*.12,.96,-.28);E.push(Math.random(),Math.random(),Math.random()*6.283,.4+Math.random())}const g=new T.BufferGeometry();for(const [n,a,s] of [['position',P,3],['dv',D,3],['e',E,4]])g.setAttribute(n,new T.Float32BufferAttribute(a,s));
  const u={t:T0,on:{value:0},H:puff.m.uniforms.H,hdr:puff.m.uniforms.hdr,bend:puff.m.uniforms.bend,len:{value:1.35},rad:{value:.13},off:{value:.2}},o=new T.Points(g,puffs(u));o.material.vertexShader=o.material.vertexShader.replace('t*(3.1+e.y*1.3)','t*(1.1+e.y*.7)').replace('t*(3.1+e.y*1.3)','t*(1.1+e.y*.7)');o.frustumCulled=false;o.renderOrder=5;o.visible=false;return {o,u,car:null,t:0}};
 return {make,blaze,tick(){T0.value=clock%600},step(m,on,show,dt){T0.value=clock%600;if(!on&&!m.fire)return;const f=m.fire||light(m);if(f.none)return;f.on+=((on?1:0)-f.on)*(1-Math.exp(-(on?13:9)*Math.min(dt||.016,.05)));f.u.on.value=f.on;m.fl.visible=show&&f.on>.03}}})();
const mFlame=new T.MeshBasicMaterial(""")
s=s.replace("const fl=new T.Mesh(k.g.flame,mFlame);fl.position.z=k.g.fz;fl.visible=false;fl.renderOrder=4;b.add(fl);","const fl=FIRE.make(k,b);")
r("const fl=new T.Mesh(q0.flame,mFlame);fl.position.z=q0.fz;fl.visible=false;fl.renderOrder=4;b.add(fl);","const fl=FIRE.make(KIT[8],b);")
assert "flame,mFlame)" not in s
r("m.fl.visible=!!c.boost&&!(!c.i&&state!=='menu'&&(HW.on?opt.hcam!==1&&opt.hcam!==3:opt.cam===1||opt.cam===2));if(m.fl.visible)m.fl.scale.set(1,1,.75+.35*Math.sin(clock*90+c.i)+.15*Math.sin(clock*53))","FIRE.step(m,!!c.boost,!(!c.i&&state!=='menu'&&(HW.on?opt.hcam!==1&&opt.hcam!==3:opt.cam===1||opt.cam===2)),dt)")

# ---------- the fire burns what is right behind it ----------
r("const traffic=dt=>{traffic0(dt);apart();BUMP.fleet(dt)};",r"""const BURN=(()=>{const pool=[];let char=null,rv=0;
 const free=q=>{const f=q.fire;q.fire=null;q.hot=0;if(!f)return;f.b.car=null;f.b.o.visible=false;f.b.o.removeFromParent();if(f.mats)q.body.forEach((o,i)=>{o.material=f.mats[i]})};
 const get=()=>{let b=pool.find(x=>!x.car);if(!b){if(pool.length<4)pool.push(b=FIRE.blaze());else{b=pool.reduce((a,x)=>x.t>a.t?x:a);free(b.car)}}return b};
 const light=q=>{const b=get();b.car=q;b.t=0;b.u.on.value=0;b.o.position.set(0,0,Math.max(0,q.k.L/2-2.1));b.o.scale.set(q.k.W/1.8,Math.max(1,q.k.H/1.5),1);q.g.add(b.o);b.o.visible=true;q.fire={b,t:0};if(q.lod)FAR.set(q,false);hitT(q,q.dir<0?'rear':'front',14,0,0);run.score+=300;pop('Burned  +300',1.1);if(q.pol)heatUp(.35)};
 const step=dt=>{FIRE.tick();const L=EXH[opt.car];
  if(L&&me.boost&&!run.dead&&!run.caught){const tail=me.s+L[0][2],um=me.u-L.reduce((a,e)=>a+e[0],0)/L.length;for(const q of fleet){if(!q.on||q.fire||q.block)continue;const d=tail-(q.z+q.k.L/2);if(d<-.8||d>4.5||Math.abs(q.u-um)>(q.k.W+1.3)/2)continue;q.hot=(q.hot||0)+dt*(1.7-d*.27);if(q.hot>.3&&Math.random()<dt*20)puff.add(-q.u+(rnd()-.5),.9,q.z+q.k.L/2-.4,(rnd()-.5)*.6,1.2,q.v*.6,.35,.9,[.2,.19,.18],.35);if(q.hot>1)light(q)}}
  for(const q of fleet){if(q.hot&&!q.fire)q.hot=Math.max(0,q.hot-dt*.12);const f=q.fire;if(!f)continue;if(!q.on){free(q);continue}f.t+=dt;f.b.t=f.t;f.b.u.on.value=clamp(f.t/.7,0,1)*(f.t>16?clamp(1-(f.t-16)/8,.0,1):1);f.b.u.len.value=1.35/(1+Math.abs(q.v)/45);
   if(f.t>1.3&&!q.wreck)hitT(q,q.dir<0?'rear':'front',30,(rnd()-.5)*2.4,(rnd()-.5)*.7);
   if(f.t>2&&!f.mats){f.mats=q.body.map(o=>o.material);char??=mat({color:0x0d0b0a,roughness:.96,metalness:.05,side:T.DoubleSide});for(const o of q.body)o.material=char}
   if(Math.abs(q.z-me.s)<200&&Math.random()<dt*15){const k=.05+rnd()*.05;puff.add(-q.u+(rnd()-.5)*.9,1.7,q.z+rnd()*1.4,(rnd()-.5)*.5,2+rnd(),q.v*.35,1.5+rnd(),2.3,[k,k,k],.5)}}};
 return {step,free,light}})();
const traffic=dt=>{traffic0(dt);apart();BUMP.fleet(dt)};""")
r("const clean=c=>{if(c.lod)FAR.set(c,false);","const clean=c=>{if(c.fire)BURN.free(c);c.hot=0;if(c.lod)FAR.set(c,false);")
r("BUMP.lay();if(!run.dead)","BUMP.lay();BURN.step(d);if(!run.dead)")
r("return {BUMP,locs:","return {BUMP,BURN,locs:")

# ---------- police: straight and steady at a medium speed, each car keeps its own place ----------
r("gap=me.s-c.z,H2=pol.heat;c.ram-=dt;","gap=me.s-c.z,H2=pol.heat;c.ram-=dt;")
a=s.index(" const wv=!run.dead&&!run.caught&&me.v>10&&pol.bust<.2;");b=s.index(" for(const q of fleet){if(!q.on||q===c)continue;const g=q.z-c.z;if(g>0&&g<16+c.v*.75",a)
s=s[:a]+""" // a place is given once and kept: no swapping, no circling
 if(c.sl==null){const u=COPS.filter(q=>q!==c&&q.on&&!q.wreck).map(q=>q.sl);c.sl=[0,1,2,3].find(n=>!u.includes(n))??0}
 const wv=!run.dead&&!run.caught&&me.v>14&&pol.bust<.2;c.zt=(c.zt||0)-dt;if(c.zt<0){c.zt=3+rnd()*4;c.zx=rnd()<.6?0:(rnd()*2-1)}
 const slow=run.dead||me.v<Math.min(9,topV()*.35),role=slow?(c.sl?3:0):me.k.hv?[0,1,3,3][c.sl]:[0,1,H2>=3?2:3,3][c.sl],xl=me.k.xl||0,xw=Math.max(0,me.k.xw||0),tz=[-5.600-xl,-.6,8.500+xl,-9-xl][role],side=c.sl%2?1:-1;let tu=role===0?me.u+(run.dead?1.500*side:0):role===1?me.u+side*(c.ram<0?1.200+xw:2.700+xw):role===2?me.u:me.u+side*(2.4+xw);if(c.ram<-1.200)c.ram=4+rnd()*4-H2*.3;
 if(wv&&c.ram>=0)tu+=(c.zx||0)*(Math.abs(gap)>12?1.1:.4);const e=gap+tz+(role===0&&c.ram<0?3:0);
 // medium speed: about 230 km/h, a little more when you are badly wanted
 let tv=clamp(me.v+clamp(e*.3,-6,13),0,Math.min(62+H2*3,topV()*(1+.03*H2)));
"""+s[b:]
r("const a=clamp((tv-c.v)*1.800,-10,9.500);c.brk=a<-2?.3:","const a=clamp((tv-c.v)*1.300,-9,7);c.brk=a<-2?.3:")
r("clamp((tu-c.u)*1.1,-1,1)*Math.min(7,c.v*.3),1-Math.exp(-5*dt));c.lu+=clamp(w-l0,-17*dt,17*dt)","clamp((tu-c.u)*.55,-1,1)*Math.min(4.2,c.v*.2),1-Math.exp(-4*dt));c.lu+=clamp(w-l0,-9*dt,9*dt)")
r("done:true,block:!!block,yaw:0,ram:3+rnd()*3});","done:true,block:!!block,yaw:0,ram:3+rnd()*3,sl:null,zx:0,zt:2});")

# ---------- the 1000 km/h car ----------
r("{P:262,v:412,mu:1.12,tr:.88,bk:1.18,snd:1.25,","{P:2700,v:1000,mu:1.3,tr:.95,bk:1.5,snd:1.25,")
r("[9200,1000,7,.04,.62,1.03,'v12',1.12]","[9800,1000,9,.03,.35,1.05,'v12',1.12]")
r("Lower, longer and slipperier than anything else here. Made for one thing: top speed.","The fastest machine in the garage. Nine gears and a top speed of 1000 km/h.")
r("far=S.fog.far*1.03+45;","far=S.fog.far*1.03+45+me.v*.3;")
r("b&&c.v<.6?-7:Math.min(0,c.v),95)","b&&c.v<.6?-7:Math.min(0,c.v),Math.max(95,(k.v||0)/3.6*1.05))")
r("(aL*cs-aR*sn)*dt,-95,95)","(aL*cs-aR*sn)*dt,-95,Math.max(95,(k.v||0)/3.6*1.05))")
r("v:block?0:me.v+4","v:block?0:Math.min(me.v+4,66)")
