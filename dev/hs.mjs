import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--allow-file-access-from-files']});
const [,,file='dist',orient='L',car='4',angs='0,60,140',drv='1',tag='h']=process.argv;const L=orient==='L';
const c=await b.newContext({viewport:L?{width:800,height:360}:{width:393,height:800},hasTouch:true,isMobile:true,deviceScaleFactor:1.5});
await c.addInitScript(o=>localStorage.setItem('marine-circuit',JSON.stringify({ver:5,pdone:1,snd:0,q:1,gift:1,hcam:0,v33:1,tiltN:1,loc:'coast',bmp:0,mode:2,tra:0,steer:'wheel',grabN:1,...o})),{car:+car,driver:+drv});
const p=await c.newPage();p.setDefaultTimeout(90000);p.on('pageerror',e=>console.log('ERR',(e.stack||'').slice(0,400)));p.on('console',m=>{if(/rror/.test(m.text())&&!/GL Driver/.test(m.text()))console.log('C',m.text().slice(0,400))});
await p.goto(`file:///home/claude/race/${file}/index.html`);await p.waitForFunction(()=>window.game);await p.evaluate(async i=>{game.stop();await game.ready();await game.files(i)},+car);
await p.evaluate(()=>{game.begin();game.auto(1);game.go(6)});await p.waitForTimeout(1500);
let n=0;for(const a of angs.split(',')){await p.evaluate(a=>{window.__wh=+a;game.wheel?.(+a);game.inp.s=0;game.go(.3);game.draw();const k=game.me.m.k;for(let i=0;i<120;i++)game.HW.hnd.step(k,.016);game.draw()},a);await p.waitForTimeout(300);await p.evaluate(()=>game.draw());await p.screenshot({path:`hn/${tag}${n++}.png`})}
console.log(await p.evaluate(()=>JSON.stringify({g:game.HW.hnd?.G,rig:!!game.HW.hnd?.rig,cock:document.body.dataset.cock,grab:document.body.dataset.grab})));await b.close();
