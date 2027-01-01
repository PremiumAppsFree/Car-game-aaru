# detailed police vehicles, realistic people, a better arrest film
r("const makeCops=()=>{",open('policeX.js').read()+"\nconst makeCops=()=>{")
r("const vk=vehKind('indian-police-car');if(vk)for","const vk=PCX.kind(CC())||vehKind('indian-police-car');if(vk)for")
r("const c={pool,t:7,k:vk,g,tail,head,body:[p,rs],bl:[{visible:false},{visible:false}],li,gl,pol:true,idx:i,label:'Police car',on:false};COPS.push(c)","const c={pool,t:7,k:vk,g,tail,head,body:[p,rs],bl:[{visible:false},{visible:false}],li,gl,pol:true,idx:i,label:'Police car',on:false};PCX.wear(c,vk);COPS.push(c)")
r("const dressCops=()=>{const cc=CC();if(!window.VEH||!COPS.length)return;\n if(cc!=='in'&&VEH.liveries){","const dressCops=()=>{const cc=CC();if(!COPS.length)return;const px=PCX.kind(cc);if(!px&&!window.VEH)return;\n if(!px&&cc!=='in'&&VEH.liveries&&VEH['white-electric-car']){")
i=s.index(" const vk=vehKind(cc==='in'?'indian-police-car':'police-'+cc);if(!vk)return;");j=s.index("const chaseStart=()=>{",i)
s=s[:i]+" const vk=px||vehKind(cc==='in'?'indian-police-car':'police-'+cc);if(!vk)return;\n for(const c of COPS){if(c.k===vk||c.body.length<2||!c.li)continue;const on9=c.g.visible;clean(c);c.g.visible=on9;c.cc=cc;PCX.wear(c,vk)}};\n"+s[j:]
r("new T.Mesh(w.g,c.k.mat);o.position.set(0,w.y,w.z)","new T.Mesh(w.g,w.m||c.k.mat);o.position.set(0,w.y,w.z)")
r("w=(k.whl||[]).map(q=>[q.g,k.mat||mRest,0,[q.y,q.z]])","w=(k.whl||[]).map(q=>[q.g,q.m||k.mat||mRest,0,[q.y,q.z]])")
r("plates();dressCops();","dressCops();plates();")
r("c.pl=[];if(!c.body?.[0])return;","c.pl=[];if(!c.body?.[0]||c.k.pcx)return;")
r("'v-police':'v-foreign'","'s-off':opt.country==='bd'?'s-off':'s-sport'")
# sharp textures for everyone: only the two people who are needed, smaller pictures on small phones
i=s.index("let hdS=0;const hd=()=>{");j=s.index("const img=s=>new Promise(",i)
s=s[:i]+"""const hdW={};const need=b=>hdW[b]??=lib('hd-'+b+'.js').then(()=>{for(const k in made)if(k.split(':')[0]===b)sharp(k)}).catch(()=>{});
const hd=c=>{if(!c)return;need(c.o==='f'?'copf':'cop');need(c.d==='f'?'woman':'man')};
const fit=(im,w)=>im.width<=w?im:cv(w,Math.round(im.height*w/im.width),(g,a,b)=>{g.imageSmoothingQuality='high';g.drawImage(im,0,0,a,b)});
"""+s[j:]
r("if(hdS===2)sharp(k);return made[k]};","if(window.PEOPLE_HD?.[base])sharp(k);else need(base);return made[k]};")
r("const c=mk(lv?await recol(h.c,lv,d.tex[i]):await img(h.c),1),n=h.n&&mk(await img(h.n)),r2=h.r&&mk(await img(h.r)),head=/head/.test(d.mats[i]);","const lo9=MEM<3,c=mk(lv?await recol(h.c,lv,d.tex[i]):fit(await img(h.c),lo9?1024:2048),1),n=h.n&&mk(fit(await img(h.n),lo9?512:1024)),r2=h.r&&mk(fit(await img(h.r),lo9?256:512)),head=/head/.test(d.mats[i]);")
r("q.emissiveIntensity=.12;","q.emissiveIntensity=.03;q.envMapIntensity=.8;")
r("emissiveIntensity:.2,map:t,roughness:/head/","emissiveIntensity:.1,map:t,roughness:/head/")
r("if(opt.q>=1&&opt.arrest&&PPL)PPL.hd();","if(opt.arrest&&PPL)PPL.hd(castNow());")
r("if(c.o==='f')capFor(cop,cc)}","if(c.o==='f'&&!PPL.hat)capFor(cop,cc)}")
r("return {make,anims,hd,FACE}","return {make,anims,hd,FACE,hat:D.copf.mats.some(n=>/hat/.test(n))}")
r('"people-hd":1886','"hd-cop":727,"hd-copf":381,"hd-man":655,"hd-woman":895')
# the lids rest a little lower: no staring eyes
r("fb[i].position.x=lx[i]-k*FACE.lid+(M<0?-.08:.05)","fb[i].position.x=lx[i]-Math.min(FACE.lid,k*FACE.lid+(M<0?.26:.17))")
# the arrest film: doors open along their real seams, with trim on the inside
r("const carve=(root,sx,W2,H,spans,y0,y1,skip)=>{","const carve=(root,sx,W2,H,spans,y0,y1,skip,ex={})=>{")
r("V.fromBufferAttribute(pa,i).applyMatrix4(rel);v.push(V.x,V.y,V.z);return v};","V.fromBufferAttribute(pa,i).applyMatrix4(rel);v.push(V.x,V.y,V.z,ex.sl?V.z+V.y*ex.sl[0]:0);return v};")
r("[P+1,y1,-1],[P,sx*xm,sx]]){","[P+1,y1,-1],[P,sx*xm,sx],...(ex.sl&&k===ex.slk?[[P+3,ex.sl[1],-1]]:[])]){")
r("return {open:(k,a)=>{hinge[k].rotation.y=-sx*a*1.1},","""spans.forEach(([z0,z1],k)=>{/* door card, armrest, pull */const L=z1-z0,h=(y1-y0)*.5,w=(a,b,c,m,x,y,z)=>{const o=new T.Mesh(box(a,b,c),m);o.position.set(sx*x,y,z);o.castShadow=true;pv[k].add(o);add.push(o)};w(.035,h,L*.9,dark,-W2*.075,y0+h*.55,-L*.5);w(.075,.05,L*.5,seat,-W2*.075-.05,y0+h*.62,-L*.5);w(.02,.03,.16,mat({color:0x8d9498,roughness:.3,metalness:.8}),-W2*.075-.03,y0+h*.86,-L*.3)});
 return {open:(k,a)=>{hinge[k].rotation.y=-sx*a*1.13},""")
