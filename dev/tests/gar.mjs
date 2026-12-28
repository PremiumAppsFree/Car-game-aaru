import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--allow-file-access-from-files']});
const c=await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:1.25,hasTouch:true,isMobile:true});await c.addInitScript(()=>{localStorage.setItem('marine-circuit',JSON.stringify({pdone:1,driver:1,steer:'wheel',snd:0,car:13,q:0}))});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/race/index.html');await p.waitForFunction(()=>window.game,null,{timeout:60000});await p.waitForTimeout(9000);await p.screenshot({path:'gar.png',timeout:120000});await b.close();
