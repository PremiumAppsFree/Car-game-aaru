import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const p=await b.newPage({viewport:{width:880,height:412},hasTouch:true,isMobile:true});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));p.on('console',m=>{if(m.type()==='error'&&!/ERR_/.test(m.text()))console.log(m.text().slice(0,600))});
await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync('node_modules/three/build/three.min.js'),contentType:'text/javascript'}));
await p.goto('file:///home/claude/race/index.html');await p.waitForFunction(()=>window.game,null,{timeout:60000});await p.evaluate(()=>game.stop());
const shot=async n=>{await p.evaluate(()=>game.draw());await p.screenshot({path:'s_'+n+'.png',timeout:60000})};
await p.evaluate(()=>{game.opt.steer='wheel';document.body.dataset.steer='wheel';game.setCar(5);window.put=(i,lane,z,v)=>{const c=game.HW.fleet()[i];Object.assign(c,{on:true,lane,to:lane,dir:1,u:[-5.4,-1.8,1.8,5.4][lane],lu:0,v0:v,v,z,rel:z,sig:0,think:99,brk:0,done:false});c.g.visible=true;return c};window.solo=()=>game.HW.fleet().forEach(c=>{c.on=false;c.g.visible=false})});
// moderate hit: survive with damage, then a pile-up
console.log('moderate',await p.evaluate(()=>{game.opt.hcam=1;game.begin();solo();const a=put(0,1,40,18);put(4,1,53,18);put(8,1,64,18);game.me.u=-1.6;game.me.v=36;game.opt.auto=0;let i=0;while(!game.HW.run().hit.length&&i++<80)game.frame(.033);for(let k=0;k<12;k++)game.frame(.033);return JSON.stringify({i,dead:game.HW.run().dead,me:game.me.dm,v:game.me.v,hit:game.HW.run().hit.map(h=>[h.label,game.DMG.total(h.dm),h.dm.list]),bits:game.DMG.bits.filter(b=>b.o.visible).length})}));await shot('d1');
await p.evaluate(()=>{for(let k=0;k<40;k++)game.frame(.033)});await shot('d2');console.log('pile',await p.evaluate(()=>JSON.stringify(game.HW.run().hit.map(h=>[h.label,game.DMG.total(h.dm)]))));
await p.evaluate(()=>{game.opt.hcam=0;game.frame(.03);game.frame(.03);game.frame(.03)});await shot('d3');
// fatal in cockpit
console.log('fatal',await p.evaluate(()=>{game.begin();solo();put(13,1,45,14);put(1,1,58,14);put(2,2,50,14);game.me.u=-1.6;game.me.v=62;let i=0;while(!game.HW.run().dead&&i++<120)game.frame(.033);for(let k=0;k<6;k++)game.frame(.033);return JSON.stringify([i,game.HW.run().dead,game.me.dm])}));await shot('d4');
await p.evaluate(()=>{for(let k=0;k<100;k++)game.frame(.033)});await shot('d5');await p.evaluate(()=>{const e=document.getElementById('done');e.scrollTop=260});await shot('d6');
console.log('pile-up',await p.evaluate(()=>{game.opt.hcam=1;game.begin();solo();put(0,1,45,10);put(4,1,51,10);put(8,2,50,10);put(12,1,60,10);game.me.u=-1.8;game.me.v=44;let i=0;for(;i<110;i++)game.frame(.033);return JSON.stringify([game.HW.run().hit.map(h=>[h.label,game.DMG.total(h.dm)]),game.HW.run().pile])}));
// repair on restart
console.log('restart clean',await p.evaluate(()=>{game.begin();return JSON.stringify([game.me.dm,game.HW.fleet().filter(c=>c.dm).length])}));
// side swipe + wall
console.log('swipe',await p.evaluate(()=>{solo();put(0,2,4,30);game.me.u=-1;game.me.v=33;game.opt.auto=1;for(let k=0;k<30;k++){game.inp.s=1;game.inp.an=1;game.frame(.033)}return JSON.stringify([game.me.dm,game.HW.run().hit.map(h=>[h.label,h.dm.list])])}));
// circuit
console.log('circuit',await p.evaluate(()=>{game.opt.mode=0;game.opt.cam=0;game.setCar(0);game.begin();game.auto(false);game.opt.auto=1;game.inp.s=0;game.go(13);const o=game.cars.map(c=>[c.name,game.DMG.total(c.dm)]);return JSON.stringify([o,game.me.dm.list])}));await shot('d7');
await p.evaluate(()=>document.getElementById('bPause').click());await shot('d8');await p.evaluate(()=>document.getElementById('resume').click());
console.log('bot race',await p.evaluate(()=>{const o=[];for(const w of [0,1]){game.opt.laps=2;game.opt.wet=w;game.weather();game.begin();game.auto(true);let n=0;while(!game.me.fin&&n++<250)game.go(1);game.go(3);o.push(document.getElementById('dT').textContent,game.cars.map(c=>game.DMG.total(c.dm))+'')}return o.join(' | ')}));
console.log('highway bot',await p.evaluate(()=>{const o=[];game.opt.mode=2;for(let k=0;k<4;k++){game.opt.way=k%2;game.opt.loc=['coast','desert','city','coast'][k];game.begin();game.auto(1);let n=0;while(n++<100&&!game.HW.run().dead)game.go(1);o.push([game.me.s|0,game.HW.run().over,game.HW.run().hit.length,game.DMG.total(game.me.dm),game.HW.run().dead].join('/'))}return o.join('  ')}));
await p.setViewportSize({width:412,height:860});await p.evaluate(()=>{window.dispatchEvent(new Event('resize'));game.opt.way=0;game.opt.hcam=1;game.begin();game.auto(false);solo();put(4,1,40,14);game.me.u=-1.4;game.me.v=36;let i=0;while(!game.HW.run().hit.length&&i++<80)game.frame(.033);for(let k=0;k<14;k++)game.frame(.033)});await shot('p1');
await b.close();
