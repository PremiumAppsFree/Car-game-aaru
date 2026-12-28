import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync('node_modules/three/build/three.min.js'),contentType:'text/javascript'}));
await p.goto('file:///home/claude/race/index.html');await p.waitForFunction(()=>window.game,null,{timeout:60000});await p.evaluate(()=>game.stop());
let i=0;for(const o of [{mode:2,loc:'city',wet:0,night:0},{mode:2,loc:'coast',wet:1,night:0},{mode:3,loc:'city',wet:1,night:1},{mode:0,loc:'coast',wet:0,night:1}]){
await p.evaluate(o=>{Object.assign(game.opt,{steer:'wheel',hcam:1,way:0,snd:0,arrest:0},o);game.weather();game.begin();game.auto(1);for(let k=0;k<60;k++)game.go(.05);game.draw()},o);await p.screenshot({path:`lk${i++}.png`})}
console.log('errors',errs);await b.close();
