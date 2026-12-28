/* ---------- the arrest: the police car pulls up, the officer walks over, cuffs you and takes you away ---------- */
let cut=null;const Q=new T.Quaternion(),ZA=new T.Vector3(0,0,1);
const cuffGeo=new T.TorusGeometry(4.3,.75,8,20),cuffMat=mat({color:0xc9d0d6,metalness:.95,roughness:.22});
const smooth=(a,b,t)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};
// the seated driver leaves the car once the person on the road appears
// ---------- who is on duty: country, and a man or a woman for each role ----------
const CC=()=>['in','us','uk','ae'].includes(opt.country)?opt.country:'in',VCC=()=>CC()==='ae'?'us':CC();
let CAST=null;const gender=v=>v===1?'m':v===2?'f':Math.random()<.5?'m':'f';
const castNow=()=>CAST??={o:gender(+opt.officer),d:gender(+opt.driver)};
const voiceKeys=text=>{const fixed={'Police! Stop the engine.':'stop_engine','Step out of the car.':'step_out','Keep your hands where I can see them.':'hands','Turn around. You are under arrest.':'turn','Walk to the police car.':'walk','Watch your head. Get in.':'head','We are going to the station.':'station','Police! Pull over!':'pull','Stop your car now, or we will shoot your tyres!':'shoot','You were running from the police.':'ran','That is why you are under arrest.':'why','You attacked a police vehicle. That is a serious offence.':'attack','That is over speeding and dangerous driving.':'speeding','That is careless and dangerous driving.':'careless'};if(fixed[text])return [fixed[text]];if(/^I am (really )?sorry/.test(text))return ['sorry_'+castNow().o];const m=text.match(/^You hit an? (.+) at (\d+) kilometres/);return m?['hit_'+m[1].replace(/ /g,'_'),'spd'+Math.max(20,Math.min(200,Math.round(m[2]/10)*10))]:null};
// subtitles stay in English; the voices speak the language of the country
const speak=(who,text)=>{if(!opt.snd)return;RSND.voice(VCC());const k=voiceKeys(text),c=castNow(),g=who?c.d:c.o;if(k&&RSND.say(k.map(x=>g+'_'+x)))return;if(CC()==='in'||!window.speechSynthesis)return;try{const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.pitch=g==='f'?1.2:.8;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
const hush=()=>{RSND.hush();try{window.speechSynthesis?.cancel()}catch(e){}};
const charge=()=>{const c=run.caught;if(!c)return ['You were running from the police.','That is why you are under arrest.'];const n=c.label.toLowerCase(),a=/^[aeiou]/.test(n)?'an ':'a ';return [`You hit ${a}${n} at ${c.kmh} kilometres an hour.`,c.police?'You attacked a police vehicle. That is a serious offence.':c.kmh>90?'That is over speeding and dangerous driving.':'That is careless and dangerous driving.']};
// cut doors out of any car (player or police) so that they can swing open
const carve=(root,sx,W2,H,spans,y0,y1,skip)=>{root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),V=new T.Vector3(),undo=[],add=[],hinge=[],xm=W2*.55;
 const pv=spans.map(([z0,z1])=>{const g=new T.Group();g.position.set(sx*W2*.9,0,z1);root.add(g);add.push(g);hinge.push(g);return g});
 const meshes=[];root.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.visible&&!skip?.(o))meshes.push(o)});
 for(const m of meshes){const geo=m.geometry,rel=inv.clone().multiply(m.matrixWorld);if(!geo.boundingBox)geo.computeBoundingBox();const bb=geo.boundingBox.clone().applyMatrix4(rel);
  if((sx>0?bb.max.x<xm:bb.min.x>-xm)||bb.max.y<y0||bb.min.y>y1||!spans.some(([z0,z1])=>bb.max.z>z0&&bb.min.z<z1))continue;
  const names=Object.keys(geo.attributes),sizes=names.map(n=>geo.attributes[n].itemSize),off={};let P=0;names.forEach((n,i)=>{off[n]=P;P+=sizes[i]});const pa=geo.attributes.position,ix=geo.index?.array,N=ix?ix.length:pa.count;
  const vert=i=>{const v=[];names.forEach((n,k)=>{const a=geo.attributes[n];for(let j=0;j<sizes[k];j++)v.push(a.getComponent(i,j))});V.fromBufferAttribute(pa,i).applyMatrix4(rel);v.push(V.x,V.y,V.z);return v};
  const many=Array.isArray(m.material),grp=many&&geo.groups.length?geo.groups:[{start:0,count:N,materialIndex:0}],parts=[];let out;const emit=(to,poly)=>{for(let i=1;i+1<poly.length;i++)out[to].push(poly[0],poly[i],poly[i+1])};
  const split=(poly,o,v,sign)=>{const inn=[],ex=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],da=(a[o]-v)*sign,db=(b[o]-v)*sign;(da>=0?inn:ex).push(a);if((da>=0)!==(db>=0)){const u=da/(da-db),q=a.map((n,j)=>n+(b[j]-n)*u);inn.push(q);ex.push(q)}}return [inn,ex]};
  for(const G_ of grp){out=[[],...spans.map(()=>[])];parts.push([G_.materialIndex,out]);
  for(let i=G_.start;i<Math.min(N,G_.start+G_.count);i+=3){const t=[0,1,2].map(j=>vert(ix?ix[i+j]:i+j));let rest=[t];
   if(t.some(v=>v[P]*sx>xm))spans.forEach(([z0,z1],k)=>{const todo=rest;rest=[];for(let poly of todo){for(const [o,v,sg] of [[P+2,z0,1],[P+2,z1,-1],[P+1,y0,1],[P+1,y1,-1],[P,sx*xm,sx]]){const [inn,ex]=split(poly,o,v,sg);if(ex.length>2)rest.push(ex);poly=inn;if(poly.length<3)break}if(poly.length>2)emit(k+1,poly)}});
   for(const q of rest)emit(0,q)}}
  if(!parts.some(([,o])=>o.slice(1).some(l=>l.length)))continue;
  const sub=j=>{const list=[],g=new T.BufferGeometry();for(const [mi,o] of parts){if(many&&o[j].length)g.addGroup(list.length,o[j].length,mi);for(const v of o[j])list.push(v)}names.forEach((n,k)=>{const a=new Float32Array(list.length*sizes[k]);list.forEach((v,i)=>{for(let j=0;j<sizes[k];j++)a[i*sizes[k]+j]=v[off[n]+j]});g.setAttribute(n,new T.BufferAttribute(a,sizes[k]))});return g};
  undo.push([m,geo]);m.geometry=sub(0);
  spans.forEach((q,k)=>{if(!parts.some(([,o])=>o[k+1].length))return;const d=new T.Mesh(sub(k+1),m.material);d.castShadow=true;d.matrixAutoUpdate=false;d.matrix.makeTranslation(-pv[k].position.x,0,-pv[k].position.z).multiply(rel);pv[k].add(d);add.push(d)})}
 const dark=mat({color:0x0b0d10,roughness:.9}),seat=mat({color:0x23272d,roughness:.8}),put=(w,h,l,m,x,y,z)=>{const o=new T.Mesh(box(w,h,l),m);o.position.set(x,y,z);root.add(o);add.push(o)};
 spans.forEach(([z0,z1])=>{const L=(z1-z0)*.6,zc=z0+L/2+.04;put(.04,(y1-y0)*.55,L,dark,sx*W2*.3,y0+(y1-y0)*.28,zc);put(W2*.5,.05,L,dark,sx*W2*.55,y0+.02,zc);put(W2*.32,.12,L*.7,seat,sx*W2*.52,y0+.14,zc)});
 (window.__cv??=[]).push(meshes.map(m=>{m.geometry.computeBoundingBox();const b=m.geometry.boundingBox.clone().applyMatrix4(inv.clone().multiply(m.matrixWorld));return [b.min.x,b.max.x,b.min.y,b.max.y,b.min.z,b.max.z].map(v=>+v.toFixed(2)).join(' ')+' n'+m.geometry.attributes.position.count+' m'+(m.geometry.index?1:0)+' '+m.material.color?.getHexString()}));
 return {open:(k,a)=>{hinge[k].rotation.y=-sx*a*1.1},
  handle:k=>{const [z0,z1]=spans[k];hinge[k].updateWorldMatrix(true,false);return hinge[k].localToWorld(new T.Vector3(sx*W2*.1,y0+(y1-y0)*.55,z0-z1+.12))},
  close:()=>{for(const [m,g] of undo)m.geometry=g;for(const o of add)o.removeFromParent()}}};
