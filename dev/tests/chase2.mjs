import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const car=+process.argv[2],secs=+(process.argv[3]||120),shots=(process.argv[4]||'').split(',').filter(Boolean).map(Number);
const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));
await p.addInitScript(()=>{let x=12345;Math.random=()=>((x=(x*1103515245+12345)%2147483648)/2147483648)});await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync('node_modules/three/build/three.min.js'),contentType:'text/javascript'}));
await p.goto('file:///home/claude/race/index.html');await p.waitForFunction(()=>window.game,null,{timeout:60000});await p.evaluate(()=>game.stop());
await p.evaluate(car=>{Object.assign(game.opt,{steer:'wheel',mode:2,hcam:1,loc:'coast',night:0,way:0,snd:0,arrest:1});game.setCar(car);game.weather();game.begin();game.auto(1);game.go(1);const H=game.HW,me=game.me,F=H.fleet();for(const c of F){c.on=false;c.g.visible=false}const c=F.find(c=>c.t===5)||F[0];Object.assign(c,{on:true,lane:2,to:2,u:me.u,z:me.s+14,v:4,v0:4,dir:1,wreck:false,think:99,lu:0,brk:0,done:true});c.g.visible=true;me.v=20},car);
let t=0,log=[],n=0;
while(t<secs){const r=await p.evaluate(()=>{for(let i=0;i<40;i++){game.go(.05);for(const c of game.HW.fleet())if(!c.pol&&!c.block&&c.on&&Math.abs(c.z-game.me.s)<60&&game.HW.run().caught){c.on=false;c.g.visible=false}}const r=game.HW.run(),me=game.me,P=game.HW.COPS.filter(c=>c.on);const ch=game.HW.ch?.();return {kmh:Math.round(me.v*3.6),flat:r.flat||0,limp:r.limp||0,bust:!!r.busted,caught:!!r.caught,esc:r.esc,cops:P.map(c=>Math.round(c.z-me.s)),sub:document.querySelector('#chaseT')?.textContent||'',cut:!document.querySelector('#cut').hidden}});
 t+=2;log.push(t+'s '+JSON.stringify(r));if(shots.includes(t)){await p.evaluate(()=>game.draw());await p.screenshot({path:`ch2_${car}_${n++}.png`})}if(r.cut)break}
console.log(log.join('\n'));await b.close();
