import {chromium} from 'playwright';
const L=(process.argv[2]||'kolkata').split(','),Q=+(process.argv[3]??1),DD=(process.argv[4]||'120').split(',').map(Number),opt=JSON.parse(process.argv[5]||'{}');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--allow-file-access-from-files']});
const c=await b.newContext({viewport:{width:800,height:450},deviceScaleFactor:1,hasTouch:true,isMobile:true});await c.addInitScript(()=>{localStorage.setItem('marine-circuit',JSON.stringify({pdone:1,driver:1,steer:'wheel',snd:0,ver:5,map3:0,hNav:0}))});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').slice(0,400)));p.on('console',m=>m.type()==='error'&&console.log('CON',m.text().slice(0,300)));
await p.goto('file:///home/claude/race/index.html');await p.waitForFunction(()=>window.game,null,{timeout:90000});await p.waitForTimeout(5000);await p.evaluate(()=>game.stop());
for(const loc of L){
await p.evaluate(([loc,Q,o])=>{Object.assign(game.opt,{mode:2,loc,hcam:1,way:0,arrest:0,night:0,wet:0,q:Q,car:8,tra:0},o);dispatchEvent(new Event('resize'));game.setCar(8);game.weather()},[loc,Q,opt]);
await p.evaluate(()=>{game.begin()});await p.waitForTimeout(2500);await p.evaluate(()=>{if(!document.body.dataset.hw)game.begin()});await p.waitForTimeout(1500);
await p.evaluate(()=>{game.auto(1);let s=document.getElementById('hid');if(!s){s=document.createElement('style');s.id='hid';s.textContent='body *{visibility:hidden!important}#view{visibility:visible!important}';document.head.append(s)}});
await p.waitForFunction(()=>{let a=0,b=0;game.HW.S.traverse(o=>{if(o.userData.lmk)a++;if(o.userData.lm)b++});return a===b},null,{timeout:60000}).catch(()=>console.log('no lm'));const ks=await p.evaluate(()=>{const l=[];game.HW.S.traverse(o=>{if(o.userData.lmk&&!l.includes(o.userData.lmk))l.push(o.userData.lmk)});return l});
const keys=ks.length?ks:['-'];
for(const k of keys)for(const D of DD){const r=await p.evaluate(([k,D])=>{const HW=game.HW;const f=()=>{let b=null;HW.S.traverse(o=>{if(o.userData.lmk===k)b=o});if(!b)return null;b.updateWorldMatrix(true,false);return b.matrixWorld.elements[14]-game.cam.position.z};game.go(.05);game.go(.05);let n=0,z=f();while(z!==null&&!(z<D&&z>D-30)&&n++<2600)game.go(.05),z=f();for(let i=0;i<2;i++)game.go(.05);if(k==='-')for(let i=0;i<60;i++)game.go(.05);game.draw();let hl=0;HW.S.traverse(o=>{if(o.userData.lm)hl++});return [hl,z,n,game.R?.info.render.triangles,game.R?.info.render.calls]},[k,D]);
await p.waitForTimeout(300);await p.evaluate(()=>game.draw());await p.screenshot({path:`/tmp/wm_${loc}_${k}_${D}.png`,timeout:120000});console.log(loc,k,D,JSON.stringify(r))}
await p.evaluate(()=>game.menu&&game.menu())}
await b.close();
