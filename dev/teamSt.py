# Settings, version 2: one screen, A to Z sections on the left, only that section's settings on the right.
# Opened from the garage and from the pause screen. Every older setting is still here; new ones really work.
import re as _re
def _seg(k,o,many=0,gar=0,m='',extra=''):
    return f'<div class="seg{" many" if many else ""}" data-k="{k}"{extra}>'+''.join(f'<button type="button" data-v="{v}"{a}>{n}</button>' for v,n,a in [(x+('',))[:3] for x in o])+'</div>'
def _r(n,body,cls=''): return f'<div class="row{" "+cls if cls else ""}"><span>{n}</span>{body}</div>'
_on=[(1,'On'),(0,'Off')]
def _sw(n,k,cls=''): return _r(n,_seg(k,_on),cls)
def _rg(n,k,a,b,st=1,suf='',cls=''): return _r(n,f'<label class="rng"><input type="range" data-r="{k}" min="{a}" max="{b}" step="{st}" data-suf="{suf}" aria-label="{n}"><output></output></label>',cls)
_nat=' data-i18n="off" lang="%s"'
_lang=[('en','English',' lang="en"'),('hi','हिन्दी',' lang="hi"'),('bn','বাংলা',' lang="bn"')]
_voice=[('auto','Auto'),('en','English',_nat%'en'),('hi','हिन्दी',_nat%'hi'),('bn','বাংলা',_nat%'bn')]
_ctry=[('in','India'),('bd','Bangladesh'),('us','USA'),('uk','UK'),('ae','UAE')]
SEC=[
('about','About','M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 11v5M12 7.6v.4',
  '<div class="abt"><b data-i18n="off">Marine Circuit</b><span>Version <i data-i18n="off">5.5</i></span></div><p class="cr" data-i18n="off">Aurora One: "Car Concept" by Eric Chadwick, Darmstadt Graphics Group, CC BY 4.0, changed. All other models, photos and recordings are listed with their authors and licences in CREDITS.txt, which comes with the game.</p>'),
('assist','Assists','M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4',
  _sw('Stay in lane','las')+_sw('Automatic braking','abr')+_sw('Drift by steering','sdr')+_sw('Race line','line')),
('buttons','Buttons','M4 7h9v10H4zM17 9a1.500 1.500 0 1 0 0 .1M17 15a1.500 1.500 0 1 0 0 .1',
  _r('Position and size','<button type="button" class="alt" data-hudedit="edit">Customize HUD</button>')+_r('Layout','<button type="button" class="alt" data-hudedit="reset">Reset layout</button>')+_r('Button size',_seg('pad',[(0,'Small'),(1,'Medium'),(2,'Large')]))+_rg('Visibility','hop',30,100,5,'%')+_sw('Names on buttons','hLab')),
('camera','Camera','M4 8h3l2-3h6l2 3h3v11H4zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7',
  _r('View',_seg('hcam',[(0,'Cockpit'),(1,'Chase'),(2,'Bonnet'),(3,'Helicopter')],1))+_r('Distance',_seg('cdist',[(0,'Near'),(1,'Normal'),(2,'Far')]))+_rg('Field of view','fov',-10,20,1,'°')+_r('Camera shake',_seg('shk',[(0,'Off'),(1,'Low'),(2,'Full')]))),
('control','Controls','M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5M3.500 10.500l6 1M20.500 10.500l-6 1M12 14.500V21',
  _r('Steering',_seg('steer',[('tilt','Tilt'),('wheel','Wheel'),('slide','Slide'),('btn','Buttons')]))+_r('Sensitivity','<label class="sens"><input type="range" min="1" max="10" step="1" aria-label="Steering sensitivity"><output></output></label>')+_rg('Bike sensitivity','bsn',1,10,1,'','')+'<div class="live"><i></i></div>'+_rg('Dead zone','dz',0,8,1,'°','tl')+_r('Tilt direction',_seg('inv',[(0,'Normal'),(1,'Reversed')]),'tl')+_r('Straight ahead','<button type="button" class="alt" id="tCal">Set now</button>','tl')+_sw('Vibration','vib')),
('damage','Damage','M13 3l-2 6h5l-7 12 2-8H6z',
  _r('Damage to your car',_seg('dmg',[(0,'Full'),(1,'Half'),(2,'None')]))),
('display','Display','M3 5h18v11H3zM9 20h6M12 16v4',
  _sw('Clear screen','clean')+_r('Speed unit',_seg('unit',[(0,'km/h',' data-i18n="off"'),(1,'mph',' data-i18n="off"')]))+_sw('Speedometer','hDial')+_sw('Score and coins','hScore')+_sw('Messages','hMsg')+_sw('Damage picture','hDmg')+_sw('Full screen','fsc')),
('frame','Frame rate','M4 18a8.500 8.500 0 1 1 16 0M12 15l4-5',
  _r('Limit',_seg('fps',[(0,'60'),(1,'Up to 120')]))+_sw('Frame meter','meter')),
('gear','Gearbox','M6 5v14M12 5v14M18 5v7M6 12h12M6 4.500v.1M12 4.500v.1M18 4.500v.1',
  _r('Gearbox',_seg('gbx',[(0,'Automatic'),(1,'Manual')]))+_r('Gas',_seg('auto',[(1,'Automatic'),(0,'Manual')]))),
('gfx','Graphics','M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',
  _r('Quality',_seg('q',[(0,'Low'),(1,'High'),(2,'Ultra')]))+_r('Resolution',_seg('res',[(0,'Auto'),(720,'HD'),(1080,'Full HD'),(1440,'2K'),(2160,'4K'),(4320,'8K',' data-pc')],1))+_sw('Shadows','shd')+_sw('Motion blur','mbl','hq')+_sw('Light glow','glo','hq')),
('horn','Horn','M4 10v4h4l8 4V6l-8 4zM19 9.500c1 1.500 1 3.500 0 5',
  _r('Horn sound',_seg('horn',[(0,'Own'),(1,'Sport'),(2,'Air'),(3,'Tune')]))+_rg('Horn and siren volume','vH',0,100,5,'%')),
('lang','Language','M4 6h10M9 4v2M6 6c1 5 4 8 8 9M12 6c-1 5-4 8-8 9M13 20l4-9 4 9M14.300 17h5.400',
  _r('Game language',_seg('lang',_lang,0,0,'',' data-i18n="off"'))),
('light','Lights','M10 6c5 0 6 3 6 6s-1 6-6 6c-4 0-6-3-6-6s2-6 6-6M19 8h2M19 12h2M19 16h2',
  _r('Headlights',_seg('hl',[(0,'Auto'),(1,'On'),(2,'Off')]))+_r('Corner lights under the car','<div class="seg many" id="uLt"></div>')),
('map','Map','M9 5L4 7v12l5-2 6 2 5-2V5l-5 2zM9 5v12M15 7v12',
  _sw('Navigation card','hNav')+_sw('Small map','hMap')+_sw('3D map','map3')),
('music','Music','M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0M19 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0',
  '<div id="stSet"></div>'),
('screen','On-screen buttons','M5 3h14v18H5zM9 17h.1M12 17h.1M15 17h.1M9 7h6',
  _sw('Under-car light','oLt')+_sw('Gearbox','oGx')+_sw('Music','oMu')+_sw('Clear screen','oEye')+_sw('Headlights','oHd')+_sw('Camera','oCam')+_sw('Back on the road','oRes')+_sw('Horn','oHn')+_sw('Drift','oDr')+_sw('Wheelie','oWh')+_sw('Wipers','oWi')),
('pic','Picture','M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.500 1.500M16.900 16.900l1.500 1.500M5.600 18.400l1.500-1.500M16.900 7.100l1.500-1.500',
  _rg('Brightness','bri',70,140,5,'%')+_r('Colours',_seg('amo',[(1,'AMOLED'),(0,'Natural')]))),
('player','Player','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6',
  _r('Driver',_seg('driver',[(0,'Mix'),(1,'Male'),(2,'Female')]))+_r('Name and country','<button class="alt pedit" type="button">Edit profile</button>')),
('police','Police','M5 13h14v5H5zM7 13V9h10v4M9 9V6h6v3M3 18h18',
  _sw('Arrest on crash','arrest')+_r('Police country',_seg('country',_ctry,1))+_r('Officer',_seg('officer',[(0,'Mix'),(1,'Male'),(2,'Female')]))+_r('Voice',_seg('voice',_voice))),
('race','Race','M6 21V4M6 5h12l-2 4 2 4H6',
  _r('Mode',_seg('mode',[(2,'Highway'),(3,'Police'),(4,'Arena'),(0,'Circuit'),(1,'Free')],1),'gar')+_r('Rivals',_seg('diff',[(0,'Easy'),(1,'Medium'),(2,'Hard')]),'gar')+_r('Laps',_seg('laps',[(2,'2'),(3,'3'),(5,'5')]),'gar')),
('reset','Reset','M5 12a7 7 0 1 0 2-5M7 3v4h4',
  '<button type="button" class="alt" id="rAll">Reset all settings</button>'),
('road','Road','M8 3L4 21M16 3l4 18M12 4v3M12 10.500v3M12 17v3',
  _sw('Speed breakers and jumps','bmp')),
('sound','Sound','M4 10v4h4l5 4V6l-5 4zM16 9c1.500 1.500 1.500 4.500 0 6M18.500 6.500c3 3 3 8 0 11',
  _sw('Sound','snd')+_rg('Overall','vM',0,100,5,'%')+_rg('Engine','vE',0,100,5,'%')+_rg('Effects','vX',0,100,5,'%')+_rg('Voices','vV',0,100,5,'%')),
('traffic','Traffic','M7 16.500h10M4 17v-5l2-5h12l2 5v5zM4 12h16M7 14.500v.1M17 14.500v.1',
  _r('Amount',_seg('tra',[(0,'None'),(1,'Low'),(2,'Normal'),(3,'Heavy')]))+_r('Direction',_seg('way',[(0,'One way'),(1,'Two way')]),'gar')),
('video','Video','M4 6h16v12H4zM10 9.200v5.600l5-2.800z',
  _r('YouTube link','<div class="tvu"><input id="tvUrl" type="url" inputmode="url" placeholder="https://youtu.be/…" autocomplete="off" spellcheck="false" aria-label="YouTube link"><button type="button" class="alt" id="tvGo">Play</button></div>')+_r('Video from this phone','<label class="alt tvf"><span>Choose a video</span><input id="tvFile" type="file" accept="video/*" hidden></label>')+_r('Car screen','<button type="button" class="alt" id="tvStop">Stop</button>')),
('weather','Weather','M7 15a4 4 0 1 1 1-7.900 5 5 0 0 1 9.500 1.400A3.300 3.300 0 0 1 17 15zM9 18l-1 2M13 18l-1 2M17 18l-1 2',
  _r('Weather',_seg('wet',[(0,'Dry'),(1,'Rain')]))+_r('Wipers',_seg('wip',[(0,'Off'),(1,'Slow'),(2,'Fast'),(3,'Auto')]))+_r('Wind',_seg('wnd',[(0,'Calm'),(1,'Normal'),(2,'Strong')]))+_r('Time',_seg('night',[(0,'Day'),(1,'Night')]),'gar')+_r('Sky',_seg('dusk',[(0,'Normal'),(1,'Sunset')]),'gar')),
]
assert [x[1] for x in SEC]==sorted((x[1] for x in SEC),key=str.lower),[x[1] for x in SEC]
_all=''.join(x[3] for x in SEC)
# nothing may be lost: every setting of the old screens must be somewhere in the new one
_old=set(_re.findall(r'data-k="(\w+)"',s[s.index('<template id="ctl">'):s.index('</template>',s.index('<template id="dsp">'))]))
assert not _old-{'hBtn'}-set(_re.findall(r'data-k="(\w+)"',_all)),_old-set(_re.findall(r'data-k="(\w+)"',_all))
_html='<section class="sheet" id="set" hidden role="dialog" aria-modal="true" aria-labelledby="setH">\n <header><h1 id="setH">Settings</h1><button type="button" id="sClose" aria-label="Close"><svg viewBox="0 0 24 24" class="i"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>\n <nav id="sNav" role="tablist">'+''.join(f'<button type="button" role="tab" data-s="{i}"><svg viewBox="0 0 24 24" class="i"><path d="{d}"/></svg><span>{n}</span></button>' for i,n,d,_ in SEC)+'</nav>\n <div id="sBody">'+''.join(f'<div class="ssec" data-s="{i}" hidden><div class="sh"><h2>{n}</h2>'+('' if i in('about','reset','music','video') else '<button type="button" class="sdef">Default</button>')+f'</div>{b}</div>\n' for i,n,d,b in SEC)+'</div>\n</section>\n'
i=s.index('<template id="ctl">');j=s.index('</template>',s.index('<template id="dsp">'))+11
s=s[:i]+_html+s[j:]
r('<button role="tab" data-t="ctl">Controls</button><button role="tab" data-t="dsp">Display</button>','<button type="button" id="oSet">Settings</button>')
r(' <div class="pane" id="p-ctl" hidden></div>\n <div class="pane" id="p-dsp" hidden></div>\n','')
r('<div class="rep" id="rep2"></div><div class="pane" id="p-ctl2"></div>','<button type="button" class="alt" id="oSet2">Settings</button><div class="rep" id="rep2"></div>')
r("for(const i of ['p-ctl','p-ctl2'])$(i).append($('ctl').content.cloneNode(true));for(const i of ['p-dsp','p-ctl2'])$(i).append($('dsp').content.cloneNode(true));",'')
r("for(const i of ['car','shop','map','race','ctl','dsp'])$('p-'+i)","for(const i of ['car','shop','map','race'])$('p-'+i)")
r("document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t))","document.querySelectorAll('.tabs button[data-t]').forEach(b=>b.onclick=()=>tab(b.dataset.t))")
r("document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t))","document.querySelectorAll('.tabs button[data-t]').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t))")

