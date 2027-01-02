import {chromium} from 'playwright';
const only=(process.argv[2]||'').split(',').filter(Boolean);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--allow-file-access-from-files']});
const c=await b.newContext({viewport:{width:640,height:400},hasTouch:true,isMobile:true});await c.addInitScript(o=>{localStorage.setItem('marine-circuit',JSON.stringify(o))},{ver:5,pdone:1,driver:1,snd:0,car:20,gift:1,v33:1,tiltN:1,mode:4,ow:'jungle',q:2});
const p=await c.newPage();p.setDefaultTimeout(120000);p.on('pageerror',e=>console.log('ERR',(e.stack||'').slice(0,600)));
await p.goto('file:///home/claude/race/dist/index.html');await p.waitForFunction(()=>window.game);await p.evaluate(()=>{game.stop();return game.ready()});await p.evaluate(()=>game.begin());await p.waitForFunction(()=>game.state!=='menu'&&document.getElementById('veil').hidden);
await p.evaluate(()=>{game.go(4);const s=document.createElement('style');s.textContent='body *{visibility:hidden!important}#view{visibility:visible!important}';document.head.append(s)});
const L=await p.evaluate(()=>{const o=[],d={};for(const c of game.AR.jg.W.fam)for(const l of c.lm)if(!d[l.k]){d[l.k]=1;o.push([c.n,l.k])}return o});
for(const [n,k] of L){if(only.length&&!only.includes(k))continue;
await p.evaluate(async([n,k])=>{const J=game.AR.jg,c=J.W.fam.find(c=>c.n===n),o=c.lm.find(l=>l.k===k);J.placeAt(c.x-3,o.br?o.z-95:o.pz,0);for(let i=0;i<200&&J.LMG.some(e=>!e.m&&!e.no);i++)await new Promise(r=>setTimeout(r,60));J.stream(1e9);J.light();game.go(.3);J.stream(1e9);J.light();game.me.m.g.visible=false;
 const B=game.LMS[k][0],W=B[3]-B[0],H=B[4],C=game.cam;let D=Math.max(W*.56,H*1.25,38)+Math.min(B[5],30)*.55,x,z,y=Math.max(5,H*.2);if(/kochi|dal|toytrain/.test(k)){D*=.66;y=7}
 if(o.br){x=o.x+96;z=o.z-88;y=13}else{const a=o.ry+.42;x=o.x+Math.sin(a)*D;z=o.z+Math.cos(a)*D}
 for(const s of J.slots)for(const t of s.T||[])if(Math.hypot(t.x-x,t.z-z)<75||Math.hypot(t.x-(x+o.x)/2,t.z-(z+o.z)/2)<Math.hypot(x-o.x,z-o.z)/2){t.up=false;J.imp.attributes.ia.setW(t.i,0);J.imp.attributes.ia.needsUpdate=true}const set=()=>{C.fov=46;C.aspect=1.6;C.position.set(x-J.O.x,c.cl+y,z-J.O.z);C.lookAt(o.x-J.O.x,c.cl+(o.br?10:H*.42),o.z-J.O.z);C.updateProjectionMatrix();C.updateMatrixWorld()};J.me9=1;const m=game.me;const sx=m.x,sz=m.z;set();m.rx=o.x-J.O.x;m.rz=o.z-J.O.z;m.ry=c.cl;J.light();set();J.light();set();game.FX.render(J.S,C);game.FX.render(J.S,C)},[n,k]);
await p.screenshot({path:`pics/${k}.png`});console.log(k)}
await b.close();
