# motorcycle with rider (CC0 bike, Rocketbox rider)
bk_js=r'''
const BKGS={};const bkArr=(s,C)=>{const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));return new C(u.buffer)};
const bkGeo=(d,dy,dz)=>{const g=new T.BufferGeometry(),p=Float32Array.from(bkArr(d.p,Int16Array),v=>v/8000);if(dy||dz)for(let i=0;i<p.length;i+=3){p[i+1]-=dy;p[i+2]-=dz}g.setAttribute('position',new T.BufferAttribute(p,3));
 g.setAttribute('normal',new T.BufferAttribute(bkArr(d.n,Int8Array),3,true));if(d.c)g.setAttribute('color',new T.BufferAttribute(Float32Array.from(bkArr(d.c,Uint8Array),v=>Math.pow(v/255,2.2)),3));
 g.setAttribute('uv',new T.BufferAttribute(d.u?Float32Array.from(bkArr(d.u,Int16Array),v=>v/16000):new Float32Array(p.length/3*2),2));g.setIndex(new T.BufferAttribute(bkArr(d.i,d.big?Uint32Array:Uint16Array),1));return g};
// the rider is alive. Five real poses are mixed: cruising, tucked down at speed, upright with a foot on the ground, and hanging off to either side with the knee out
const lively=(g,d)=>{g.morphAttributes.position=d.map(s=>new T.BufferAttribute(Float32Array.from(bkArr(s,Int16Array),v=>v/8000),3));g.morphTargetsRelative=true;return g};
const PKEY=['tuck','stop','p','n'],rideAnim=(m,c,e)=>{const [b,...h]=m.pil,v=Math.abs(c.v),S=clamp(v/62,0,1),L=clamp(m.roll/.55,-1,1),slow=1-clamp((v-1.5)/4,0,1),W=m.pw,k=(i,t,r)=>W[i]=mix(W[i],t,1-Math.exp(-r*e));
 const hang=Math.pow(Math.abs(L),.8)*clamp(v/9,0,1);k(2,L<0?hang:0,6);k(3,L>0?hang:0,6);k(1,Math.max(slow,c.brk?.55*clamp(v/30,0,1)*0+(.0):0),3.5);k(0,clamp((S*1.05+(c.boost?.35:0)-(c.brk?.7:0)),0,1)*(1-hang*.55)*(1-W[1]),4);
 for(let i=0;i<4;i++)b.morphTargetInfluences[i]=W[i];const B=m.hp.base,P=[0,0,0,0,0,0].map((_,a)=>B[a]+PKEY.reduce((s,n,i)=>s+W[i]*(m.hp[n][a]-B[a]),0));
 // breathing at rest, wind and engine shake at speed, and a glance around now and then
 const j=Math.sin(clock*43)*.0014*S+Math.sin(clock*1.7)*.0025,look=Math.sin(clock*.37)*Math.sin(clock*.23)*(.12+.4*W[1]);for(const q of h){q.position.set(P[0],P[1]+j,P[2]);q.rotation.set(P[3]+Math.sin(clock*1.1)*.012,P[4]+look,-m.roll*.55*clamp(v/9,0,1))}};
const makeBike=(ki,col)=>{const k=KIT[ki],D=k.bike2?window.BIKE2:window.BIKE,BKG=BKGS[k.n]??={},RD=window.RIDER,g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';const sx=+opt.driver===2?'f':'m',r=RD[k.bike2?'race':'sport'][sx];
 const G=BKG.b??={...Object.fromEntries(['paint','metal','matte','glass','head','tail'].map(n=>[n,bkGeo(D.bike[n])])),fw:bkGeo(D.bike.fw,D.ft[0],D.ft[1]),rw:bkGeo(D.bike.rw,D.rt[0],D.rt[1])};
 const Q=BKG[sx]??=(()=>{const tx=src=>{const im=new Image(),t=new T.Texture(im);im.onload=()=>t.needsUpdate=true;im.src=src;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t},ht=tx(RD.htex);ht.flipY=false;const H=RD.helmet;return {body:lively(bkGeo(r.body),r.body.d),helmet:bkGeo(H.shell),visor:bkGeo(H.visor),trim:bkGeo(H.trim),hm:mat({map:ht,roughness:.16,metalness:.1,envMapIntensity:1.4}),mat:mat({map:tx(RD.suit[sx]),roughness:.44,envMapIntensity:.9,side:T.DoubleSide})}})();
 const MT=BKG.mt??={metal:mat({vertexColors:true,roughness:.28,metalness:.85,envMapIntensity:1.3,side:T.DoubleSide}),matte:mat({vertexColors:true,roughness:.62,metalness:.15,side:T.DoubleSide}),wheel:mat({vertexColors:true,roughness:.5,metalness:.35,side:T.DoubleSide}),glass:mat({color:0xdfe9ee,roughness:.05,metalness:.2,transparent:true,opacity:.28,side:T.DoubleSide}),visor:mat({color:0x0b0f14,roughness:.04,metalness:.9,envMapIntensity:1.5}),trim:mat({color:0x15171a,roughness:.55,side:T.DoubleSide})};
 const paint=paintMat(k.bike2?0x07090a:col);paint.side=T.DoubleSide;const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute([],3));
 const pil=[],M=(ge,m,sh=1)=>{const q=new T.Mesh(ge||E,m);if(!ge)q.frustumCulled=false;q.castShadow=!!sh&&!!ge;b.add(q);return q};
 const body=M(G.paint.clone(),paint);body.userData.keep=1;const cab=M(G.glass.clone(),k.bike2?MT.smoke??=mat({color:0x14181b,roughness:.06,metalness:.3,transparent:true,opacity:.62,side:T.DoubleSide}):MT.glass,0);cab.renderOrder=2;M(G.metal.clone(),MT.metal);M(G.matte.clone(),MT.matte);
 M(G.head.clone(),mat({color:0xe8eef2,roughness:.08,emissive:0xfff3da,emissiveIntensity:.9,side:T.DoubleSide}),0);const tail=mat({color:0x8a120c,roughness:.2,emissive:0xff1606,emissiveIntensity:.6,side:T.DoubleSide});M(G.tail.clone(),tail,0);
 for(const [ge,m] of [[Q.body,Q.mat],[Q.helmet,Q.hm],[Q.visor,MT.visor],[Q.trim,MT.matte]]){const q=M(ge.clone(),m);q.userData.pilot=1;pil.push(q);if(ge!==Q.body){q.rotation.order='YXZ';q.position.fromArray(r.h.base);q.rotation.set(r.h.base[3],0,0)}}
 const ext=b.children.slice();const hood=new T.Mesh(E,paint);hood.visible=false;b.add(hood);if(!k.g){k.g={};flames(k,k.g)}const fl=new T.Mesh(k.g.flame,mFlame);fl.position.z=k.g.fz;fl.visible=false;fl.renderOrder=4;b.add(fl);
 const wh=[];for(const [ge,c,fr] of [[G.rw,D.rt,false],[G.fw,D.ft,true]]){const h=new T.Group(),w=new T.Mesh(ge,MT.wheel);w.castShadow=true;h.position.set(0,c[0],c[1]);h.userData.dy=c[0]-k.WR-.012;h.userData.r=c[2];h.add(w);b.add(h);wh.push([h,w,fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(.75,2.5),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,0);bl.renderOrder=1;g.add(bl);g.add(b);scene.add(g);
 return {pil,hp:r.h,pw:[0,1,0,0],ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
'''
# build it where the other vehicle kits are made
r("const makeCar=(ki,col,no,lo)=>{const m=dress(KIT[ki].pv?","const makeCar=(ki,col,no,lo)=>{if(KIT[ki].bike)return makeBike(ki,col);const m=dress(KIT[ki].pv?")
r("const vTop=k=>{",bk_js+"const vTop=k=>{")
r("extra('VEH','vehicles.js')","extra('BIKE','bike-model.js'),extra('BIKE2','bike2-model.js'),extra('RIDER','riders.js'),extra('PHT','photo-tex.js'),extra('TR2','trees2.js'),extra('VEH','vehicles.js')")
# added after the other vehicles so their numbers stay the same
r("PV.forEach(k=>{if(window.VEH?.[k.pv]){ENG[k.n]=k.eng;KIT.push(k)}});","PV.forEach(k=>{if(window.VEH?.[k.pv]){ENG[k.n]=k.eng;KIT.push(k)}});\n"+r'''if(window.BIKE){const i=KIT.length;ENG['Falak R4']=[12500,1400,6,.07,.35,1.05,'i6',1.42];
 KIT.push({bike:1,cat:3,n:'Falak R4',c:'Sport motorcycle',t:'Two wheels and a rider. Very quick off the line, leans hard into bends and lifts its front wheel.',st:[94,96,84,66,96],P:160,D:.00058,mu:1.0,tr:.66,bk:.95,nos:1,snd:1.45,wh:.8,mass:.28,cd:-2.6,cy:-.55,gs:.62,AX:[BIKE.rt[1],BIKE.ft[1]],WR:BIKE.ft[0],WRr:BIKE.rt[0],TR:.02,bc:[1.12,.95],xl:-1.1,xw:-.65,seat:[0,1.2,BIKE.seat[2]],W:.8,BT:[[-1.04,.22,.3,.6,.85,.7],[1.04,.22,.3,.6,.85,.7]],ex:[[.12,.45,-.95]],hn:[['h7',1.1,1]]});
 gearing(KIT[i]);PLY[i]=[[.6,-1.0],[.72,.9]];BGY[i]=[.95,.7]}
if(window.BIKE2){const i=KIT.length,B=window.BIKE2;ENG['Toofan X1100']=[14500,1500,6,.06,.3,1.2,'i6',1.55];
 KIT.push({bike:1,bike2:1,cat:3,n:'Toofan X1100',c:'Hyperbike 1100 cc',t:'Our fastest machine. A full racing body with wings, built for 400 km/h.',st:[100,100,90,78,100],P:420,D:.00029,mu:1.12,tr:.66,bk:1.05,nos:1,snd:1.6,wh:.8,mass:.3,cd:-2.6,cy:-.55,gs:.62,AX:[B.rt[1],B.ft[1]],WR:B.ft[0],WRr:B.rt[0],TR:.02,bc:[1.12,.95],xl:-1.1,xw:-.65,seat:[0,1.12,B.seat[2]],W:.8,BT:[[-1.04,.22,.3,.6,.85,.7],[1.04,.22,.3,.6,.85,.7]],ex:[[.14,.75,-.9]],hn:[['h7',1.1,1]]});
 gearing(KIT[i]);PLY[i]=[[.6,-1.0],[.72,.9]];BGY[i]=[.95,.7]}
''')
# its own shelf in the garage
r('<button type="button" data-c="2">Heavy</button>','<button type="button" data-c="2">Heavy</button><button type="button" data-c="3">Bikes</button>')
# leans into the bend like a real two-wheeler
r("m.rv+=((-c.ay*.0062*(m.k.rl||1)-m.roll)*150-m.rv*14)*e","m.k.bike&&rideAnim(m,c,e);m.rv+=m.k.bike?((clamp(Math.atan(c.ay/9.81),-.7,.7)-m.roll)*60-m.rv*13)*e:((-c.ay*.0062*(m.k.rl||1)-m.roll)*150-m.rv*14)*e")
r("for(const [h,,f] of m.wh)if(f){","for(const [h,,f] of m.wh)if(f&&!m.k.bike){")
r("a.rotation.y=f?-c.steer*","a.rotation.y=f&&!m.k.bike?-c.steer*")
r("h.rotation.y=f?.32:0","h.rotation.y=f&&!m.k.bike?.32:0")
# rider's eyes: no car cockpit around a motorcycle
r("for(const o of m.ext)o.visible=!ck&&!o.userData.gone;m.hood.visible=ck;cock.visible=ck;document.body.dataset.cock=ck?1:0","const tw=!!m.k.bike;for(const o of m.ext)o.visible=!!((!ck||tw&&!o.userData.pilot)&&!o.userData.gone);m.hood.visible=ck&&!tw;cock.visible=ck&&!tw;document.body.dataset.cock=ck&&!tw?1:0")
r("sit=(c,por,dt)=>{const k=c.m.k;","sit=(c,por,dt)=>{const k=c.m.k;if(k.bike){c.m.g.updateMatrixWorld(true);cam.position.set(0,1.46,-.12);c.m.b.localToWorld(cam.position);c.m.b.getWorldQuaternion(q0);cam.quaternion.copy(q0).multiply(flip).multiply(new T.Quaternion().setFromEuler(eul.set(por?-.24:-.17,0,0)));shake=Math.max(c.boost&&!still?.14:0,shake-dt*2.4,still?0:hit);hit=0;cam.position.y+=Math.sin(clock*83)*(shake*shake*.05+(still?0:clamp(c.v/90,0,1)*.0015));tick++;return}")
r("if(m.k.real||m.k.pc!=null||m.k.pv){","if(m.k.real||m.k.pc!=null||m.k.pv||m.k.bike){")
# a motorcycle does not crumple like a car body, and has no doors or bumpers to lose
r("const rig=c=>{const m=c.m,k=m.k,e=m.ext;return {mesh:[...e.slice(0,4),e[6],e[7],e[8],m.hood],","const rig=c=>{const m=c.m,k=m.k,e=m.ext;return {bike:k.bike,mesh:k.bike?[]:[...e.slice(0,4),e[6],e[7],e[8],m.hood],")
r("if(/bumper|Boot|Bonnet|door/.test(name))fling(","if(!o.bike&&/bumper|Boot|Bonnet|door/.test(name))fling(")
# arrest: a motorcycle has no door to open and no floor or roof; the rider starts on the seat
r("const mine=PK.bar?{","const mine=PK.bar||PK.bike?{")
r("cut={far,lift,open:!!PK.bar,","cut={far,lift,open:!!PK.bar||!!PK.bike,")
r("man0=[X(W2*.5),cz+zs]","man0=[X(me.m.k.bike?.03:W2*.5),cz+zs]")
r("inCar(v.x-cx,v.z-(cz+zs),W2*.92)?.16:","!me.m.k.bike&&inCar(v.x-cx,v.z-(cz+zs),W2*.92)?.16:")
r("const headRoom=(c,p)=>{const h=bone(p,'Bip01_Head');","const headRoom=(c,p)=>{if(me.m.k.bike&&p===c.man&&Math.abs(p.g.position.x-c.cx)<1)return -1;const h=bone(p,'Bip01_Head');")
# workshop: a motorcycle takes body colour, but not car wheels, spoilers or zone paint
r("if(d.body&&m.paint&&!basic(k))m.paint.color.set(d.body);","if(d.body&&m.paint&&!basic(k))m.paint.color.set(d.body);if(k.bike){lamps(m,k,d);return m}")

