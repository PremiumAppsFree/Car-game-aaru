// builds player-cars.js from open-licence models (see credits.txt)
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {MeshoptSimplifier as S} from 'meshoptimizer';import sharp from 'sharp';import fs from 'fs';
await S.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS),OUT='/home/claude/team3/D2/player-cars.js',D='/tmp/d2m/';
const docs={},doc=async f=>docs[f]??=await io.read(D+f),raws={};
const raw=async f=>{if(raws[f])return raws[f];const {data,info}=await sharp(f).removeAlpha().raw().toBuffer({resolveWithObject:true});return raws[f]={d:data,w:info.width,h:info.height}};
const samp=(t,u,v)=>{u-=Math.floor(u);v-=Math.floor(v);const x=Math.min(t.w-1,u*t.w|0),y=Math.min(t.h-1,v*t.h|0),k=(y*t.w+x)*3;return [t.d[k],t.d[k+1],t.d[k+2]]};
const mul=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
const nrmM=(m,n)=>{// inverse transpose through cofactors
 const a=m[0],b=m[4],c=m[8],d=m[1],e=m[5],f=m[9],g=m[2],h=m[6],i=m[10];const r=[(e*i-f*h)*n[0]+(f*g-d*i)*n[1]+(d*h-e*g)*n[2],(c*h-b*i)*n[0]+(a*i-c*g)*n[1]+(b*g-a*h)*n[2],(b*f-c*e)*n[0]+(c*d-a*f)*n[1]+(a*e-b*d)*n[2]];const s=Math.sign(a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g))||1,l=Math.hypot(...r)*s||1;return r.map(x=>x/l)};
// every primitive as world-space triangles
export const prims=async f=>{const L=[];for(const n of (await doc(f)).getRoot().listNodes()){const m=n.getMesh();if(!m)continue;const W=n.getWorldMatrix(),par=n.getParentNode?.()?.getName?.()||'';for(const p of m.listPrimitives()){const P=p.getAttribute('POSITION'),N=p.getAttribute('NORMAL'),U=p.getAttribute('TEXCOORD_0'),I=p.getIndices(),c=P.getCount(),o={node:n.getName(),par,mat:p.getMaterial()?.getName()||'',p:[],n:[],u:[],i:I?Array.from(I.getArray()):Array.from({length:c},(_,i)=>i)};const t=[];for(let i=0;i<c;i++){o.p.push(mul(W,P.getElement(i,t).slice()));o.n.push(N?nrmM(W,N.getElement(i,t).slice()):[0,1,0]);o.u.push(U?U.getElement(i,t).slice(0,2):[0,0])}if(W[0]*(W[5]*W[10]-W[9]*W[6])-W[4]*(W[1]*W[10]-W[9]*W[2])+W[8]*(W[1]*W[6]-W[5]*W[2])<0)for(let k=0;k<o.i.length;k+=3)[o.i[k],o.i[k+1]]=[o.i[k+1],o.i[k]];L.push(o)}}return L};
const b64=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const group=()=>({p:[],n:[],u:[],c:[],i:[]});
const push=(g,o,fx,col)=>{const b=g.p.length;for(let i=0;i<o.p.length;i++){const [p,n]=fx(o.p[i],o.n[i]);g.p.push(p);g.n.push(n);g.u.push(o.u[i]);g.c.push(typeof col==='function'?col(o,i):col||[255,255,255])}for(const k of o.i)g.i.push(k+b)};
const enc=(g,target,err,f)=>{const n=g.p.length,P=new Float32Array(n*3),A=new Float32Array(n*8);for(let i=0;i<n;i++){P.set(g.p[i],i*3);A.set([...g.n[i],...g.u[i],...g.c[i].map(x=>x/255)],i*8)}
 // weld identical corners first
 const key=new Map(),mp=new Uint32Array(n);for(let i=0;i<n;i++){const k=[...g.p[i].map(x=>Math.round(x*1e4)),...g.n[i].map(x=>Math.round(x*40)),...(f.u?g.u[i].map(x=>Math.round(x*2000)):[]),...(f.c?g.c[i]:[])].join();if(!key.has(k))key.set(k,i);mp[i]=key.get(k)}
 let I=new Uint32Array(g.i.map(k=>mp[k]));I=I.filter((_,k)=>{const a=k-k%3;return I[a]!==I[a+1]&&I[a+1]!==I[a+2]&&I[a]!==I[a+2]});let e=0;
 if(I.length/3>target){[I,e]=S.simplifyWithAttributes(I,P,3,A,8,[.5,.5,.5,f.u?.6:0,f.u?.6:0,f.c?.6:0,f.c?.6:0,f.c?.6:0],null,Math.round(target)*3,err,['LockBorder'].slice(0,f.lock?1:0));if(I.length/3>target*1.35){const [J,e2]=S.simplifySloppy?S.simplifySloppy(I,P,3,null,Math.round(target)*3,err*2):[I,e];if(f.sloppy){I=J;e=e2}}}
 const m=new Map(),ix=[];for(const k of I){if(!m.has(k))m.set(k,m.size);ix.push(m.get(k))}const v=m.size,p=new Int16Array(v*3),no=new Int8Array(v*3),u=new Uint16Array(v*2),c=new Uint8Array(v*3);for(const [k,j] of m){p.set(g.p[k].map(x=>Math.max(-32767,Math.min(32767,Math.round(x*1e4)))),j*3);no.set(g.n[k].map(x=>Math.round(x*127)),j*3);const q=g.u[k].map(x=>x-Math.floor(x));u.set(q.map(x=>Math.round(x*65535)),j*2);c.set(g.c[k],j*3)}
 const o={v,t:ix.length/3,p:b64(p),n:b64(no),i:b64(v<65536?new Uint16Array(ix):new Uint32Array(ix))};if(f.u)o.u=b64(u);if(f.c)o.c=b64(c);return [o,e]};
