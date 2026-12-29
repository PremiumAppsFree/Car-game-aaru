# motorcycle with rider (CC0 bike, Rocketbox rider)
bk_js=r'''
const BKG={};const bkArr=(s,C)=>{const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));return new C(u.buffer)};
const bkGeo=(d,dy,dz)=>{const g=new T.BufferGeometry(),p=Float32Array.from(bkArr(d.p,Int16Array),v=>v/8000);if(dy||dz)for(let i=0;i<p.length;i+=3){p[i+1]-=dy;p[i+2]-=dz}g.setAttribute('position',new T.BufferAttribute(p,3));
 g.setAttribute('normal',new T.BufferAttribute(bkArr(d.n,Int8Array),3,true));if(d.c)g.setAttribute('color',new T.BufferAttribute(Float32Array.from(bkArr(d.c,Uint8Array),v=>Math.pow(v/255,2.2)),3));
 g.setAttribute('uv',new T.BufferAttribute(d.u?Float32Array.from(bkArr(d.u,Int16Array),v=>v/16000):new Float32Array(p.length/3*2),2));g.setIndex(new T.BufferAttribute(bkArr(d.i,d.big?Uint32Array:Uint16Array),1));return g};
const makeBike=(ki,col)=>{const k=KIT[ki],D=window.BIKE,g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';const sx=+opt.driver===2?'f':'m',r=D.rider[sx];
 const G=BKG.b??={...Object.fromEntries(['paint','metal','matte','glass','head','tail'].map(n=>[n,bkGeo(D.bike[n])])),fw:bkGeo(D.bike.fw,D.ft[0],D.ft[1]),rw:bkGeo(D.bike.rw,D.rt[0],D.rt[1])};
 const Q=BKG[sx]??=(()=>{const img=new Image(),t=new T.Texture(img);img.onload=()=>t.needsUpdate=true;img.src=r.tex;t.flipY=true;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return {body:bkGeo(r.body),helmet:bkGeo(r.helmet),visor:bkGeo(r.visor),trim:bkGeo(r.trim),mat:mat({map:t,roughness:.78,side:T.DoubleSide})}})();
 const MT=BKG.mt??={metal:mat({vertexColors:true,roughness:.28,metalness:.85,envMapIntensity:1.3,side:T.DoubleSide}),matte:mat({vertexColors:true,roughness:.62,metalness:.15,side:T.DoubleSide}),wheel:mat({vertexColors:true,roughness:.5,metalness:.35,side:T.DoubleSide}),glass:mat({color:0xdfe9ee,roughness:.05,metalness:.2,transparent:true,opacity:.28,side:T.DoubleSide}),visor:mat({color:0x0b0f14,roughness:.04,metalness:.9,envMapIntensity:1.5}),trim:mat({color:0x15171a,roughness:.55,side:T.DoubleSide})};
 const paint=paintMat(col);paint.side=T.DoubleSide;const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute([],3));
 const M=(ge,m,sh=1)=>{const q=new T.Mesh(ge||E,m);if(!ge)q.frustumCulled=false;q.castShadow=!!sh&&!!ge;b.add(q);return q};
 const body=M(G.paint.clone(),paint);body.userData.keep=1;const cab=M(G.glass.clone(),MT.glass,0);cab.renderOrder=2;M(G.metal.clone(),MT.metal);M(G.matte.clone(),MT.matte);
 M(G.head.clone(),mat({color:0xe8eef2,roughness:.08,emissive:0xfff3da,emissiveIntensity:.9,side:T.DoubleSide}),0);const tail=mat({color:0x8a120c,roughness:.2,emissive:0xff1606,emissiveIntensity:.6,side:T.DoubleSide});M(G.tail.clone(),tail,0);
 for(const [ge,m] of [[Q.body,Q.mat],[Q.helmet,paint],[Q.visor,MT.visor],[Q.trim,MT.trim]]){const q=M(ge.clone(),m);q.userData.pilot=1}
 const ext=b.children.slice();const hood=new T.Mesh(E,paint);hood.visible=false;b.add(hood);if(!k.g){k.g={};flames(k,k.g)}const fl=new T.Mesh(k.g.flame,mFlame);fl.position.z=k.g.fz;fl.visible=false;fl.renderOrder=4;b.add(fl);
 const wh=[];for(const [ge,c,fr] of [[G.rw,D.rt,false],[G.fw,D.ft,true]]){const h=new T.Group(),w=new T.Mesh(ge,MT.wheel);w.castShadow=true;h.position.set(0,c[0],c[1]);h.userData.dy=c[0]-k.WR-.012;h.userData.r=c[2];h.add(w);b.add(h);wh.push([h,w,fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(.75,2.5),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,0);bl.renderOrder=1;g.add(bl);g.add(b);scene.add(g);
 return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
'''
# build it where the other vehicle kits are made
r("const makeCar=(ki,col,no,lo)=>{const m=dress(KIT[ki].pv?","const makeCar=(ki,col,no,lo)=>{if(KIT[ki].bike)return makeBike(ki,col);const m=dress(KIT[ki].pv?")
r("const vTop=k=>{",bk_js+"const vTop=k=>{")
r("extra('VEH','vehicles.js')","extra('BIKE','bike-model.js'),extra('VEH','vehicles.js')")
# added after the other vehicles so their numbers stay the same
r("PV.forEach(k=>{if(window.VEH?.[k.pv]){ENG[k.n]=k.eng;KIT.push(k)}});","PV.forEach(k=>{if(window.VEH?.[k.pv]){ENG[k.n]=k.eng;KIT.push(k)}});\n"+r'''if(window.BIKE){const i=KIT.length;ENG['Falak R4']=[12500,1400,6,.07,.35,1.05,'i6',1.42];
 KIT.push({bike:1,cat:3,n:'Falak R4',c:'Sport motorcycle',t:'Two wheels and a rider. Very quick off the line, leans hard into bends and lifts its front wheel.',st:[94,96,84,66,96],P:160,D:.00058,mu:1.0,tr:.66,bk:.95,nos:1,snd:1.45,wh:.8,mass:.28,AX:[BIKE.rt[1],BIKE.ft[1]],WR:BIKE.ft[0],WRr:BIKE.rt[0],TR:.02,bc:[1.12,.95],xl:-1.1,xw:-.65,seat:[0,1.2,BIKE.seat[2]],W:.8,BT:[[-1.04,.22,.3,.6,.85,.7],[1.04,.22,.3,.6,.85,.7]],ex:[[.12,.45,-.95]],hn:[['h7',1.1,1]]});
 gearing(KIT[i]);PLY[i]=[[.6,-1.0],[.72,.9]];BGY[i]=[.95,.7]}
''')
# its own shelf in the garage
r('<button type="button" data-c="2">Heavy</button>','<button type="button" data-c="2">Heavy</button><button type="button" data-c="3">Bikes</button>')
# leans into the bend like a real two-wheeler
r("m.rv+=((-c.ay*.0062*(m.k.rl||1)-m.roll)*150-m.rv*14)*e","m.rv+=m.k.bike?((clamp(Math.atan(c.ay/9.81),-.7,.7)-m.roll)*60-m.rv*13)*e:((-c.ay*.0062*(m.k.rl||1)-m.roll)*150-m.rv*14)*e")
r("for(const [h,,f] of m.wh)if(f){","for(const [h,,f] of m.wh)if(f&&!m.k.bike){")
r("a.rotation.y=f?-c.steer*","a.rotation.y=f&&!m.k.bike?-c.steer*")
r("h.rotation.y=f?.32:0","h.rotation.y=f&&!m.k.bike?.32:0")
# rider's eyes: no car cockpit around a motorcycle
r("for(const o of m.ext)o.visible=!ck&&!o.userData.gone;m.hood.visible=ck;cock.visible=ck;document.body.dataset.cock=ck?1:0","const tw=m.k.bike;for(const o of m.ext)o.visible=(!ck||tw&&!o.userData.pilot)&&!o.userData.gone;m.hood.visible=ck&&!tw;cock.visible=ck&&!tw;document.body.dataset.cock=ck&&!tw?1:0")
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
r("if(d.body&&m.paint&&!basic(k))m.paint.color.set(d.body);","if(d.body&&m.paint&&!basic(k))m.paint.color.set(d.body);if(k.bike)return m;")
