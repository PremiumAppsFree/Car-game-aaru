/* ---------- people: a police officer and a driver (Microsoft Rocketbox, MIT) ---------- */
const PPL=(()=>{
const D=window.PEOPLE;if(!D)return null;
const un=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
const made={};
const prep=k=>{if(made[k])return made[k];const base=k.split(':')[0],d=D[base],uni=D.uni?.[k],mats=d.tex.map((s,i)=>D.uni?.[k+"#"+i]??(uni&&uni[0]===i?uni[1]:s)).map((src,i)=>{const t=new T.TextureLoader().load(src);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const alpha=/opacity/.test(d.mats[i]);return bendy(new T.MeshStandardMaterial({emissive:0xffffff,emissiveMap:t,emissiveIntensity:.2,map:t,roughness:/head/.test(d.mats[i])?.62:.82,metalness:0,envMapIntensity:.55,alphaTest:alpha?.5:0,side:alpha?T.DoubleSide:T.FrontSide}))});
 const geos=d.parts.map(q=>{const g=new T.BufferGeometry();const A=(n,a,s)=>g.setAttribute(n,new T.BufferAttribute(a,s));A('position',Float32Array.from(un(q.p,Int16Array),v=>v/100),3);A('normal',Float32Array.from(un(q.n,Int8Array),v=>v/127),3);A('uv',Float32Array.from(un(q.u,Int16Array),v=>v/8192),2);A('skinIndex',Uint16Array.from(un(q.si,Uint8Array)),4);A('skinWeight',Float32Array.from(un(q.sw,Uint8Array),v=>v/255),4);g.setIndex(new T.BufferAttribute(un(q.i,Uint16Array),1));return [g,mats[q.m]]});
 return made[k]={d,geos}};
const anims={};for(const n of ['walk','idle','sit','talk','angry','listen','sad','nervous','door','cin','cout','excited','talk2','f_walk','f_idle','f_talk','f_angry','f_listen','f_sad','f_nervous'])if(D[n]){const a=D[n];anims[n]={fps:a.fps,n:a.n,speed:a.speed,q:un(a.q,Int16Array),h:un(a.h,Int16Array)}}
const names=D.names,q1=new T.Quaternion(),q2=new T.Quaternion(),va=new T.Vector3(),vb=new T.Vector3(),vc=new T.Vector3(),qa=new T.Quaternion(),qp=new T.Quaternion();
const make=k=>{const fem=/^(copf|woman)/.test(k),clip=n=>fem&&anims['f_'+n]||anims[n],{d,geos}=prep(k),bones=d.bones.map(b=>{const o=new T.Bone();o.name=b.n;o.position.fromArray(b.t);o.quaternion.fromArray(b.q);return o});d.bones.forEach((b,i)=>{if(b.p>=0)bones[b.p].add(bones[i])});
 const g=new T.Group(),body=new T.Group();body.scale.setScalar(.01);g.add(body);body.add(bones[0]);g.updateMatrixWorld(true);const sk=new T.Skeleton(bones);
 for(const [geo,m] of geos){const s=new T.SkinnedMesh(geo,m);s.castShadow=true;s.frustumCulled=false;body.add(s);s.updateMatrixWorld(true);s.bind(sk,s.matrixWorld)}
 const by={};for(const b of bones)by[b.name]??=b;const use=names.map(n=>by[n]);
 // turn a bone so its child points along a direction given in the person's own space (x left, y up, z forward)
 const aim=(bn,child,x,y,z,w=1)=>{const b=by[bn],c=by[child];if(!b||!c)return;g.updateMatrixWorld(true);b.getWorldPosition(va);c.getWorldPosition(vb);vb.sub(va).normalize();g.getWorldQuaternion(qp);vc.set(x,y,z).normalize().applyQuaternion(qp);q1.setFromUnitVectors(vb,vc);q2.identity().slerp(q1,w);b.getWorldQuaternion(qa);qa.premultiply(q2);b.parent.getWorldQuaternion(qp);b.quaternion.copy(qp.invert().multiply(qa))};
 // recorded human motion; w blends it over what the body is already doing, once stops at the last frame
 const pose=(name,t,w=1,once=0)=>{const a=clip(name);if(w<=0)return;const f=once?Math.max(0,Math.min(a.n-1.001,t*a.fps)):((t*a.fps)%a.n+a.n)%a.n,i=Math.floor(f),j=(i+1)%a.n,u=f-i,N=names.length;for(let b=0;b<N;b++){const o=use[b];if(!o)continue;const p=(i*N+b)*4,r=(j*N+b)*4;if(!(a.q[p]||a.q[p+1]||a.q[p+2]||a.q[p+3]))continue;q1.set(a.q[p],a.q[p+1],a.q[p+2],a.q[p+3]).normalize();q2.set(a.q[r],a.q[r+1],a.q[r+2],a.q[r+3]).normalize();q1.slerp(q2,u);if(w<1)o.quaternion.slerp(q1,w);else o.quaternion.copy(q1)}
  if(by.Bip01)by.Bip01.position.y=mix(by.Bip01.position.y,mix(a.h[i*2],a.h[j*2],u)/100,w)};
 // ease from the last frame to this one, so that nothing ever snaps
 let prev=null;const smooth=dt=>{if(!g.visible){prev=null;return}const k=1-Math.exp(-13*dt);if(!prev){prev={q:bones.map(o=>o.quaternion.clone()),y:by.Bip01.position.y,r:g.rotation.y};return}
  bones.forEach((o,i)=>{prev.q[i].slerp(o.quaternion,k);o.quaternion.copy(prev.q[i])});prev.y=mix(prev.y,by.Bip01.position.y,k);by.Bip01.position.y=prev.y;let d=g.rotation.y-prev.r;d=Math.atan2(Math.sin(d),Math.cos(d));prev.r+=d*k;g.rotation.y=prev.r};
 const L=(s,w)=>({arm:(x,y,z)=>aim(`Bip01_${s}_UpperArm`,`Bip01_${s}_Forearm`,x,y,z,w),fore:(x,y,z)=>aim(`Bip01_${s}_Forearm`,`Bip01_${s}_Hand`,x,y,z,w)});
 return {g,by,pose,aim,smooth,side:L,speed:clip('walk').speed,fem}};
return {make,anims}})();

