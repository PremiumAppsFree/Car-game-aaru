# ===== TEAM A2 (rendering): bloom + grade, depth of field, practical lights, water, ground noise,
# softbox key light, roughness variation, Low / High / Ultra =====
# Runs inside up13.py, where `s` is the built page and r(old,new,count) replaces text.

# --- shared values for the new effects (time, rain wetness, quality, focus) ---
r("/* ---------- picture: HDR frame, bloom, colour grade, steady frame rate ---------- */",
"const A2={t:{value:0},wet:{value:0},q:{value:1},focus:0,focusT:-9,dof:0,night:0,now:0};\n/* ---------- picture: HDR frame, bloom, colour grade, steady frame rate ---------- */",1)

# --- the frame keeps a depth texture on High and Ultra, and two small targets for the blurred image ---
r("let rt=null,ch=[],w=0,h=0,sm=-1,s=1,cap=1,vivid=false;","let rt=null,ch=[],w=0,h=0,sm=-1,s=1,cap=1,vivid=false,dq=-1,dA=null,dB=null;",1)
r("if(rt&&w===v.x&&h===v.y&&sm===n)return;drop();w=v.x;h=v.y;sm=n;rt=new T.WebGLRenderTarget(w,h,{...HF,samples:n});",
"if(rt&&w===v.x&&h===v.y&&sm===n&&dq===opt.q)return;drop();w=v.x;h=v.y;sm=n;dq=opt.q;rt=new T.WebGLRenderTarget(w,h,{...HF,samples:n});if(opt.q>=1){rt.depthTexture=new T.DepthTexture(w,h);rt.depthTexture.type=T.UnsignedIntType;const dw=Math.max(8,w/3|0),dh=Math.max(8,h/3|0);dA=new T.WebGLRenderTarget(dw,dh,{...HF,depthBuffer:false});dB=new T.WebGLRenderTarget(dw,dh,{...HF,depthBuffer:false})}",1)
r("const drop=()=>{rt?.dispose();rt=null;","const drop=()=>{rt?.depthTexture?.dispose();rt?.dispose();rt=null;dA?.dispose();dB?.dispose();dA=dB=null;",1)

# a separable blur for the out-of-focus image
r("const uC={t:{value:null},",
"""const uB={t:{value:null},dir:{value:new T.Vector2()}};
const mB=pass('varying vec2 uv0;uniform sampler2D t;uniform vec2 dir;void main(){vec3 c=texture2D(t,uv0).rgb*.2270;c+=(texture2D(t,uv0+dir*1.3846).rgb+texture2D(t,uv0-dir*1.3846).rgb)*.3162;c+=(texture2D(t,uv0+dir*3.2308).rgb+texture2D(t,uv0-dir*3.2308).rgb)*.0703;gl_FragColor=vec4(c,1.);}',uB,{toneMapped:false});
const uC={dt:{value:null},db:{value:null},dof:{value:0},fz:{value:-1},cn:{value:.1},cf:{value:1000},split:{value:0},grain:{value:0},t:{value:null},""",1)

# composite: depth of field before the bloom, then a filmic split-tone and fine grain after tone mapping
r("uniform vec4 tile;uniform float s,bl,sat,con,blk,vig,sp,shp,tm;\nvec3 g(vec2 u){return texture2D(t,clamp(u*s,px*.5,vec2(s)-px*.5)).rgb;}",
"""uniform vec4 tile;uniform float s,bl,sat,con,blk,vig,sp,shp,tm;uniform sampler2D dt,db;uniform float dof,fz,cn,cf,split,grain;
vec3 g(vec2 u){return texture2D(t,clamp(u*s,px*.5,vec2(s)-px*.5)).rgb;}
float lz(vec2 u){float d=texture2D(dt,clamp(u*s,px*.5,vec2(s)-px*.5)).x*2.-1.;return 2.*cn*cf/(cf+cn-d*(cf-cn));}""",1)
r("c+=texture2D(b,w).rgb*bl;c*=1.-vig*",
"""if(dof>0.){float z=lz(u),f=fz>0.?fz:min(min(lz(vec2(.5)),lz(vec2(.47,.5))),min(lz(vec2(.53,.5)),min(lz(vec2(.5,.45)),lz(vec2(.5,.55)))));float k=smoothstep(.08,1.,max(z-f,(f-z)*.35)/(f*.4+.6))*dof;c=mix(c,texture2D(db,u).rgb,k);}
c+=texture2D(b,w).rgb*bl;c*=1.-vig*""",1)
r("k=mix(k,k*k*(3.-2.*k),con);gl_FragColor.rgb=clamp(k,0.,1.);",
"""k=mix(k,k*k*(3.-2.*k),con);if(split>0.){float l=dot(k,vec3(.2126,.7152,.0722));k*=mix(vec3(1.),mix(vec3(.955,1.,1.06),vec3(1.03,1.,.96),smoothstep(.12,.7,l)),split);k+=(fract(sin(dot(gl_FragCoord.xy+tm*3.1,vec2(41.3,289.1)))*91573.17)-.5)*grain*(1.-l*.6);}gl_FragColor.rgb=clamp(k,0.,1.);""",1)

