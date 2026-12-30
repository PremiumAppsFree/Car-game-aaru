import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--allow-file-access-from-files']});
for(const car of process.argv.slice(2).map(Number)){
const c=await b.newContext({viewport:{width:640,height:300},hasTouch:true,isMobile:true});
await c.addInitScript(o=>{localStorage.setItem('marine-circuit',JSON.stringify(o))},{ver:5,pdone:1,driver:1,snd:0,car,gift:1,v33:1,tiltN:1,mode:4,ow:'jungle',q:0});
const p=await c.newPage();p.setDefaultTimeout(150000);p.on('pageerror',e=>console.log('ERR',(e.stack||'').slice(0,400)));
await p.goto('file:///home/claude/race/dist/index.html');await p.waitForFunction(()=>window.game);
await p.evaluate(()=>{game.stop();return game.ready()});await p.evaluate(()=>game.begin());await p.waitForFunction(()=>game.state!=='menu'&&document.getElementById('veil').hidden);
console.log(car,await p.evaluate(()=>{const g=game,m=g.me;g.auto(1);g.go(4);g.AR.trunks.clear();const out=[];
 /* climb the big hill from four sides */
 for(const [dx,dz] of [[0,-1],[1,0],[0,1],[-1,0]]){const x=230+dx*250,z=250+dz*250,h=Math.atan2(-dx,-dz),y=g.AR.height(x,z);Object.assign(m,{x,z,px:x,pz:z,h,ph:h,y,py:y,ry:y,vx:0,vz:0,v:0,air:0,vy:0,r:0});let mx=y,air=0,roll=0,tr=[];for(let i=0;i<64;i++){g.go(.25);if(i%6==0)tr.push([m.x|0,m.z|0,m.y|0,m.h.toFixed(1),m.v*3.6|0,g.state].join(","));mx=Math.max(mx,m.y);if(m.air)air++;roll=Math.max(roll,Math.abs(m.rl||0));if(Math.hypot(m.x-230,m.z-250)<15)break}out.push([Math.round(y),Math.round(mx),air,Math.round(m.v*3.6),m.y.toFixed(0),+roll.toFixed(2)].join("/")+" "+tr.join(" ; "))}
 return out.join('  ')+' | '+m.k.name}));await c.close()}
await b.close();
