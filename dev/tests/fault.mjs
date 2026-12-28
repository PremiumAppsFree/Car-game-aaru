import fs from 'fs';
let s=fs.readFileSync('cr.mjs','utf8');const a=s.indexOf("await p.evaluate(()=>{Object.assign");
s=s.slice(0,a)+`console.log(await p.evaluate(()=>{const out={};const run1=(name,set)=>{game.menu();Object.assign(game.opt,{steer:'wheel',mode:2,way:0,snd:0});game.begin();game.auto(0);game.go(1);const H=game.HW,me=game.me,F=H.fleet();for(const c of F){c.on=false;c.g.visible=false}const c=F.find(c=>c.t===0)||F[0];Object.assign(c,{on:true,lane:2,to:2,u:me.u,v:4,v0:4,dir:1,wreck:false,think:99,lu:0,brk:0,done:true});c.g.visible=true;set(c,me);game.go(2);out[name]=H.run().caught?.label||'no arrest';};
run1('you hit it from behind',(c,me)=>{c.z=me.s+12;me.v=22});
run1('it hits you from behind',(c,me)=>{c.z=me.s-9;c.v=c.v0=24;me.v=4});
game.opt.arrest=0;run1('arrest switched off',(c,me)=>{c.z=me.s+12;me.v=22});game.opt.arrest=1;return JSON.stringify(out)}));
await b.close();`;
fs.writeFileSync('fault_run.mjs',s);
