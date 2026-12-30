# jungle open world (mode 4 with opt.ow='jungle')
jg=open('jungle.js').read()
r("const AR=(()=>{","const AR0=(()=>{")
r("height,get on(){return on},run:()=>run,ramps}})();","height,get on(){return on},run:()=>run,ramps}})();\n"+jg)
r("veg={oak,palm,banana,bush,tuft,mL,mF,mB,mT}","veg={oak,palm,banana,bush,tuft,ash,cyp,mA,mN,mL,mF,mB,mT}")
r("ax-=AR.on?G*Math.sin(c.pt):","ax-=AR.on?G*Math.sin(c.pt)*(AR.jung?.45:1):")
r("if(AR.on){Object.assign(me,{x:0,z:-8,y:0,px:0,pz:-8,py:0,","if(AR.on){if(AR.jung){const y=JG.height(me.x,me.z);Object.assign(me,{px:me.x,pz:me.z,y,py:y,ry:y,vx:0,vz:0,v:0,r:0,vy:0,air:0,pt:0,rl:0,wa:0,wt:0,steer:0,gear:1});skid.lift();return}Object.assign(me,{x:0,z:-8,y:0,px:0,pz:-8,py:0,")
r("if(!ck)cam.lookAt(V2);","if(AR.jung&&state!=='menu'&&!ck&&opt.cam!==1)JG.look(cam.position,V2,c);if(!ck)cam.lookAt(V2);")
r("if(ar){const q=AR.run();txt(lapEl[0],'Stunt arena');","if(ar&&AR.jung){const q=AR.run();txt(posB,String(Math.round(me.y)));txt(posS,' m');txt(lapEl[0],'Jungle');txt(lapEl[1],(q.d/1000).toFixed(1)+' km');txt(lapEl[2],'Hill tops '+q.peaks+' / '+q.total);if(me.air>.3)txt($('tag'),'In the air '+me.air.toFixed(1)+' s');return}\n if(ar){const q=AR.run();txt(lapEl[0],'Stunt arena');")
r("m.g.position.set(x,c.ry+.02,z);m.g.rotation.set(AR.on&&!c.i?-c.pt:HW.on&&!c.i?-(c.hp||0):-Math.atan(sk*Math.cos(rel)),h,-Math.atan(sk*Math.sin(rel)));","m.g.position.set(x,c.ry+.02,z);m.g.rotation.set(AR.on&&!c.i?-c.pt:HW.on&&!c.i?-(c.hp||0):-Math.atan(sk*Math.cos(rel)),h,-Math.atan(sk*Math.sin(rel)));if(AR.jung&&!c.i)JG.tilt(m.g,c,h);")
r("const driveF0=(hi,m)=>{if(m===4)return","const driveF0=(hi,m)=>{if(m===4&&opt.ow==='jungle')return ['pc-base','photo-tex'];if(m===4)return")
r("else if(l==='arena')opt.mode=4;","else if(l==='arena'||l==='jungle'){opt.mode=4;opt.ow=l}")
s=s.replace("opt.mode===4?'arena':","opt.mode===4?(opt.ow==='jungle'?'jungle':'arena'):")
r("$('best').textContent=opt.mode===4?","$('best').textContent=opt.mode===4&&opt.ow==='jungle'?'Jungle: drive anywhere and climb every hill':opt.mode===4?")
i=s.index('<button type="button" data-l="arena">'); j=s.index('</button>',i)+9
import os
th=open('jungle-thumb.txt').read() if os.path.exists('jungle-thumb.txt') else ''
s=s[:j]+'<button type="button" data-l="jungle"><img alt="" src="'+th+'"><b>Jungle</b></button>'+s[j:]
r("</style>","#jmap{position:fixed;right:calc(env(safe-area-inset-right) + 10px);top:max(60px,17%);width:min(30vmin,170px);height:min(30vmin,170px);pointer-events:none;z-index:2;opacity:.92}#jmap[hidden]{display:none}body:not([data-jg]) #jmap{display:none}\n</style>") if s.count("</style>")==1 else None
s=s if '#jmap{' in s else s.replace("</style>","#jmap{position:fixed;right:calc(env(safe-area-inset-right) + 10px);top:max(60px,17%);width:min(30vmin,170px);height:min(30vmin,170px);pointer-events:none;z-index:2;opacity:.92}#jmap[hidden]{display:none}body:not([data-jg]) #jmap{display:none}\n</style>",1)
r("inset(){const show3=VIS.on()&&","inset(){const show3=VIS.on()&&!AR.jung&&")