# the blurred image and the focus distance, every frame
r("const a=Math.max(8,w*s|0),b=Math.max(8,h*s|0);rt.viewport.set(0,0,a,b);rt.scissor.set(0,0,a,b);const q=s;s=b/h;world(sc,cm,rt);bloom();grade();",
"""const a=Math.max(8,w*s|0),b=Math.max(8,h*s|0);rt.viewport.set(0,0,a,b);rt.scissor.set(0,0,a,b);const q=s;s=b/h;world(sc,cm,rt);
 // depth of field: in the showroom and in the arrest scene; never while driving
 const cut=A2.now-A2.focusT<.25,want=opt.q>=1&&dA&&(cut||state==='menu'&&GAR.on)?(opt.q>=2?1:.8):0;A2.dof=mix(A2.dof,want,want>A2.dof?.12:.25);
 if(A2.dof>.01&&dA){uD.t.value=rt.texture;uD.px.value.set(1/w,1/h);uD.s.value=s;uD.k.value=0;quad(mD,dA);for(let i=0;i<(opt.q>=2?2:1);i++){uB.t.value=dA.texture;uB.dir.value.set((1+i)/dA.width,0);quad(mB,dB);uB.t.value=dB.texture;uB.dir.value.set(0,(1+i)/dA.height);quad(mB,dA)}
  uC.dt.value=rt.depthTexture;uC.db.value=dA.texture;uC.cn.value=cm.near;uC.cf.value=cm.far;uC.fz.value=cut&&A2.focus>0?A2.focus:state==='menu'&&GAR.on?cm.position.length()*.97:-1;uC.dof.value=A2.dof}else uC.dof.value=0;
 bloom();grade();""",1)
# grade by quality: Low as before; High a filmic split tone and stronger glow at night; Ultra adds fine film grain
r("uC.vig.value=state==='menu'?.12:.24;uC.bl.value=.17;",
"uC.vig.value=state==='menu'?.12:opt.q>=1?.28:.24;uC.bl.value=opt.q>=1?(A2.night?.3:.15)+(opt.q>=2?.03:0):.17;uC.split.value=opt.q>=1?(A2.night?0:.6):0;uC.grain.value=opt.q>=2?.007:0;",1)
# a still photo has no depth texture
r("const uT={...uC,s:{value:1},sp:{value:0},","const uT={...uC,dof:{value:0},s:{value:1},sp:{value:0},",1)

# --- the clock for water and the rain wetness, every frame ---
r("frame(dt);FX.render(act,cam);","frame(dt);A2.now+=dt;A2.t.value+=dt;A2.wet.value=mix(A2.wet.value,opt.wet?1:0,1-Math.exp(-dt*.6));A2.q.value=opt.q;A2.night=opt.night?1:0;FX.render(act,cam);",1)

# --- label: Low, High, Ultra ---
r('<div class="seg" data-k="q"><button data-v="0">Fast</button>','<div class="seg" data-k="q"><button data-v="0">Low</button>',1)
r("toast('Graphics set to Fast to keep the game smooth')","toast('Graphics set to Low to keep the game smooth')",1)

