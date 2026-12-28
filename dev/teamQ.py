# ===== TEAM Q: picture quality. Real leaf and bark photos, rounder trees, relief hills, clean water, sharper Low, smaller HUD =====
r("const getTex=async()=>{await extra('TEXD','textures.js');","const getTex=async()=>{await extra('TREED','trees.js');try{await window.TREER}catch(e){}await extra('TEXD','textures.js');",1)
# --- leaves, fronds, bark from trees.js (falls back to the painted ones)
r("const tLeaf=leafT(520,11,5.5,1,120),tNeed=leafT(900,10,2,0,105);","""const phT=(k,f)=>{const i=window.TREEI?.[k];if(!i)return f();const t=tex(i);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
const tLeaf=phT('leaf',()=>leafT(520,11,5.5,1,120)),tAsh=phT('ash',()=>tLeaf),tNeed=phT('need',()=>leafT(900,10,2,0,105));
const mK=window.TREEI?.bark?mat({map:tex(TREEI.bark,2,3),normalMap:tex(TREEI.barkn,2,3,false),roughness:.95,color:0xd8cfc4}):mV;""",1)
r("const tFrond=tex(cv(","const tFrond=phT('frond',()=>tex(cv(",1)
r("g.fillStyle='#c9b98a';g.fillRect(0,30,250,4)}));","g.fillStyle='#c9b98a';g.fillRect(0,30,250,4)})));",1)
# leaves keep their area in the distance instead of thinning out, and let some sun through
r("q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;","q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\\n{vec2 lx=dFdx(vMapUv)*512.,ly=dFdy(vMapUv)*512.;float lm=max(0.,.5*log2(max(dot(lx,lx),dot(ly,ly))));diffuseColor.a*=1.+min(lm*.1,.45);}').replace('#include <normal_fragment_begin>','float faceDirection=1.;",1)
r("{const mL=leafM(tLeaf),","{const mA=leafM(tAsh),mL=leafM(tLeaf),",1)
r("const oak=[limb(","""const lobes=(list,size,col)=>{const G=list.map(([n,x,y,z,rx,ry])=>{const g=crown(n,y,rx,ry,size,col.map(c=>c*(.86+rnd()*.24)));g.translate(x,0,z);const p=g.attributes.position,q=g.attributes.normal,v=new T.Vector3();for(let i=0;i<p.count;i++){v.set(p.getX(i)/2.4,(p.getY(i)-4)/2.2,p.getZ(i)/2.4).multiplyScalar(.9).add(new T.Vector3(q.getX(i),q.getY(i),q.getZ(i)).multiplyScalar(.55)).normalize();q.setXYZ(i,v.x,v.y,v.z)}return g});
  const o=new T.BufferGeometry();for(const k of ['position','normal','uv','color']){const a=G.flatMap(g=>Array.from(g.attributes[k].array));o.setAttribute(k,new T.Float32BufferAttribute(a,k==='uv'?2:3))}return o};
 const oak=[limb(""",1)
r("crown(64,4.35,2.35,1.75,1.75,[.30,.42,.15])]","lobes([[34,0,5.0,0,1.5,1.15],[22,1.45,4.25,.35,1.05,.85],[22,-1.4,4.1,-.45,1.05,.85],[20,.25,4.05,1.35,1.0,.8],[20,-.2,4.3,-1.4,1.0,.8]],1.6,[.34,.45,.17])]",1)
r("crown(58,5.3,1.7,2.4,1.55,[.42,.5,.19],y=>1-.25*y)]","lobes([[26,0,6.7,0,.95,1.1],[24,.75,5.3,.3,.95,1.0],[24,-.7,5.0,-.35,.95,1.0],[20,.1,4.4,.8,.85,.8],[18,-.1,5.7,-.75,.85,.9]],1.45,[.42,.5,.19])]",1)
r("crown(20,.55,.95,.6,1.05,[.33,.41,.16])]","crown(30,.55,.95,.62,.95,[.27,.35,.13])]",1)
r("['ash',ash,mL]","['ash',ash,mA]",1)
r("if(g[0])many(g[0],mV,S[k].map(","if(g[0])many(g[0],mK,S[k].map(",1)
# --- one smooth, curved palm trunk with the ring scars of old fronds
r("const palm=[join(tr),fr(20,3.300,1.150,7.2,[.40,.5,.17],1.500)];","""const palmT=(()=>{const g=new T.CylinderGeometry(1,1,1,9,26,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const f=p.getY(i)+.5,y=f*7.35,ring=1+.07*(Math.round(f*26)%2),rad=(.115+.075*Math.pow(1-f,2.2)+.05*Math.exp(-f*22))*ring;p.setXYZ(i,p.getX(i)*rad+1.5*f*f,y-.05,p.getZ(i)*rad)}g.computeVertexNormals();return g})();
 const palm=[palmT,fr(30,3.500,1.050,7.2,[.33,.42,.14],1.500)];""",1)