const FL={paint:{u:1},head:{c:1},tail:{c:1},black:{},glass:{},metal:{c:1},red:{},inner:{c:1},wheel:{c:1},cal:{c:1},lensF:{u:1},lensR:{u:1}};
export const car=async(id,cfg)=>{const G={},out={hi:{},lo:{}};await cfg.fill((role,o,fx,col)=>push(G[role]??=group(),o,fx,col));
 const bb=[[9,-9],[9,-9],[9,-9]];for(const r in G)if(r!=='wheel'&&r!=='cal')for(const p of G[r].p)p.forEach((x,k)=>{bb[k][0]=Math.min(bb[k][0],x);bb[k][1]=Math.max(bb[k][1],x)});
 let T=0,TL=0;for(const r in G){const tr=G[r].i.length/3,[hi,e]=enc(G[r],Math.min(tr,cfg.tri?.[r]??tr),.02,FL[r]);const [lo]=enc(G[r],Math.max(60,Math.min(tr,(cfg.tri?.[r]??tr)*.16)),.09,{...FL[r],sloppy:r!=='paint'});out.hi[r]=hi;out.lo[r]=lo;T+=hi.t;TL+=lo.t;console.log('  ',id,r,tr|0,'->',hi.t,'lo',lo.t,'err',e.toFixed(4))}
 console.log(id,'hi',T,'lo',TL,'box',bb.map(b=>b.map(x=>+x.toFixed(2))));out.box=bb.map(b=>b.map(x=>+x.toFixed(3)));if(cfg.map)out.map=await cfg.map();Object.assign(out,cfg.meta||{});return out};
// atlas: rgb = colour, or a grey shade where the body paint goes; alpha 1 = paint, .5 = not paint
export const atlas=async(f,size,isPaint,shade,extra)=>{const s=await sharp(f).removeAlpha().raw().toBuffer({resolveWithObject:true}),w=s.info.width,h=s.info.height,o=Buffer.alloc(w*h*4);const ex=extra?await extra(w,h):null;for(let i=0;i<w*h;i++){let c=[s.data[i*3],s.data[i*3+1],s.data[i*3+2]];const x=i%w,y=i/w|0,m=isPaint(c,x/w,y/h,ex,i);if(m){const v=Math.max(0,Math.min(255,shade(c,ex,i)));c=[v,v,v]}else if(ex?.col)c=ex.col(c,i,x/w,y/h);o.set([...c,m?255:128],i*4)}
 return (await sharp(o,{raw:{width:w,height:h,channels:4}}).resize(size[0],size[1],{kernel:'lanczos3'}).webp({quality:80,alphaQuality:90,exact:true}).toBuffer()).toString('base64')};
export {raw,samp,io,S,sharp,OUT,docs,doc,b64};