# --- shader helpers: world position, value noise and fbm (used by water, ground and road) ---
r("const bendy=m=>{m.onBeforeCompile=q=>bendV(q);return m};",
r"""const bendy=m=>{m.onBeforeCompile=q=>bendV(q);return m};
const NZ='float a2h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float a2n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a2h(i),a2h(i+vec2(1,0)),f.x),mix(a2h(i+vec2(0,1)),a2h(i+vec2(1,1)),f.x),f.y);}float a2f(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*a2n(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return v;}\n';
const wpos=q=>{q.vertexShader='varying vec3 vA2;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvA2=(modelMatrix*vec4(position,1.)).xyz;');q.fragmentShader='varying vec3 vA2;uniform float a2q,a2t,a2w;\n'+NZ+q.fragmentShader;q.uniforms.a2q=A2.q;q.uniforms.a2t=A2.t;q.uniforms.a2w=A2.wet};
// 06 water: two scrolling wave layers, a glassy fresnel surface that mirrors the sky, deeper colour away from the beach, moving foam on the shoreline
const waterize=(m,shore)=>{const old=m.onBeforeCompile;m.roughness=.11;m.metalness=0;m.envMapIntensity=.85;m.onBeforeCompile=q=>{old(q);wpos(q);
 q.fragmentShader=q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float a2d=${shore?'max(0.,-vA2.x-58.)':'40.'},a2fo=0.;
if(a2q>.5){diffuseColor.rgb=mix(vec3(.06,.36,.36),diffuseColor.rgb*.75,smoothstep(2.,30.,a2d));
 a2fo=(1.-smoothstep(.0,2.6,a2d))*smoothstep(.45,.7,a2f(vA2.xz*.3+vec2(a2t*.35,a2t*.12))+.12*sin(a2d*3.1-a2t*1.6));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.9),a2fo*.85);}`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(a2q>.5){vec2 a2a=texture2D(normalMap,vA2.xz*.021+vec2(a2t*.011,a2t*.006)).xy*2.-1.,a2b=texture2D(normalMap,vA2.xz*.067-vec2(a2t*.019,-a2t*.013)).xy*2.-1.;
 vec3 a2n3=normalize(vec3((a2a.x+a2b.x*.6)*.16,1.,(a2a.y+a2b.y*.6)*.16));normal=normalize((viewMatrix*vec4(a2n3,0.)).xyz);}`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.85,a2fo);')};m.needsUpdate=true};
// 01 ground: large soft patches of dry and lush grass and darker earth, so the repeat of the texture never shows
const groundNoise=m=>{const old=m.onBeforeCompile;m.onBeforeCompile=q=>{old(q);wpos(q);q.fragmentShader=q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
if(a2q>.5){float a2a=a2f(vA2.xz*.018),a2b=a2f(vA2.xz*.11+3.7);diffuseColor.rgb*=.8+.42*a2a;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,1.04,.72),smoothstep(.55,.82,a2f(vA2.xz*.007+9.1))*.6);diffuseColor.rgb*=.9+.2*a2b;}`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(a2q>.5)roughnessFactor=mix(roughnessFactor,.35,a2w*.45);')};m.needsUpdate=true};
// 05 roads: worn and patched tarmac by day; in the rain, puddles that are dark and mirror-smooth
const roadNoise=m=>{const old=m.onBeforeCompile;m.onBeforeCompile=q=>{old(q);wpos(q);q.fragmentShader=q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float a2p=0.,a2v=0.;if(a2q>.5){a2v=a2f(vA2.xz*vec2(.09,.03));diffuseColor.rgb*=.9+.2*a2v;a2p=smoothstep(.5,.64,a2f(vA2.xz*vec2(.16,.06)+5.3))*a2w;diffuseColor.rgb*=1.-.5*a2p;}`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(a2q>.5){roughnessFactor=clamp(roughnessFactor+(.5-a2v)*.18,.05,1.);roughnessFactor=mix(roughnessFactor,.035,a2p);roughnessFactor*=1.-.38*a2w;}')
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(a2q>.5)normal=normalize(mix(normal,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),a2p*.9));')};m.needsUpdate=true};""",1)

