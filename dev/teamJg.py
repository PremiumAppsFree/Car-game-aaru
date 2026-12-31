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

# ---- frame rate: the governor reacts in one or two seconds and also thins the open world
i=s.index("this.rest-=raw;if(this.rest>0||paused||document.hidden)return;");j=s.index("addEventListener('resize',size);",i)
s=s[:i]+"""this.rest-=raw;if(this.rest>0||paused||document.hidden||state==='menu')return;this.avg=mix(this.avg,Math.min(raw,.1),.1);
  // above 60 is a bonus: the picture is never made poorer than this for it
  const fine=opt.fps&&this.eff()<.9?1/60:opt.fps?Math.max(this.ref,1/120):1/60,want=Math.max(fine,this.ref),slow=this.avg>want*1.12+.0008;if(slow){this.bad+=raw;this.ok=0}else{this.ok+=raw;this.bad=Math.max(0,this.bad-raw)}
  if(this.bad>.4){this.bad=0;const k=clamp(want/this.avg,.45,.95);this.avg=want;if(!opt.res)this.down1(k)}
  else if(this.ok>5&&!opt.res){this.ok=2.5;this.up1()}},
 eff(){return (FX.on?FX.s:pr/this.p0())*(AR.jung?mix(.6,1,JG.LD):1)},p0(){return this.pb||(this.pb=pr)},
 down1(k){const j=AR.jung;this.top=Math.min(this.top??1,this.lev??1);this.lev=clamp((this.lev??1)*mix(k,1,.35),.05,1);this.fails=(this.fails||0)+1;this.use();
  if(this.lev<.42){if(opt.q===2&&!this.down){this.down=1;opt.q=1;this.lev=.8;marks();quality();this.use();toast('Graphics set to High to keep the game smooth')}else if(opt.q===1&&!this.low&&this.avg0()>1/50){this.low=1;opt.q=0;this.lev=.8;marks();quality();this.use();toast('Graphics set to Low to keep the game smooth')}}},
 avg0(){return this.t?this.t/this.n:1/Math.max(1,this.fps)},
 up1(){const l=this.lev??1;if(l>=1||this.fails>6&&l>=(this.top??1)*.97)return;this.lev=Math.min(1,l+.05);this.use()},
 // one number for everything: first a slightly softer picture, then fewer plants and nearer distances
 use(){const l=this.lev??1,s=clamp(.62+.38*l,.66,1);if(FX.on)FX.s=s;else{const v=this.p0()*s;if(Math.abs(v-pr)>.03){pr=v;R.setPixelRatio(pr);R.setSize(W,H,false);FX.fit()}}if(AR.jung)JG.lod(clamp(.2+.8*l,.35,1))}};
"""+s[j:]
r("FX.s=1;gov.cap=1;size()};","FX.s=1;gov.lev=1;gov.top=1;gov.fails=0;gov.pb=0;size();gov.pb=pr;if(AR.jung)JG.lod(1)};")
# phones draw every point four times over: a sensible number of points is what makes a game feel quick
r("let v=opt.res?opt.res/sh:Math.min([1.700,2.200,3.500][opt.q],d);if(!opt.res)v=Math.min(v,Math.sqrt([WEAK?1.05e6:1.9e6,WEAK?2.4e6:4e6,9.2e6][opt.q]/ar));","const ph=matchMedia('(pointer:coarse)').matches;let v=opt.res?opt.res/sh:Math.min([1.500,ph?1.8:2.2,ph?2.4:3.5][opt.q],d);if(!opt.res)v=Math.min(v,Math.sqrt((ph?[WEAK?.7e6:.95e6,WEAK?1.1e6:1.45e6,2.7e6]:[1.9e6,4e6,9.2e6])[opt.q]/ar));")
r("const n=Math.min(R.capabilities.maxSamples||4,v.x*v.y>2.2e7?0:v.x*v.y>1e7?2:4);","const n=Math.min(R.capabilities.maxSamples||4,v.x*v.y>2.2e7?0:v.x*v.y>1e7||opt.q<2&&matchMedia('(pointer:coarse)').matches?2:4);")
