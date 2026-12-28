import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:880,height:412},hasTouch:true,isMobile:true});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));p.on('console',m=>{if(m.type()==='error'&&!/ERR_/.test(m.text()))console.log(m.text().slice(0,900))});
await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync('node_modules/three/build/three.min.js'),contentType:'text/javascript'}));
await p.goto('file:///home/claude/race/index.html');await p.waitForFunction(()=>window.game,null,{timeout:60000});await p.evaluate(()=>game.stop());
const shot=async n=>{await p.evaluate(()=>game.draw());await p.screenshot({path:'s_'+n+'.png',timeout:60000})};
await p.evaluate(()=>{game.opt.steer='wheel';document.body.dataset.steer='wheel';game.frame(.1)});await p.click('[data-t=race]');await shot('m');
const run=(o,t,cam)=>p.evaluate(([o,t,cam])=>{Object.assign(game.opt,o);game.opt.hcam=cam;game.weather();game.begin();game.auto(1);let n=0;while(n++<t&&!game.HW.run().dead)game.go(1);game.frame(.05);return JSON.stringify([game.me.s|0,game.HW.run().dead,game.R.info.render.calls,game.R.info.render.triangles])},[o,t,cam]);
console.log('village',await run({mode:2,loc:'village',night:0,way:0},10,0));await shot('v1');
console.log('snow',await run({loc:'snow'},10,1));await shot('v2');
console.log('desert night',await run({loc:'desert',night:1},10,0));await shot('v3');
console.log('coast night high',await run({loc:'coast',night:1,way:1},9,1));await p.evaluate(()=>{game.lightSw();game.frame(.03)});await shot('v4');
console.log('horn yields',await p.evaluate(()=>{Object.assign(game.opt,{loc:'coast',night:0,way:0,mode:2});game.begin();game.auto(false);const f=game.HW.fleet();f.forEach(c=>{c.on=false;c.g.visible=false});const c=f[0];Object.assign(c,{on:true,lane:1,to:1,dir:1,u:-1.8,lu:0,v0:20,v:20,z:20,rel:20,sig:0,think:99,brk:0,done:false});c.g.visible=true;game.me.u=-1.8;game.me.v=20;game.opt.auto=0;game.SFX.press(1);const on=game.SFX.on;for(let i=0;i<90;i++){game.me.v=Math.max(game.me.v,18);game.frame(.033)}game.SFX.press(0);game.opt.auto=1;return JSON.stringify([on,'lane',c.lane,c.u.toFixed(1)])}));
// police: hit a car -> heat; police mode
console.log('hit brings police',await p.evaluate(()=>{game.begin();const f=game.HW.fleet();f.forEach(c=>{c.on=false;c.g.visible=false});const c=f[1];Object.assign(c,{on:true,lane:1,to:1,dir:1,u:-1.8,lu:0,v0:15,v:15,z:30,rel:30,sig:0,think:99,brk:0,done:false});c.g.visible=true;game.me.u=-1.8;game.me.v=30;for(let i=0;i<80;i++)game.frame(.033);return JSON.stringify([game.HW.pol,game.HW.COPS.filter(c=>c.on).map(c=>(c.z-game.me.s)|0)])}));
console.log('police mode',await p.evaluate(()=>{Object.assign(game.opt,{mode:3,loc:'city',hcam:1});game.weather();game.begin();game.auto(1);const o=[];for(let i=0;i<40&&!game.HW.run().dead;i++){game.go(1);if(i%5==4)o.push([game.me.s|0,game.HW.pol.heat.toFixed(1),game.HW.COPS.filter(c=>c.on).map(c=>((c.z-game.me.s)|0)+(c.block?'b':'')).join(',')].join(':'))}return o.join(' | ')}));await shot('p1');
console.log('arrest',await p.evaluate(()=>{Object.assign(game.opt,{loc:'coast',hcam:1});game.begin();game.auto(false);game.opt.auto=0;let i=0;while(!game.HW.run().dead&&i++<700){game.inp.b=1;game.frame(.033)}const r=[i,game.HW.run().busted];for(let k=0;k<20;k++)game.frame(.033);return JSON.stringify(r)}));await shot('p2');
await p.evaluate(()=>{for(let k=0;k<90;k++)game.frame(.033);game.opt.auto=1});await shot('p3');
// arena
console.log('arena',await p.evaluate(()=>{Object.assign(game.opt,{mode:4,cam:0,night:0});game.weather();game.setCar(3);game.begin();game.go(3.6);const o=[];let mx=0;for(let i=0;i<70;i++){game.inp.g=1;game.inp.n=1;game.inp.s=0;game.go(.1);mx=Math.max(mx,game.me.y);if(game.me.air&&!window.sh){window.sh=1;o.push('air at '+i/10+' v '+(game.me.v*3.6|0));for(let k=0;k<12;k++)game.frame(.033);break}}return o+' y '+mx.toFixed(1)}));await shot('a1');
console.log('arena land',await p.evaluate(()=>{game.inp.n=0;game.go(3);game.auto(false);let o=[];for(let i=0;i<80;i++){game.inp.h=i%20<12?1:0;game.inp.s=1;game.go(.1)}return JSON.stringify([game.AR.run(),game.me.dm.list,game.me.x|0,game.me.z|0,game.me.y])}));await shot('a2');
console.log('arena end',await p.evaluate(()=>{game.inp.h=0;game.inp.s=.3;game.go(115);return JSON.stringify([game.AR.run().over,document.getElementById('dT').textContent,document.getElementById('done').hidden])}));
// circuit night
console.log('circuit',await p.evaluate(()=>{Object.assign(game.opt,{mode:0,night:1,cam:0,laps:2});game.weather();game.setCar(1);game.begin();game.auto(true);game.go(12);return game.state}));await shot('n1');
console.log(await p.evaluate(()=>{let n=0;while(!game.me.fin&&n++<250)game.go(1);game.go(3);return document.getElementById('dT').textContent}));
await b.close();
