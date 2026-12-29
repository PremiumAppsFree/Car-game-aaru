// riders for both bikes: one painted suit per rider, five baked poses as morph targets, one shared helmet
import fs from 'fs';import {execSync} from 'child_process';const {make,f32,b64}=await import('./_mk.mjs');
const rd=(k,s)=>JSON.parse(fs.readFileSync(`d3_${k}_${s}.json`)),PN=['tuck','stop','p','n'];
const body=(d)=>{const p=f32(d.G.rider.p),u=f32(d.G.rider.u),n=p.length/3,PO=[f32(d.PO.base.p),...PN.map(k=>f32(d.PO[k].p))];if(PO.some(q=>q.length!==p.length))throw 'pose size';
 // positions come from the base pose so that every pose shares its vertices
 const P=PO[0],fn=[],adj=new Map(),key=j=>[0,1,2].map(a=>Math.round(P[j*3+a]*4000)).join();for(let t=0;t<n/3;t++){const [a,b,c]=[t*3,t*3+1,t*3+2],e=[0,1,2].map(q=>P[b*3+q]-P[a*3+q]),h=[0,1,2].map(q=>P[c*3+q]-P[a*3+q]);fn.push([e[1]*h[2]-e[2]*h[1],e[2]*h[0]-e[0]*h[2],e[0]*h[1]-e[1]*h[0]]);for(const j of [a,b,c]){const k=key(j);(adj.get(k)||adj.set(k,[]).get(k)).push(t)}}
 const unit=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},om=new Map(),op=[],on=[],ou=[],oi=[],od=PN.map(()=>[]);
 for(let i=0;i<n;i++){let s=[0,0,0];for(const t of adj.get(key(i)))for(let a=0;a<3;a++)s[a]+=fn[t][a];s=unit(s).map(x=>Math.round(x*127));const k=key(i)+'|'+Math.round(u[i*2]*4096)+','+Math.round(u[i*2+1]*4096);let v=om.get(k);if(v===undefined){v=om.size;om.set(k,v);for(let a=0;a<3;a++){op.push(Math.round(P[i*3+a]*8000));on.push(s[a]);PN.forEach((_,q)=>od[q].push(Math.round((PO[q+1][i*3+a]-P[i*3+a])*8000)))}ou.push(Math.round(u[i*2]*16000),Math.round(u[i*2+1]*16000))}oi.push(v)}
 return {t:n/3,p:b64(new Int16Array(op)),n:b64(new Int8Array(on)),c:0,u:b64(new Int16Array(ou)),i:b64(new Uint16Array(oi)),big:0,d:od.map(q=>b64(new Int16Array(q)))}};
const out={PN};const M={race:{m:rd('race','m'),f:rd('race','f')},sport:{m:rd('sport','m'),f:rd('sport','f')}};
for(const k in M)for(const s of ['m','f'])(out[k]??={})[s]={body:body(M[k][s]),h:Object.fromEntries(['base',...PN].map(q=>[q,M[k][s].PO[q].h.map(x=>+x.toFixed(4))]))};
{const d=M.race.m,h=d.PO.base.h,c=Math.cos(-h[3]),s=Math.sin(-h[3]);const loc=g=>{const p=f32(g.p);for(let i=0;i<p.length;i+=3){const x=p[i]-h[0],y=p[i+1]-h[1],z=p[i+2]-h[2];p[i]=x;p[i+1]=y*c-z*s;p[i+2]=y*s+z*c}return {...g,p:b64(p)}};out.helmet={shell:make(loc(d.G.helmet),5600),visor:make(loc(d.G.visor),900),trim:make(loc(d.G.trim),3200)}}
fs.writeFileSync('helm.png',Buffer.from(M.race.m.HT.split(',')[1],'base64'));execSync('python3 helm.py');out.htex='data:image/webp;base64,'+fs.readFileSync('helm.webp').toString('base64');
for(const s of ['m','f']){fs.writeFileSync('_s.png',Buffer.from(M.race[s].STX.split(',')[1],'base64'));execSync(`python3 -c "from PIL import Image;Image.open('_s.png').convert('RGB').save('_s.webp',quality=84,method=6)"`);(out.suit??={})[s]='data:image/webp;base64,'+fs.readFileSync('_s.webp').toString('base64')}
fs.writeFileSync('../riders.js','/* Motorcycle riders: Microsoft Rocketbox avatars (MIT), posed and repainted. Helmet by vinish.dev, CC BY 4.0. */\nwindow.RIDER='+JSON.stringify(out)+';\n');
// the bikes no longer carry their old riders
for(const [f,k] of [['../bike-model.js','BIKE'],['../bike2-model.js','BIKE2']]){const t=fs.readFileSync(f,'utf8'),i=t.indexOf('window.'+k+'=')+8+k.length,o=JSON.parse(t.slice(i).trim().replace(/;$/,''));delete o.rider;delete o.htex;fs.writeFileSync(f,t.slice(0,i)+JSON.stringify(o)+';\n')}
