import {chromium} from '../node_modules/playwright/index.mjs';import fs from 'fs';import {execSync} from 'child_process';import {MeshoptSimplifier as S} from '/home/claude/assets/node_modules/meshoptimizer/index.js';await S.ready;
const f32=b=>{const x=Buffer.from(b,'base64');return new Float32Array(x.buffer.slice(x.byteOffset,x.byteOffset+x.length))},b64=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const W=16,I=12,LIST=fs.readdirSync('../../wt/full-sources/rocketbox-avatars/Adults');const out={W,I,p:{}};
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
for(const name of LIST){const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+process.cwd()+'/peds.html');await p.waitForFunction('window.ready');const d=await p.evaluate(([n,w,i])=>go(n,w,i),[name,W,I]);await p.close();
 const P=[],U=[],SI=[],SW=[],IX=[],N=[];const q=d.parts.filter(x=>x.n>4);
 // atlas: body on the left (512), head and hair stacked on the right (256 each)
 const slot={body:[0,0,512,512],head:[512,0,256,256],opacity:[512,256,256,256],keffiyeh:[512,256,256,256]};const files=[];
 for(const g of q){const k=Object.keys(slot).find(s=>new RegExp(s).test(g.m));if(!k){console.log('skip',g.m);continue}const [ax,ay,aw,ah]=slot[k];files.push([`tex/${name}__${g.m}_color.png`,ax,ay,aw,ah]);
  const p0=f32(g.p),u0=f32(g.u),s0=Buffer.from(g.si,'base64'),w0=f32(g.sw),n=p0.length/3,pm=new Map(),idx=new Uint32Array(n),vp=[],vu=[],vs=[],vw=[];
  for(let i=0;i<n;i++){const key=[0,1,2].map(a=>Math.round(p0[i*3+a]*2000)).join()+'|'+Math.round(u0[i*2]*2048)+','+Math.round(u0[i*2+1]*2048);let j=pm.get(key);if(j===undefined){j=pm.size;pm.set(key,j);vp.push(p0[i*3],p0[i*3+1],p0[i*3+2]);vu.push(u0[i*2],u0[i*2+1]);vs.push(s0[i*3],s0[i*3+1],s0[i*3+2]);vw.push(w0[i*3],w0[i*3+1],w0[i*3+2])}idx[i]=j}
  // smooth normals across seams, from the full mesh
  const nk=new Map(),kk=j=>[0,1,2].map(a=>Math.round(vp[j*3+a]*2000)).join();for(let t=0;t<n;t+=3){const [a,b2,c]=[idx[t],idx[t+1],idx[t+2]],e=[0,1,2].map(x=>vp[b2*3+x]-vp[a*3+x]),h=[0,1,2].map(x=>vp[c*3+x]-vp[a*3+x]),m=[e[1]*h[2]-e[2]*h[1],e[2]*h[0]-e[0]*h[2],e[0]*h[1]-e[1]*h[0]];for(const j of [a,b2,c]){const l=nk.get(kk(j))||[0,0,0];nk.set(kk(j),l.map((x,i)=>x+m[i]))}}
  const tgt=k==='body'?1500:k==='head'?620:Math.min(420,g.n);let ix=idx;if(g.n>tgt)[ix]=S.simplify(idx,new Float32Array(vp),3,tgt*3,.05,k==='opacity'?[]:[]);
  const re=new Map();for(const j of ix){let t=re.get(j);if(t===undefined){t=P.length/3;re.set(j,t);P.push(...[0,1,2].map(a=>Math.round(vp[j*3+a]*10000)));let u=vu[j*2],v=vu[j*2+1];u-=Math.floor(u-1e-6);v-=Math.floor(v-1e-6);U.push(Math.round((ax+1+u*(aw-2))/768*32000),Math.round((ay+1+(1-v)*(ah-2))/512*32000));SI.push(vs[j*3],vs[j*3+1],vs[j*3+2],0);const w=[0,1,2].map(a=>Math.round(vw[j*3+a]*255));SW.push(...w,0);const l=nk.get(kk(j)),z=Math.hypot(...l)||1;N.push(...l.map(x=>Math.round(x/z*127)))}IX.push(t)}}
 fs.writeFileSync('_a.json',JSON.stringify(files));execSync(`python3 -c "
import json;from PIL import Image
W=Image.new('RGBA',(768,512),(60,50,45,255))
for f,x,y,w,h in json.load(open('_a.json')): W.paste(Image.open(f).convert('RGBA').resize((w,h),Image.LANCZOS),(x,y))
W.save('_a.webp',quality=80,method=6,alpha_quality=70);W.convert('RGB').save('at_${name}.png')"`);
 const F=f32(d.F),Q=new Int16Array(F.length);for(let i=0;i<F.length;i++)Q[i]=Math.max(-32767,Math.min(32767,Math.round(F[i]*(i%4===3?8000:16000))));
 out.p[name]={nb:d.nb,dur:d.dur.map(x=>+x.toFixed(3)),p:b64(new Int16Array(P)),n:b64(new Int8Array(N)),u:b64(new Int16Array(U)),si:b64(new Uint8Array(SI)),sw:b64(new Uint8Array(SW)),i:b64(new Uint16Array(IX)),f:b64(Q),tex:'data:image/webp;base64,'+fs.readFileSync('_a.webp').toString('base64')};
 console.log(name,'tris',IX.length/3,'verts',P.length/3,'bones',d.nb,d.dur.map(x=>x.toFixed(2)),q.map(x=>x.m).join(),(JSON.stringify(out.p[name]).length/1024|0)+'K')}
fs.writeFileSync('../peds.js','/* Street people in 3D: Microsoft Rocketbox avatars and recorded motion (MIT), simplified. */\nwindow.PEDS='+JSON.stringify(out)+';\n');await b.close();