# apply them: circuit sea, highway sea, ground, verges and both roads
r("const mSea=mat({color:0x0c5560,roughness:.16,metalness:.1,normalMap:tWave,normalScale:new T.Vector2(.55,.55)});",
"const mSea=mat({color:0x0c5560,roughness:.16,metalness:.1,normalMap:tWave,normalScale:new T.Vector2(.55,.55)});waterize(mSea,0);",1)
r("const sea=new T.Mesh(new T.PlaneGeometry(1600,3000,1,90),mat({color:0x0d5a68,roughness:.16,metalness:.1,normalMap:tWave}));",
"const sea=new T.Mesh(new T.PlaneGeometry(1600,3000,1,90),(m=>(waterize(m,1),m))(mat({color:0x0d5a68,roughness:.16,metalness:.1,normalMap:tWave})));",1)
r("strip(EDGE+.6,-EDGE-.6,0,0,20,[3,3],mR,8);","roadNoise(mR);groundNoise(mG);strip(EDGE+.6,-EDGE-.6,0,0,20,[3,3],mR,8);",1)
r("const mGr=mat({map:tGr,vertexColors:true,roughness:1});","const mGr=mat({map:tGr,vertexColors:true,roughness:1});groundNoise(mGr);",1)
r("add(roadG(),mRoad);","roadNoise(mRoad);add(roadG(),mRoad);",1)

# --- 07 practical lights: lamp heads, windows and lights burn bright enough to glow at night ---
r("g.add(inst(headG,new T.MeshBasicMaterial({color:0xffe0a8}),la,0));","g.add(inst(headG,window.LAMPH??=new T.MeshBasicMaterial({color:0xffe0a8}),la,0));",1)
r("CITYA.night(t.stars);if(CITYA.glowM)CITYA.glowM.opacity=t.stars?.26:0;\n",
"CITYA.night(t.stars);if(CITYA.glowM)CITYA.glowM.opacity=t.stars?.26:0;if(window.LAMPH)LAMPH.color.setRGB(1,.86,.62).multiplyScalar(t.stars&&opt.q>=1?7:1);if(t.stars&&opt.q>=1)CITYA.m.emissiveIntensity=1.7;mHd.emissiveIntensity=t.stars?(opt.q>=1?9:5):1.2;\n",1)

# --- 02 softbox: a big soft key light and a cool rim light that follow the arrest scene's camera ---
r("cam.lookAt(V2);cam.fov=por?fov*1.25:fov;cam.updateProjectionMatrix()};",
"""cam.lookAt(V2);cam.fov=por?fov*1.25:fov;cam.updateProjectionMatrix();A2.focus=cam.position.distanceTo(V2);A2.focusT=A2.now;
  if(opt.q>=1){if(!A2.key){A2.key=new T.SpotLight(0xfff1e0,0,14,.7,1,1.6);A2.rim=new T.SpotLight(0xbcd4ff,0,12,.55,1,1.6);S.add(A2.key,A2.key.target,A2.rim,A2.rim.target)}
   const k=A2.key,m=A2.rim,dx=cam.position.x-V2.x,dz=cam.position.z-V2.z,L=Math.hypot(dx,dz)||1;k.position.set(V2.x+dx/L*3-dz/L*2.2,V2.y+3.2,V2.z+dz/L*3+dx/L*2.2);k.target.position.copy(V2);m.position.set(V2.x-dx/L*3.4+dz/L*1.2,V2.y+2.2,V2.z-dz/L*3.4-dx/L*1.2);m.target.position.copy(V2);k.target.updateMatrixWorld();m.target.updateMatrixWorld();
   k.intensity=opt.night?16:9;m.intensity=opt.night?18:8;A2.lit=A2.now}};""",1)
# switched off again (at 0, so no shader recompile) once the scene is over
r("frame(dt);A2.now+=dt;","frame(dt);A2.now+=dt;if(A2.key&&A2.now-A2.lit>.3)A2.key.intensity=A2.rim.intensity=0;",1)
# ===== END TEAM A2 =====
