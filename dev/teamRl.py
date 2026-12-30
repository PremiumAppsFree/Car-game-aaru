# moving leaves, wheels that visibly turn, speed breakers that throw the car into the air, police that weave
# ---------- 1. wind: trunks bend a little, branches more, every leaf flutters on its own ----------
r("const wind={value:0};let veg;",r"""const wind={value:0},windK={value:1};let veg;
// kind: 0 wood, 1 leaves, 2 grass, flowers and crops. A gust travels across the land, so trees do not move together
const windy=(m,kind)=>{if(!m||m.userData.wy)return m;m.userData.wy=1;const f=m.onBeforeCompile,ck=m.customProgramCacheKey,own=Object.prototype.hasOwnProperty.call(m,'customProgramCacheKey');
 m.onBeforeCompile=(q,R)=>{f&&f.call(m,q,R);q.uniforms.wind=wind;q.uniforms.windK=windK;
  q.vertexShader=(/uniform float wind;/.test(q.vertexShader)?'':'uniform float wind;\n')+'uniform float windK;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
{
#ifdef USE_INSTANCING
 vec2 wo=instanceMatrix[3].xz;
#else
 vec2 wo=position.xz*.4;
#endif
 float wp=wo.x*.7+wo.y,wg=(.62+.38*sin(wind*.55+wo.x*.035+wo.y*.028)+.18*sin(wind*1.7+wp*.1))*windK;
 ${kind===2?`float wh=max(0.,position.y);transformed.x+=wh*(.10+.13*sin(wind*2.3+wp+position.x))*wg;transformed.z+=wh*.09*sin(wind*2.9+wp*1.3+position.z*1.7)*wg;`
 :`float wh=max(0.,position.y-.8),wb=wh*wh/(wh+4.);transformed.x+=wb*(.020+.034*sin(wind*1.15+wp))*wg;transformed.z+=wb*.026*sin(wind*.93+wp*1.3)*wg;`}
 ${kind===1?`float wq=dot(position,vec3(1.7,2.1,1.9)),wl=min(1.,wh*.5+.25);transformed+=vec3(sin(wind*4.3+wq*1.9+wp),.75*sin(wind*5.6+wq*2.7),cos(wind*3.7+wq*2.3+wp))*.052*wl*wg+vec3(sin(wind*1.9+wq*.35+wp),.5*sin(wind*2.4+wq*.4),cos(wind*1.6+wq*.3))*.06*wl*wg;`:''}
}`)};
 const key=own?ck.call(m):(f?f.toString():'');m.customProgramCacheKey=()=>'windy'+kind+key;m.needsUpdate=true;return m};
windy(HB2.treeM[0],0);windy(HB2.treeM[1],1);windy(HB2.plantM,2);""")
r("float wk=instanceMatrix[3].x*.7+instanceMatrix[3].z;transformed.x+=(sin(wind*1.3+wk)+.5*sin(wind*3.1+wk+position.y))*.011*max(0.,position.y-1.);","")
r("mA=leafM(tAsh),mL=leafM(tLeaf),mN=leafM(tNeed),mF=leafM(tFrond),mB=leafM(tBan),mT=leafM(tTuft,{alphaTest:.35});","mA=windy(leafM(tAsh),1),mL=windy(leafM(tLeaf),1),mN=windy(leafM(tNeed),1),mF=windy(leafM(tFrond),1),mB=windy(leafM(tBan),1),mT=windy(leafM(tTuft,{alphaTest:.35}),2);if(mK!==mV)windy(mK,0);")
r("return TR={oak:","const lf2=lf;lf=(d,o)=>windy(lf2(d,o),1);windy(pink,1);windy(dk,1);return TR={oak:")
r("lf=(d,o={})=>mat({map:tx(d)","lf0=(d,o={})=>mat({map:tx(d)")
r("const pink=lf(D.oak.leaf,","let lf=lf0;const pink=lf(D.oak.leaf,")
r("bark:mat({map:tx(D.oak.wood),roughness:1})","bark:windy(mat({map:tx(D.oak.wood),roughness:1}),0)")
r("B=m=>mat({map:m,alphaTest:.4,side:T.DoubleSide,roughness:1});","B=m=>windy(mat({map:m,alphaTest:.4,side:T.DoubleSide,roughness:1}),2);")
s=s.replace("wind.value=still?0:clock","wind.value=clock")