# defaults, kept in one place so a section or everything can go back to them
r("const readOpt=()=>{Object.assign(opt,{ver:5,","const DEF={ver:5,oLt:0,oGx:0,oMu:0,oEye:0,oHd:1,oCam:1,oRes:1,oHn:1,oDr:1,oWh:1,las:0,abr:0,hop:100,cdist:1,fov:0,shk:2,dz:1,inv:0,vib:1,dmg:0,unit:0,shd:1,mbl:1,glo:1,hl:0,bri:100,vM:100,vE:100,vX:100,vV:100,vH:100,vMu:70,tra:2,")
r(",cam:0,best:{}});",",cam:0,best:{}};\nconst readOpt=()=>{Object.assign(opt,JSON.parse(JSON.stringify(DEF)));")

# the buttons and the card that came with the newer features start switched off, also for players who already have saved settings
r("hScore:1,hNav:1,hMsg:1,hDmg:1,hMap:1,hDial:1,hBtn:1,","hScore:1,hNav:0,hMsg:1,hDmg:1,hMap:1,hDial:1,")
r("const boot=()=>{readOpt();","const boot=()=>{readOpt();if(!opt.v33){opt.v33=1;opt.hNav=0;delete opt.hBtn;save()}")
r("'hDial','hBtn','hLab'],hidePaint","'hDial','hLab','oLt','oGx','oMu','oEye','oHd','oCam','oRes','oHn','oDr','oWh'],hidePaint")
r("opt.clean?'hScore hNav hMsg hDmg hMap hBtn hLab hClean':HK.filter(k=>!+opt[k]).join(' ')","(opt.clean?'hScore hNav hMsg hDmg hMap hLab hClean oLt oGx oMu ':'')+HK.filter(k=>!+opt[k]).join(' ')")
r("body:not(:has(#hedit))[data-h~=hBtn] :is(#bUg,#bGx,#bMu){display:none!important}",",".join(f"body:not(:has(#hedit))[data-h~={k}] {e}" for k,e in [('oLt','#bUg'),('oGx','#bGx'),('oMu',':is(#bMu,#muP)'),('oEye','.slot:has(#bEye)'),('oHd','.slot:has(#bLt)'),('oCam','.slot:has(#bCam)'),('oRes','.slot:has(#bReset)'),('oHn','#bHn'),('oDr','#bH'),('oWh','#bW')])+"{display:none!important}")
# ranges follow the stored values
r("document.querySelectorAll('.note').forEach(e=>e.textContent=NOTE[opt.steer]);","$('set').dataset.steer=opt.steer;$('set').dataset.q=opt.q;document.querySelectorAll('[data-r]').forEach(e=>{e.value=opt[e.dataset.r];e.nextElementSibling.textContent=(e.min<0&&e.value>0?'+':'')+e.value+e.dataset.suf});")

