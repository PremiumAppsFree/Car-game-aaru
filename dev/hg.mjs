import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--allow-file-access-from-files']});
const [,,orient='L',car='0',drv='1',tag='g']=process.argv;const L=orient==='L';
const c=await b.newContext({viewport:L?{width:800,height:360}:{width:393,height:800},hasTouch:true,isMobile:true,deviceScaleFactor:1});
await c.addInitScript(o=>localStorage.setItem('marine-circuit',JSON.stringify({ver:5,pdone:1,snd:0,q:1,gift:1,hcam:0,cam:2,v33:1,tiltN:1,loc:'coast',bmp:0,mode:2,tra:0,steer:'wheel',grabN:1,...o})),{car:+car,driver:+drv});
const p=await c.newPage();p.setDefaultTimeout(60000);p.on('pageerror',e=>console.log(car,'ERR',(e.stack||'').slice(0,400)));
await p.goto(`file:///home/claude/race/dist/index.html`);await p.waitForFunction(()=>window.game);await p.evaluate(async i=>{game.stop();await game.files(i);await game.ready()},+car);
await p.evaluate(()=>{Math.random=()=>.5;game.begin();game.auto(1);game.go(2);game.draw()});await p.waitForTimeout(400);
let n=0;for(const [k,i,o,ts] of [['gear',0,{},[.15,.4]],['horn',0,{open:.75},[.4]],['touch',0,{point:1,x:0,y:0,n:2},[.4]],['knob',1,{point:.8},[.4]],['brake',0,{n:4},[.6]]])for(const t of ts){
 await p.evaluate(([k,i,o,t])=>{const H=game.HW.hnd,m=game.me.m.k,go=s=>{for(let u=0;u<s;u+=.016)H.step(m,.016)};go(2);game.draw();go(1.5);H.start(i,k,o);go(t);cancelAnimationFrame(0);game.draw()},[k,i,o,t]);await p.screenshot({path:`hn/${tag}${n++}.png`})}
const r=await p.evaluate(()=>{const H=game.HW.hnd,m=game.me.m.k,R=H.rig,go=s=>{for(let u=0;u<s;u+=.016)H.step(m,.016)};go(3);const o={};game.me.gear=2;go(.1);game.me.gear=3;go(.1);o.gear=R.S[0].task?.k;go(3);o.after=R.S[0].task;game.me.lt=((game.me.lt||0)+1)%3;go(.1);o.lamp=R.S[1].task?.k;go(3);window.__stereo.toggle();go(.1);o.music=R.S[0].task?.k;window.__stereo.toggle();go(3);let mx=0;const q=R.S[0].bn[2].position.clone();for(let i=0;i<3000;i++){H.step(m,.016);mx=Math.max(mx,q.distanceTo(R.S[0].bn[2].position));q.copy(R.S[0].bn[2].position)}o.maxStep=mx.toFixed(3);return JSON.stringify(o)});console.log(r);await b.close();