r("new T.Vector3(sx*W2*.1,y0+(y1-y0)*.55,z0-z1+.12)","new T.Vector3(sx*W2*(ex.hy?.13:.1),ex.hy||y0+(y1-y0)*.55,z0-z1+.14)")
i=s.index(" let body=null;car.g.traverse(");j=s.index(" cut={far,lift,",i)
s=s[:i]+""" const ck=car.k;let body=car.body[0];body.geometry.computeBoundingBox();const cb=body.geometry.boundingBox,CW=ck.pcx?ck.W/2:Math.max(cb.max.x,-cb.min.x),CH=cb.max.y,PS=ck.pcx?{hip:ck.hip,fl:ck.fl,z:ck.sz[1]+.1,zr:ck.sz[2]+.1}:{hip:.9,fl:.48,z:.5,zr:-.55};
 const solid=new Set([...car.body,...(car.mx||[]).filter(o=>!o.userData.mk)]);
 const theirs=ck.pcx?carve(car.g,sx,CW,CH,ck.doors,ck.dy[0],ck.dy[1],o=>!solid.has(o),{sl:ck.sl,slk:1,hy:ck.hy}):carve(car.g,sx,CW,CH,[[-1.0,-.06],[.06,.95]],CH*.24,CH*.84,o=>o!==body);
"""+s[j:]
r("cut={far,lift,","cut={PS,far,lift,")
r("const c=cut,{cx,cz,sx,px,pz,zs,W2,H,CW,cop,man,car,mine,theirs}=c","const c=cut,{cx,cz,sx,px,pz,zs,W2,H,CW,cop,man,car,mine,theirs,PS}=c")
r("cop0=[Y(CW*.5),pz+.5]","cop0=[Y(CW*.42),pz+PS.z]");r("seatR=[Y(CW*.5),pz-.55]","seatR=[Y(CW*.45),pz+PS.zr]")
r("inCar(v.x-px,v.z-pz,CW*.9)&&t<F?.48:0","inCar(v.x-px,v.z-pz,CW*.9)&&t<F?PS.fl:0")
r("sit(cop,1-smooth(O1+1,O1+1.9,t),.9,.08)","sit(cop,1-smooth(O1+1,O1+1.9,t),PS.hip,.08)")
r("sit(cop,u,.9,.08)","sit(cop,u,PS.hip,.08)")
r("sit(man,smooth(.45,1,u),.82,.1)","sit(man,smooth(.45,1,u),PS.hip-.06,.1)")
# closer cameras: the officer and the driver are seen getting out from behind the open door
r("else if(t<W1+(c.far?0:.4))look(lim(Y(4.4)),1.6,pz+3,Y(CW),.95,pz+.3,38);","else if(t<W1+.1){const u=smooth(O1,W1,t);look(lim(Y(CW+mix(2.5,2.15,u))),mix(1.5,1.42,u),pz-mix(2.3,2,u),Y(CW+.25),mix(1.08,1.15,u),pz+mix(.35,.2,u),52)}\n else if(t<W1+(c.far?0:.9)){const p=cop.g.position;look(lim(p.x+sx*1.7),1.5,p.z+2.9,p.x,1.1,p.z,40)}")
r("look(lim(p.x+sx*2.6),1.55,p.z+3,p.x,1.05,p.z,40)","look(lim(p.x+sx*1.7),1.5,p.z+2.9,p.x,1.05,p.z,42)")
r("else if(t<A)look(lim(X(W2+3)),1.75,cz+zs-3.6,X(W2+.35),.8,cz+zs-.1,38);","else if(t<A){const u=smooth(A0,UP,t);look(lim(X(W2+mix(2.35,2.1,u))),mix(1.5,1.55,u),cz+zs-mix(2.9,2.75,u),X(W2+.42),mix(.85,1.05,u),cz+zs-.15,mix(50,47,u))}")
r("look(lim(Y(CW+3.5)),1.6,pz-1.75,Y(CW*.75),1,pz-.75,38)","look(lim(Y(CW+2.7)),1.55,pz-2.6,Y(CW*.85),1.05,pz-.8,46)")
# the officer gets out like a person: legs first, hand on the door, then stands up
r("if(t<W1){const u=smooth(O1+.7,O1+1.9,t);at(cop,lerp2(cop0,pf,u));cop.g.rotation.y=sx*Math.PI/2*smooth(O1+.5,O1+1.1,t);cop.pose('idle',t);sit(cop,1-smooth(O1+1,O1+1.9,t),PS.hip,.08);reach(cop,sx>0?'L':'R',theirs.handle(1),smooth(O1+1.9,O1+2.1,t))}",
"if(t<W1){const u=smooth(O1+.75,O1+2.05,t),v=smooth(O1+.95,O1+1.75,t);at(cop,lerp2(cop0,pf,v));cop.g.rotation.y=sx*Math.PI/2*smooth(O1+.25,O1+.85,t);cop.pose('sit',t);cop.pose('cout',u*1.9,smooth(0,.35,u),1);cop.pose('idle',t,smooth(.72,1,u));sit(cop,1-smooth(.12,.9,u),PS.hip,.12);const bend=Math.sin(Math.PI*clamp(u*1.1,0,1));cop.aim('Bip01_Spine1','Bip01_Spine2',0,1,.55,bend*.75);reach(cop,sx>0?'L':'R',new T.Vector3(Y(CW+.36),car.k.dy?car.k.dy[1]*.82:1.25,pz+.72),smooth(O1+.5,O1+.8,t)*(1-smooth(O1+1.5,O1+1.85,t))*.9);reach(cop,sx>0?'L':'R',theirs.handle(1),smooth(O1+1.9,O1+2.1,t)*(1-smooth(W1-.02,W1+.1,t)))}")
r("look(lim(cxo),hb.y+.06,czo,hb.x,hb.y-.1,hb.z,onCop?30:32)}","{const near=onCop?t>A+4.9:t>A+10.9;look(lim(cxo),hb.y+.06,czo,hb.x-(near?dz/d*.0:0),hb.y-(near?.03:.1),hb.z,near?19:onCop?32:34)}}");r("dz/d*.45*sx,czo=","dz/d*.62*sx,czo=");r("dx/d*.45*sx;","dx/d*.62*sx;")
# the film keeps its own lens (the driving view used to widen it again)
r("cam.fov=por?Math.min(84,f*1.340):f;cam.updateProjectionMatrix();","if(!cut&&!(ch&&ch.film&&!run.busted&&!ck&&PPL))cam.fov=por?Math.min(84,f*1.340):f;cam.updateProjectionMatrix();")
r("'Bip01_Head'),hm=bone(man","'Bip01_Head'),hm=bone(man")
# an officer sits at the wheel of every police car (the same person who gets out of it)
r("const UPV=new T.Vector3(0,1,0);\nconst gaze=","""const copG={},seatCop=c=>{const k=c.k,cc=CC(),f=castNow().o==='f',key=(f?'copf':'cop')+(cc==='in'?'':':'+cc),id=key+k.pcx;const x=k.pcx==='off'?-.42:-.38,[zw,yw]=k.S.dash;
 const L=copG[id]??=(()=>{const p=PPL.make(key),t=new T.Vector3(),out=[];p.g.position.set(0,0,0);p.g.scale.setScalar(.95);p.g.rotation.set(0,0,0);if(p.g.parent)p.g.removeFromParent();if(f&&!PPL.hat)capFor(p,cc);p.pose('sit',0);p.aim('Bip01_Spine1','Bip01_Spine2',0,1,.02);seat(p,1,k.hip-(k.pcx==='off'?0:.07),()=>k.fl,.5);for(const n of ['L','R'])reach(p,n,new T.Vector3(n==='L'?.16:-.16,yw+.09,zw-.36-k.sz[1]+.08),1);p.g.updateMatrixWorld(true);
  p.g.traverse(s=>{if(!s.isSkinnedMesh||s.material.transparent)return;s.skeleton.update();const g=s.geometry.clone(),a=g.attributes.position;for(let i=0;i<a.count;i++){t.fromBufferAttribute(s.geometry.attributes.position,i);s.applyBoneTransform(i,t);t.applyMatrix4(s.matrixWorld);a.setXYZ(i,t.x,t.y,t.z)}g.deleteAttribute('skinIndex');g.deleteAttribute('skinWeight');g.computeVertexNormals();g.boundingSphere=g.boundingBox=null;out.push([g,s.material])});return out})();
 const D=new T.Group();for(const [g,m] of L)D.add(new T.Mesh(g,m));D.position.set(x,0,k.sz[1]-.08);D.userData.mk0=1;D.userData.hip=k.hip+.05;c.g.add(D);c.mx.push(D);c.drv=[D];c.g.userData.drv=D};
const UPV=new T.Vector3(0,1,0);
const gaze=""")
r("if(c.whk!==c.k)d1Wheels(c);","if(c.whk!==c.k)d1Wheels(c);if(c.pol&&c.k.pcx&&!c.drv&&PPL&&opt.q)seatCop(c);")
r("!o.userData.mk)]);\n","!o.userData.mk&&o.isMesh)]);\n")
r("cut={PS,far,lift,","for(const o of car.drv||[])o.visible=false;cut={PS,far,lift,")
r("const clean=c=>{","const clean=c=>{for(const o of c.drv||[])o.visible=true;")
# after a deadly blow the officer falls forward on the wheel
r("const slump=(root,pol,noFig)=>{","const slump=(root,pol,noFig)=>{const D9=root.userData.drv;if(D9&&D9.parent===root){const a=.5,y=D9.userData.hip,p0=D9.position.clone();D9.rotation.set(a,.1,-.1,'YXZ');D9.position.y=p0.y+y*(1-Math.cos(a));D9.position.z=p0.z-y*Math.sin(a);note(root,()=>{D9.rotation.set(0,0,0);D9.position.copy(p0)});return}")
r("cop.g.visible=t>O1+.2&&t<H1+2.1;","cop.g.visible=t>O1+.2&&t<H1+2.1;for(const o of car.drv||[])o.visible=t<=O1+.2||t>=H1+2.1;")