# the sound desk: engine, effects, voices, horn and siren each have their own level
r("m.gain.value=opt.snd?.5:0;const cp","m.gain.value=opt.snd?.5*opt.vM/100:0;for(const k of ['vE','vX','vV','vH']){S[k]=A.createGain();S[k].gain.value=opt[k]/100;S[k].connect(m)}const cp")
r("S.lp.connect(S.eg);S.eg.connect(m);","S.lp.connect(S.eg);S.eg.connect(S.vE);")
r("s.connect(l);l.connect(g);g.connect(m);s.start(0,Math.random());return {g,l}","s.connect(l);l.connect(g);g.connect(S.vX);s.start(0,Math.random());return {g,l}")
r("s.connect(l);l.connect(g);g.connect(S.m);s.start(0,Math.random());s.stop(A.currentTime+.32)","s.connect(l);l.connect(g);g.connect(S.vX);s.start(0,Math.random());s.stop(A.currentTime+.32)")
r("out=A.createGain();out.connect(S.m);\n","out=A.createGain();out.connect(S.vX);\n")
r("lp.connect(g);g.connect(out);\n","lp.connect(g);g.connect(S.vE);\n")
r("hf.connect(hg);hg.connect(out);","hf.connect(hg);hg.connect(S.vE);")
r("const one=(k,g=1,rate=1,at=0,echo=.15)=>{","const one=(k,g=1,rate=1,at=0,echo=.15,to='vX')=>{")
r("q.gain.value=g;e.gain.value=echo;s.connect(q);q.connect(out);","q.gain.value=g;e.gain.value=echo*opt[to]/100;s.connect(q);q.connect(to==='vX'?out:S[to]);")
r("const s=one(k,1,1,at,.12);","const s=one(k,1,1,at,.12,'vV');")
r("bus=A.createGain();bus.connect(S.m);","bus=A.createGain();bus.connect(S.vX);")
r("out.connect(p);p.connect(bus);p.connect(ec);","out.connect(p);p.connect(o.to?S[o.to]:bus);ec.gain.value*=opt[o.to||'vX']/100;p.connect(ec);")
r(":KIT[opt.car].hn||HORN[opt.car],.62,{echo:.22}",":KIT[opt.car].hn||HORN[opt.car],.62,{echo:.22,to:'vH'}")
r("[a,r*k,v]),0,{far:1,echo:.4})","[a,r*k,v]),0,{far:1,echo:.4,to:'vH'})")
r("[['wail',1,1]],0,{far:1,echo:.45}","[['wail',1,1]],0,{far:1,echo:.45,to:'vH'}")
r("[['yelp',1,1]],0,{far:1,echo:.4}","[['yelp',1,1]],0,{far:1,echo:.4,to:'vH'}")
r("0,{echo:.04,rand:1})}","0,{echo:.04,rand:1,to:'vE'})}")
r("[['e1',1,1]],0,{echo:.03,rand:1}","[['e1',1,1]],0,{echo:.03,rand:1,to:'vE'}")
r("[['e5',1,1]],0,{echo:.03,rand:1}","[['e5',1,1]],0,{echo:.03,rand:1,to:'vE'}")
r("u.lang='en-US';","u.lang='en-US';u.volume=opt.vM*opt.vV/1e4;")
r("snd:()=>{if(A)S.m.gain.value=opt.snd?.5:0}","snd:mixer,vM:mixer,vE:mixer,vX:mixer,vV:mixer,vH:mixer")
r("el=null,src=null,vol=.7,ui=[]","el=null,src=null,vol=opt.vMu/100,ui=[]")
r("r.oninput=()=>{vol=r.value/100;","r.oninput=()=>{vol=r.value/100;opt.vMu=+r.value;save();")

