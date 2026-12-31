# crashes: every car crumples, drivers do not always survive, anything can be pushed along
r("const mend=m=>{","const mend=m=>{for(const o of m)if(o?.userData.g0)o.userData.cz=o.userData.tz=null;")
i=s.index("const dent=(meshes,p,dir,power)=>{");j=s.index("const mend=m=>{",i)
s=s[:i]+"const dent=(...a)=>CRM.dent(...a);\n"+s[j:]
r("/* ---------- damage: every car keeps front, rear, left and right wear from 0 to 100 ---------- */",open('crashX.js').read()+"\n/* ---------- damage: every car keeps front, rear, left and right wear from 0 to 100 ---------- */")
r("dir,clamp(amt/70,.08,1))","dir,clamp(amt/62,.05,1))")
# ramming costs the player's own car less than it costs the car that is hit
r("DMG.hitCar(c,mine,ps?Math.min(2,amt*.1):amt/Math.pow(c.k.mass||1,.4),","DMG.hitCar(c,mine,ps?Math.min(4,amt*.2):amt*.62/Math.pow(c.k.mass||1,.4),")
r("ps?clamp(amt*2,8,18):","ps?clamp(amt*2.6,10,60):")
# a hard blow kills the driver of the other car
r("d1Hit(q,zone,amt,push,spin)};\nconst other=","""d1Hit(q,zone,amt,push,spin);const hv=q.t===4||q.t===5?1.7:1;if(!q.dead&&(amt>=(zone==='left'||zone==='right'?34:50)*hv||q.dm&&q.dm[zone]>=100&&amt>20*hv))die(q)};
const die=q=>{q.dead=true;if(!q.wreck){q.wreck=true;q.sig=0;q.block=false;q.vu=q.vu||0;q.w=q.w||0;q.yaw=q.g.rotation.y}GLS.slump(q.g,q.pol,q.t===4||q.t===5||q.t===6);q.hk=0;SFX.honk(q,5+rnd()*5);run.kills=(run.kills||0)+1;heatUp(q.pol?1.2:1);say(q.pol?'Police driver killed':'Driver killed',2.4)};
const massOf=q=>q.t===4?7:q.t===5?8:q.t===6?.45:q.pol||q.t===2?1.55:1.15;
const other=""")
r("c.wreck=false;c.ut=null;","c.wreck=false;c.dead=false;c.psh=0;c.pt=0;c.ut=null;")
# pushing
r("else if(dz>0?rel>0:rel<0){crash(q,dz,du,false,Math.abs(rel));","""else if(dz>0&&rel>-.6&&rel<(q.wreck?7:4.2)&&c.v>.05){const mq=massOf(q),mc=1.35*(k.mass||1),v=(c.v*mc+q.v*mq)/(mc+mq);c.v=v;q.v=Math.max(q.v,v);q.psh=.35;c.load=.3;c.lm=mq/mc;q.brk=.4;const nz=c.s+L+.01;if(q.z<nz)q.z=Math.min(nz,q.z+Math.max(9,v+4)*dt);c.s=Math.min(c.s,q.z-L-.005);
    if(q.wreck){q.w=clamp((q.w||0)+du*v*.055*dt*(q.dir||1),-1.4,1.4);q.vu=mix(q.vu||0,c.lv*.8+du*.5,1-Math.exp(-3*dt));q.w*=Math.exp(-1.2*dt)}else{q.pt=(q.pt||0)+dt;if(q.pt>1.1&&!q.pol&&!q.limp&&!q.block){q.limp=1;q.sig=0}if(q.block){q.block=false;q.wreck=true;q.yaw=q.g.rotation.y;q.vu=0;q.w=0}}
    if(v>3&&rnd()<dt*18)puff.add(-(c.u+q.u)/2+rnd()*1.2-.6,.35+rnd()*.3,q.z-q.k.L/2,(rnd()-.5)*3,.6+rnd()*2,v*.7,.03,.3+rnd()*.25,[1,.75,.35],1,9);if((c.sc=(c.sc||0)-dt)<0&&v>2){c.sc=.45+rnd()*.4;DMG.hurt(q,other(q,dz,0),1.6,{mesh:[],w:q.k.W/2,z0:-q.k.L/2,z1:q.k.L/2,world:p=>p.set(0,-9,0),v:{x:0,z:0}})}}
   else if(dz>0?rel>0:rel<0){crash(q,dz,du,false,Math.abs(rel));""")