// two-bone solver: puts a hand or a foot exactly on a point in the world
const ik=(p,names,to,pole,w=1)=>{const [u,f,h]=names.map(n=>p.by[n]);p.g.updateMatrixWorld(true);
 const S0=u.getWorldPosition(new T.Vector3()),E0=f.getWorldPosition(new T.Vector3()),H0=h.getWorldPosition(new T.Vector3()),l1=S0.distanceTo(E0),l2=E0.distanceTo(H0),gq=p.g.getWorldQuaternion(new T.Quaternion()),dir=to.clone().sub(S0),d=clamp(dir.length(),Math.abs(l1-l2)+.01,l1+l2-.002);dir.normalize();
 const pv=new T.Vector3(...pole).applyQuaternion(gq);pv.addScaledVector(dir,-pv.dot(dir)).normalize();const c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),el=S0.clone().addScaledVector(dir,l1*c).addScaledVector(pv,l1*Math.sqrt(1-c*c)),wr=S0.clone().addScaledVector(dir,d),iq=gq.invert();
 const a=el.clone().sub(S0).applyQuaternion(iq),b=wr.sub(el).applyQuaternion(iq);p.aim(names[0],names[1],a.x,a.y,a.z,w);p.aim(names[1],names[2],b.x,b.y,b.z,w)};
const reach=(p,s,to,w=1)=>{if(w<=0)return;ik(p,[`Bip01_${s}_UpperArm`,`Bip01_${s}_Forearm`,`Bip01_${s}_Hand`],to,[s==='L'?.6:-.6,-.7,-.45],w);
 // close the fingers
 p.f0??={};for(const n of ['1','11','2','21','3','31','4','41']){const o=p.by[`Bip01_${s}_Finger${n}`];if(!o)continue;p.f0[s+n]??=o.quaternion.clone();o.quaternion.copy(p.f0[s+n]).multiply(Q.setFromAxisAngle(ZA,-.55*w))}};
// sitting down: the hips drop to the seat, the feet rest on the floor under them (never below it)
const seat=(p,u,hip,floorAt,fwd=.46)=>{if(u<=.001)return;p.g.position.y=0;p.g.updateMatrixWorld(true);const q=p.g.getWorldQuaternion(new T.Quaternion());
 const now=bone(p,'Bip01_Pelvis'),feet=['L','R'].map(n=>bone(p,`Bip01_${n}_Foot`)),low=Math.max(.095,Math.min(feet[0].y,feet[1].y)),flat=['L','R'].map(n=>p.by[`Bip01_${n}_Foot`].getWorldQuaternion(new T.Quaternion()));
 p.by.Bip01.position.y-=(now.y-mix(now.y,hip,u))*100;
 ['L','R'].forEach((n,i)=>{const t=new T.Vector3(n==='L'?.14:-.14,0,fwd).applyQuaternion(q).add(p.g.position),to=feet[i].clone().lerp(t,u);to.y=mix(feet[i].y,floorAt(t)+low,u);to.y=Math.max(to.y,floorAt(to)+low);ik(p,[`Bip01_${n}_Thigh`,`Bip01_${n}_Calf`,`Bip01_${n}_Foot`],to,[0,.2,1]);
  // keep the sole level
  const foot=p.by[`Bip01_${n}_Foot`];p.g.updateMatrixWorld(true);foot.quaternion.copy(foot.parent.getWorldQuaternion(new T.Quaternion()).invert()).multiply(flat[i])})};
// turn neck and head toward a point (only sideways, like a person following someone with the eyes)
const UPV=new T.Vector3(0,1,0);
const gaze=(p,to,w=1,max=1.15)=>{if(w<=0||!p.g.visible)return;p.g.updateMatrixWorld(true);const hb=p.by.Bip01_Head,nb=p.by.Bip01_Neck,h=hb.getWorldPosition(new T.Vector3()),r=p.g.rotation.y;
 const fwd=Math.atan2(Math.sin(r),Math.cos(r)),cur=Math.atan2(to.x-h.x,to.z-h.z);let yaw=clamp(wrapA(cur-fwd),-max,max);
 for(const [b,k] of [[nb,.45],[hb,.55]]){p.g.updateMatrixWorld(true);const q=b.getWorldQuaternion(new T.Quaternion()).premultiply(new T.Quaternion().setFromAxisAngle(UPV,yaw*k*w)),pq=b.parent.getWorldQuaternion(new T.Quaternion()).invert();b.quaternion.copy(pq.multiply(q))}};
const handsUp=(p,n,s,w)=>{if(w<=0)return;p.g.updateMatrixWorld(true);const q=p.g.getWorldQuaternion(new T.Quaternion()),sh=p.by[`Bip01_${n}_UpperArm`].getWorldPosition(new T.Vector3()),to=new T.Vector3(s*.21,.33,.13).applyQuaternion(q).add(sh);
 ik(p,[`Bip01_${n}_UpperArm`,`Bip01_${n}_Forearm`,`Bip01_${n}_Hand`],to,[s*.85,-.45,-.15],w)};
const bone=(p,n,dy=0)=>{p.g.updateMatrixWorld(true);const v=p.by[n].getWorldPosition(new T.Vector3());v.y+=dy;return v};
// door, handcuff and footstep sounds, made on the spot
const sfx=kind=>{const bank=audioBank();if(!opt.snd||!A||!bank.m||!bank.nb)return;sfx.n=(sfx.n||0)+1;if(RSND.fx(kind))return;const t=A.currentTime;
 const noise=(at,dur,f,q,vol,type='bandpass')=>{const s=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain();s.buffer=bank.nb;l.type=type;l.frequency.value=f;l.Q.value=q;g.gain.setValueAtTime(.0001,t+at);g.gain.exponentialRampToValueAtTime(vol,t+at+.004);g.gain.exponentialRampToValueAtTime(.0001,t+at+dur);s.connect(l);l.connect(g);g.connect(bank.m);s.start(t+at,Math.random()*.5);s.stop(t+at+dur+.02)};
 const tone=(at,dur,f,vol)=>{const o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(f,t+at);o.frequency.exponentialRampToValueAtTime(f*.55,t+at+dur);g.gain.setValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+at+dur);o.connect(g);g.connect(bank.m);o.start(t+at);o.stop(t+at+dur+.02)};
 if(kind==='open'){noise(0,.03,2600,6,.5);noise(.07,.05,1500,5,.65);tone(.07,.12,210,.25);noise(.14,.3,520,3,.1)}
 else if(kind==='shut'){tone(0,.22,95,.9);noise(0,.16,260,1,1,'lowpass');noise(.012,.04,2100,4,.45);noise(.05,.12,900,7,.16)}
 else if(kind==='cuff'){for(let i=0;i<6;i++)noise(i*.045,.022,3600+i*180,9,.4);tone(.29,.08,1900,.12)}
 else if(kind==='shot'){noise(0,.045,1700,.5,1.5,'highpass');noise(0,.3,520,.7,1.3,'lowpass');tone(0,.2,150,1.1);noise(.07,.6,900,.6,.22);noise(.19,.7,600,.8,.1)}
 else if(kind==='burst'){noise(0,.35,800,.6,1.6,'lowpass');tone(0,.35,75,1.3);noise(.02,.1,1900,1,1,'bandpass');noise(.05,1.5,3600,.9,.55,'highpass')}
 else if(kind==='scrape')noise(0,.13,2400+Math.random()*1800,7,.2)
 else noise(0,.07,330,1.2,.16,'lowpass')};
