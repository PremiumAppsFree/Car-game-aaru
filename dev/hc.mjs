import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--allow-file-access-from-files']});
const [,,orient='L',cars='4',drv='1',tag='c',ang='0']=process.argv;const L=orient==='L';
for(const car of cars.split(',')){const c=await b.newContext({viewport:L?{width:800,height:360}:{width:393,height:800},hasTouch:true,isMobile:true,deviceScaleFactor:1});
await c.addInitScript(o=>localStorage.setItem('marine-circuit',JSON.stringify({ver:5,pdone:1,snd:0,q:1,gift:1,hcam:0,cam:2,v33:1,tiltN:1,loc:'coast',bmp:0,mode:2,tra:0,steer:'wheel',grabN:1,...o})),{car:+car,driver:+drv});
const p=await c.newPage();p.setDefaultTimeout(60000);p.on('pageerror',e=>console.log(car,'ERR',(e.stack||'').slice(0,400)));
await p.goto(`file:///home/claude/race/dist/index.html`);await p.waitForFunction(()=>window.game);await p.evaluate(async i=>{game.stop();await game.files(i);await game.ready()},+car);
if(process.env.NA)await p.evaluate(()=>{window.__au=0});await p.evaluate(()=>{game.begin();game.auto(window.__au??1);game.go(2);game.draw()});await p.waitForTimeout(500);
await p.evaluate(a=>{game.wheel(+a);game.draw();const k=game.me.m.k;for(let i=0;i<90;i++)game.HW.hnd.step(k,.016);game.draw()},ang);await p.screenshot({path:`hn/${tag}${car}.png`});
if(process.argv[7]){const G=await p.evaluate(()=>{game.wheel(null);return game.HW.hnd.G});const cd=await c.newCDPSession(p);const T=(t,x,y)=>cd.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y,id:1}]});const o=[];
 const drag=async(cx,cy,r,a0,a1,nm)=>{const at=a=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r];await T('touchStart',...at(a0));for(let i=1;i<=6;i++)await T('touchMove',...at(a0+(a1-a0)*i/6));o.push(nm+':'+await p.evaluate(()=>{game.go(.05);return game.inp.s.toFixed(2)+' el '+document.elementFromPoint(1,1).id}));await T('touchEnd');await p.evaluate(()=>{for(let i=0;i<60;i++)game.go(.05)});o.push('back '+await p.evaluate(()=>game.inp.s.toFixed(2)))};
 await drag(G.x,G.y,G.rx,Math.PI,Math.PI+1,'rim right 57deg');await drag(G.x,G.y,G.rx,Math.PI,Math.PI-.6,'rim left 34deg');
 const y0=L?300:560;await T('touchStart',L?120:30,y0);for(let i=1;i<=6;i++)await T('touchMove',L?120:30,y0-i*12);o.push('left thumb up 72px: '+await p.evaluate(()=>{game.go(.05);return game.inp.s.toFixed(2)}));await T('touchEnd');
 const g=await p.evaluate(()=>{const r=document.getElementById('bB').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,getComputedStyle(document.getElementById('wheel')).display]});await T('touchStart',g[0],g[1]);o.push('brake pad '+await p.evaluate(()=>document.getElementById('bB').classList.contains('on')),'hud wheel '+g[2]);await T('touchEnd');console.log(car,o.join(' | '))}
await c.close()}await b.close();
