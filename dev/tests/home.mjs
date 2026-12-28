import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const errs=[];let i=0;
for(const [w,h,pre] of [[390,844,null],[390,844,{pdone:1,driver:2,lang:'bn',country:'bd'}],[844,390,{pdone:1,driver:1,lang:'hi',country:'in'}]]){
const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true});if(pre)await c.addInitScript(p=>{localStorage.setItem('marine-circuit',JSON.stringify(p))},pre);const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync('node_modules/three/build/three.min.js'),contentType:'text/javascript'}));
await p.goto('file:///home/claude/race/index.html');await p.waitForFunction(()=>window.game,null,{timeout:60000});await p.waitForTimeout(4000);await p.screenshot({path:`hm${i++}.png`});await c.close()}
console.log('errors',errs);await b.close();
