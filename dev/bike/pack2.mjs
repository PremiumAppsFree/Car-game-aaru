import {execSync} from 'child_process';import fs from 'fs';import {MeshoptSimplifier as S} from '/home/claude/assets/node_modules/meshoptimizer/index.js';await S.ready;
const f32=b=>{const x=Buffer.from(b,'base64');return new Float32Array(x.buffer.slice(x.byteOffset,x.byteOffset+x.length))};
const b64=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const D={m:JSON.parse(fs.readFileSync('d2_m.json')),f:JSON.parse(fs.readFileSync('d2_f.json'))};
function make(g,target){const p=f32(g.p),c=g.c?f32(g.c):null,u=g.u?f32(g.u):null,n=p.length/3;const map=new Map(),P=[],C=[],U=[],I=new Uint32Array(n);
 for(let i=0;i<n;i++){const k=[0,1,2].map(a=>Math.round(p[i*3+a]*4000)).join()+(c?c.slice(i*3,i*3+3).join():'')+(u?[0,1].map(a=>Math.round(u[i*2+a]*4096)).join():'');let j=map.get(k);if(j===undefined){j=map.size;map.set(k,j);P.push(p[i*3],p[i*3+1],p[i*3+2]);if(c)C.push(c[i*3],c[i*3+1],c[i*3+2]);if(u)U.push(u[i*2],u[i*2+1])}I[i]=j}
 let idx=I;if(n/3>target){[idx]=S.simplify(I,new Float32Array(P),3,target*3,.02,[])}
 const tris=idx.length/3,fn=[],adj=new Map();
 const key=j=>[0,1,2].map(a=>Math.round(P[j*3+a]*4000)).join();
 for(let t=0;t<tris;t++){const [a,b,d]=[idx[t*3],idx[t*3+1],idx[t*3+2]];const e=[0,1,2].map(q=>P[b*3+q]-P[a*3+q]),h=[0,1,2].map(q=>P[d*3+q]-P[a*3+q]);const N=[e[1]*h[2]-e[2]*h[1],e[2]*h[0]-e[0]*h[2],e[0]*h[1]-e[1]*h[0]];fn.push(N);for(const j of [a,b,d]){const k=key(j);let l=adj.get(k);if(!l)adj.set(k,l=[]);l.push(t)}}
 const unit=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},un=fn.map(unit);
 const om=new Map(),op=[],on=[],oc=[],ou=[],oi=[];
 for(let t=0;t<tris;t++)for(let q=0;q<3;q++){const j=idx[t*3+q];let s=[0,0,0];for(const o of adj.get(key(j)))if(un[o][0]*un[t][0]+un[o][1]*un[t][1]+un[o][2]*un[t][2]>.66)for(let a=0;a<3;a++)s[a]+=fn[o][a];s=unit(s).map(x=>Math.round(x*127));const k=j+':'+s.join();let v=om.get(k);if(v===undefined){v=om.size;om.set(k,v);for(let a=0;a<3;a++){op.push(Math.round(P[j*3+a]*8000));on.push(s[a]);if(c)oc.push(Math.round(Math.min(1,C[j*3+a])**(1/2.2)*255))}if(u)ou.push(Math.round(U[j*2]*16000),Math.round(U[j*2+1]*16000))}oi.push(v)}
 const big=om.size>65535;return {t:tris,p:b64(new Int16Array(op)),n:b64(new Int8Array(on)),c:c?b64(new Uint8Array(oc)):0,u:u?b64(new Int16Array(ou)):0,i:b64(big?new Uint32Array(oi):new Uint16Array(oi)),big:big?1:0}}
const G=D.m.G,T={paint:12000,metal:13000,matte:9000,glass:700,head:1400,tail:400,fw:7000,rw:7000,trim:1800,helmet:4200,visor:500};
const out={bike:{},rider:{},ft:D.m.ft,rt:D.m.rt,seat:D.m.seat};
for(const k of ['paint','metal','matte','glass','head','tail','fw','rw'])out.bike[k]=make(G[k],T[k]);
for(const s of ['m','f']){const g=D[s].G;out.rider[s]={body:make(g.rider,9000),helmet:make(g.helmet,T.helmet),visor:make(g.visor,T.visor),trim:make(g.trim,T.trim),tex:'data:image/webp;base64,'+fs.readFileSync('tex_'+s+'.webp').toString('base64'),head:D[s].head}}
fs.writeFileSync('helm.png',Buffer.from(D.m.HT.split(',')[1],'base64'));out.htex='data:image/webp;base64,'+(()=>{execSync(`python3 helm.py`);return fs.readFileSync('helm.webp').toString('base64')})();let tot=0;for(const k in out.bike){tot+=out.bike[k].t;process.stdout.write(k+' '+out.bike[k].t+', ')}console.log('total',tot,out.rider.m.body.t,out.rider.f.body.t);
fs.writeFileSync('../bike2-model.js','/* Motorcycle: "Race Sport Bike" by vinish.dev, CC BY 4.0, changed. Riders: Microsoft Rocketbox avatars (MIT). See CREDITS.txt. */\nwindow.BIKE2='+JSON.stringify(out)+';\n');