# --- trunks on the highway use the bark too
r("[veg.oak,veg.mL,ok]])g.add(inst(v[0],mV,bare(l))","[veg.oak,veg.mL,ok]])g.add(inst(v[0],mK,bare(l))",1)
r("if(v[0])g.add(inst(v[0],mV,bare(L[k])))","if(v[0])g.add(inst(v[0],mK,bare(L[k])))",1)
r("g.add(inst(veg.oak[0],mV,la.map(","g.add(inst(veg.oak[0],mK,la.map(",1)
# --- hills with real relief for every road, not one flat colour
r("const alps=HB2.alps();S.add(alps);","""const alps=HB2.alps();S.add(alps);
{hillM.fog=false;hillM.onBeforeCompile=q=>{q.vertexShader='varying vec3 vHp;\\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\nvHp=position;');
 q.fragmentShader='varying vec3 vHp;\\nfloat hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float hn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}float hf(vec2 p){return hn(p)*.5+hn(p*2.1+3.)*.27+hn(p*4.3+7.)*.15+hn(p*9.1)*.08;}\\n'+q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{float a=atan(vHp.x,vHp.z)*40.,y=vHp.y*.022;vec2 p=vec2(a+y*.35,y);float e=.16,h0=hf(p),dx=hf(p+vec2(e,0.))-h0,dy=hf(p+vec2(0.,e))-h0;
float li=clamp(.5+dx*2.6-dy*1.3,0.,1.),fo=smoothstep(.42,.62,hf(p*2.3+11.));vec3 c=diffuseColor.rgb;vec3 lit=mix(c*vec3(.58,.68,.6),c*vec3(1.06,1.05,.92),li);lit=mix(lit,lit*vec3(.72,.86,.7),fo*.6);
float hz=1.-smoothstep(-20.,190.,vHp.y);diffuseColor.rgb=mix(lit,c*1.12+.05,.32+.5*hz);}`)};}""",1)
# --- water: waves flatten with distance (no more net pattern) and Low gets the same water as High
r("if(a2q>.5){diffuseColor.rgb=mix(vec3(.06,.36,.36)","{diffuseColor.rgb=mix(vec3(.05,.27,.29)",1)
r("if(a2q>.5){vec2 a2a=texture2D(normalMap,","{float a2far=1./(1.+length(vViewPosition)*.022);vec2 a2a=texture2D(normalMap,",1)
r("vec3 a2n3=normalize(vec3((a2a.x+a2b.x*.6)*.16,1.,(a2a.y+a2b.y*.6)*.16));","vec3 a2n3=normalize(vec3((a2a.x+a2b.x*.6)*.2*a2far,1.,(a2a.y+a2b.y*.6)*.2*a2far));",1)
# --- light: shaded side of the city street and of the car is no longer black
r("sun:[.5,.55,-.5],si:3.2,hi:.95,hemi:['#cfdcea','#5e5a52']","sun:[.5,.72,-.4],si:3.3,hi:1.9,hemi:['#d5e0ec','#76716a']",1)
r("sun:[.55,.62,-.45],si:3.5,hi:.85","sun:[.55,.62,-.45],si:3.5,hi:1.25",1)
# --- sharper picture on Low: about 1.7x the pixels of before
r("Math.min([1.250,2.200,3.500][opt.q],d)","Math.min([1.700,2.200,3.500][opt.q],d)",1)
r("Math.sqrt([1.4e6,4.4e6,9.2e6][opt.q]/ar)","Math.sqrt([2.4e6,4.4e6,9.2e6][opt.q]/ar)",1)
# --- HUD: speed shown once, smaller map, dial and buttons, so the road is what you see
r("</head>","""<style>[data-hw] #laps div:nth-child(2){display:none}
@media(orientation:landscape){#v3:not(.big){width:calc(var(--u)*128);height:calc(var(--u)*78)}#dial{scale:.74;transform-origin:0 0}}
.pad{border-width:1.5px;border-color:#ffffff40;background:#0a0c0e66}</style>
</head>""",1)

# --- real people in the grandstand
r("many(cyl(.17,.24,.75,6),mat({roughness:1}),cr,0);many(new T.SphereGeometry(.14,6,5),mat({color:0x8a5a40,roughness:1}),cr.map(a=>({x:a.x,y:a.y+.52,z:a.z})),0)","""if(window.TREEI?.crowd){const cm=mat({map:tex(TREEI.crowd),alphaTest:.5,roughness:1,side:T.DoubleSide,envMapIntensity:.5}),by=Array.from({length:8},()=>[]);cr.forEach(a=>{const w=a.s*(rnd()<.5?1:1.06);by[Math.floor(rnd()*8)].push({x:a.x-.1,y:a.y+.28,z:a.z,r:-Math.PI/2+(rnd()-.5)*.5,s:w})});by.forEach((l,i)=>{const g=new T.PlaneGeometry(.62,1.12),u=g.attributes.uv;for(let k=0;k<u.count;k++)u.setX(k,(i+.02+u.getX(k)*.96)/8);many(g,cm,Object.assign(l,{cell:1}),0)})}
 else{many(cyl(.17,.24,.75,6),mat({roughness:1}),cr,0);many(new T.SphereGeometry(.14,6,5),mat({color:0x8a5a40,roughness:1}),cr.map(a=>({x:a.x,y:a.y+.52,z:a.z})),0)}""",1)
# --- city facades painted at 3-4x the detail
r("c.width=TW*4;c.height=TH;const g=c.getContext('2d');","const Z=opt.q>0?4:2;c.width=TW*4*Z;c.height=TH*Z;const g=c.getContext('2d');g.scale(Z,Z);",1)
# --- grass verge: no more long streaks, and a livelier green
r("diffuseColor.rgb*=.9+.2*a2b;}`)","diffuseColor.rgb*=.9+.2*a2b;}\\nfloat gfar=smoothstep(40.,260.,length(vViewPosition));\n#ifdef USE_COLOR\nvec3 gba=diffuse*vColor.rgb*vec3(.33,.34,.25);\n#else\nvec3 gba=diffuse*vec3(.20,.21,.14);\n#endif\ndiffuseColor.rgb=mix(diffuseColor.rgb,gba*(.75+.5*a2f(vA2.xz*.02)),gfar*.8);`)",1)
