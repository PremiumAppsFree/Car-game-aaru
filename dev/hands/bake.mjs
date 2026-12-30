import * as T from '../node_modules/three/build/three.module.js';
import fs from 'fs';import vm from 'vm';
const w={};w.window=w;vm.runInContext(fs.readFileSync('../people.js','utf8'),vm.createContext(w));const D=w.PEOPLE;
const un=(s,C)=>{const b=Buffer.from(s,'base64');return new C(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
const P=JSON.parse(process.argv[2]||'{}');
const ang={},out={};const info=[];
for(const k of ['man','woman']){const d=D[k];
 const mk=()=>{const B=d.bones.map(b=>{const o=new T.Bone();o.name=b.n.replace('Bip01_','');o.position.fromArray(b.t);o.quaternion.fromArray(b.q);return o});d.bones.forEach((b,i)=>{if(b.p>=0)B[b.p].add(B[i])});const root=new T.Group();root.add(B[0]);root.updateMatrixWorld(true);return {B,root,by:Object.fromEntries(B.map(o=>[o.name,o]))}};
 const S=mk(),inv=S.B.map(b=>b.matrixWorld.clone().invert());
 const side='L',sg=-1; // thumb is at local z*sg
 const H=S.by[side+'_Hand'],hinv=()=>H.matrixWorld.clone().invert();
 const inH=o=>{S.root.updateMatrixWorld(true);return o.getWorldPosition(new T.Vector3()).applyMatrix4(hinv())};
 const wp=S.by[side+'_UpperArm'].getWorldPosition(new T.Vector3());
 // rim axis in the hand's own frame (cm)
 const fem=k==='woman',R=1.6,th=P.th??(fem?.72:.85),C=new T.Vector3(P.cx??(fem?8.6:8.7),P.cy??3.0,0),ax=new T.Vector3(P.tx??-.05,P.ty??0,sg).normalize();
 const dist=(a,b)=>{let m=9e9;for(let i=0;i<=8;i++){const p=a.clone().lerp(b,i/8).sub(C);const t=p.dot(ax);m=Math.min(m,p.addScaledVector(ax,-t).length())}return m};
 const Z=new T.Vector3(0,0,1),q=new T.Quaternion();
 const setF=(open)=>{for(const f of [1,2,3,4]){const js=['','1','2'].map(e=>S.by[`${side}_Finger${f}${e}`]);js.forEach((o,i)=>{const b=d.bones.find(b=>b.n==='Bip01_'+o.name);o.quaternion.fromArray(b.q)});
   if(f===4||f===1){}
   js.forEach((o,i)=>{const q0=o.quaternion.clone();let a=0;const lim=[1.5,1.75,1.15][i];if(open===2){o.quaternion.multiply(q.setFromAxisAngle(Z,f===1?[.12,.14,.1][i]:[1.05,1.25,.8][i]));return}if(open){o.quaternion.multiply(q.setFromAxisAngle(Z,[.28,.4,.25][i]));return}
    for(;a<lim;a+=.02){o.quaternion.copy(q0).multiply(q.setFromAxisAngle(Z,a));const p0=inH(o),p1=i<2?inH(js[i+1]):new T.Vector3(fem?2:2.2,0,0).applyMatrix4(o.matrixWorld).applyMatrix4(hinv());if(a>.1&&dist(p0.clone().lerp(p1,.35),p1)<R+th)break}
    (ang[k+f]??=[]).push(+a.toFixed(2))})}
  const t=['0','01','02'].map(e=>S.by[`${side}_Finger${e}`]);t.forEach(o=>o.quaternion.fromArray(d.bones.find(b=>b.n==='Bip01_'+o.name).q));
  if(!open){// thumb: lies along the rim on the driver's side; searched, not guessed
   const q0=t.map(o=>o.quaternion.clone()),E=(a)=>{t.forEach((o,i)=>o.quaternion.copy(q0[i]).multiply(q.setFromEuler(new T.Euler(...(i?[0,0,a[i+2]]:[a[0],a[1],a[2]])))));const p=[inH(t[0]),inH(t[1]),inH(t[2]),new T.Vector3(fem?2.7:3,0,0).applyMatrix4(t[2].matrixWorld).applyMatrix4(hinv())];
     let c=0;for(const [i,d0] of [[1,R+1.15],[2,R+1.0],[3,R+.75]]){const g=dist(p[i],p[i]);c+=(g<d0?6:1)*(g-d0)**2}const m=dist(p[2],p[3]);if(m<R+.75)c+=20*(R+.75-m)**2;const m2=dist(p[1],p[2]);if(m2<R+.95)c+=20*(R+.95-m2)**2;
     const g=p[3].clone().sub(C),al=g.dot(ax);c+=.25*(al-(P.al??7.2))**2;g.addScaledVector(ax,-al).normalize();c+=3*(1-(g.x*(P.gx??-.8)+g.y*(P.gy??.6)));return c+.25*(a[0]**2+a[1]**2+a[2]**2)+.4*(a[3]**2+a[4]**2)};
   let best=[0,0,0,0,0],bc=E(best),sd=1;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647-.5};for(let n=0;n<6000;n++){const s=n<2000?1.4:n<4000?.4:.1,c=best.map(v=>v+rn()*s);c[3]=Math.max(-.15,Math.min(.9,c[3]));c[4]=Math.max(-.15,Math.min(.9,c[4]));for(const i of [0,1,2])c[i]=Math.max(-.9,Math.min(.9,c[i]));const e=E(c);if(e<bc){bc=e;best=c}}
   E(best);ang[k+'T']=[bc.toFixed(2),...best.map(v=>v.toFixed(2))]}
S.root.updateMatrixWorld(true)};
 // weights and triangles of the arm
 const grp=n=>n===side+'_UpperArm'?0:n===side+'_Forearm'?1:n===side+'_Hand'||n.startsWith(side+'_Finger')?2:-1,G=S.B.map(b=>grp(b.name));
 const pt=d.parts.find(q=>q.m===0),p=Float32Array.from(un(pt.p,Int16Array),v=>v/100),u=Float32Array.from(un(pt.u,Int16Array),v=>v/8192),si=un(pt.si,Uint8Array),sw=un(pt.sw,Uint8Array),ix=un(pt.i,Uint16Array),nr=Float32Array.from(un(pt.n,Int8Array),v=>v/127);
 const arm=i=>{let s=0,a=0;for(let j=0;j<4;j++){s+=sw[i*4+j];if(G[si[i*4+j]]>=0)a+=sw[i*4+j]}return a/s};
 const map=new Map(),V=[],I=[];const N=ix.length/3;for(let t=0;t<N;t++){const a=[ix[t*3],ix[t*3+1],ix[t*3+2]];if(a.some(i=>arm(i)<.45))continue;for(const i of a){if(!map.has(i)){map.set(i,V.length);V.push(i)}I.push(map.get(i))}}
 const skin=()=>{const M=S.B.map((b,i)=>b.matrixWorld.clone().multiply(inv[i])),hi=hinv(),o=[],v=new T.Vector3(),a=new T.Vector3();for(const i of V){a.set(0,0,0);let s=0;for(let j=0;j<4;j++){const g=sw[i*4+j];if(!g)continue;s+=g;a.addScaledVector(v.set(p[i*3],p[i*3+1],p[i*3+2]).applyMatrix4(M[si[i*4+j]]),g)}a.divideScalar(s).applyMatrix4(hi);o.push(a.x,a.y,a.z)}return o};
 setF(false);const A=skin();const fm=[side+'_UpperArm',side+'_Forearm'].map(n=>hinv().multiply(S.by[n].matrixWorld).toArray().map(v=>+v.toFixed(5)));setF(1);const O=skin();setF(2);const O2=skin(),tip=inH(S.by[side+'_Finger12']).toArray();
 const W=[];for(const i of V){const g=[0,0,0];for(let j=0;j<4;j++){const q=G[si[i*4+j]];g[q<0?0:q]+=sw[i*4+j]}const s=g[0]+g[1]+g[2];W.push(...g.map(x=>Math.round(x/s*255)))}
 let x0=9,x1=-9,y0=9,y1=-9;for(const i of V){x0=Math.min(x0,u[i*2]);x1=Math.max(x1,u[i*2]);y0=Math.min(y0,u[i*2+1]);y1=Math.max(y1,u[i*2+1])}
 const bs=a=>Buffer.from(a.buffer).toString('base64');
 out[k]={C:C.toArray(),ax:ax.toArray(),bones:fm,box:[x0,y0,x1,y1],p:bs(Int16Array.from(A,v=>Math.round(v*500))),o:bs(Int16Array.from(O,(v,i)=>Math.round((v-A[i])*500))),t:bs(Int16Array.from(O2,(v,i)=>Math.round((v-A[i])*500))),tip,u:bs(Uint16Array.from(V.flatMap(i=>[(u[i*2]-x0)/(x1-x0)*65535,(u[i*2+1]-y0)/(y1-y0)*65535]))),w:bs(Uint8Array.from(W)),i:bs(Uint16Array.from(I))};
 info.push(k,'verts',V.length,'tris',I.length/3,'uv',[x0,y0,x1,y1].map(v=>+v.toFixed(3)).join(),'shoulder',wp.toArray().map(v=>v.toFixed(0)).join())
 for(const n of ['Finger1','Finger4','Finger0','Finger01','Finger02'])info.push(n,inH(S.by[side+'_'+n]).toArray().map(v=>v.toFixed(1)).join());
}
fs.writeFileSync('raw.json',JSON.stringify(out));console.log(JSON.stringify(ang),info.join(' '),fs.statSync('raw.json').size);
