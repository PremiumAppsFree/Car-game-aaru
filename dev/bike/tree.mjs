import {chromium} from '../node_modules/playwright/index.mjs';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});const p=await b.newPage();await p.goto('file://'+process.cwd()+'/tree.html');await p.waitForFunction('window.ready');
for(const f of ['oak-tree','fan-palm','flowering-shrub']){fs.copyFileSync('/tmp/dl26/Bike-Ride/assets/env/'+f+'.glb','env.glb');const d=await p.evaluate(x=>go('env.glb?'+x),f);fs.writeFileSync('t_'+f+'.json',JSON.stringify(d));console.log(f,Object.entries(d).map(([k,g])=>[k,g.t,g.col,g.at,g.ts,g.vc].join(' ')).join(' | '));for(const k in d)if(d[k].tex)fs.writeFileSync('t_'+f+'_'+k+'.png',Buffer.from(d[k].tex.split(',')[1],'base64'))}
await b.close();
