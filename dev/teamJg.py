# jungle open world (mode 4 with opt.ow='jungle')
jg=open('jungle.js').read()
r("const AR=(()=>{","const AR0=(()=>{")
r("height,get on(){return on},run:()=>run,ramps}})();","height,get on(){return on},run:()=>run,ramps}})();\n"+jg)
r("veg={oak,palm,banana,bush,tuft,mL,mF,mB,mT}","veg={oak,palm,banana,bush,tuft,ash,cyp,mA,mN,mL,mF,mB,mT}")
r("ax-=AR.on?G*Math.sin(c.pt):","ax-=AR.on?G*Math.sin(c.pt)*(AR.jung?.3:1):")
r("if(AR.on){Object.assign(me,{x:0,z:-8,y:0,px:0,pz:-8,py:0,","if(AR.on){if(AR.jung){const y=JG.height(me.x,me.z);Object.assign(me,{px:me.x,pz:me.z,y,py:y,ry:y,vx:0,vz:0,v:0,r:0,vy:0,air:0,pt:0,rl:0,wa:0,wt:0,steer:0,gear:1});skid.lift();return}Object.assign(me,{x:0,z:-8,y:0,px:0,pz:-8,py:0,")
r("if(!ck)cam.lookAt(V2);","if(AR.jung&&state!=='menu'&&!ck&&opt.cam!==1)JG.look(cam.position,V2,c);if(!ck)cam.lookAt(V2);")
r("if(ar){const q=AR.run();txt(lapEl[0],'Stunt arena');","if(ar&&AR.jung){const q=AR.run();txt(posB,String(Math.round(me.y)));txt(posS,' m');{const w=q.pl;txt(lapEl[0],w&&w.c?JG.W.names[w.c-1]:I18N.tr('Open sea'));txt(lapEl[1],w&&w.city?(w.d<1?w.city.n:w.city.n+'  '+(w.d/1000).toFixed(1)+' km'):(q.d/1000).toFixed(1)+' km');txt(lapEl[2],I18N.tr('Countries')+' '+(q.seen||1)+' / '+JG.W.names.length)}if(me.air>.3)txt($('tag'),'In the air '+me.air.toFixed(1)+' s');return}\n if(ar){const q=AR.run();txt(lapEl[0],'Stunt arena');")
r("m.g.position.set(x,c.ry+.02,z);m.g.rotation.set(AR.on&&!c.i?-c.pt:HW.on&&!c.i?-(c.hp||0):-Math.atan(sk*Math.cos(rel)),h,-Math.atan(sk*Math.sin(rel)));","m.g.position.set(x,c.ry+.02,z);m.g.rotation.set(AR.on&&!c.i?-c.pt:HW.on&&!c.i?-(c.hp||0):-Math.atan(sk*Math.cos(rel)),h,-Math.atan(sk*Math.sin(rel)));if(AR.jung&&!c.i)JG.tilt(m.g,c,h);")
r("const driveF0=(hi,m)=>{if(m===4)return","const driveF0=(hi,m)=>{if(m===4&&opt.ow==='jungle')return ['pc-base','photo-tex','jungle-kit','fish-kit','world-kit','trees2','pc-saloon','pc-hatch','pc-offroad','pc-sedan'];if(m===4)return")
r("else if(l==='arena')opt.mode=4;","else if(l==='arena'||l==='jungle'){opt.mode=4;opt.ow=l}")
s=s.replace("opt.mode===4?'arena':","opt.mode===4?(opt.ow==='jungle'?'jungle':'arena'):")
r("$('best').textContent=opt.mode===4?","$('best').textContent=opt.mode===4&&opt.ow==='jungle'?'The whole Earth: forests, cities and every country':opt.mode===4?")
i=s.index('<button type="button" data-l="arena">'); j=s.index('</button>',i)+9
import os
th=open('jungle-thumb.txt').read() if os.path.exists('jungle-thumb.txt') else ''
s=s[:j]+'<button type="button" data-l="jungle"><img alt="" src="'+th+'"><b>Jungle Earth</b></button>'+s[j:]
r("</style>","#jmap{position:fixed;right:calc(env(safe-area-inset-right) + 10px);top:max(60px,17%);width:min(30vmin,170px);height:min(30vmin,170px);pointer-events:auto;cursor:pointer;touch-action:none;z-index:6;opacity:.95}#jmap[hidden]{display:none}body:not([data-jg]) #jmap{display:none}\n</style>") if s.count("</style>")==1 else None
s=s if '#jmap{' in s else s.replace("</style>","#jmap{position:fixed;right:calc(env(safe-area-inset-right) + 10px);top:max(60px,17%);width:min(30vmin,170px);height:min(30vmin,170px);pointer-events:auto;cursor:pointer;touch-action:none;z-index:6;opacity:.95}#jmap[hidden]{display:none}body:not([data-jg]) #jmap{display:none}\n</style>",1)
r("inset(){const show3=VIS.on()&&","inset(){const show3=VIS.on()&&!AR.jung&&")
r("const SIZE={","const SIZE={\"world-kit\":440,\"fish-kit\":270,\"jungle-kit\":980,")
r("sea.position.set(-840,-3.5,g+(mid?0:900*sg))};","sea.position.set(-840,-3.5,g+(mid?0:900*sg));const sf=opt.loc==='coast'?[-44,-3.5]:TH3[opt.loc]?.sea?[-22,-.95]:null;if(sf||world.f){world.f=1;JG.FISH.sea(WG,g,sf&&sf[0],sf&&sf[1],sg>0)}};")
s=s.replace("mirror(c,scene)","mirror(c,act)")
r("'v-police':'v-foreign','photo-tex','trees2']","'v-police':'v-foreign','photo-tex','trees2',...(['coast','mumbai'].includes(opt.loc)?['fish-kit']:[])]")

s=s.replace("</style>",open('world.css').read()+"</style>",1)
r("const start=()=>{on=true;act=S;D3.reset()","window.__kit={HB2,E1,E2,build:k=>{seed=k.length*991+3;return BUILD[k](0)},apply:k=>{const n=!!opt.night;E2.apply(k,n,!!opt.wet);E1.apply(k,{stars:n?1:0,ul:0});HB2.night(n);CITYA.night(n?1:0)}};\nconst start=()=>{on=true;act=S;D3.reset()")
r("const TV=(()=>{let el=null","afterF['world-kit']=()=>JG.load();if(window.WORLD)JG.load();\nconst TV=(()=>{let el=null")
