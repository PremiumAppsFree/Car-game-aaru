import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const errs=[];
for(const [w,h,tag] of [[844,390,'L'],[390,844,'P']]){
const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true});await c.addInitScript(()=>{localStorage.setItem('marine-circuit',JSON.stringify({pdone:1,driver:1,steer:'wheel'}))});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync('node_modules/three/build/three.min.js'),contentType:'text/javascript'}));
await p.goto('file:///home/claude/race/index.html');await p.waitForFunction(()=>window.game,null,{timeout:60000});await p.waitForTimeout(1500);
await p.evaluate(()=>HUDL.open());await p.waitForTimeout(400);await p.screenshot({path:`hl_${tag}0.png`});
// drag the brake to the middle and make it bigger
const r=await p.evaluate(()=>{const e=document.querySelector('#hedit [data-ed="bB"]'),q=e.getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]});
await p.mouse.move(r[0],r[1]);await p.mouse.down();await p.mouse.move(w*.5,h*.62,{steps:6});await p.mouse.up();
await p.evaluate(()=>{const s=document.getElementById('heS');s.value=150;s.oninput()});await p.screenshot({path:`hl_${tag}1.png`});
await p.click('#heOk');
await p.evaluate(()=>{Object.assign(game.opt,{steer:'wheel',mode:2,hcam:1,loc:'coast',snd:0,arrest:0});game.weather();game.begin();game.auto(1);for(let k=0;k<30;k++)game.go(.05);game.draw()});await p.waitForTimeout(500);
const pos=await p.evaluate(()=>{const q=document.getElementById('bB').getBoundingClientRect();return [Math.round(q.x+q.width/2),Math.round(q.y+q.height/2),Math.round(q.width)]});console.log(tag,'brake centre',pos,'saved',await p.evaluate(()=>localStorage.getItem('mc-hud')));
await p.screenshot({path:`hl_${tag}2.png`});await c.close()}
console.log('errors',errs);await b.close();