/* ---------- the chase: the police shoot out a tyre if you will not stop ---------- */
let ch=null;const junk=[];
// subtitles during the chase (the cut-scene has its own)
const csub=(()=>{let el=null,end=0;return (text,hint='',sec=3)=>{if(!el){el=document.createElement('p');el.id='chaseT';el.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(22vh + 10px);margin:0;text-align:center;font:700 19px Saira,sans-serif;color:#fff;text-shadow:0 2px 8px #000;pointer-events:none;z-index:8';document.body.append(el)}
 el.innerHTML='';if(text){const a=document.createElement('span');a.textContent=text;el.append(a)}if(hint){const b=document.createElement('span');b.textContent=hint;b.style.cssText='display:block;font-size:14px;font-weight:600;color:#ffd257;margin-top:4px';el.append(b)}
 el.hidden=!text&&!hint;clearTimeout(end);if(sec>0)end=setTimeout(()=>{el.hidden=true},sec*1000)}})();
// police light pools: strong at night, only a faint wash on the road by day
const pools=on=>{const k=on&&!opt.night?.035:1;gRed.opacity=gBlu.opacity=k};
// chase camera: behind the police car, beside the officer while shooting, and back at the wheel after it is shot out
const chaseCam=(k,x,mx,s,far,por)=>{const c=ch,shot=run.flat&&c.tb<2.6?'wheel':c.officer&&(c.t%7)>3.6?'side':'behind';
 if(shot!==c.shot){c.shot=shot;c.cut=0}c.cut+=1/60;
 if(shot==='behind'){cam.position.set(clamp(x+s*3.4,-EDGE-1,EDGE+1),3.1*far,k.z-7*far);V2.set(mix(x,mx,.6),.9,mix(k.z,me.s,.65));cam.fov=por?66:46}
 else if(shot==='side'){const out=-c.side;cam.position.set(clamp(x+out*(2.3*far),-EDGE-1.5,EDGE+1.5),1.25,k.z-1.1);V2.set(mix(x,mx,.5),.95,mix(k.z+1,me.s,.55));cam.fov=por?62:44}
 else{const f=run.flat;cam.position.set(clamp(mx+f*3.2*far,-EDGE-1.5,EDGE+1.5),.95,me.s+5.5*far);V2.set(mx+f*.6,.45,me.s-1.6);cam.fov=por?58:40}
 const j=Math.sin(c.t*13)*.012+Math.sin(c.t*7.3)*.01;cam.position.y+=j;cam.up.set(0,1,0);cam.lookAt(V2);cam.updateProjectionMatrix()};
const glow=c=>new T.MeshBasicMaterial({color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});
const gun=new T.Group();{const m=mat({color:0x17191c,roughness:.35,metalness:.8});for(const [w,h,l,y,z] of [[.035,.05,.2,.02,.04],[.032,.11,.05,-.05,-.03]]){const o=new T.Mesh(box(w,h,l),m);o.position.set(0,y,z);gun.add(o)}}
const flash=new T.Mesh(new T.IcosahedronGeometry(.13,0),glow(0xffc860)),tracer=new T.Mesh(box(.018,.018,1),glow(0xffe0a0));
const SN=160,spGeo=new T.BufferGeometry(),spP=new Float32Array(SN*3).fill(-50),spV=new Float32Array(SN*3),spL=new Float32Array(SN);spGeo.setAttribute('position',new T.BufferAttribute(spP,3));
const sparks=new T.Points(spGeo,new T.PointsMaterial({color:0xffa83c,size:.09,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));sparks.frustumCulled=false;let spI=0;
const spark=(at,n,vz=0,pow=1)=>{for(let i=0;i<n;i++){const k=spI=(spI+1)%SN;spP[k*3]=at.x;spP[k*3+1]=at.y;spP[k*3+2]=at.z;spV[k*3]=(rnd()-.5)*5*pow;spV[k*3+1]=rnd()*3.5*pow;spV[k*3+2]=vz+(rnd()-.5)*5*pow;spL[k]=.2+rnd()*.45}};
const bits=dt=>{for(let k=0;k<SN;k++){if(spL[k]<=0)continue;spL[k]-=dt;spV[k*3+1]-=9.8*dt;for(let j=0;j<3;j++)spP[k*3+j]+=spV[k*3+j]*dt;if(spP[k*3+1]<.02){spP[k*3+1]=.02;spV[k*3+1]*=-.35}if(spL[k]<=0)spP[k*3+1]=-50}spGeo.attributes.position.needsUpdate=true;
 for(const d of junk){d.v.y-=9.8*dt;d.o.position.addScaledVector(d.v,dt);if(d.o.position.y<d.r){d.o.position.y=d.r;if(d.v.y<-1.2){if(d.hits++<4)sfx('step')}d.v.y=d.v.y<-.8?-d.v.y*.55:0;d.v.x*=.82;d.v.z*=Math.exp(-(d.v.y?.1:.9)*dt)}
  const sp=Math.hypot(d.v.x,d.v.z);d.spin+=d.v.z/d.r*dt;if(sp<2.2)d.tip=Math.min(Math.PI/2,d.tip+dt*2.6);d.o.quaternion.setFromAxisAngle(ZA,d.tip*d.side).multiply(Q.setFromAxisAngle(new T.Vector3(1,0,0),d.spin)).multiply(d.q0);if(d.tip>=1.57){d.r=.16;d.v.x*=.9;d.v.z*=.9}}
 if(ch){if((ch.flash-=dt)<0)flash.visible=false;if((ch.trace-=dt)<0)tracer.visible=false}};
const legs=(p,k)=>{for(const n of ['L','R'])p.by[`Bip01_${n}_Thigh`].scale.setScalar(k)}; // inside the car only the upper body shows
const dressCops=()=>{const cc=CC();if(!window.VEH||!COPS.length)return;
 if(cc!=='in'&&VEH.liveries){VEH['police-'+cc]??={...VEH['white-electric-car'],map:VEH.liveries[cc]};VSPEC['police-'+cc]=[2.02,1.7,4.7]}
 const vk=vehKind(cc==='in'?'indian-police-car':'police-'+cc);if(!vk)return;
 for(const c of COPS){if(c.cc===cc||c.body.length<2||!c.li)continue;c.cc=cc;c.body[0].geometry=vk.paint;c.body[0].material=vk.mat;c.body[1].geometry=vk.rest;c.tail.geometry=vk.tail;c.head.geometry=vk.head;c.k=vk;
  c.li.forEach((o,i)=>{o.geometry=join([[box(i<2?.34:.16,.085,.2),'#fff',[.3,-.3,0][i],vk.top+.035,vk.zt]])})}};
const chaseStart=()=>{const k=me.u>0?-1:1;let car=COPS.filter(c=>c.on&&!c.wreck&&!c.block&&me.s-c.z<60&&me.s>c.z)[0]||callCop(me.s-30,me.u+k*2.6)||COPS[0];
 for(const c of COPS)if(c!==car){c.on=false;c.g.visible=false}clean(car);Object.assign(car,{on:true,block:true,yaw:0,v:me.v+6});car.g.visible=true;
 ch={t:0,car,k,unit:1,cv:me.v+6,vmax:topV()*.9,hold:0,lost:0,gone:0,free:false,wait0:false,shots:0,next:6,flash:0,trace:0,film:false,officer:false,said:0,wheel:null,scrape:0,q:0};S.add(gun,flash,tracer,sparks);gun.visible=flash.visible=tracer.visible=false;
 csub('Police (loudspeaker): Pull over!','Stop to give up, or outrun them',3.5);speak(false,'Police! Pull over!');pools(true)};
const burst=()=>{const m=me.m;m.g.updateMatrixWorld(true);const v=new T.Vector3();let best=null;
 // the rear wheel on the police side
 for(const [h,w,f] of m.wh){h.getWorldPosition(v);const side=Math.sign(v.x-m.g.position.x)||1,score=(side===-ch.side?2:0)+(f?0:1);if(!best||score>best.score)best={h,score,side,p:v.clone()}}
 const o=best.h.clone(true);o.position.copy(best.p);best.h.getWorldQuaternion(o.quaternion);S.add(o);best.h.visible=false;
 junk.push({o,q0:o.quaternion.clone(),r:Math.max(.25,best.p.y),v:new T.Vector3(best.side*3.2,4.6,me.v*.72),spin:0,tip:0,side:best.side,hits:0});
 ch.wheel=best;ch.tb=0;run.flat=best.side;ch.cv=Math.min(ch.cv,me.v+1);spark(best.p,50,me.v*.6,1.6);sfx('burst');thud(1);buzz([120,60,200]);shake=1;csub('','Rear tyre shot out. You can still drive, slowly',2.6)};
const fire=()=>{const c=ch,m=me.m;c.shots++;const rear=new T.Vector3(m.g.position.x-c.side*.9,.36,m.g.position.z-1.35);
 const aimAt=c.shots<3?rear.clone().add(new T.Vector3(c.side*(c.shots===1?1.1:-.5),c.shots===1?-.34:.45,c.shots===1?1.8:-.2)):rear;
 const from=new T.Vector3(0,.02,.17).applyQuaternion(gun.quaternion).add(gun.position),d=aimAt.clone().sub(from),len=d.length();
 flash.position.copy(from);flash.scale.setScalar(.7+rnd()*.8);flash.rotation.set(rnd()*3,rnd()*3,0);flash.visible=true;c.flash=.07;
 tracer.position.copy(from).addScaledVector(d,.5);tracer.scale.set(1,1,len);tracer.lookAt(aimAt);tracer.visible=true;c.trace=.07;sfx('shot');spark(aimAt,c.shots<3?14:24,me.v*.7);
 if(c.shots===3)burst()};
const topV=()=>{const v=Math.cbrt((me.k?.P||0)/(me.k?.D||1));return isFinite(v)&&v>20?v:62};
// a police unit: chases from behind, or waits across the road ahead as a roadblock
const unit=(n,car,ahead)=>{Object.assign(car,{on:true,block:true,yaw:0,wreck:false});car.g.visible=true;const c=ch;c.car=car;c.unit=n;c.cv=ahead?0:me.v+8;c.wait0=ahead;c.hold=0;c.lost=0;c.officer=false;c.film=false;c.vmax=n===1?topV()*.9:Math.max(topV(),me.v*.97)*(n===2?1:1.07);c.shots=0;c.next=run.wait+(n===1?6:2.5);
 if(ahead){const L=LANE.reduce((b,u)=>Math.abs(u-me.u)<Math.abs(b-me.u)?u:b,LANE[0]);car.u=L;car.z=me.s+260;car.v=0;car.g.rotation.y=Math.PI/2*.85}else{car.u=me.u+c.k*2.6;car.z=me.s-95;car.v=c.cv;car.g.rotation.y=0}};
const chaseStep=dt=>{const c=ch,car=c.car,w=run.wait,mx=-me.u;c.t+=dt;
 // a burst tyre or a wrecked car still drives, only slower
 const capTo=c.boxed?0:run.flat?15.5:run.limp?23:1e9;if(capTo<1e9){c.cap=Math.max(capTo,Math.min(c.cap??me.v,me.v)-7*dt);me.v=Math.min(me.v,c.cap)}
 if(c.free){if(run.flat){const s=run.flat,hub=new T.Vector3(mx+s*.95,.08,me.s-1.35);if(me.v>1){spark(hub,Math.ceil(me.v/9),me.v*.75,.5);if((c.scrape-=dt)<0){c.scrape=.09;sfx('scrape')}me.h=Math.sin(c.t*8.5)*.045*Math.min(1,me.v/18);me.u=clamp(me.u-s*me.v*.022*dt,-EDGE+1.1,EDGE-1.1);shake=Math.max(shake,Math.min(.45,me.v/60))}else me.h=0}
return}
 if(c.gone>0){c.gone-=dt;if(c.gone<=0){const nc=callCop(me.s-95,me.u+c.k*2.6)||car;unit(c.unit+1,nc,c.unit+1>=3);if(c.unit===2){csub('Police (radio): All units, stop that car!','Another police car is coming',3);speak(false,'Police! Pull over!')}else{csub('Police roadblock ahead!','Go around it, or stop',3)}} if(run.flat){const s=run.flat,hub=new T.Vector3(mx+s*.95,.08,me.s-1.35);if(me.v>1){spark(hub,Math.ceil(me.v/9),me.v*.75,.5);if((c.scrape-=dt)<0){c.scrape=.09;sfx('scrape')}me.h=Math.sin(c.t*8.5)*.045*Math.min(1,me.v/18);me.u=clamp(me.u-s*me.v*.022*dt,-EDGE+1.1,EDGE-1.1);shake=Math.max(shake,Math.min(.45,me.v/60))}else me.h=0}
return}
 const gapz=me.s-car.z;
 if(c.wait0){// roadblock: parked across the lane until you pass it, then it turns and chases
  car.g.position.set(-car.u,0,car.z);if(gapz>4){c.wait0=false;c.cv=Math.max(6,me.v*.5);car.g.rotation.y=0;csub('','The roadblock is after you',2)}}
 else{
 const lat=(run.flat||run.limp)&&me.v<18?3.1:2.6;let tu=me.u+c.k*lat;if(Math.abs(tu)>EDGE-1.1){c.k=-c.k;tu=me.u+c.k*lat}const gap=(run.flat||run.limp)&&me.v<18?.8:c.film?8.2:11;car.u=mix(car.u,clamp(tu,-EDGE+1.1,EDGE-1.1),1-Math.exp(-2.2*dt));
 // the police car has its own engine: it can only go as fast as its top speed
 const want=Math.min(c.vmax,Math.max(0,me.v+clamp((me.s-gap-car.z)*1.2,-16,30)));c.cv+=clamp(want-c.cv,-11*dt,7.5*dt);car.v=c.cv;car.z+=c.cv*dt;
 if(Math.abs(car.u-me.u)<1.9)car.z=Math.min(car.z,me.s-4.6);car.g.position.set(-car.u,0,car.z);car.g.rotation.y=0}
 c.side=Math.sign(-car.u-mx)||1;
 for(const q of fleet)if(q.on&&q!==car&&!q.block&&Math.abs(q.z-car.z)<6&&Math.abs(q.u-car.u)<2.3){q.on=false;q.g.visible=false}
 const near=!c.wait0&&gapz<16&&gapz>2;
 if(near&&c.said<1&&me.v>3&&w>2.5){c.said=1;csub('Police: Stop your car now, or we will shoot your tyres!','',3.4);speak(false,'Stop your car now, or we will shoot your tyres!')}
 if(c.tb!==undefined)c.tb+=dt;
 // the camera and the officer only while the police car is close
 if(near&&w>3.5&&me.v>6&&PPL&&!run.flat){c.film=c.officer=true}else if(c.film&&(gapz>40||gapz<-6||c.wait0)){c.film=c.officer=false;gun.visible=false;const {cop}=people();cop.g.visible=false;legs(cop,1)}
 // the officer leans out of the window and aims
 if(c.officer&&!run.flat){const {cop}=people(),out=-c.side;if(cop.g.parent!==S)S.add(cop.g);cop.g.visible=true;const rear=new T.Vector3(mx-c.side*.9,.36,me.s-1.35);
  cop.g.position.set(-car.u+out*.72,-.06,car.z+.3);legs(cop,.02);cop.g.rotation.y=Math.atan2(rear.x-cop.g.position.x,rear.z-cop.g.position.z);cop.pose('idle',c.t);
  const lean=new T.Vector3(out*.42,1,.22).applyAxisAngle(new T.Vector3(0,1,0),-cop.g.rotation.y);cop.aim('Bip01_Spine1','Bip01_Spine2',lean.x,lean.y,lean.z);
  const head=bone(cop,'Bip01_Head'),dir=rear.clone().sub(head).normalize(),kick=c.flash>0?.05:0,hand=head.clone().addScaledVector(dir,.5-kick);hand.y+=-.1+kick;
  reach(cop,'R',hand,1);reach(cop,'L',hand.clone().add(new T.Vector3(0,-.04,0)),1);
  gun.position.copy(bone(cop,'Bip01_R_Hand',.05)).addScaledVector(dir,.07);gun.lookAt(rear);gun.visible=true}
 if(!run.flat&&c.officer&&near&&me.v>5&&w>=c.next){c.next=w+.85;fire()}
 if(run.flat){const s=run.flat,hub=new T.Vector3(mx+s*.95,.08,me.s-1.35);if(me.v>1){spark(hub,Math.ceil(me.v/9),me.v*.75,.5);if((c.scrape-=dt)<0){c.scrape=.09;sfx('scrape')}me.h=Math.sin(c.t*8.5)*.045*Math.min(1,me.v/18);me.u=clamp(me.u-s*me.v*.022*dt,-EDGE+1.1,EDGE-1.1);shake=Math.max(shake,Math.min(.45,me.v/60))}else me.h=0}
 // caught: you stop and the police car is right there
 const close=Math.abs(gapz)<12.5&&Math.abs(car.u-me.u)<4.5;
 // a slow, damaged car gets boxed in: the police car pulls alongside and forces it to stop
 if(close&&!c.wait0&&me.v<18&&(run.flat||run.limp)){c.box=(c.box||0)+dt;if(c.box>4&&!c.boxed){c.boxed=1;csub('Police boxed you in','',2.5)}}else c.box=Math.max(0,(c.box||0)-dt*.3);
 if(c.boxed&&me.v<.6)me.v=0;if(close&&me.v<1.6)c.hold+=dt;else c.hold=Math.max(0,c.hold-dt*.5);
 if(c.hold>1.3){run.busted=true;run.t=0;me.v=0;me.h=0;c.film=c.officer=false;gun.visible=false;if(c.wait0||Math.abs(car.u-me.u)>2.6){car.u=me.u+c.k*2.6;car.z=me.s-8;car.g.position.set(-car.u,0,car.z);car.g.rotation.y=0}if(!PPL){run.shown=true;end()}return}
 // escaped: this police car is left far behind
 if(!c.wait0&&gapz>210)c.lost+=dt;else c.lost=0;
 if(c.lost>2.5||(c.wait0&&gapz<-420)){car.on=false;car.g.visible=false;c.film=c.officer=false;gun.visible=false;run.esc++;
  if(c.unit>=3){c.free=true;const b=80+40*c.unit;run.coins+=b;run.score+=b*12;csub('You got away from the police!','+'+b+' coins',3.5);SFX.siren(null);pools(false)}
  else{c.gone=6;csub('You lost the police car','More police are coming',3)}}};
const chaseReset=()=>{run.limp=0;pools(false);csub('','',0);if(ch){for(const o of [gun,flash,tracer,sparks])o.removeFromParent();if(ch.wheel)ch.wheel.h.visible=true;for(const p of Object.values(PPL?.cache||{})){legs(p,1);p.g.removeFromParent()}ch=null}CAST=null;for(const d of junk)d.o.removeFromParent();junk.length=0;spL.fill(0);spP.fill(-50);me.m.b.rotation.set(0,0,0)};
const driverIn=on=>{const m=me.m;for(const o of m.b.children){if(m.k.real){if(o.userData.pilot){o.userData.gone=!on;o.visible=on}}else if(m.k.g.cabin&&(o.geometry===m.k.g.cabin||o.geometry===m.k.g.cabinE))o.geometry=on?m.k.g.cabin:(m.k.g.cabinE??=cabin(m.k,1))}};
// the officer's peaked cap, for the model that comes without one
const capFor=(p,cc)=>{const col={in:0xa68a5c,us:0x1f2b48,uk:0x14161a,ae:0x66744f}[cc],cloth=mat({color:col,roughness:.85}),dark=mat({color:0x17120e,roughness:.45}),g=new T.Group(),put=(geo,m,y,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(0,y,z);o.castShadow=true;g.add(o);return o};
 put(new T.CylinderGeometry(.108,.093,.052,24),cloth,.028);put(new T.CylinderGeometry(.094,.094,.022,24),dark,-.004);put(new T.CylinderGeometry(.088,.088,.008,24,1,false,-1.15,2.3),dark,-.012,.028).rotation.x=.14;put(new T.SphereGeometry(.012,10,8),mat({color:0xd8b24a,metalness:.9,roughness:.3}),.026,.101);
 p.g.updateMatrixWorld(true);const h=new T.Vector3();p.by.Bip01_Head.getWorldPosition(h);g.position.set(h.x,h.y+.142,h.z+.012);g.rotation.x=-.08;p.g.add(g);g.updateMatrixWorld(true);p.by.Bip01_Head.attach(g)};
const people=()=>{const all=PPL.cache??={},c=castNow(),cc=CC(),ok=(c.o==='f'?'copf':'cop')+(cc==='in'?'':':'+cc),dk=c.d==='f'?'woman':'man';
 let cop=all[ok];if(!cop){cop=all[ok]=PPL.make(ok);if(c.o==='f')capFor(cop,cc)}
 let man=all[dk];if(!man){man=all[dk]=PPL.make(dk);man.cuffs=[];for(const n of ['L','R']){const m=new T.Mesh(cuffGeo,cuffMat);m.rotation.y=Math.PI/2;m.visible=false;man.by[`Bip01_${n}_Hand`].add(m);man.cuffs.push(m)}}
 return {cop,man}};
const cutStart=()=>{csub('','',0);if(ch){if(PPL?.cache)legs(people().cop,1);ch.film=false;ch.officer=false;gun.visible=flash.visible=tracer.visible=false}const cx=-me.u,cz=me.s,sx=cx>0?-1:1;
 const car=COPS.filter(c=>c.on&&!c.wreck).sort((a,b)=>Math.abs(a.z-cz)-Math.abs(b.z-cz))[0]||COPS[0];
 for(const c of COPS)if(c!==car){c.on=false;c.g.visible=false}for(const c of fleet)if(c!==car&&c.z>cz-70&&c.z<cz+220)c.g.visible=false;
 clean(car);car.on=true;car.g.visible=true;
 const {cop,man}=people();
 cop.g.visible=man.g.visible=false;S.add(cop.g,man.g);for(const r of man.cuffs)r.visible=false;
 if(!man.jaw){man.jaw=man.by.Bip01_MJaw;cop.jaw=cop.by.Bip01_MJaw;for(const q of [man,cop])if(q.jaw)q.q0=q.jaw.quaternion.clone()}
 me.v=0;me.lv=0;me.boost=false;me.h=0;me.m.g.rotation.set(0,0,0);me.m.g.position.set(cx,me.m.g.position.y,cz);
 const pz=cz-8.6,px=cx+sx*.25;car.g.position.set(px,0,pz);car.g.rotation.set(0,0,0);
 // size of the player's car and where its driver sits
 me.m.g.updateMatrixWorld(true);const inv=me.m.g.matrixWorld.clone().invert(),bb=new T.Box3(),one=new T.Box3();let zs=-.1;
 me.m.b.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;o.geometry.computeBoundingBox();one.copy(o.geometry.boundingBox).applyMatrix4(inv.clone().multiply(o.matrixWorld));if(o.userData.pilot)zs=clamp((one.min.z+one.max.z)/2,-.6,.6);else bb.union(one)});
 const W2=clamp(Math.min(bb.max.x,-bb.min.x),.75,1.15),H=clamp(bb.max.y,1,1.8);
 driverIn(false);if(run.flat)me.m.b.rotation.set(-.012,0,-run.flat*.04);
 const mine=carve(me.m.g,sx,W2,H,[[zs-.55,zs+.62]],H*.24,H*.93,o=>{for(let q=o;q&&q!==me.m.g;q=q.parent)if(q===me.m.b)return false;return true});
 let body=null;car.g.traverse(o=>{if(o.isMesh&&o.geometry.index&&(!body||o.geometry.index.count>body.geometry.index.count))body=o});
 body.geometry.computeBoundingBox();const cb=body.geometry.boundingBox,CW=Math.max(cb.max.x,-cb.min.x),CH=cb.max.y;
 const theirs=carve(car.g,sx,CW,CH,[[-1.0,-.06],[.06,.95]],CH*.24,CH*.84,o=>o!==body);
 cut={t:0,cx,cz,sx,px,pz,zs,W2,H,CW,car,cop,man,mine,theirs,roof:new Map(),body,why:charge(),said:-1,talk:[0,0],ev:0,done:false};
 $('cut').hidden=false;$('heat').hidden=true;document.body.dataset.cut=1};