# camera
r("const j=shake*shake*.22,","const j=shake*shake*.11*opt.shk,")
r("const j=shake*shake*.2;","const j=shake*shake*.1*opt.shk;")
r("(shake*shake*.05+(still","(shake*shake*.025*opt.shk+(still")
r("const j=shake*shake*.05+(still","const j=shake*shake*.025*opt.shk+(still")
r("D=5.5+(c.m.k.cd||0)+camV*.9","D=(5.5+(c.m.k.cd||0))*[.82,1,1.28][opt.cdist]+camV*.9")
r("fov=(opt.cam===1?62:56)+","fov=opt.fov+(opt.cam===1?62:56)+")
r("me.s-6.2-(me.k.cd||0)-camV*1.200","me.s-(6.2+(me.k.cd||0))*[.82,1,1.28][opt.cdist]-camV*1.200")
r("const f=(ck?56:56)+","const f=opt.fov+56+")

# hands
r("a=Math.max(0,Math.abs(d)-1);return clamp(curveIn(a/lock)*Math.sign(d||1),-1,1)","a=Math.max(0,Math.abs(d)-opt.dz);return clamp(curveIn(a/lock)*Math.sign(d||1)*(opt.inv?-1:1),-1,1)")
r("const buzz=n=>{try{","const buzz=n=>{if(opt.vib)try{")
# helpers on the road: keep the lane when the wheel is let go, brake for the car in front
r("const b=k.hv&&inp.h?1:inp.b,g=opt.auto?(b?0:1):inp.g;","let b=k.hv&&inp.h?1:inp.b;if(opt.abr&&!b&&!c.dr)for(const q of fleet){if(!q.on||Math.abs(q.u-c.u)>1.95)continue;const gp=q.z-c.s-(4.6+2*(k.xl||0)+q.k.L)/2,rv=c.v-q.v;if(gp>0&&rv>0&&gp<rv*rv/14+3+c.v*.12){b=1;break}}const g=opt.auto?(b?0:1):inp.g;\n if(opt.las&&!c.dr&&!pol.bust&&Math.abs(inp.s)<.05&&c.v>4){const L=LANE.reduce((a,l)=>Math.abs(l-c.u)<Math.abs(a-c.u)?l:a);c.steer+=clamp(clamp((L-c.u)*.3-c.lv*.12,-.45,.45)-c.steer,-9*dt,9*dt)}else ")
r("c.brk=!!b&&c.v>.5;c.ax=mix(c.ax,a,.12)}c.steer+=clamp(inp.s-c.steer,","c.brk=!!b&&c.v>.5;c.ax=mix(c.ax,a,.12)}if(!c.las)c.steer+=clamp(inp.s-c.steer,")
s=s.replace("c.steer+=clamp(clamp((L-c.u)*.3","c.las=1;c.steer+=clamp(clamp((L-c.u)*.3").replace("-9*dt,9*dt)}else c.thr=g;","-9*dt,9*dt)}else c.las=0;c.thr=g;")
r("const cap=Math.round((opt.mode===3?.7:1)*","const cap=Math.round([0,.5,1,1.6][opt.tra]*(opt.mode===3?.7:1)*")
r("i<(TH3[opt.loc].mix?14:10);i++)spawn","i<Math.round((TH3[opt.loc].mix?14:10)*[0,.5,1,1.4][opt.tra]);i++)spawn")
r("b0=d[zone];if(amt<1.500)","b0=d[zone];if(c===me)amt*=[1,.5,0][opt.dmg];if(amt<1.500)")
r("me.lt=TH3[opt.loc].stars||opt.night||opt.dusk?1:0;","me.lt=opt.hl===1||opt.hl===0&&(TH3[opt.loc].stars||opt.night||opt.dusk)?1:0;")
r("driveLine.visible=!!opt.line;","driveLine.visible=!!opt.line;me.lt=opt.hl===1||opt.hl===0&&opt.night?1:0;lamps();")