# ---------- 2. wheels: tread you can see rolling, spokes that smear into a blur at speed ----------
r("const place=(c,al,dt)=>{",r"""const WHL=(()=>{
 let TT=null;const tread=()=>TT??=(()=>{const t=tex(cv(128,1024,(g,w,h)=>{g.fillStyle='#17181a';g.fillRect(0,0,w,h);
   for(let i=0;i<26;i++){const y=i*h/26;g.strokeStyle='#050506';g.lineWidth=7;for(const s of [0,1]){g.beginPath();g.moveTo(s?w:0,y+22);g.lineTo(s?w*.62:w*.38,y+4);g.stroke()}g.fillStyle=i%2?'#26282b':'#1f2123';g.fillRect(w*.42,y+3,w*.16,26)}
   g.fillStyle='#060607';for(const x of [.36,.6])g.fillRect(w*x,0,5,h);
   // dust that is never even: this is what lets the eye follow the wheel round
   for(const [y,l,a] of [[60,150,.5],[330,70,.35],[520,210,.42],[860,90,.55]]){const q=g.createLinearGradient(0,y,0,y+l);q.addColorStop(0,'rgba(128,120,106,0)');q.addColorStop(.5,'rgba(128,120,106,'+a+')');q.addColorStop(1,'rgba(128,120,106,0)');g.fillStyle=q;g.fillRect(0,y,w,l)}}));t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return mat({map:t,roughness:.96,metalness:0,envMapIntensity:.4})})();
 let BT=null;const blurT=()=>BT??=tex(cv(256,256,(g,w)=>{const c=w/2,d=g.createImageData(w,w);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const r=Math.hypot(x-c,y-c)/c,a=Math.atan2(y-c,x-c),i=(y*w+x)*4;
   // rings of the spun spokes, dark gaps, bright lip; soft uneven smears turn slowly
   const lip=Math.exp(-(((r-.93)/.035)**2)),hub=Math.exp(-((r/.2)**2)),sm=.5+.22*Math.sin(a*5+r*2)+.12*Math.sin(a*3-1),ring=.5+.18*Math.cos(r*21),gap=Math.exp(-(((r-.3)/.09)**2)),v=clamp(.30+.62*sm*ring+.42*lip+.34*hub-.16*gap,0,1)*255;
   d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=r>.985?0:255*clamp(1-.12*(1-ring)*(1-lip),0,1)}g.putImageData(d,0,0)}));
 const disc=(col,o)=>{const m=bendy(new T.MeshStandardMaterial({map:blurT(),color:col,transparent:true,opacity:o,depthWrite:false,roughness:.38,metalness:.55,envMapIntensity:.9}));return m};
 let far=null;const steps=()=>far??=[.45,.75,.95].map(o=>disc(0xb9bec2,o));
 const v=new T.Vector3(),M=new T.Matrix4();
 // size of a wheel in its own axes, and the mean colour of its spokes
 const probe=w=>{let R=0,a=1e9,b=-1e9;const L=[];w.updateMatrixWorld(true);const I=new T.Matrix4().copy(w.matrixWorld).invert();w.traverse(o=>{if(!o.isMesh||o.userData.wr||!o.geometry.attributes.position)return;const p=o.geometry.attributes.position,c=o.geometry.attributes.color;M.multiplyMatrices(I,o.matrixWorld);const st=Math.max(1,p.count/4000|0);for(let i=0;i<p.count;i+=st){v.fromBufferAttribute(p,i).applyMatrix4(M);const r=Math.hypot(v.y,v.z);R=Math.max(R,r);a=Math.min(a,v.x);b=Math.max(b,v.x);L.push([v.x,r,c?c.getX(i):-1,c?c.getY(i):0,c?c.getZ(i):0])}});
  let n=0,cr=0,cg=0,cb=0;const T1=L.filter(q=>q[1]>R*.93).map(q=>q[0]);for(const q of L)if(q[2]>=0&&q[1]>R*.2&&q[1]<R*.6){n++;cr+=q[2];cg+=q[3];cb+=q[4]}
  const col=new T.Color(0xb9bec2);if(n>20){col.setRGB(cr/n,cg/n,cb/n);const m=Math.max(col.r,col.g,col.b,.02);if(m<.3)col.multiplyScalar(.3/m)}return {R,a,b,ta:Math.min(...T1),tb:Math.max(...T1),L,col}};
 const band=(R,w)=>{const g=new T.CylinderGeometry(R,R,w,40,1,true);g.rotateZ(Math.PI/2);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getY(i),u.getX(i));return g};
 const plate=(R,s)=>{const g=new T.CircleGeometry(R,32);g.rotateY(s*Math.PI/2);return g};
 const put=(w,g,m,x)=>{const o=new T.Mesh(g,m);o.position.x=x;o.userData.wr=1;o.renderOrder=m.transparent?1:0;w.add(o);return o};
 // the car you drive: checked every frame, because the workshop can change the wheels
 const own=m=>{const L=[];for(const [h,w] of m.wh){let key='';w.traverse(o=>{if(o.isMesh&&!o.userData.wr)key+=o.geometry.id+','});if(w.userData.key!==key){w.userData.key=key;for(const o of [...w.children])if(o.userData.wr){o.geometry.dispose();w.remove(o)}
    const p=probe(w);if(!isFinite(p.ta)||p.R<.1)continue;const bw=(p.tb-p.ta)*(m.k.bike?.42:.84),tx=(p.ta+p.tb)/2;m.wblur??=disc(p.col,0);if(m.k.bike||bw>.05)put(w,band(p.R+(m.k.bike?.001:.0025),Math.max(.04,bw)),tread(),tx);
    const wx=v.setFromMatrixPosition(h.matrixWorld).clone();m.g.worldToLocal(wx);const sd=m.k.bike?[1,-1]:[Math.sign(h.position.x||wx.x)||1];w.userData.d=sd.map(s=>put(w,plate(p.R*(m.k.bike?.8:.7),s),m.wblur,m.k.bike?tx+s*(p.tb-p.ta)*.3:(s>0?Math.min(p.b,p.tb+.02):Math.max(p.a,p.ta-.02))+s*.004))}
   L.push(...(w.userData.d||[]))}return L};
 const spin=(m,c,dt)=>{const ds=own(m),q=(c.spin||c.burnout?16:c.v)/m.k.WR;
  // a camera cannot follow a fast wheel: turn it slower than the blur, never so far in one frame that it seems to stop or run backwards
  m.spin+=17*Math.tanh(q/17)*dt;const o=clamp((Math.abs(q)*m.k.WR-6)/20,0,1)*.96;if(m.wblur)m.wblur.opacity=o;for(const d of ds)d.visible=o>.02};
 // traffic and police: one pair of wheels is one mesh
 const pair=o=>{const w=o.userData;if(w.dr)return;w.dr=[];const K=o.geometry.userData;if(!K.dr){const p=probe(o),X=p.b,T1=p.L.filter(q=>q[1]>p.R*.93&&q[0]>0).map(q=>q[0]);if(!T1.length||p.R<.1){K.dr=[];return}const a=Math.min(...T1),b=Math.max(...T1);K.dr=[1,-1].flatMap(s=>[[band(p.R+.003,Math.max(.05,(b-a)*.84)),0,s*(a+b)/2],[plate(p.R*.7,s),1,s*(Math.min(X,b+.02)+.004)]])}
  for(const [g,t,x] of K.dr){const q=put(o,g,t?steps()[0]:tread(),x);q.userData.t=t;w.dr.push(q)}};
 const show=(o,v,near)=>{if(!near){if(o.userData.dr)for(const q of o.userData.dr)q.visible=false;return}pair(o);const a=Math.abs(v),i=a<7?-1:a<13?0:a<20?1:2;for(const q of o.userData.dr)if(q.userData.t){q.visible=i>=0;if(i>=0)q.material=steps()[i]}else q.visible=true};
 return {spin,show}})();
const place=(c,al,dt)=>{""")
r("m.spin+=c.v/m.k.WR*dt;m.wh.forEach","WHL.spin(m,c,dt);m.wh.forEach")
r("if(!lock)o.rotation.x+=24*Math.tanh(q/24)*dt;","if(!lock)o.rotation.x+=17*Math.tanh(q/17)*dt;WHL.show(o,lock?0:w.v,Math.abs(p.z-cam.position.z)<48);")