const rayDown=new T.Raycaster(),DOWN=new T.Vector3(0,-1,0);
const roofAt=(c,x,z)=>{const key=Math.round(x*10)+','+Math.round(z*10);let y=c.roof.get(key);if(y===undefined){rayDown.set(new T.Vector3(Math.round(x*10)/10,4,Math.round(z*10)/10),DOWN);const hit=rayDown.intersectObjects([me.m.b,c.body],true).find(h=>h.object.visible&&!h.object.userData.pilot);y=hit&&hit.point.y>.85?hit.point.y:99;c.roof.set(key,y)}return y};
const headRoom=(c,p)=>{const h=bone(p,'Bip01_Head');let roof=99;for(const [dx,dz] of [[0,0],[.1,0],[-.1,0],[0,.1],[0,-.1]])roof=Math.min(roof,roofAt(c,h.x+dx,h.z+dz));return h.y+.19-(roof-.08)};
const duck=(c,p,dt)=>{if(!p.g.visible){p.dk=0;return}p.g.updateMatrixWorld(true);const ex=headRoom(c,p);p.dk=Math.max(ex>0?ex:0,(p.dk||0)-dt*1.4);if(p.dk<=.005)return;
 const feet=['L','R'].map(n=>bone(p,`Bip01_${n}_Foot`)),flat=['L','R'].map(n=>p.by[`Bip01_${n}_Foot`].getWorldQuaternion(new T.Quaternion())),hip=bone(p,'Bip01_Pelvis').y,down=Math.min(p.dk,Math.max(0,hip-.22));
 p.by.Bip01.position.y-=down*100;
 ['L','R'].forEach((n,i)=>{ik(p,[`Bip01_${n}_Thigh`,`Bip01_${n}_Calf`,`Bip01_${n}_Foot`],feet[i],[0,.2,1]);const f=p.by[`Bip01_${n}_Foot`];p.g.updateMatrixWorld(true);f.quaternion.copy(f.parent.getWorldQuaternion(new T.Quaternion()).invert()).multiply(flat[i])});
 // still too tall: bow the back and the neck
 for(const [a,b,k] of [['Spine1','Spine2',1.1],['Spine2','Neck',1.5],['Neck','Head',2]]){const over=headRoom(c,p);if(over<=0)break;p.aim(`Bip01_${a}`,`Bip01_${b}`,0,1,k,Math.min(1,over*5))}};