r("if(dz>0){c.s=q.pol?Math.max(q.z-L-.05,c.s-5*dt):q.z-L-.05;if(c.v>q.v)c.v=Math.max(0,q.v-.5)}","if(dz>0){q.z=Math.max(q.z,Math.min(c.s+L+.02,q.z+16*dt));c.s=q.pol?Math.max(q.z-L-.05,c.s-5*dt):q.z-L-.05;if(c.v>q.v)c.v=Math.max(0,q.v)}")
r("if(side){c.u-=sg*ox;","if(side){const sh=q.block?0:clamp(1.35*(k.mass||1)/(massOf(q)+1.35),.12,.6),u9=clamp(q.u+sg*ox*sh,-EDGE+q.k.W/2,EDGE-q.k.W/2);c.u-=sg*(ox-Math.abs(u9-q.u));q.u=u9;if(q.wreck)q.vu=mix(q.vu||0,c.lv,.25);else q.lu=mix(q.lu||0,c.lv*.6,.3);")
r("a-=Math.sign(c.v)*(dragOf(c,c.v)+","if((c.load=(c.load||0)-dt)>0)a-=Math.min(5.5,1.9*(c.lm||1));a-=Math.sign(c.v)*(dragOf(c,c.v)+")
r("c.v*=Math.exp(-.35*dt);c.v-=clamp(c.v,-7.500*dt,7.500*dt);","c.psh=Math.max(0,(c.psh||0)-dt);{const f=c.psh>0?1.2:7.5;c.v*=Math.exp(-(c.psh>0?.05:.35)*dt);c.v-=clamp(c.v,-f*dt,f*dt)}")
r("if(c.limp){limpStep(c,dt);continue}","if(c.psh>0&&!c.pol){c.psh-=dt;c.z+=c.v*dt;c.g.position.set(-c.u,0,c.z);c.tail.material=mT1;continue}if(c.limp){limpStep(c,dt);continue}")
r("return {hitT,wip:WIP,","return {hitT,die,wip:WIP,")
# a rival that is badly broken on the circuit rolls to a stop
r("return {s:clamp(need/max,-1,1),g:c.v<t?1:0,b:","if(c.i&&c.dm&&DMG.total(c.dm)>=86)return {s:clamp(need/max,-1,1),g:0,b:c.v>9?.25:0,h:0,w:0,n:false};return {s:clamp(need/max,-1,1),g:c.v<t?1:0,b:")

r("const hitT=(q,zone,amt,push,spin)=>{","const hitT=(q,zone,amt,push,spin)=>{if(q.lod)FAR.set(q,false);")
r("o=new T.Mesh(box(k.W*.84,.15,.09),mLoose)","o=new T.Mesh(DMG.strip,mLoose)")
r("s*(k.L/2-.1))","s*(k.L/2-.12-Math.min(.62,c.dm[zone]/62*.5)));o.scale.set(k.W*.84/1.1,.8,s*1.3)")
r("return {fresh,total,hurt,hitCar,mend,","return {strip:gB[0],fresh,total,hurt,hitCar,mend,")

r("sg*(1+rnd()*2+amt*.03),(rnd()-.5)*amt*.09-sg*amt*.02)","sg*(1+rnd()*2+amt*.03)*(side?1:clamp(Math.abs(du)/.95,.04,1)),((rnd()-.5)*amt*.05-sg*amt*.02)*(side?1:clamp(Math.abs(du)/.95,.08,1)))")
r("c.lv+=-sg*Math.min(4,amt*.05)}","c.lv+=-sg*Math.min(4,amt*.05)*clamp(Math.abs(du)/.95,0,1)}")
r("SFX.near(d,state==='race'&&!opt.mode?others():[])","SFX.near(d,state==='race'&&!opt.mode?others():AR.jung&&state==='race'?JG.TF.hear():[])")
# wet tarmac drinks the light: stronger lamps on a rainy night, on the circuit and the highway too
r("const aim=(b,c)=>{const l=c.lt||0;b.intensity=l===2?5200:l?2000:0;","const aim=(b,c)=>{const l=c.lt||0;b.intensity=(l===2?5200:l?2000:0)*(opt.wet?1.9:1.15);")
r("u.bm.intensity*=u.wn||1","u.bm.intensity*=(u.wn||1)>1?1.3:1")
s=s.replace("</style>","body[data-jg] #laps>*{max-width:calc(var(--u)*142);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n</style>",1)
# the first start on a computer with little memory: the loader and the game now agree on the quality, and a missing detail level never stops the start
import re
a=re.search(r"q:touch&&\(\(navigator\.deviceMemory\|\|4\)<=3\|\|[^?]*\?0:1",s);assert a;s=s.replace(a.group(0),"q:WEAK?0:1")
r("const kit=l=>{if(memo[l])return memo[l];","const kit=l=>{if(!M[l])l=M.lo?'lo':'hi';if(memo[l])return memo[l];")
r("dir,clamp(amt/62,.05,1))","dir,clamp(amt/62,.05,1),c===me)")

r("if(c===me)amt*=[1,.5,0][opt.dmg];","if(c===me)amt*=[.45,.25,0][opt.dmg];")
r("document.body.dataset.cock==='1'?4.4:.8","document.body.dataset.cock==='1'?14:.8")
