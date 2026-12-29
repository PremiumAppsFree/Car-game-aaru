import {chromium} from '../node_modules/playwright/index.mjs';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--allow-file-access-from-files']});
for(const [id,out] of [['Male_Adult_17','m'],['Female_Adult_14','f']]){const p=await b.newPage({viewport:{width:1500,height:750}});p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+process.cwd()+'/bake2.html');await p.waitForFunction('window.ready',null,{timeout:200000});await p.evaluate(i=>run(i),id);const d=await p.evaluate(()=>dump());fs.writeFileSync('d2_'+out+'.json',JSON.stringify(d));await p.screenshot({path:'r2_'+out+'.png',timeout:200000});await p.close()}
await b.close();