# speed in km/h or mph everywhere it is written
r("const buzz=n=>","const SU=()=>opt.unit?2.236936:3.6,UN=()=>opt.unit?'mph':'km/h';\nconst buzz=n=>")
r("txt($('kmh'),String(Math.round(Math.abs(me.v)*3.6)));txt($('gear'),'km/h  '+","txt($('kmh'),String(Math.round(Math.abs(me.v)*SU())));txt($('gear'),UN()+'  '+")
r("txt(lapEl[1],Math.round(D3.spd()*3.6)+' km/h')","txt(lapEl[1],Math.round(D3.spd()*SU())+' '+UN())")
r("txt($('kmh'),String(Math.round(D3.spd()*3.6)));txt($('gear'),'km/h  '+","txt($('kmh'),String(Math.round(D3.spd()*SU())));txt($('gear'),UN()+'  '+")
r("v=Math.round(Math.abs(me.v)*3.6),x=tachMax(k)","v=Math.round(Math.abs(me.v)*SU()),x=tachMax(k)")
r("g.fillText('km/h',256,158)","g.fillText(UN(),256,158)")
r("Math.round(run.top*3.6)+' km/h'","Math.round(run.top*SU())+' '+UN()")

# picture
r("shp,tm;uniform sampler2D dt,db;","shp,tm,br;uniform sampler2D dt,db;")
r("tm:{value:0}};\nconst mC","tm:{value:0},br:{value:1}};\nconst mC")
r("gl_FragColor.rgb=clamp(k,0.,1.);","gl_FragColor.rgb=pow(clamp(k,0.,1.),vec3(br));")
r("uC.shp.value=s<.98","uC.br.value=100/opt.bri;if(!opt.glo)uC.bl.value=0;if(!opt.mbl){uC.mb.value=0;uC.sp.value=0}uC.shp.value=s<.98")
r("setSh(n){","shade(v){sun.castShadow=v},setSh(n){")