# a "Light" button on the driving screen: steps through the under-vehicle lamp colours
r('<div class="pad" id="bW" role="button">Wheelie</div>','<div class="pad" id="bW" role="button">Wheelie</div>\n  <div class="pad" id="bUg" role="button">Light</div>')
r("'bH','bW','bHn',","'bH','bW','bUg','bHn',")
r("bH:'Handbrake',","bH:'Handbrake',bUg:'Under lights button',")
r("#bW{--s:calc(var(--u)*68);right:calc(var(--u)*206);bottom:calc(var(--u)*64)}","#bUg{--s:calc(var(--u)*54);left:calc(var(--u)*14);top:calc(var(--sat,0px) + var(--u)*132)}@media(orientation:portrait){#bUg{top:calc(var(--sat,0px) + var(--u)*236)}}#rv{inset:calc(var(--u)*99 + (var(--u) - 1px)*110) 0 auto!important}#bW{--s:calc(var(--u)*68);right:calc(var(--u)*206);bottom:calc(var(--u)*64)}")
r("window.game={","setInterval(()=>{const m=me.m;if(m&&!m.lampT&&m.ext){m.lampT=1;WS.lampSet(m,opt.car)}if(KIT[opt.car]?.bike&&!opt.bkc){opt.bkc=1;if(opt.hcam===0)opt.hcam=1;if(opt.cam===2)opt.cam=0;save()}},400);\n$('bUg').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(document.body.dataset.hudedit)return;const n=WS.lampNext(me.m,opt.car);if(HW.on){if(opt.hcam===0)opt.hcam=1}else if(opt.cam===2)opt.cam=0;$('bUg').textContent=n==='Off'?'Light':n});\nwindow.game={")

