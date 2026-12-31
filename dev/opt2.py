s=open('jungle.js').read()
def r(a,b,c=1):
    global s; assert s.count(a)==c,(a[:100],s.count(a)); s=s.replace(a,b)
r("m.color.multiplyScalar(1.12);return m}","m.color.multiplyScalar(1.3);return m}")
# ---- towns: made ready in the background, and only the part in view is drawn
i=s.index("const town=()=>{");j=s.index("const SB=[];",i)
s=s[:i]+r'''/* every small thing of a street is drawn only when it is near enough to matter and in front of the camera */
const thinKit=g=>{const L=[];g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),M=new T.Matrix4(),p=new T.Vector3();g.traverse(o=>{if(!o.isInstancedMesh||o.count<2)return;o.geometry.computeBoundingSphere();const gr=o.geometry.boundingSphere,n=o.count,src=o.instanceMatrix.array.slice(0,n*16),col=o.instanceColor?o.instanceColor.array.slice(0,n*3):null,xs=new Float32Array(n),zs=new Float32Array(n),rs=new Float32Array(n),loc=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);for(let i=0;i<n;i++){M.fromArray(src,i*16).premultiply(loc);p.copy(gr.center).applyMatrix4(M);xs[i]=p.x;zs[i]=p.z;rs[i]=gr.radius*M.getMaxScaleOnAxis()}o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;const tr=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3;L.push({o,n,src,col,xs,zs,rs,tr})});return L};
let kc=null;const showKit=(force)=>{if(!kitG)return;cam.getWorldDirection(FW);const l=Math.hypot(FW.x,FW.z)||1,fx=FW.x/l,fz=FW.z/l,gx=cam.position.x-kitG.g.position.x,gz=cam.position.z-kitG.g.position.z;if(!force&&kc&&Math.hypot(gx-kc[0],gz-kc[1])<7&&fx*kc[2]+fz*kc[3]>.975)return;kc=[gx,gz,fx,fz];const all=q&&opt.cam===2,k=[34,52,120][q]*mix(.55,1,LD),cs=Math.cos(Math.min(1.5,(cam.fov*Math.max(1,cam.aspect)*.5+22)*Math.PI/180));
 for(const e of kitG.l){const {o,n,src,col,xs,zs,rs,tr}=e,a=o.instanceMatrix.array;let m=0;const kk=k*(tr>900?.6:tr>260?.85:1.25);for(let i=0;i<n;i++){const dx=xs[i]-gx,dz=zs[i]-gz,d=Math.hypot(dx,dz),R9=rs[i];if(d-R9>Math.max(16,Math.min(520,R9*kk)))continue;if(!all&&d>R9+9&&(dx*fx+dz*fz)/d<cs-R9/d)continue;for(let c=0;c<16;c++)a[m*16+c]=src[i*16+c];if(col)for(let c=0;c<3;c++)o.instanceColor.array[m*3+c]=col[i*3+c];m++}o.count=m;o.visible=m>0;o.instanceMatrix.needsUpdate=true;if(col)o.instanceColor.needsUpdate=true}};
/* a town is made in small steps long before the car gets there: streets, walls, pictures, shaders, then piece by piece onto the screen */
const kitKey=c=>{const kn=kitOf(c);return kn==='cairo'&&WD.names[c.c-1]!=='Egypt'?'cairo-':kn};
const kitMake=k=>{let e=KITS.get(k);if(e){KITS.delete(k);KITS.set(k,e);return e}if(KITS.size>=(q>1?4:3)){for(const [f,o] of KITS)if(o!==kitG){o.g.traverse(a=>{if(a.isInstancedMesh)a.dispose()});KITS.delete(f);break}}
 const kn=k==='cairo-'?'cairo':k,g=__kit.build(kn);if(k==='cairo-')for(const o of [...g.children])if(o.geometry&&(o.geometry.type==='ConeGeometry'||o.geometry.type==='CylinderGeometry'&&o.geometry.parameters.radialSegments===4))g.remove(o);g.traverse(o=>{if(o.isMesh){const t=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3;if(q<2&&(!q||o.isInstancedMesh&&(o.count>120||t>700)||t>9000))o.castShadow=false}});e={g,k,kn,m:solidMap(g),l:thinKit(g),st:0,ready:false,tx:null};KITS.set(k,e);return e};
const kitReady=(e,all)=>{if(e.ready)return true;if(!e.tx){const S9=new Set();e.g.traverse(o=>{if(o.isMesh)for(const m of [].concat(o.material))for(const n in m){const t=m[n];if(t&&t.isTexture&&t.image)S9.add(t)}});e.tx=[...S9]}
 while(e.tx.length){R.initTexture(e.tx.pop());if(!all)return false}
 if(!e.st){e.st=1;try{if(all||!R.compileAsync){R.compile(e.g,cam,S);e.ready=true}else R.compileAsync(e.g,cam,S).then(()=>{e.ready=true},()=>{e.ready=true})}catch(x){e.ready=true}}return e.ready};
let kitN=null,show9=null;
const town=(now)=>{const X=me.x+O.x,Z=me.z+O.z,sp=Math.hypot(me.vx,me.vz),l=cityNear(X,Z,now?1050:2600).sort((a,b)=>Math.hypot(a.x-X,a.z-Z)-Math.hypot(b.x-X,b.z-Z)),d0=l[0]?Math.hypot(l[0].x-X,l[0].z-Z):1e9,c=d0<1050?l[0]:null;
 /* the next kind of street, made early */if(!now){const w=l.find(o=>!KITS.has(kitKey(o)));if(w){const d=Math.hypot(w.x-X,w.z-Z);if(d<1300||sp<9)kitMake(kitKey(w))}for(const o of l.slice(0,3)){const e=KITS.get(kitKey(o));if(e&&!kitReady(e))break}}
 if(c===kitC)return;const k=c&&kitKey(c),e=c&&(now?kitMake(k):KITS.get(k));if(c&&(!e||!kitReady(e,now)))return;
 if(kitG)S.remove(kitG.g);kitG=null;kitC=c;kc=null;if(school)school.visible=false;if(!c)return;ctx(Math.floor(c.x/120),Math.floor(c.z/120));kitG=e;__kit.apply(e.kn);e.g.position.set(c.x-O.x,c.cl-.02,c.z-300-O.z);S.add(e.g);
 if(!now){show9=e.g.children.filter(o=>o.visible);for(const o of show9)o.layers.set(5)}
 if(!school){school=mkSchool();S.add(school)}school.visible=true;school.position.set(c.x-O.x,c.cl,c.z-O.z);showKit(true)};
const reveal=()=>{if(!show9)return;for(let i=0;i<3&&show9.length;i++){const o=show9.pop();o.layers.set(0);if(!o.isMesh)o.traverse(a=>a.layers.set(0))}if(!show9.length)show9=null};
'''+s[j:]
# instance lists: groups inside a kit follow their parent layer
r("if(!now){show9=e.g.children.filter(o=>o.visible);for(const o of show9)o.layers.set(5)}","if(!now){show9=[];e.g.traverse(o=>{if(o.isMesh){o.layers.set(5);show9.push(o)}})}")
r("o.layers.set(0);if(!o.isMesh)o.traverse(a=>a.layers.set(0))}","o.layers.set(0)}")
r("while(!stream(1e9,3));town();","show9=null;for(const e of KITS.values())e.g.traverse(o=>o.layers.set(0));while(!stream(1e9,3));town(true);{const n=cityNear(X,Z,5200).sort((a,b)=>Math.hypot(a.x-X,a.z-Z)-Math.hypot(b.x-X,b.z-Z));for(const o of n){if(KITS.size>=2)break;const e=kitMake(kitKey(o));kitReady(e,true)}}")
r("kitC=null;kitG=null;school=null;HS=null;","kitC=null;kitG=null;KITS.clear();school=null;HS=null;")
r("forest();BIT.step(dt);","forest();showKit();reveal();BIT.step(dt);")
# ---- shadows are renewed every second frame below Ultra
r("windK.value=1.7;","windK.value=1.7;if(q<2){R.shadowMap.autoUpdate=false;if(state==='menu'||(shN=!shN))R.shadowMap.needsUpdate=true}else R.shadowMap.autoUpdate=true;")
r("let lc=null;const light=","let lc=null,shN=false;const light=")
r("me.rl=0;windK.value=1;","me.rl=0;windK.value=1;R.shadowMap.autoUpdate=true;")
# ---- everything that can appear later is sent to the graphics chip while the loading picture is still up
r("R.initTexture(splat);R.initTexture(bioT);gpu=true;","R.initTexture(splat);R.initTexture(bioT);gpu=true;RB=rootBall();{const x=new T.Mesh(RB[0],RB[1]),b=board(['A','B'],1,1);x.visible=b.visible=false;S.add(x,b);S.userData.warm=[x,b]}")
r("run.c=pl.c;run.pl=pl};","run.c=pl.c;run.pl=pl;warm()};\nlet warmed=null;const warm=()=>{if(warmed===S.userData.su)return;warmed=S.userData.su;try{const T9=new Set();S.traverse(o=>{if(o.isMesh||o.isPoints)for(const m of [].concat(o.material))for(const n in m){const t=m[n];if(t&&t.isTexture&&t.image&&(t.image.width||t.image.data))T9.add(t)}});for(const t of T9)R.initTexture(t);const L=TF.list().map(c=>c.m.g);for(const g of L)g.visible=true;R.compile(S,cam);for(const g of L)g.visible=false;for(const o of S.userData.warm)S.remove(o)}catch(e){}};")
r("return {S,start,stop,fly,","return {S,start,stop,lod:lodSet,get LD(){return LD},get q(){return q},fly,") if "return {S,start,stop,fly," in s else None
open('jungle.js','w').write(s)
t=open('teamJg.py').read()
if 'JG.lod' not in t:
    t+=r'''
# ---- frame rate: the governor reacts in one or two seconds and also thins the open world
i=s.index("this.rest-=raw;if(this.rest>0||paused||document.hidden)return;");j=s.index("addEventListener('resize',size);",i)
s=s[:i]+"""this.rest-=raw;if(this.rest>0||paused||document.hidden||state==='menu')return;this.avg=mix(this.avg,Math.min(raw,.1),.1);
  // above 60 is a bonus: the picture is never made poorer than this for it
  const fine=opt.fps&&this.eff()<.9?1/60:opt.fps?Math.max(this.ref,1/120):1/60,want=Math.max(fine,this.ref),slow=this.avg>want*1.12+.0008;if(slow){this.bad+=raw;this.ok=0}else{this.ok+=raw;this.bad=Math.max(0,this.bad-raw)}
  if(this.bad>.4){this.bad=0;const k=clamp(want/this.avg,.45,.95);this.avg=want;if(!opt.res)this.down1(k)}
  else if(this.ok>5&&!opt.res){this.ok=2.5;this.up1()}},
 eff(){return (FX.on?FX.s:pr/this.p0())*(AR.jung?mix(.6,1,JG.LD):1)},p0(){return this.pb||(this.pb=pr)},
 down1(k){const j=AR.jung;this.top=Math.min(this.top??1,this.lev??1);this.lev=clamp((this.lev??1)*mix(k,1,.35),.05,1);this.fails=(this.fails||0)+1;this.use();
  if(this.lev<.42){if(opt.q===2&&!this.down){this.down=1;opt.q=1;this.lev=.8;marks();quality();this.use();toast('Graphics set to High to keep the game smooth')}else if(opt.q===1&&!this.low&&this.avg0()>1/50){this.low=1;opt.q=0;this.lev=.8;marks();quality();this.use();toast('Graphics set to Low to keep the game smooth')}}},
 avg0(){return this.t?this.t/this.n:1/Math.max(1,this.fps)},
 up1(){const l=this.lev??1;if(l>=1||this.fails>6&&l>=(this.top??1)*.97)return;this.lev=Math.min(1,l+.05);this.use()},
 // one number for everything: first a slightly softer picture, then fewer plants and nearer distances
 use(){const l=this.lev??1,s=clamp(.62+.38*l,.66,1);if(FX.on)FX.s=s;else{const v=this.p0()*s;if(Math.abs(v-pr)>.03){pr=v;R.setPixelRatio(pr);R.setSize(W,H,false);FX.fit()}}if(AR.jung)JG.lod(clamp(.2+.8*l,.35,1))}};
"""+s[j:]
r("FX.s=1;gov.cap=1;size()};","FX.s=1;gov.lev=1;gov.top=1;gov.fails=0;gov.pb=0;size();gov.pb=pr;if(AR.jung)JG.lod(1)};")
# phones draw every point four times over: a sensible number of points is what makes a game feel quick
r("let v=opt.res?opt.res/sh:Math.min([1.700,2.200,3.500][opt.q],d);if(!opt.res)v=Math.min(v,Math.sqrt([WEAK?1.05e6:1.9e6,WEAK?2.4e6:4e6,9.2e6][opt.q]/ar));","const ph=matchMedia('(pointer:coarse)').matches;let v=opt.res?opt.res/sh:Math.min([1.500,ph?1.8:2.2,ph?2.4:3.5][opt.q],d);if(!opt.res)v=Math.min(v,Math.sqrt((ph?[WEAK?.7e6:.95e6,WEAK?1.1e6:1.45e6,2.7e6]:[1.9e6,4e6,9.2e6])[opt.q]/ar));")
r("const n=Math.min(R.capabilities.maxSamples||4,v.x*v.y>2.2e7?0:v.x*v.y>1e7?2:4);","const n=Math.min(R.capabilities.maxSamples||4,v.x*v.y>2.2e7?0:v.x*v.y>1e7||opt.q<2&&matchMedia('(pointer:coarse)').matches?2:4);")
'''
    open('teamJg.py','w').write(t)
