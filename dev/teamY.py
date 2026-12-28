# Team Y: car stereo, birds, better water, better trees
r("const PR=[200,450,900,1600,2600]","const PR=[200,450,900,1600,2600]",1)
r("const WS=(()=>{",open('stereo.js').read()+"const WS=(()=>{",1)
# a proper saguaro: ribbed trunk, rounded crown, arms that bend upward
s0=s.index("const cac=join([");s1=s.index("g.add(inst(cac,",s0)
s=s[:s0]+"""const cac=(()=>{const G=[],rib=(path,r,taper)=>{const seg=26,rad=40,cur=new T.CatmullRomCurve3(path.map(a=>new T.Vector3(...a))),F=cur.computeFrenetFrames(seg,false),P=[],C=[],I=[],v=new T.Vector3(),c=new T.Color('#6f8f52');
   for(let i=0;i<=seg;i++){const t=i/seg,o=cur.getPointAt(t),end=t>.86?Math.sqrt(Math.max(0,1-((t-.86)/.14)**2)):1;for(let j=0;j<=rad;j++){const a=j/rad*Math.PI*2,fl=j%4<2?1:.86,q=r*(1-taper*t)*fl*Math.max(.04,end);v.copy(F.normals[i]).multiplyScalar(Math.cos(a)*q).addScaledVector(F.binormals[i],Math.sin(a)*q).add(o);P.push(v.x,v.y,v.z);const k=(j%4<2?1.12:.7)*(.85+.3*t);C.push(c.r*k,c.g*k,c.b*k)}}
   for(let i=0;i<seg;i++)for(let j=0;j<rad;j++){const a=i*(rad+1)+j,b=a+rad+1;I.push(a,a+1,b,a+1,b+1,b)}
   const g0=new T.BufferGeometry();g0.setAttribute('position',new T.Float32BufferAttribute(P,3));g0.setAttribute('color',new T.Float32BufferAttribute(C,3));g0.setIndex(I);g0.computeVertexNormals();G.push(g0.toNonIndexed())};
  rib([[0,0,0],[.02,1.3,0],[-.02,2.6,.02],[0,4,0]],.27,.12);rib([[.15,1.6,0],[.62,1.75,0],[.86,2.15,.03],[.86,3.05,.05]],.16,.1);rib([[-.15,2.2,0],[-.58,2.35,-.02],[-.74,2.7,-.04],[-.72,3.3,-.04]],.14,.1);
  const o=new T.BufferGeometry();for(const n of ['position','normal','color']){o.setAttribute(n,new T.Float32BufferAttribute(G.flatMap(q=>Array.from(q.attributes[n].array)),3))}return o})();
  """+s[s1:]
ex=open('extra.js').read()
# trees and birds need the card helpers, so they sit just before the trees are planted
r("{const mA=leafM(tAsh),mL=leafM(tLeaf)",ex+"{const mA=leafM(tAsh),mL=leafM(tLeaf)",1)
r("const oak=[limb([[0,1.5,0,0,0,3.200,.15,.27],","const oak0=[limb([[0,1.5,0,0,0,3.200,.15,.27],",1)
r("const ash=[limb([[0,2,0,0,0,4.4,.11,.2],","const oak=growTree({seed:91,trunk:2.3,r:.24,limbs:6,len:1.55,up0:.15,up1:.6,lift:.12,spread:.85,kids:2,per:11,cr:.62,size:.82,col:[.36,.47,.18]});\n const ash0=[limb([[0,2,0,0,0,4.4,.11,.2],",1)
r("const cyp=[limb(","const ash=growTree({seed:37,trunk:3.1,r:.18,limbs:5,len:1.35,up0:.45,up1:.5,lift:.2,spread:.6,kids:2,per:10,cr:.55,size:.78,col:[.45,.53,.2]});\n const cyp=[limb(",1)
r("const palm=[palmT,fr(30,3.500,1.050,7.2,[.33,.42,.14],1.500)];","const palm=[palmT,join0([fr(22,3.700,1.000,7.3,[.33,.43,.14],1.500,[.5,1.5],.85),fr(16,2.900,.8,7.4,[.4,.5,.16],1.500,[.1,.7],1.5),fr(9,2.600,.7,6.95,[.36,.3,.14],1.500,[1.5,2.3],.1)])];",1)
r("const palmT=(()=>{","const join0=G=>{const o=new T.BufferGeometry();for(const k of ['position','normal','uv','color']){const a=G.flatMap(g=>Array.from(g.attributes[k].array));o.setAttribute(k,new T.Float32BufferAttribute(a,k==='uv'?2:3))}return o};\n const palmT=(()=>{",1)
# birds
r("frame(dt);A2.now+=dt;","frame(dt);BIRDS.step(dt,act,!opt.night&&!opt.wet&&!still&&state!=='menu');A2.now+=dt;",1)
r("draw(){FX.render(act,cam)","draw(){BIRDS.step(.05,act,!opt.night&&!opt.wet&&state!=='menu');FX.render(act,cam)",1)
# music on the pause screen
r('<button class="alt" data-act="restart">Restart race</button>','<div id="stPause"></div><button class="alt" data-act="restart">Restart race</button>',1)
r("$('wsOpen').onclick=()=>tab('shop');","$('wsOpen').onclick=()=>tab('shop');$('stPause').append(STEREO.panel(false));",1)
# water: a long swell, fine wind ripples and the sun glittering on them
r("vec3 a2n3=normalize(vec3((a2a.x+a2b.x*.6)*.2*a2far,1.,(a2a.y+a2b.y*.6)*.2*a2far));","vec2 a2c=texture2D(normalMap,vA2.xz*.0056+vec2(a2t*.006,-a2t*.004)).xy*2.-1.,a2d2=texture2D(normalMap,vec2(vA2.z,vA2.x)*.21+vec2(a2t*.05,a2t*.03)).xy*2.-1.;\n vec3 a2n3=normalize(vec3((a2a.x+a2b.x*.6+a2c.x*.9)*.2*a2far+a2d2.x*.16*a2far*a2far,1.,(a2a.y+a2b.y*.6+a2c.y*.9)*.2*a2far+a2d2.y*.16*a2far*a2far));\n diffuseColor.rgb*=.86+.3*clamp(.5+a2c.x*.6+a2c.y*.4,0.,1.);",1)
r("roughnessFactor=mix(roughnessFactor,.85,a2fo);","roughnessFactor=mix(roughnessFactor,.85,a2fo);roughnessFactor=mix(roughnessFactor,.04,step(.82,a2f(vA2.xz*2.6+vec2(a2t*1.7,-a2t*1.3)))*(1.-a2fo));",1)
r('#maps{display:grid;','.stereo{display:grid;gap:calc(var(--w)*8)}.stBtns{display:grid;grid-template-columns:1fr 1.4fr 1fr;gap:calc(var(--w)*8)}.stereo p{margin:0;text-align:center}.stereo input[type=range]{width:100%}.stAdd{text-align:center;cursor:pointer}\n#maps{display:grid;',1)
r("const E={\n",'const E={\n"Corner lights under the car":["गाड़ी के नीचे कोने की लाइटें", "গাড়ির নিচে চার কোনার আলো"],"Car stereo":["कार स्टीरियो", "গাড়ির স্টেরিও"],"Add songs from this phone":["इस फ़ोन से गाने जोड़ें", "এই ফোন থেকে গান যোগ করো"],"Remove my songs":["मेरे गाने हटाएँ", "আমার গান সরাও"],"Volume":["आवाज़", "ভলিউম"],"Off":["बंद", "বন্ধ"],"Warm":["गरम", "উষ্ণ"],\n',1)