# birds with a round body, broad feathered wings and real plumage colours, flying closer
r("const BIRDS=(()=>{const n=27,g=new T.BufferGeometry(),P=[];","const BIRDS=(()=>{const n=27,g=new T.BufferGeometry(),P=[],CO=[];const RG=[[.58,.012,.004],[.5,.05,.03],[.4,.085,.05],[.25,.12,.03],[.02,.13,.02],[-.22,.09,.02],[-.42,.04,.03]],pt=(i,a)=>{const [z,rd,y]=RG[i];return [Math.cos(a)*rd,y+Math.sin(a)*rd*.9,z]};for(let i=0;i<6;i++)for(let k=0;k<8;k++){const a=k*Math.PI/4,e=a+Math.PI/4,A=pt(i,a),B=pt(i,e),C=pt(i+1,e),D=pt(i+1,a);P.push(...A,...B,...C,...A,...C,...D);const c=i<1?[.85,.5,.12]:Math.sin(a+.4)<0?[.72,.7,.67]:[.30,.27,.25];for(let q=0;q<6;q++)CO.push(...c)}const WN=[[.1,.26,-.16],[.5,.33,-.2],[.95,.22,-.2],[1.35,.04,-.24],[1.62,-.2,-.32]];for(const s of [1,-1])for(let i=0;i<4;i++){const [x,f,b]=WN[i],[X,F,B]=WN[i+1];P.push(s*x,.03,f,s*X,.03,F,s*X,.03,B, s*x,.03,f,s*X,.03,B,s*x,.03,b);const c=i>2?[.05,.05,.05]:i>1?[.16,.14,.13]:[.33,.29,.26];for(let q=0;q<6;q++){const e=q===2||q>3?.6:1;CO.push(c[0]*e,c[1]*e,c[2]*e)}}for(const s of [1,-1]){P.push(0,.03,-.34,s*.16,.03,-.72,0,.03,-.66);CO.push(.3,.27,.25,.1,.09,.09,.1,.09,.09)}")
r(" for(const s of [1,-1])P.push(0,0,.34, s*.85,0,0, 0,0,-.12,  s*.85,0,0, s*1.5,0,-.34, 0,0,-.12);\n P.push(0,.02,.5, .09,0,-.1, -.09,0,-.1, 0,0,-.1, .14,0,-.5, -.14,0,-.5);g.setAttribute('position',new T.Float32BufferAttribute(P,3));"," g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(CO,3));")
r("m=new T.MeshBasicMaterial({color:0x1d2126,side:T.DoubleSide});","m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});")
r("R0=150+f*55,row","R0=62+f*48,row")
r("y=22+f*9+Math.sin(","y=15+f*10+Math.sin(")

# never let the picture get soft: the automatic saver may only trim a little, then it lowers effects instead
r("if(FX.s>.56){this.cap=Math.max(.55,FX.s-.03);FX.s=Math.max(.55,FX.s*.9)}","if(FX.s>.8){this.cap=Math.max(.8,FX.s-.03);FX.s=Math.max(.8,FX.s*.93)}")
r("this.down=1;opt.q=1;marks();quality();FX.s=.75;","this.down=1;opt.q=1;marks();quality();FX.s=.9;")
r("else if(pr>.75){pr=Math.max(.75,pr*.88)","else if(pr>1){pr=Math.max(1,pr*.9)")

r("y=1.250+(gs-1)*1.6;","y=1.250+(gs-1)*(gs<1?.6:1.6);")
r(":.5+(gs-1)*1.6,0)",":.5+(gs-1)*(gs<1?-.5:1.6),0)")
