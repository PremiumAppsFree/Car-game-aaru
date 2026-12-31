s=open('jungle.js').read()
def r(a,b,c=1):
    global s; assert s.count(a)==c,(a[:100],s.count(a)); s=s.replace(a,b)
# ---- wet roads: dry patches, damp tarmac, puddles that mirror the world, rings of rain
r("polygonOffsetFactor:-1,polygonOffsetUnits:-2});","""polygonOffsetFactor:-1,polygonOffsetUnits:-2});roadM.onBeforeCompile=sh=>{Object.assign(sh.uniforms,WX.su);sh.vertexShader='varying vec3 vR;\\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\nvR=(modelMatrix*vec4(position,1.)).xyz;');
  sh.fragmentShader='varying vec3 vR;uniform sampler2D pT;uniform float wT,wW;float hR(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\\n'+WX.SSR+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float pu=0.,dm=0.;if(wW>.01){pu=texture2D(pT,vR.xz/96.).r;float tk=exp(-pow((abs(vMapUv.x-.5)-.22)/.055,2.));pu=smoothstep(.28,.62,pu+tk*.16)*smoothstep(.0,.6,wW);dm=wW*(.72+.28*texture2D(pT,vR.xz/31.+.3).r);diffuseColor.rgb*=mix(1.,.56,dm)*mix(1.,.62,pu);}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\\nroughnessFactor=mix(mix(roughnessFactor,.42,dm),.06,pu);')
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
vec2 rp=vec2(0.);float ed=length(vViewPosition);if(wW>.01&&ed<38.){for(int k=0;k<2;k++){float fk=float(k);vec2 p=vR.xz*(1.7+fk)+fk*7.3,c=floor(p),f=fract(p)-.5;float h0=hR(c+fk*31.),t=fract(wT*(1.1+h0*.5)+h0*9.);vec2 d=f-(vec2(hR(c+3.1),hR(c+8.7))-.5)*.4;float l=length(d),rr=t*.42;rp+=d/max(l,.02)*sin((l-rr)*50.)*smoothstep(.075,.0,abs(l-rr))*(1.-t);}rp*=smoothstep(38.,12.,ed)*wW*(.25+.75*pu);normal=normalize(normal+mat3(viewMatrix)*vec3(rp.x,0.,rp.y)*.16);}`)
  .replace('#include <opaque_fragment>',`if(wW>.01){vec3 V=normalize(-vViewPosition);float fr=.025+.975*pow(1.-clamp(dot(-V,normal),0.,1.),5.);vec4 rf=ssr(-vViewPosition,reflect(V,normal),jit(gl_FragCoord.xy));outgoingLight=mix(outgoingLight,rf.rgb,smoothstep(75.,30.,ed)*rf.a*clamp(.16+fr*2.4,0.,.92)*mix(.3*dm,1.,pu));}
#include <opaque_fragment>`)};""")
r("U.wetU.value","U.wetU.value",0)
# ---- rivers, lakes and the sea mirror the real trees, hills and the car
r("}`,fragmentShader:`uniform sampler2D nT,hT;","}`,fragmentShader:WX.SSR+`uniform mat4 viewMatrix2;uniform sampler2D nT,hT;")
r("rf=mix(rf,sky,smoothstep(.08,.5,r.y+a.x*.04));","rf=mix(rf,sky,smoothstep(.08,.5,r.y+a.x*.04));if(sO>.5&&dl<260.){mat3 vm=mat3(viewMatrix);vec3 n2=normalize(mix(n,vec3(0.,1.,0.),.55)),r2=reflect(-V,n2);r2.y=abs(r2.y);vec4 q=ssr(vm*(vP-cameraPosition),vm*r2,jit(gl_FragCoord.xy));rf=mix(rf,q.rgb/max(lit,.1),q.a);}")
s=s.replace("uniform mat4 viewMatrix2;","")
r("Object.assign(m.uniforms,{oo:U.oo,","Object.assign(m.uniforms,WX.su,{oo:U.oo,")
r("rk=0;ring(c.x-s,c.z-k,1.6)}}","rk=0;ring(c.x-s,c.z-k,1.6)}if(!paused&&(rk2+=dt*60)>1){rk2=0;for(const sd of [-1,1])for(const z of [-1.3,1.3])WX.river(c.x+s*z+k*sd*.85,WL,c.z+k*z-s*sd*.85,c.vx,c.vz,sp)}}")
r("let wk=0,rk=0,","let wk=0,rk=0,rk2=0,")
# ---- the light of the open world follows a change of weather at once
a="const u=S.userData;u.su.color.copy(sun.color);";i=s.index(a);j=s.index("LW.length=0;found=new Set()",i)
blk=s[i:j];s=s[:i]+"sky9();"+s[j:]
r("const start=()=>{if(!built||q!==clamp","const sky9=()=>{if(!built)return;S.environment=scene.environment;"+blk+"};\nconst start=()=>{if(!built||q!==clamp")
r("return {S,start,stop,lod:lodSet,","return {S,start,stop,sky:sky9,wet(v){U.wetU.value=v;roadM.envMapIntensity=mix(.35,opt.night?.5:.8,v)},paved:pavedAt,get nearWater(){if((nwT=(nwT+1)%20)===0){nw=false;for(let i=0;i<16&&!nw;i++){const a=i*.785,d=i<8?9:34;nw=height(cam.position.x+Math.sin(a)*d,cam.position.z+Math.cos(a)*d)<WL}}return nw},lod:lodSet,")
r("let warmed=null;","let nw=false,nwT=0,warmed=null;")
# the rain is prepared too, so that switching it on does not stop the game
r("const L=TF.list().map(c=>c.m.g);for(const g of L)g.visible=true;","const L=TF.list().map(c=>c.m.g),w9=WX.build();S.add(w9);for(const g of L)g.visible=true;")
open('jungle.js','w').write(s)
