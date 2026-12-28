import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const p=await b.newPage({viewport:{width:420,height:220}});let er=0;p.on('pageerror',e=>{er++;console.log('ERR',e.stack.slice(0,500))});p.on('console',m=>{if(m.type()==='error'&&!/ERR_/.test(m.text())){er++;console.log(m.text().slice(0,500))}});
await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync('node_modules/three/build/three.min.js'),contentType:'text/javascript'}));
await p.goto('file:///home/claude/race/index.html');await p.waitForFunction(()=>window.game,null,{timeout:60000});await p.evaluate(()=>game.stop());
for(const [o,sec] of [[{mode:2,loc:'coast',way:0},100],[{mode:2,loc:'city',way:1},100],[{mode:3,loc:'village',way:0},100],[{mode:0,loc:'coast'},100],[{mode:4},60]]){
 const t0=Date.now();const r=await p.evaluate(([o,sec])=>{Object.assign(game.opt,{amo:1,cam:0,hcam:1},o);game.weather();const G=game,H=G.HW;let restarts=0,ov={},n=0,mx=0,nan=0,first=null;const st=()=>{G.begin();G.auto(true)};st();
 for(let f=0;f<sec*4;f++){G.go(.25);if(H.on&&H.run().dead){restarts++;st();continue}
  const L=H.on?H.fleet().filter(c=>c.on).map(c=>({n:c.label,u:c.u,z:c.z,W:c.block?c.k.L:c.k.W,L:c.block?c.k.W:c.k.L,wreck:!!c.wreck,s:H.me?.s})):G.cars.map(c=>({n:c.name||'me',x:c.x,z:c.z,h:c.h,W:c.m.k.W||1.9,L:c.m.k.L||4.5}));
  if(o.mode===4)L.length=0;
  for(const c of L)if(!isFinite(c.z)||!isFinite(c.u??c.x))nan++;
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){n++;const a=L[i],c=L[j];let dx,dz;if(H.on){dx=Math.abs(a.u-c.u);dz=Math.abs(a.z-c.z)}else{const X=c.x-a.x,Z=c.z-a.z,s=Math.sin(a.h),k=Math.cos(a.h);dx=Math.abs(X*k-Z*s);dz=Math.abs(X*s+Z*k)}
   const px=(a.W+c.W)/2-dx,pz=(a.L+c.L)/2-dz;if(px>.25&&pz>.25){const k=[a.n,c.n].sort().join('+')+(a.wreck||c.wreck?' w':'');ov[k]=(ov[k]||0)+1;mx=Math.max(mx,Math.min(px,pz));first??=[f/4,k,px.toFixed(2),pz.toFixed(2)]}}}
 return {o,restarts,ov,mx:+mx.toFixed(2),nan,first}},[o,sec]);console.log(JSON.stringify(r),((Date.now()-t0)/1000).toFixed(0)+'s')}
console.log('errors',er);await b.close();
