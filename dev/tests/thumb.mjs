import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--allow-file-access-from-files']});
const c=await b.newContext({viewport:{width:640,height:360},deviceScaleFactor:1.25,hasTouch:true,isMobile:true});await c.addInitScript(()=>{localStorage.setItem('marine-circuit',JSON.stringify({pdone:1,driver:1,steer:'wheel',snd:0}))});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/race/index.html');await p.waitForFunction(()=>window.game,null,{timeout:60000});await p.waitForTimeout(6000);await p.evaluate(()=>game.stop());
for(const o of [{mode:2,loc:'coast'},{mode:2,loc:'village'},{mode:2,loc:'city'},{mode:2,loc:'desert'},{mode:2,loc:'snow'},{mode:2,loc:'mumbai'},{mode:2,loc:'dhaka'},{mode:2,loc:'dubai'},{mode:2,loc:'london'},{mode:2,loc:'newyork'},{mode:0,n:140,f:'circuit'},{mode:1,n:30,f:'arena'}]){
await p.evaluate(o=>{Object.assign(game.opt,{hcam:1,way:0,arrest:0,night:0,wet:0,q:1,car:8},o);dispatchEvent(new Event('resize'));game.setCar(8);game.weather();game.begin();game.auto(1);for(let k=0;k<(o.n||60);k++)game.go(.05);game.FX.s=1;game.draw()},o);await p.waitForTimeout(400);
await p.evaluate(()=>{for(let k=0;k<2;k++)game.go(.05);game.draw();let s=document.getElementById('hid');if(!s){s=document.createElement('style');s.id='hid';s.textContent='body *{visibility:hidden!important}#view{visibility:visible!important}';document.head.append(s)}});
await p.screenshot({path:`/tmp/th_${o.f||o.loc}.png`,timeout:120000});console.log(o.f||o.loc);await p.evaluate(()=>game.menu&&game.menu())}
await b.close();