r("q:()=>{gov.down=","q:()=>{glow2();gov.down=")
r("const APPLY={",r"""const mixer=()=>{if(!A)return;S.m.gain.value=opt.snd?.5*opt.vM/100:0;for(const k of ['vE','vX','vV','vH'])S[k].gain.value=opt[k]/100};
const shade=()=>{sun.castShadow=!!opt.shd;HW.shade(!!opt.shd)},fade=()=>{$('hud').style.opacity=opt.hop<100?opt.hop/100:''};glow2=()=>{$('view').style.filter=!opt.q&&opt.bri!=100?'brightness('+opt.bri/100+')':''};shade();fade();glow2();
const APPLY={bri:glow2,shd:shade,hop:fade,hcam:()=>{opt.cam=[2,0,1,3][opt.hcam];save()},hl:()=>{if(state!=='menu'){me.lt=opt.hl===1?1:opt.hl===2?0:me.lt;lamps()}},""")
r("I18N.set(opt.lang);pchip();if(!opt.pdone)openProf();",r"""/* ---------- settings screen: one section at a time, A to Z ---------- */
{const box=$('set'),nav=$('sNav'),secs=[...document.querySelectorAll('.ssec')];let cur='control',arm=0;
 const garage=()=>state==='menu',usable=e=>[...e.children].some(c=>!c.classList.contains('sh')&&!(c.classList.contains('gar')&&!garage()));
 const go=id=>{cur=id;for(const e of secs)e.hidden=e.dataset.s!==id;for(const b of nav.children){const on=b.dataset.s===id;b.setAttribute('aria-selected',on);if(on)b.scrollIntoView({block:'nearest',inline:'nearest'})}$('sBody').scrollTop=0;rearm();if(id==='light')under();if(id==='music'&&!$('stSet').children.length)$('stSet').append(window.__stereo.panel(true))};
 const under=()=>{const W=window.__ws,d=W.gar(),at=d.lamp??3;$('uLt').replaceChildren(...['Off','White','Warm','Blue','Red','Green','Purple','RGB'].map((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed',i===at);b.onclick=()=>{d.lamp=i;(d.own||={}).lamp=1;save();W.lampSet(me.m,opt.car);under()};return b}))};
 const rearm=()=>{arm=0;$('rAll').textContent='Reset all settings'};
 const apply=ks=>{for(const k of ks)if(k in DEF)opt[k]=DEF[k];save();marks();for(const k of ks)if(k!=='horn'&&k!=='steer')APPLY[k]?.()};
 const keysOf=e=>[...e.querySelectorAll('[data-k],[data-r]')].map(x=>x.dataset.k||x.dataset.r).concat(e.querySelector('.sens')?['sens']:[]);
 const open=()=>{box.dataset.in=garage()?'garage':'drive';for(const e of secs)nav.querySelector(`[data-s="${e.dataset.s}"]`).hidden=!usable(e);if(nav.querySelector(`[data-s="${cur}"]`).hidden)cur='control';box.hidden=false;marks();go(cur)},close=()=>{box.hidden=true};
 nav.onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.s)};$('oSet').onclick=$('oSet2').onclick=open;$('sClose').onclick=close;
 document.querySelectorAll('.sdef').forEach(b=>b.onclick=()=>{const e=b.closest('.ssec');apply(keysOf(e));if(e.dataset.s==='light'){delete window.__ws.gar().lamp;window.__ws.lampSet(me.m,opt.car);under();save()}toast(I18N.tr('Default settings are back'))});
 document.querySelectorAll('[data-r]').forEach(e=>e.oninput=()=>{opt[e.dataset.r]=+e.value;save();marks();APPLY[e.dataset.r]?.()});
 $('tCal').onclick=()=>{level();toast(I18N.tr('This is straight ahead now'))};
 // the player, the garage and the score stay; only the settings go back
 $('rAll').onclick=()=>{if(!arm){arm=1;$('rAll').textContent='Tap again to reset';return}const keep=['mode','country','driver','lang'];apply([...new Set(secs.flatMap(keysOf))].filter(k=>!keep.includes(k)));rearm();toast(I18N.tr('Default settings are back'))};
 addEventListener('keydown',e=>{if(box.hidden||document.getElementById('hedit')||!$('prof').hidden)return;if(e.code==='Escape')close();e.stopImmediatePropagation()},true);
 window.__set={open,close,go,secs:()=>secs.map(e=>e.dataset.s)}}
I18N.set(opt.lang);pchip();if(!opt.pdone)openProf();""")
r("</style>\n<div id=\"cut\" hidden>","""
/* settings screen */
#set.sheet{z-index:28;inset:0;width:100%;height:100%;max-height:none;border-radius:0;background:#0a0c0e;display:grid;grid-template:auto minmax(0,1fr)/calc(var(--w)*190) minmax(0,1fr);gap:0;overflow:hidden;padding:calc(var(--st) + var(--w)*8) calc(var(--sr) + var(--w)*14) 0 calc(var(--sl) + var(--w)*14)}
#set[hidden],#set [hidden]{display:none!important}body:has(#hedit) #set{visibility:hidden}
#set header{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;padding-bottom:calc(var(--w)*8);border-bottom:calc(var(--w)*1) solid var(--line)}
#set h1{font-size:calc(var(--w)*24);font-style:normal;font-stretch:100%}#sClose{width:calc(var(--w)*44);height:calc(var(--w)*44);border-radius:50%;background:var(--deep);display:grid;place-items:center;padding:0}#sClose svg{width:calc(var(--w)*22);height:calc(var(--w)*22)}
#sNav{overflow-y:auto;padding:calc(var(--w)*8) calc(var(--w)*10) calc(var(--sb) + var(--w)*12) 0;display:flex;flex-direction:column;gap:calc(var(--w)*2);border-right:calc(var(--w)*1) solid var(--line);scrollbar-width:thin;touch-action:pan-y}
#sNav button{flex:none;display:flex;align-items:center;gap:calc(var(--w)*11);min-height:calc(var(--w)*44);padding:calc(var(--w)*4) calc(var(--w)*11);border-radius:calc(var(--w)*9);background:none;color:var(--soft);font-size:calc(var(--w)*15);font-weight:600;text-align:left}
#sNav svg{width:calc(var(--w)*20);height:calc(var(--w)*20);flex:none;stroke-width:1.7}#sNav span{min-width:0;overflow-wrap:anywhere;line-height:1.2}#sNav button[aria-selected=true]{background:#fff;color:#0a0c0e}
#sBody{overflow-y:auto;padding:calc(var(--w)*10) 0 calc(var(--sb) + var(--w)*20) calc(var(--w)*20);scrollbar-width:thin;touch-action:pan-y}
.ssec{max-width:calc(var(--w)*720)}.ssec .sh{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--w)*10);min-height:calc(var(--w)*44)}.sdef{flex:none}.ssec h2{margin:0;min-width:0;line-height:1.1;font-size:calc(var(--w)*22);font-weight:800}
.sdef{background:none;color:var(--soft);font-size:calc(var(--w)*14);font-weight:600;min-height:calc(var(--w)*44);padding:0 calc(var(--w)*4);text-decoration:underline;text-underline-offset:.25em}
#set .row{grid-template-columns:minmax(0,38%) minmax(0,1fr);gap:calc(var(--w)*16);min-height:calc(var(--w)*58);padding:calc(var(--w)*7) 0;border-bottom:calc(var(--w)*1) solid #ffffff14}#set .row>span{font-size:calc(var(--w)*15.5)}
#set .seg button{min-height:calc(var(--w)*38)}#set .seg button:focus-visible,#set button:focus-visible{outline:calc(var(--w)*2) solid var(--nos);outline-offset:calc(var(--w)*1)}#set .alt{min-height:calc(var(--w)*44)}
.rng,#set .sens{display:grid;grid-template-columns:minmax(0,1fr) calc(var(--w)*50);align-items:center;gap:calc(var(--w)*10)}.rng output,#set .sens output{text-align:right;font-weight:700;font-variant-numeric:tabular-nums;font-size:calc(var(--w)*15)}
#set .live{margin:calc(var(--w)*14) 0}#set:not([data-steer=tilt]) .tl{display:none}#set[data-steer=tilt] .live{display:block}#set .live{display:none}#set .stAdd{display:grid;place-items:center}#set[data-in=drive] .gar,#set[data-q="0"] .hq{display:none}
.abt{display:grid;gap:calc(var(--w)*4);padding:calc(var(--w)*10) 0}.abt b{font-size:calc(var(--w)*20)}.abt span{color:var(--soft)}.abt i{font-style:normal}#set .cr{font-size:calc(var(--w)*14);line-height:1.5;max-width:60ch}#set .stereo{max-width:calc(var(--w)*460);padding-top:calc(var(--w)*6)}
@media(orientation:landscape){#set .many button{min-width:0}}
@media(orientation:portrait){#set.sheet{grid-template-columns:calc(var(--w)*126) minmax(0,1fr);padding-left:calc(var(--sl) + var(--w)*8)}#sNav{padding-right:calc(var(--w)*6)}#sNav button{gap:calc(var(--w)*8);padding:calc(var(--w)*4) calc(var(--w)*7);font-size:calc(var(--w)*14)}#sBody{padding-left:calc(var(--w)*12)}
 #set .row{grid-template-columns:minmax(0,1fr);gap:calc(var(--w)*7);padding:calc(var(--w)*11) 0}#set .seg button{font-size:calc(var(--w)*13.5)}}
</style>
<div id="cut" hidden>""")
