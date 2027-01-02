import {chromium} from 'playwright';
const [W,H]=(process.argv[2]||'900x430').split('x').map(Number),step=(process.argv[3]||'menu').split(','),thr=+(process.argv[4]||1),o2=JSON.parse(process.argv[5]||'{}'),tag=process.argv[6]||'g';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--allow-file-access-from-files']});
const c=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:+(process.env.DPR||1),hasTouch:true,isMobile:true});await c.addInitScript(o=>{localStorage.setItem('marine-circuit',JSON.stringify(o))},{ver:5,pdone:1,driver:1,snd:0,car:20,gift:1,v33:1,tiltN:1,mode:2,loc:'agra',q:0,...o2});
const p=await c.newPage();p.setDefaultTimeout(120000);p.on('pageerror',e=>console.log('ERR',(e.stack||'').slice(0,600)));p.on('console',m=>{const t=m.text();if(/error|warn/i.test(m.type())&&!/GPU stall|GL Driver|deprecated|eadback|useProgram|too many/.test(t))console.log('C',t.slice(0,600))});
await p.goto('file:///home/claude/race/dist/index.html');await p.waitForFunction(()=>window.game);await p.evaluate(()=>game.ready());await p.waitForTimeout(1500);
if(thr>1){const s=await c.newCDPSession(p);await s.send('Emulation.setCPUThrottlingRate',{rate:thr})}
const gaps=()=>p.evaluate(()=>{window.__g=[];let l=performance.now();const f=t=>{const n=performance.now();__g.push(n-l);l=n;window.__gr=requestAnimationFrame(f)};cancelAnimationFrame(window.__gr);f()});
const max=async n=>console.log(n,'longest gap ms',await p.evaluate(()=>{const g=__g.slice(1);cancelAnimationFrame(window.__gr);return [Math.round(Math.max(...g)),g.length,g.sort((a,b)=>b-a).slice(0,6).map(Math.round).join()]}));
const shot=async n=>{await p.screenshot({path:`/tmp/gl_${tag}_${n}.png`,timeout:60000})};
for(const s of step){const [k,a]=s.split(':');
 if(k==='menu'){await gaps();await p.evaluate(()=>{document.querySelector('[data-l=world]').click()});await p.waitForFunction(()=>game.GLOBE.ready);await p.waitForTimeout(3500);await max('open');await shot('menu')}
 if(k==='pick'){await gaps();await p.evaluate(a=>{const G=game.GLOBE;G.pick(G.find(a))},a);await p.waitForTimeout(2600);await max('pick '+a);await shot('pick_'+a.replace(/\W/g,''))}
 if(k==='world'){await p.evaluate(()=>document.querySelector('[data-r9=w]').click());await p.waitForTimeout(2600);await shot('world')}
 if(k==='tap'){const [x,y]=a.split('/').map(Number);await p.touchscreen.tap(x,y);await p.waitForTimeout(2000);await shot('tap')}
 if(k==='zoom'){await p.evaluate(()=>{for(let i=0;i<5;i++)document.querySelector('.glz [data-z]').click()});await p.waitForTimeout(1500);await shot('zoom')}
 if(k==='go'){await gaps();const t=Date.now();await p.evaluate(()=>{document.querySelector('.glg').click()});await p.waitForFunction(()=>!game.GLOBE.on&&game.state!=='menu');console.log('begin after',Date.now()-t);await p.waitForTimeout(300);await shot('veil');await p.waitForFunction(()=>document.getElementById('veil').hidden&&!game.HOLD.on);console.log('there after',Date.now()-t);await p.waitForTimeout(1500);await max('go');await shot('there')}
 if(k==='map'){await gaps();await p.evaluate(()=>document.getElementById('jmap').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForFunction(()=>game.GLOBE.ready);await p.waitForTimeout(3000);await max('map in game');await shot('ingame')}
 if(k==='thumb'){await p.evaluate(()=>{const s=document.createElement('style');s.textContent='body *{visibility:hidden!important}#view{visibility:visible!important}';document.head.append(s);game.GLOBE.fly(74,20,3.55)});await p.waitForTimeout(2500);await shot('thumb')}
 if(k==='close'){await p.evaluate(()=>game.GLOBE.close());await p.waitForTimeout(800);await shot('closed')}
}
await b.close();