# ---------- 3. speed breakers and humps ----------
r("const traffic=dt=>{traffic0(dt);apart()};",r"""/* Speed breakers and road humps. Their place is fixed on the land (not on the car), so they are still there after
   you turn round. The road surface under a car has a height and a slope; when the road falls away faster than
   gravity pulls the car down, the car is in the air. */
const BUMP=(()=>{const W=EDGE-.05,TY=[{h:.15,L:3.2,k:.95},{h:.52,L:13,k:1}],pool=[];let made=0;
 const hs=k=>{const x=Math.sin(k*127.1+3.7)*43758.5453;return x-Math.floor(x)},at=k=>{const g=300+k*430+hs(k)*160;return Math.abs(g)<170?null:g},ty=k=>((k%3)+3)%3===2?1:0;
 const sg=()=>WG.rotation.y?-1:1,C=()=>-sg()*WG.position.z,near=g=>{const k=Math.round((g-380)/430);let b=null,d=1e9;for(let i=k-1;i<=k+1;i++){const a=at(i);if(a!=null&&Math.abs(a-g)<d){d=Math.abs(a-g);b=i}}return [b,d]};
 // height of the road at s, and its slope along s
 const prof=z=>{const G0=C()+sg()*z,[k,d]=near(G0);if(k==null)return [0,0];const t=TY[ty(k)],x=G0-at(k),H=t.L/2;if(d>=H)return [0,0,t];if(ty(k)){const R=3.6,q=(H-Math.abs(x))/R;if(q>=1)return [t.h,0,t];return [t.h*(.5-.5*Math.cos(Math.PI*q)),-Math.sign(x)*sg()*t.h*Math.PI/2/R*Math.sin(Math.PI*q),t]}
  const a=Math.PI*(x/H);return [t.h*(.5+.5*Math.cos(a)),-t.h*.5*Math.PI/H*Math.sin(a)*sg(),t]};
 const geo=T0=>{const n=T0?40:18,t=TY[T0],P=[],U=[],I=[],X=[[-W,0],[-W+.16,1],[W-.16,1],[W,0]];for(let i=0;i<=n;i++){const x=(i/n-.5)*t.L,H=t.L/2;let y;if(T0){const q=(H-Math.abs(x))/3.6;y=q>=1?t.h:t.h*(.5-.5*Math.cos(Math.PI*q))}else y=t.h*(.5+.5*Math.cos(Math.PI*x/H));for(const [a,f] of X){P.push(a,y*f+.022,x);U.push((a+W)/(2*W),i/n)}}
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){const a=i*4+j,b=a+4;I.push(a,b,a+1,a+1,b,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();if(g.attributes.normal.getY(6)<0){g.setIndex(I.map((_,i)=>I[i-i%3+2-i%3]));g.computeVertexNormals()}return g};
 const dirt=(g,w,h,n)=>{for(let i=0;i<n;i++){const v=Math.random()<.5?0:150;g.fillStyle=`rgba(${v},${v},${v},${Math.random()*.16})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3)}for(const x of [.12,.21,.33,.42,.58,.67,.79,.88]){const q=g.createLinearGradient(w*(x-.02),0,w*(x+.02),0);q.addColorStop(0,'rgba(10,10,10,0)');q.addColorStop(.5,'rgba(10,10,10,.42)');q.addColorStop(1,'rgba(10,10,10,0)');g.fillStyle=q;g.fillRect(w*(x-.02),0,w*.04,h)}};
 const mats=()=>[tex(cv(2048,256,(g,w,h)=>{for(let i=0;i<28;i++){g.fillStyle=i%2?'#1b1c1d':'#d9a514';g.fillRect(i*w/28,0,w/28+1,h);g.fillStyle='#0008';g.fillRect(i*w/28,0,2,h);g.fillStyle='#0b0b0b';for(const y of [.3,.7]){g.beginPath();g.arc((i+.5)*w/28,h*y,5,0,7);g.fill()}}dirt(g,w,h,5200)})),
   tex(cv(2048,1024,(g,w,h)=>{g.fillStyle='#46474a';g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const v=40+Math.random()*70|0;g.fillStyle=`rgba(${v},${v},${v+2},.55)`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}g.fillStyle='#dcdcd6';for(let i=0;i<16;i++)for(const s of [0,1]){const x=(i+.5)*w/16,a=w/16*.36,y0=s?h-14:14,y1=s?h*.75:h*.25;g.beginPath();g.moveTo(x-a,y0);g.lineTo(x+a,y0);g.lineTo(x,y1);g.fill()}dirt(g,w,h,9000)}))].map((t,i)=>{t.anisotropy=8;return mat({map:t,roughness:i?.93:.82,envMapIntensity:.5,side:T.DoubleSide})});
 const sign=()=>{const us=opt.country==='us',t=tex(cv(256,256,(g,w)=>{g.clearRect(0,0,w,w);g.lineJoin='round';if(us){g.translate(128,128);g.rotate(Math.PI/4);g.fillStyle='#111';g.fillRect(-84,-84,168,168);g.fillStyle='#f5c21a';g.fillRect(-78,-78,156,156);g.rotate(-Math.PI/4);g.translate(-128,-128)}else{g.beginPath();g.moveTo(128,18);g.lineTo(244,222);g.lineTo(12,222);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=22;g.strokeStyle='#c4161c';g.stroke()}
   g.fillStyle='#111';g.beginPath();const y=us?158:190,x0=us?70:66;g.moveTo(x0,y);g.lineTo(x0+12,y);g.bezierCurveTo(106,y,106,y-42,128,y-42);g.bezierCurveTo(150,y-42,150,y,256-x0-12,y);g.lineTo(256-x0,y);g.lineTo(256-x0,y+12);g.lineTo(x0,y+12);g.fill()}));t.anisotropy=8;return mat({map:t,alphaTest:.5,roughness:.5,envMapIntensity:.6})};
 const make=()=>{made=1;const M=mats(),g=[geo(0),geo(1)],P=new T.PlaneGeometry(.95,.95),bk=mat({color:0x7d8488,roughness:.6,metalness:.5}),post=new T.CylinderGeometry(.035,.035,2.7,8),sm=sign();
  for(let i=0;i<4;i++){const G=new T.Group(),a=g.map((q,j)=>{const o=new T.Mesh(q,M[j]);o.receiveShadow=true;o.castShadow=false;o.frustumCulled=false;G.add(o);return o}),L=[];for(const x of [1,-1])for(const e of [1,-1])L.push({x:x*(EDGE+.95),z:e*34,r:e>0?0:Math.PI});
   G.add(inst(P,sm,L.map(q=>({...q,y:2.45})),0),inst(P,Object.assign(bk,{}),[],0),inst(post,bk,L.map(q=>({...q,z:q.z-Math.sign(q.z)*.05,y:1.35})),1));G.visible=false;G.userData.a=a;G.userData.sm=G.children[2];WG.add(G);pool.push(G)}};
 let cc='';const lay=()=>{if(!opt.bmp){for(const G of pool)G.visible=false;return}if(!made)make();if(cc!==opt.country){const m=sign();for(const G of pool)G.userData.sm.material=m;cc=opt.country}const g=C()+sg()*me.s,k0=Math.floor((g-300)/430)-1;for(let i=0;i<4;i++){const k=k0+i,G=pool[((k%4)+4)%4],a=at(k);G.visible=a!=null;if(a!=null){G.position.z=a;G.userData.a[0].visible=!ty(k);G.userData.a[1].visible=!!ty(k)}}};
 const touch=(c,p)=>{const j=c===me;if(!j){return}const T2=c.hT;hit=Math.max(hit,clamp(.12+p*.09,0,.75));thud(clamp(.2+p*.1,0,1));buzz(20+p*10);c.m.pv+=clamp(p*.28,0,1.6);if(T2>.3){const n=Math.round(T2*100)*10;run.score+=n;run.coins+=n/60;run.jump=Math.max(run.jump||0,T2);pop('Jump  '+T2.toFixed(1)+' s  +'+n,1.1)}
  for(let i=0;i<Math.min(14,4+p*2);i++)puff.add(-c.u+(rnd()-.5)*1.8,.15,c.s+(rnd()-.5)*3.5,(rnd()-.5)*2,.6+rnd(),c.v*.45,.45,.9,[.62,.6,.57],.3)};
 const ride=(c,z,v,dt,K)=>{if(!opt.bmp){c.hy=c.hv=c.hp=0;c.fl=false;return}const n=clamp(Math.ceil(Math.abs(v)*dt/.11),1,16),e=dt/n;let z0=z-v*dt;for(let i=0;i<n;i++){z0+=v*e;const [y,sl,t]=prof(z0);c.hv=(c.hv||0)-12.5*e;c.hy=(c.hy||0)+c.hv*e;const gv=clamp(sl*v*K*(t?.k||1),-9,6.4);if(c.hy<=y){if((c.hT||0)>.13)touch(c,gv-c.hv);c.hy=y;c.hv=gv;c.hT=0;c.fl=false}else{c.hT=(c.hT||0)+e;c.fl=c.hy-y>.05&&c.hT>.05}}
  const w=1.35+(c.k.xl||0),ps=c.fl?clamp(c.hv/Math.max(16,Math.abs(v)),-.13,.2)*Math.sign(v||1):(prof(z+w)[0]-prof(z-w)[0])/(2*w);c.hp=mix(c.hp||0,Math.atan(ps),1-Math.exp(-(c.fl?4:20)*dt));if(!c.fl&&Math.abs(c.hp)<.0004)c.hp=0};
 return {lay,prof,reset(){me.hy=me.hv=me.hp=me.hT=0;me.fl=false},next(z){const g=C()+sg()*z;for(let i=0;i<6;i++){const k=Math.floor((g-300)/430)+i*sg(),a=at(k);if(a!=null&&(a-g)*sg()>5)return [(a-g)*sg(),ty(k)]}return [999,0]},
  mine(dt){ride(me,me.s,me.dr?me.v:me.v,dt,1);const bl=me.m.blob??=me.m.g.children.find(o=>o.material===mBlob);const up=Math.max(0,me.hy-prof(me.s)[0]);if(bl)bl.position.y=.05-up;if(me.m.lampG)for(const o of me.m.lampG.children)if(o.userData.road){o.position.y=o.userData.road-up;o.material.opacity=(o.userData.road<.014?.85:1)*clamp(1-up*.45,.15,1)}},
  fleet(dt){for(const c of fleet){if(!c.on||c.wreck)continue;if(Math.abs(c.z-me.s)<170){ride(c,c.z,c.v||0,dt,c.pol?1:.42);c.g.position.y=c.hy;c.g.rotation.x=-c.hp;c.g.rotation.z=c.pol&&!run.caught&&!run.dead?c.ln||0:0}else if(c.hy||c.hp){c.hy=c.hp=c.hv=0;c.g.position.y=0;c.g.rotation.x=0}}}}})();
const traffic=dt=>{traffic0(dt);apart();BUMP.fleet(dt)};""")
r("phys(d/n);traffic(d/n)}","phys(d/n);BUMP.mine(d/n);traffic(d/n)}BUMP.lay();")
r("me.z=me.pz=me.s;me.ph=me.h;me.y=0;","me.z=me.pz=me.s;me.ph=me.h;me.y=me.hy||0;")
r("AR.on&&!c.i?-c.pt:-Math.atan(sk*Math.cos(rel))","AR.on&&!c.i?-c.pt:HW.on&&!c.i?-(c.hp||0):-Math.atan(sk*Math.cos(rel))")
r("const g=opt.auto?(b?0:1):inp.g;\n","if(c.fl)b=0;const g=c.fl?0:opt.auto?(b?0:1):inp.g;\n")
r("am=G*1.02*k.mu*","am=(c.fl?.04:1)*G*1.02*k.mu*")
r("for(const q of fleet){if(!q.on)continue;const dz=q.z-c.s,du=q.u-c.u,","for(const q of fleet){if(!q.on||c.fl&&c.hy-(q.hy||0)>(q.k.H||1.45)*.86)continue;const dz=q.z-c.s,du=q.u-c.u,")
r("2.35+(me.k.cy||0)+Math.sin(clock*89)*j","2.35+(me.k.cy||0)+(me.hy||0)*.4+Math.sin(clock*89)*j")
r("1.200+(me.k.cy||0)*.45,me.s+8","1.200+(me.k.cy||0)*.45+(me.hy||0)*.75,me.s+8")
r("(me.k.bc?.[0]||1.25)+Math.sin(clock*80)*j","(me.k.bc?.[0]||1.25)+(me.hy||0)+Math.sin(clock*80)*j")
r("DMG.reset();R.toneMappingExposure=expo;","DMG.reset();BUMP.reset();R.toneMappingExposure=expo;")
r("return {locs:()=>Object.keys(BUILD),","return {BUMP,locs:()=>Object.keys(BUILD),")