const cutStop=()=>{pools(false);if(!cut)return;cut.man.g.scale.setScalar(1);hush();cut.mine.close();cut.theirs.close();cut.cop.g.removeFromParent();cut.man.g.removeFromParent();cut=null;$('cut').hidden=true;delete document.body.dataset.cut};
const turnTo=(p,x,z,w=1)=>{const a=Math.atan2(x-p.g.position.x,z-p.g.position.z);p.g.rotation.y+=wrapA(a-p.g.rotation.y)*w};
const lerp2=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)];
const cutStep=dt=>{const c=cut,{cx,cz,sx,px,pz,zs,W2,H,CW,cop,man,car,mine,theirs}=c,t=c.t+=dt;
 const X=d=>cx+sx*d,Y=d=>px+sx*d;                          // metres out from the middle of each car
 // times
 const O1=2.3,W1=4.6,A0=W1+5.6,OUT=A0+1.1,UP=A0+3.0,CL=A0+3.7,A=CL+.9,B=A+13,t2=B+3.6,E=t2+6.2,IN=E+1.5,SH=IN+1.7,G=SH+1,H1=G+1.9,F=H1+3;
 // where everyone stands
 const dr=[X(W2+.45),zs+cz-.75],back=[X(W2+1.35),zs+cz-.35],man0=[X(W2*.5),cz+zs],stood=[X(W2+.55),cz+zs-.3],man1=[X(W2+.7),cz+zs-1.2],talk=[X(W2+1.6),cz+zs-.65];
 const pf=[Y(CW+.5),pz+.1],cop0=[Y(CW*.5),pz+.5];
 const rearH=[Y(CW+.45),pz-1.05],rearO=[Y(CW+1.3),pz-.55],wait=[Y(CW+.55),pz-1.65],frontH=[Y(CW+.45),pz-.1],frontO=[Y(CW+1.25),pz+.35],seatR=[Y(CW*.5),pz-.55];
 const at=(p,q,y=0)=>p.g.position.set(q[0],y,q[1]);
 const go=(p,path,from,to)=>{const L=path.slice(1).map((b,i)=>Math.hypot(b[0]-path[i][0],b[1]-path[i][1])),sum=L.reduce((a,b)=>a+b,0)||1;let d=smooth(from,to,t)*sum;for(let i=0;i<L.length;i++){if(d<=L[i]||i===L.length-1){const u=L[i]?d/L[i]:1,q=lerp2(path[i],path[i+1],u);at(p,q);p.g.rotation.y=Math.atan2(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]);break}d-=L[i]}
  const moving=t>from+.1&&t<to-.1;p.pose(moving?'walk':'idle',moving?t*clamp(sum/(to-from)/p.speed,.6,1.5):t)};
 // floors: inside a car the feet stand on its floor, outside on the road
 const inCar=(x,z,w)=>Math.abs(x)<w&&z>-1.4&&z<1.4,floorAt=v=>inCar(v.x-cx,v.z-(cz+zs),W2*.92)?.16:inCar(v.x-px,v.z-pz,CW*.9)&&t<F?.48:0;
 const sit=(p,u,hip,lean)=>{p.g.position.y=0;p.aim('Bip01_Spine1','Bip01_Spine2',0,1,-lean,u);seat(p,u,hip,floorAt)};
 const doorAt=(t0,t1,t2_,t3)=>smooth(t0,t1,t)*(1-smooth(t2_,t3,t));
 // ---- police car: pulls up, waits, then drives away with the prisoner
 const arr=smooth(0,2.2,t),run_=Math.max(0,t-F),sw=smooth(0,1.7,run_),czp=pz-(1-arr)*16+1.15*run_*run_,cxp=px+sx*2.9*sw;
 car.u=-cxp;car.z=czp;car.g.position.set(cxp,0,czp);car.g.rotation.y=run_>0?Math.atan2(sx*2.9*6*clamp(run_/1.7,0,1)*(1-clamp(run_/1.7,0,1))/1.7,Math.max(2.5,2.3*run_)):0;car.tail.material=t<2.4?mT1:mT0;{const a=(clock*2.3)%1<.5,q=(clock*27|0)%2===0;car.li[0].material=a&&q?mRed:mRedO;car.li[1].material=!a&&q?mBlu:mBluO;car.gl[0].visible=a&&q;car.gl[1].visible=!a&&q}
 theirs.open(1,doorAt(O1,O1+.7,W1-.3,W1+.3)+doorAt(H1,H1+.6,H1+1.9,H1+2.4));
 theirs.open(0,doorAt(E,E+.9,SH,SH+.7));
 mine.open(0,doorAt(A0,A0+.9,CL,CL+.7));
 // ---- the officer
 cop.g.visible=t>O1+.2&&t<H1+2.1;man.g.visible=t<IN+1.45;
 if(t<W1){const u=smooth(O1+.7,O1+1.9,t);at(cop,lerp2(cop0,pf,u));cop.g.rotation.y=sx*Math.PI/2*smooth(O1+.5,O1+1.1,t);cop.pose('idle',t);sit(cop,1-smooth(O1+1,O1+1.9,t),.9,.08);reach(cop,sx>0?'L':'R',theirs.handle(1),smooth(O1+1.9,O1+2.1,t))}
 else if(t<A0)go(cop,[pf,[X(2.9),pz+4],[X(W2+1.2),cz+zs-1.5],dr],W1,A0-.1);
 else if(t<UP){const u=smooth(A0+.25,A0+.9,t);at(cop,lerp2(dr,back,u));turnTo(cop,X(W2*.6),cz+zs-.2);cop.pose(u>0&&u<1?'walk':'idle',t);const h=mine.handle(0);reach(cop,sx>0?'R':'L',h,doorAt(A0-.2,A0+.1,A0+1.2,A0+1.6));
  if(t>A0+1.4){const w=doorAt(A0+1.4,A0+1.9,UP-.3,UP);cop.side('R',w).arm(-.3,-.55,.78);cop.side('R',w).fore(-.1,.15,1)}}
 else if(t<A){const u=smooth(CL-.15,CL+.55,t);const from=back,to=[X(W2+.55),cz+zs-.55];at(cop,u<1?lerp2(from,to,u):lerp2(to,talk,smooth(CL+.55,A,t)));turnTo(cop,man1[0],man1[1]);cop.pose(u>0&&t<A-.2?'walk':'idle',t);reach(cop,sx>0?'R':'L',mine.handle(0),doorAt(UP,CL-.1,CL+.6,CL+.8))}
 else if(t<t2){at(cop,talk);const behind=smooth(B,B+1.2,t);if(behind>0)at(cop,lerp2(talk,[man.g.position.x+sx*.48,man.g.position.z+.14],behind));turnTo(cop,man.g.position.x,man.g.position.z);cop.pose(behind>0&&behind<1?'walk':'idle',t)}
 else if(t<E){}    /* placed after the man below */
 else if(t<E+.95){const u=smooth(E+.2,E+.9,t);at(cop,lerp2(rearH,rearO,u));turnTo(cop,Y(CW),pz-.8);cop.pose(u>0&&u<1?'walk':'idle',t);reach(cop,sx>0?'R':'L',theirs.handle(0),doorAt(E-.2,E,E+1,E+1.3))}
 else if(t<SH){}   /* placed after the man below */
 else if(t<G){const u=smooth(SH,SH+.7,t);at(cop,lerp2(rearO,rearH,u));turnTo(cop,Y(CW),pz-.6);cop.pose(u>0&&u<1?'walk':'idle',t);reach(cop,sx>0?'R':'L',theirs.handle(0),doorAt(SH-.3,SH,SH+.75,SH+1))}
 else if(t<H1)go(cop,[rearH,frontH],G,H1-.1);
 else{const u=smooth(H1+.6,H1+1.5,t),o=smooth(H1,H1+.6,t);at(cop,lerp2(lerp2(frontH,frontO,o),cop0,u));turnTo(cop,Y(-2),pz+.7,.4+.6*u);cop.pose(o<1||u>0?'walk':'idle',t);sit(cop,u,.9,.08);reach(cop,sx>0?'R':'L',theirs.handle(1),doorAt(H1-.2,H1,H1+.6,H1+.9)+doorAt(H1+1.7,H1+1.9,H1+2.3,H1+2.4))}
 // ---- the driver
 const low_=clamp(H*.36,.38,.55);
 if(t<OUT){at(man,man0);man.g.rotation.y=sx*Math.PI/2*smooth(A0+.8,OUT,t);man.g.scale.setScalar(.9);man.pose('sit',t);sit(man,1,low_,.38);const w=1-smooth(A0+.7,A0+1,t);for(const n of ['L','R'])reach(man,n,new T.Vector3(cx+(n==='L'?.17:-.17),H*.66,cz+zs+.48),w)}
 else if(t<UP){const u=smooth(OUT,UP,t),q=lerp2(man0,stood,smooth(OUT,UP-.5,t));at(man,q);man.g.rotation.y=sx*Math.PI/2;man.g.scale.setScalar(mix(.9,1,smooth(.1,.7,u)));man.pose('sit',t);man.pose('cout',u*1.9,smooth(0,.35,u),1);man.pose('idle',t,smooth(.8,1,u));sit(man,1-u,low_,.15);
  const bend=Math.sin(Math.PI*u);man.aim('Bip01_Spine1','Bip01_Spine2',0,1,.8,bend*.8);reach(man,sx>0?'R':'L',new T.Vector3(X(W2+.05),H*.9,cz+zs+.35),bend)}
 else if(t<t2){man.g.scale.setScalar(1);const u=smooth(CL-.5,CL+.3,t),back_=smooth(B-.1,B+1,t);at(man,lerp2(stood,man1,u));man.g.rotation.y=mix(sx*Math.PI/2,sx*Math.PI/2*(1-u*.3),u)+(-sx*Math.PI/2-sx*Math.PI/2*.7)*0;
  const face=Math.atan2(talk[0]-man.g.position.x,talk[1]-man.g.position.z);man.g.rotation.y=face+Math.PI*back_;man.pose(u>0&&u<1?'walk':'idle',t*.9+1.7);
  if(u<=0||u>=1)man.pose('nervous',t,.7);
  const up=smooth(CL+.5,A+.2,t)*(1-smooth(A+4,A+4.8,t)),bk=smooth(B+.9,B+1.9,t);
  for(const s of [1,-1]){const n=s>0?'L':'R';if(up>0)handsUp(man,n,s,up);if(bk>0){const h=man.side(n,bk);h.arm(s*.18,-.94,-.28);h.fore(-s*.62,-.62,-.48)}}
  const sorry=smooth(A+10.6,A+11.1,t)*(1-smooth(B-.2,B+.3,t));if(sorry>0)man.aim('Bip01_Neck','Bip01_Head',0,.85,.5,sorry)}
 const cuffed=()=>{for(const s of [1,-1]){const h=man.side(s>0?'L':'R',1);h.arm(s*.18,-.94,-.28);h.fore(-s*.62,-.62,-.48)}man.aim('Bip01_Neck','Bip01_Head',0,.9,.4,.7)};
 if(t>=t2&&t<IN){const turned=Math.atan2(talk[0]-man1[0],talk[1]-man1[1])+Math.PI;
  if(t<E){go(man,[man1,[X(2.7),cz+zs-2.2],[Y(2.6),pz+2.4],wait],t2+.3,E-.2);if(t<t2+.3)man.g.rotation.y=turned}
  else{at(man,wait);man.g.rotation.y=0;turnTo(man,Y(CW*.5),pz-.8,smooth(E+.6,E+1.3,t));man.pose('idle',t)}
  cuffed()}
 else if(t>=IN){const u=smooth(IN,IN+1.4,t),q=lerp2(wait,seatR,u);at(man,q);man.g.rotation.y=0;turnTo(man,Y(-3),pz-.55,.45+.55*u);man.pose('idle',t);man.pose('cout',2*(1-smooth(.35,.9,u)),smooth(.35,.65,u),1);man.pose('sit',t,smooth(.75,1,u));
  sit(man,smooth(.45,1,u),.82,.1);cuffed()}
 // ---- recorded gestures over the top
 const said=(from,to)=>smooth(from,from+.4,t)*(1-smooth(to-.4,to,t));
 if(t>A0-.6&&t<A0+.1)cop.pose('talk',t,.6);
 if(t>A0+.1&&t<A0+1.3){cop.pose('door',(t-A0)*1.3,.45,1);reach(cop,sx>0?'R':'L',mine.handle(0),doorAt(A0-.2,A0+.1,A0+1.2,A0+1.6))}
 if(t>A+.3&&t<A+2.4)cop.pose('talk',t,said(A+.3,A+2.4)*.85);
 if(t>A+2.4&&t<A+7.3)cop.pose('angry',t-A-2.4,said(A+2.4,A+7.3));
 if(t>A+7.1&&t<A+10.8)cop.pose('excited',t-A-7.1,said(A+7.1,A+10.8)*.8);
 if(t>A+10.6&&t<B)cop.pose('listen',t,said(A+10.6,B)*.7);
 if(t>A+1&&t<B-.2){const w=said(A+7,B-.2),up=said(A+.2,A+7.2);man.pose('listen',t,w*(1-up)*.9);const sorry=said(A+11,B-.2);if(sorry>0)man.pose('sad',t,sorry*.9)}
 {const hc=bone(cop,'Bip01_Head'),hm=bone(man,'Bip01_Head'),wob=Math.sin(t*.9)*.06+Math.sin(t*2.3)*.03;
  const wm=smooth(OUT+.6,UP,t)*(1-smooth(B-.1,B+.5,t))+.35*smooth(t2+.3,t2+.8,t)*(1-smooth(E-.6,E,t));if(wm>0&&t<IN)gaze(man,hc.add(new T.Vector3(wob,0,0)),wm);
  c.wc=smooth(A0-1.5,A0-.8,t)*(1-smooth(E-.3,E,t))+smooth(E+1,E+1.4,t)*(1-smooth(IN+1.1,IN+1.5,t));c.hm=hm}
 man.smooth(dt);duck(c,man,dt);
 // ---- the officer's hands on the prisoner
 const hold=(w,head)=>{const f=man.g.rotation.y,near=(cop.g.position.x-man.g.position.x)*Math.cos(f)-(cop.g.position.z-man.g.position.z)*Math.sin(f)>0?'L':'R';
  const a=bone(man,`Bip01_${near}_UpperArm`).lerp(bone(man,`Bip01_${near}_Forearm`),.7);reach(cop,near==='L'?'R':'L',a,w);
  if(head>0)reach(cop,near,bone(man,'Bip01_Head',.14),head);else reach(cop,near,bone(man,`Bip01_${near}_Hand`,.04),w*.9)};
 if(t>=B+1&&t<t2){const w=smooth(B+1.2,B+1.7,t);for(const n of ['L','R'])reach(cop,n,bone(man,`Bip01_${n==='L'?'R':'L'}_Hand`,.02),w)}
 if(t>=t2&&t<E){const f=man.g.rotation.y,m=man.g.position,o=[m.x-Math.sin(f)*.36+Math.cos(f)*.34*sx,m.z-Math.cos(f)*.36-Math.sin(f)*.34*sx];const u=smooth(t2,t2+.5,t);at(cop,u<1?lerp2([man1[0]+sx*.48,man1[1]+.14],o,u):o);cop.g.rotation.y=f;const moving=t>t2+.3&&t<E-.3;cop.pose(moving?'walk':'idle',moving?t+.4:t);
  if(t>E-.55)at(cop,lerp2(o,rearH,smooth(E-.55,E,t)));else hold(1,0)}
 if(t>=E+.95&&t<SH){const m=man.g.position,u=smooth(E+.95,IN,t),o=[sx*Math.max(sx*(m.x+sx*.18),sx*Y(CW+.3)),m.z-.6];at(cop,lerp2(rearO,o,u));turnTo(cop,m.x,m.z);cop.pose(u>0&&u<1?'walk':'idle',t);
  const w=smooth(E+1.1,E+1.5,t)*(1-smooth(IN+1.2,IN+1.6,t));hold(w,smooth(IN-.1,IN+.4,t)*(1-smooth(IN+1.2,IN+1.6,t)))}
 if(c.wc>0)gaze(cop,c.hm,c.wc*(t>B+.9&&t<t2?.4:1));
 cop.smooth(dt);duck(c,cop,dt);
 for(const r of man.cuffs)r.visible=t>B+1.7&&man.g.visible;
 // ---- sounds, each at its moment
 const ev=[[O1,'open'],[W1+.2,'shut'],[A0+.1,'open'],[CL+.65,'shut'],[B+1.8,'cuff'],[B+2.3,'cuff'],[E+.1,'open'],[SH+.65,'shut'],[H1+.1,'open'],[H1+2.35,'shut']];while(c.ev<ev.length&&t>ev[c.ev][0])sfx(ev[c.ev++][1]);
 if((t>W1&&t<A0)||(t>t2+.3&&t<E)){const n=(t/.52)|0;if(n!==c.step){c.step=n;sfx('step')}}
 // ---- what is said
 const Of='Officer',D='Driver',lines=[[.3,Of,'Police! Stop the engine.'],[A0-.4,Of,'Step out of the car.'],[A+.4,Of,'Keep your hands where I can see them.'],[A+2.4,Of,c.why[0]],[A+7.65,Of,c.why[1]],[A+11.3,D,"I am sorry, officer."],[B+.6,Of,'Turn around. You are under arrest.'],[t2+.5,Of,'Walk to the police car.'],[E+1.2,Of,'Watch your head. Get in.'],[F-.6,Of,'We are going to the station.']];
 pools(true);if(c.subEnd&&t>c.subEnd&&t<F+1.2){$('cutT').textContent='';c.subEnd=0}
 for(let i=c.said+1;i<lines.length;i++)if(t>lines[i][0]){const [,who,text]=lines[i];c.said=i;$('cutT').textContent=who+': '+text;c.subEnd=t+Math.max(2.4,text.length*.075)+.7;c.talk[who===D?1:0]=t+Math.min(3,text.length*.062);speak(who===D,text)}
 if(t>F+1.2)$('cutT').textContent='Taken to the police station';
 [cop,man].forEach((p,i)=>{if(p.jaw)p.jaw.quaternion.copy(p.q0).multiply(Q.setFromAxisAngle(ZA,t<c.talk[i]?-.2*Math.abs(Math.sin(t*11+i))*(.5+.5*Math.sin(t*3.7)**2):0))});
 if(run_>0){SFX.siren(Math.hypot(cxp-cx,czp-cz)+4,cxp-cx,false,8)}else if(t>2.3&&!c.quiet){c.quiet=1;SFX.siren(null)}

 // ---- camera
 const por=W<H0(),far=por?1.45:1,hh=(a,b)=>Math.sin(t*a+b)*.6+Math.sin(t*a*2.7+b*1.7)*.4,look=(x,y,z,tx,ty,tz,fov)=>{cam.position.set(tx+(x-tx)*far+hh(.7,0)*.018,y+hh(.9,2)*.012,tz+(z-tz)*far+hh(.6,4)*.018);V2.set(tx+hh(.5,1)*.012,ty+hh(.8,3)*.01,tz+hh(.55,5)*.012);cam.up.set(0,1,0);cam.lookAt(V2);cam.fov=por?fov*1.25:fov;cam.updateProjectionMatrix()};
 const lim=v=>clamp(v,-EDGE-2.5,EDGE+2.5);
 if(t<O1)look(lim(X(3.6)),1.35,cz+4.5,px,.9,czp+2,44);
 else if(t<W1+.4)look(lim(Y(4.4)),1.6,pz+3,Y(CW),.95,pz+.3,38);
 else if(t<A0-1.6){const p=cop.g.position;look(lim(p.x+sx*2.6),1.55,p.z+3,p.x,1.05,p.z,40)}
 else if(t<A)look(lim(X(W2+3)),1.75,cz+zs-3.6,X(W2+.35),.8,cz+zs-.1,38);
 else if(t<A+2.4)look(lim(X(4.3)),1.65,cz-3,X(W2+1),1.1,cz+zs-.9,36);
 else if(t<B-.3){
  // over the shoulder: first onto the officer while the charge is read, then onto the driver for the reaction
  const onCop=t<A+7.65,a=onCop?man:cop,b=onCop?cop:man,pa=a.g.position,hb=bone(b,'Bip01_Head'),dx=pa.x-hb.x,dz=pa.z-hb.z,d=Math.hypot(dx,dz)||1,push=smooth(onCop?A+2.4:A+7.65,onCop?A+7.3:B,t)*.25,back=(onCop?.95:1.05)-push;
  let cxo=pa.x+dx/d*back-dz/d*.45*sx,czo=pa.z+dz/d*back+dx/d*.45*sx;if(sx*(cxo-cx)<W2+.25)cxo=cx+sx*(W2+.25);
  look(lim(cxo),hb.y+.06,czo,hb.x,hb.y-.1,hb.z,onCop?30:32)}
 else if(t<t2){const u=smooth(B-.3,B+1.2,t);look(lim(X(mix(4,3.6,u))),1.65,cz+zs+mix(-3,-3.4,u),X(W2+.9),1.05,cz+zs-.9,34)}
 else if(t<E-.6){const p=man.g.position;look(lim(p.x+sx*3.8),1.8,p.z+1.8,p.x,1,p.z-.2,40)}
 else if(t>E+1&&t<SH-.2)look(lim(Y(CW+3.5)),1.6,pz-1.75,Y(CW*.75),1,pz-.75,38);
 else if(t<F)look(lim(Y(CW+2.9)),1.8,pz-4,Y(CW*.8),.95,pz-.4,40);
 else look(lim(X(4.8)),2,cz+7.5,cxp,.9,czp,44);
 if(t>F+4.6&&!c.done){c.done=true;finish()}};
const finish=()=>{cutStop();run.shown=true;SFX.siren(null);end()};
$('cutSkip').onclick=()=>{if(!cut||cut.done)return;cut.done=true;finish()};
