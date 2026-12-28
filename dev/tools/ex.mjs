import {chromium} from '/home/claude/race/node_modules/playwright/index.mjs';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8765/ex.html');await p.waitForFunction(()=>window.ready);
const out={};for(const [k,d,n] of [['cop','Professions','Police_Male_01'],['copf','Professions','Business_Female_01'],['man','Adults','Male_Adult_17'],['woman','Adults','Female_Adult_03']]){out[k]=await p.evaluate(u=>person(u),`/rb/Avatars/${d}/${n}/Export/${n}.fbx`);out[k].src=[d,n];console.log(k,out[k].mats,out[k].bones.length)}
fs.writeFileSync('p4.json',JSON.stringify(out));await b.close();
