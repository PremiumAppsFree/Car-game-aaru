import fs from 'fs';
let s=fs.readFileSync('cr.mjs','utf8');const a=s.indexOf("await p.evaluate(()=>{Object.assign");
s=s.slice(0,a)+`console.log(await p.evaluate(()=>{const g=window.game,out={};
const crash=()=>{Object.assign(g.opt,{steer:'wheel',mode:2,way:0,snd:0});g.begin();g.auto(0);g.go(1);const H=g.HW,me=g.me,F=H.fleet();for(const c of F){c.on=false;c.g.visible=false}const c=F.find(c=>c.t===0)||F[0];Object.assign(c,{on:true,lane:2,to:2,u:me.u,z:me.s+12,v:4,v0:4,dir:1,wreck:false,think:99,lu:0,brk:0,done:true});c.g.visible=true;me.v=15;g.go(.6)};
const wheels=()=>g.me.m.wh.filter(w=>!w[0].visible).length,st=()=>{const r=g.HW.run();return [!!r.caught,r.flat||0,!!r.busted,!document.querySelector('#cut').hidden,wheels()]};
// brakes at once
crash();out.hit=st();for(let i=0;i<160;i++){g.me.v=Math.max(0,g.me.v-.8);g.go(.05)}out.braked=st();
// restart after a burst tyre
g.menu();crash();for(let i=0;i<200&&!g.HW.run().flat;i++){g.me.v=22;g.go(.05)}out.burst=st();g.menu();g.begin();g.auto(1);g.go(2);out.restart=st();
g.menu();crash();for(let i=0;i<200&&!g.HW.run().flat;i++){g.me.v=22;g.go(.05)}g.go(9);out.cutAfterBurst=st();document.querySelector('#cutSkip').click();g.go(.5);out.skipped=st();g.menu();g.begin();g.go(1);out.again=st();return JSON.stringify(out)}));
await b.close();`;
fs.writeFileSync('br_run.mjs',s);
