# supercars built from separate parts, class-correct top speeds, and an engine recording of its own for each car
sc_js=r'''
const SCG={};const makeSC=(ki,col)=>{const k=KIT[ki],D=window.SCAR[k.sc],g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';
 const G=SCG[k.sc]??=(()=>{const o={};for(const n of ['paint','glass','metal','matte','head','tail'])o[n]=bkGeo(D[n]);for(const [n,w] of [['fw','FL'],['rw','RL']]){const q=bkGeo(D[n]);q.translate(-D.w[w][0],-D.w[w][1],-D.w[w][2]);o[n]=[q,q.clone().rotateY(Math.PI)]}return o})();
 const MT=SCG.mt??={metal:mat({vertexColors:true,roughness:.26,metalness:.88,envMapIntensity:1.3,side:T.DoubleSide}),matte:mat({vertexColors:true,roughness:.5,metalness:.12,side:T.DoubleSide}),wheel:mat({vertexColors:true,roughness:.4,metalness:.45,side:T.DoubleSide})};
 const paint=paintMat(col);paint.side=T.DoubleSide;const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute([],3));const M=(ge,m,sh=1)=>{const q=new T.Mesh(ge,m);q.castShadow=!!sh;b.add(q);return q};
 const body=M(G.paint.clone(),paint);body.userData.keep=1;const cab=M(G.glass.clone(),mat({color:0x0a0f12,roughness:.04,metalness:.2,transparent:true,opacity:.62,envMapIntensity:1.5,side:T.DoubleSide}),0);cab.renderOrder=2;M(G.metal.clone(),MT.metal);M(G.matte.clone(),MT.matte);
 M(G.head.clone(),mat({color:0xe8eef2,roughness:.08,emissive:0xf2f6ff,emissiveIntensity:1.1,side:T.DoubleSide}),0);const tail=mat({color:0x6a0c08,roughness:.2,emissive:0xff1606,emissiveIntensity:.7,side:T.DoubleSide});M(G.tail.clone(),tail,0);
 const ext=b.children.slice(),hood=new T.Mesh(E,paint);hood.visible=false;hood.frustumCulled=false;b.add(hood);if(!k.g){k.g={};flames(k,k.g)}const fl=new T.Mesh(k.g.flame,mFlame);fl.position.z=k.g.fz;fl.visible=false;fl.renderOrder=4;b.add(fl);
 const wh=[];for(const [n,w,fr] of [['rw','RL',false],['fw','FL',true]])for(const s of [1,-1]){const c=D.w[w],h=new T.Group(),q=new T.Mesh(G[n][s>0?0:1],MT.wheel);q.castShadow=true;h.position.set(s*c[0],c[1]+.012,c[2]);h.userData.dy=c[1]-k.WR;h.userData.r=c[3];h.add(q);g.add(h);wh.push([h,q,fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(3.1,5.5),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,0);bl.renderOrder=1;g.add(bl);g.add(b);scene.add(g);
 return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
'''
r("const makeCar=(ki,col,no,lo)=>{if(KIT[ki].bike)return makeBike(ki,col);const m=dress(","const makeCar=(ki,col,no,lo)=>{if(KIT[ki].bike)return makeBike(ki,col);const m=dress(KIT[ki].sc?makeSC(ki,col):")
r("const vTop=k=>{",sc_js+"const vTop=k=>{")
r("extra('BIKE2','bike2-model.js'),","extra('BIKE2','bike2-model.js'),extra('SCAR','super-cars.js'),")
r("if(m.k.real||m.k.pc!=null||m.k.pv||m.k.bike){","if(m.k.real||m.k.pc!=null||m.k.pv||m.k.bike||m.k.sc){")
r("if(window.BIKE2){const i=KIT.length,","""if(window.SCAR)window.__sc=()=>{const add=(o,eng)=>{const D=SCAR[o.sc];if(!D)return;const i=KIT.length;ENG[o.n]=eng;KIT.push({...KIT[0],g:null,pc:null,cat:0,AX:[D.w.RL[2],D.w.FL[2]],WR:D.w.FL[1],TR:D.w.FL[0],BT:[[D.b[0][2],.95,.2,.6,.9,.7],[D.b[1][2],.95,.2,.6,.9,.7]],CT:[[D.b[0][2],1.16,.8,.6],[D.b[1][2],1.16,.8,.6]],ex:[[.2,.34,D.b[0][2]+.05],[-.2,.34,D.b[0][2]+.05]],...o});delete KIT[i].pc;delete KIT[i].g;gearing(KIT[i]);PLY[i]=o.ply||[[.42,.24],[.72,.4]];BGY[i]=[.84,.6]};
  add({sc:'mid',n:'Trishul V10',c:'Mid-engine supercar',t:'Low, wide and loud. The engine sits behind the seats and pulls hard to 340 km/h.',st:[94,93,95,70,46],P:205,D:.000245,mu:1.08,tr:.84,bk:1.12,nos:.95,snd:1.2,wh:.42,dirt:.42},[8700,1000,7,.05,.6,1.04,'v8',1.12])};
if(window.BIKE2){const i=KIT.length,""")
r("PLY[i]=[[.6,-1.0],[.72,.9]];BGY[i]=[.95,.7]}\n","PLY[i]=[[.6,-1.0],[.72,.9]];BGY[i]=[.95,.7]}\n",2)
import re as _re
_k=s.index("ENG['Toofan X1100']=");_e=s.index("BGY[i]=[.95,.7]}\n",_k)+len("BGY[i]=[.95,.7]}\n");s=s[:_e]+"window.__sc?.();\n"+s[_e:]
# each car its own recording
for _n,_f in [('Kestrel GT','gv8'),('Ridge RS','tsu'),('Bison V8','bv8'),('Monarch S','bi6'),('Yak 4x4','sz'),('Comet 68','ctv'),('Aurora One','tsp'),('Toofan X1100','exh')]:
  _m=_re.search(_re.escape("'"+_n+"'")+r"(?:\]=|:)\[[^\]]*?'(v8|v12|i6)'",s);assert _m,_n
  s=s[:_m.start(1)]+_f+s[_m.end(1):]
# hypercars reach the speeds of their class (km/h)
r("KIT.forEach(gearing);KIT0.forEach(gearing);","for(const [n,v] of [['Aurora One',420],['Zephyr X',385],['Kestrel GT',318],['Monarch S',305],['Varuna S6',290]])for(const L of [KIT,KIT0]){const k=L.find(q=>q.n===n);if(k)k.D=k.P/Math.pow(v/3.6,3)}\nKIT.forEach(gearing);KIT0.forEach(gearing);")
