import {chromium} from 'playwright';
import http from 'http';import fs from 'fs';import zlib from 'zlib';
let up=true;const srv=http.createServer((q,r)=>{if(!up){q.socket.destroy();return}let u=q.url.split('?')[0];let f=u==='/'||u==='/index.html'?'/tmp/swtest.html':'dist'+u;try{const d=zlib.gzipSync(fs.readFileSync(f));r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html':f.endsWith('.json')?'application/json':'image/png','content-encoding':'gzip'});r.end(d)}catch(e){r.writeHead(404);r.end()}}).listen(8766);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const c=await b.newContext({viewport:{width:760,height:360},hasTouch:true,isMobile:true});await c.addInitScript(()=>{localStorage.setItem('marine-circuit',JSON.stringify({ver:5,pdone:1,driver:1,snd:0}))});
const p=await c.newPage();p.setDefaultTimeout(150000);p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8766/');await p.waitForFunction(()=>window.game);
for(let i=0;i<14;i++){await p.waitForTimeout(5000);const n=await p.evaluate(async()=>[(await (await caches.open('aaru-files')).keys()).length,localStorage.aaruOff||0,!!navigator.serviceWorker.controller,(await navigator.serviceWorker.getRegistrations()).length]);console.log(n.join());if(n[1])break}console.log('all cached',await p.evaluate(async()=>(await (await caches.open('aaru-files')).keys()).length));
up=false;srv.closeAllConnections();
await p.close();const p2=await c.newPage();p2.setDefaultTimeout(150000);p2.on('pageerror',e=>console.log('ERR',e.message));
let t=Date.now();await p2.goto('http://localhost:8766/');await p2.waitForFunction(()=>window.game);console.log('offline home ms',Date.now()-t);
for(const [m,ow,l] of [[4,'jungle'],[4,'arena'],[2,'','mumbai'],[1,'']]){t=Date.now();await p2.evaluate(([m,ow,l])=>{game.opt.mode=m;game.opt.ow=ow;if(l)game.opt.loc=l;document.getElementById('start').click()},[m,ow,l]);await p2.waitForFunction(()=>game.state!=='menu'&&document.getElementById('veil').hidden);console.log('offline drive',m,ow,l||'','ok',Date.now()-t);await p2.evaluate(()=>game.menu())}
await b.close();srv.close();