# ---------- 4. police cars weave, swap places and lean into it ----------
r("const role=run.dead||me.v<Math.min(9,topV()*.35)?(k?3:0):me.k.hv?[0,1,3][k%3]:k%3,",
  "const wv=!run.dead&&!run.caught&&me.v>10&&pol.bust<.2;c.zq=(c.zq??5+rnd()*4)-dt;if(c.zq<0){c.zq=5+rnd()*6;c.zr=(c.zr||0)+1+(rnd()*2|0)}c.zt=(c.zt||0)-dt;if(c.zt<0){c.zt=.65+rnd()*1.5;c.zx=(rnd()<.5?-1:1)*(.35+.65*rnd())}const kr=k+(wv?c.zr||0:0);\n const role=run.dead||me.v<Math.min(9,topV()*.35)?(k?3:0):me.k.hv?[0,1,3][kr%3]:kr%3,")
r("if(c.ram<-1.200)c.ram=2.500+rnd()*3-H2*.3;","if(c.ram<-1.200)c.ram=2.500+rnd()*3-H2*.3;if(wv&&c.ram>=0)tu+=c.zx*(Math.abs(gap)>12?5:role===1?1.3:2.4);")
r("c.lu=mix(c.lu,clamp((tu-c.u)*1.900,-1,1)*Math.min(6.500,c.v*.3),1-Math.exp(-5*dt));","{const l0=c.lu,w=mix(c.lu,clamp((tu-c.u)*1.1,-1,1)*Math.min(7,c.v*.3),1-Math.exp(-5*dt));c.lu+=clamp(w-l0,-17*dt,17*dt);c.ln=mix(c.ln||0,clamp(-(c.lu-l0)/dt*.0052,-.085,.085),1-Math.exp(-7*dt))}")
r("c.g.rotation.y=-Math.atan2(c.lu,Math.max(8,c.v))};","c.g.rotation.y=-Math.atan2(c.lu*1.25,Math.max(8,c.v))};")

r("window.game={NAV","window.game={wind,windK,FX,NAV")
# settings
s=s.replace("const DEF={ver:5,","const DEF={ver:5,bmp:1,wnd:1,",1)
r("const APPLY={bri:glow2,","const gust=()=>{windK.value=[.35,1,1.9][opt.wnd]};gust();\nconst APPLY={wnd:gust,bri:glow2,")
