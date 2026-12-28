# Free Fire style HUD editor: every control on its own, plus a manual gearbox
import re
# each top button gets its own slot, so moving one does not shift the others
for i in ['bLt','bCam','bReset','bPause']:
    n=len(re.findall(r'<button id="%s".*?</button>'%i,s,flags=re.S)); assert n==1,(i,n)
    s=re.sub(r'(<button id="%s".*?</button>)'%i,r'<span class="slot">\1</span>',s,count=1,flags=re.S)
r('<div class="pad" id="bB" role="button">','<div class="pad" id="bGu" role="button" aria-label="Gear up">▲<small data-i18n="off">GEAR</small></div>\n  <div class="pad" id="bGd" role="button" aria-label="Gear down">▼<small data-i18n="off">GEAR</small></div>\n  <div class="pad" id="bB" role="button">',1)
r(' <div id="tag"></div>',' <div id="gi" aria-label="Gear"><small data-i18n="off">GEAR</small><b id="giN">1</b></div>\n <div id="tag"></div>',1)
r('<div class="row"><span>Gas</span>','<div class="row"><span>Gearbox</span><div class="seg" data-k="gbx"><button data-v="0">Automatic</button><button data-v="1">Manual</button></div></div>\n <div class="row"><span>Gas</span>',1)
css='''#top .slot{display:block;width:calc(var(--u)*44);height:calc(var(--u)*44)}#top .slot:has(>[hidden]),[data-hw] #top .slot:has(>#bReset){display:none}
#bGu,#bGd{--s:calc(var(--u)*58);right:calc(var(--u)*282);bottom:calc(var(--u)*92);font-size:calc(var(--u)*19);display:none}#bGd{bottom:calc(var(--u)*24)}
#bGu small,#bGd small{font-size:calc(var(--u)*9)}
#gi{position:absolute;left:calc(var(--u)*226);top:calc(var(--u)*14);width:calc(var(--u)*52);height:calc(var(--u)*52);border-radius:calc(var(--u)*12);background:#0a0c0eb0;display:none;place-content:center;justify-items:center;line-height:1}
#gi small{font-size:calc(var(--u)*9);opacity:.75}#gi b{font-size:calc(var(--u)*24)}
body[data-mtx="1"] :is(#bGu,#bGd,#gi){display:grid}
@media (orientation:portrait){#bGu,#bGd{right:auto;left:calc(var(--u)*142);bottom:calc(var(--u)*192)}#bGd{left:calc(var(--u)*76);bottom:calc(var(--u)*192)}#gi{left:auto;right:calc(var(--u)*16);top:calc(var(--u)*190)}}
'''
j=s.index('</style>',s.index('#top{position:absolute'));s=s[:j]+css+s[j:]
# the gearbox: shift by hand, the engine holds at the top of the gear
r("else if(vf>c.k.GR[c.gear]*.97&&c.gear<c.k.ng){c.gear++;c.shift=c.k.sft}else if(c.gear>1&&vf<c.k.GR[c.gear-1]*.68)c.gear--;",
  "else if(c===me&&opt.gbx==1){if(vf<1.5&&c.gear>1)c.gear=1}else if(vf>c.k.GR[c.gear]*.97&&c.gear<c.k.ng){c.gear++;c.shift=c.k.sft}else if(c.gear>1&&vf<c.k.GR[c.gear-1]*.68)c.gear--;",1)
r("if(u.g>0&&c.shift<=0)ax+=u.g*pull(c,Math.abs(vf),mu);","if(u.g>0&&c.shift<=0&&!(c===me&&opt.gbx==1&&!c.k.ev&&c.gear<c.k.ng&&vf>=c.k.GR[c.gear]*.99))ax+=u.g*pull(c,Math.abs(vf),mu);",1)
r("const read=()=>{inp.x=0;","""const shiftGear=d=>{if(opt.gbx!=1||me.k.ev||state==='menu')return;const g=me.gear+d;if(g<1||g>me.k.ng||d<0&&Math.abs(me.v)>me.k.GR[g]*1.12)return;me.gear=g;me.shift=me.k.sft};
const read=()=>{inp.x=0;""",1)
r("if(p.id==='bHn'&&!!pad.bHn!==on)SFX.press(on);","if(p.id==='bHn'&&!!pad.bHn!==on)SFX.press(on);if(on&&!pad[p.id]&&(p.id==='bGu'||p.id==='bGd'))shiftGear(p.id==='bGu'?1:-1);",1)
r("if(e.code==='KeyR')resetCar();","if(e.code==='KeyR')resetCar();if(e.code==='KeyE')shiftGear(1);if(e.code==='KeyQ')shiftGear(-1);",1)
r("txt($('gear'),'km/h  '+(me.v<-.5?'R':me.k.ev?'D':me.gear));","txt($('gear'),'km/h  '+(me.v<-.5?'R':me.k.ev?'D':me.gear));txt($('giN'),String(me.v<-.5?'R':me.k.ev?'D':me.gear));",1)
r("txt($('gear'),'km/h  '+(me.k.ev?'D':me.gear));","txt($('gear'),'km/h  '+(me.k.ev?'D':me.gear));txt($('giN'),String(me.k.ev?'D':me.gear));",1)
r("'Graphics':[","'Gearbox':['गियरबॉक्स','গিয়ারবক্স'],'Gear +':['गियर +','গিয়ার +'],'Gear −':['गियर −','গিয়ার −'],'Gear number':['गियर नंबर','গিয়ার নম্বর'],'Headlights button':['हेडलाइट बटन','হেডলাইট বোতাম'],'Camera button':['कैमरा बटन','ক্যামেরা বোতাম'],'Reset car button':['कार रीसेट बटन','গাড়ি রিসেট বোতাম'],'Pause button':['पॉज़ बटन','পজ বোতাম'],'Hide panel':['पैनल छिपाएँ','প্যানেল লুকাও'],'Show panel':['पैनल दिखाएँ','প্যানেল দেখাও'],'Graphics':[",1)
# ---- the editor
r("const IDS=['wheel','slide','bL','bR','bG','bB','bN','bH','bW','bHn','dial','v3','map','top','tiltbar',","const IDS=['wheel','slide','bL','bR','bG','bB','bN','bH','bW','bHn','bGu','bGd','gi','dial','v3','map','bLt','bCam','bReset','bPause','tiltbar',",1)
r("heat:'Police stars'};","heat:'Police stars',bGu:'Gear +',bGd:'Gear −',gi:'Gear number',bLt:'Headlights button',bCam:'Camera button',bReset:'Reset car button',bPause:'Pause button'};",1)
r("st.right='auto';st.bottom='auto';st.margin='0';","if(el.parentNode.classList?.contains('slot'))st.position='absolute';st.right='auto';st.bottom='auto';st.margin='0';",1)
r("for(const k of ['left','top','right','bottom','margin','transform','scale','opacity','transformOrigin'])","for(const k of ['left','top','right','bottom','margin','transform','scale','opacity','transformOrigin','position'])",1)
r("#hePanel{position:absolute;","#hedit :is(#bG,#bW,#bH,#bHn,#bN,#bB,#bGu,#bGd,#gi){display:grid!important}\n#hePanel.min{width:auto!important}#hePanel.min label,#hePanel.min .bt{display:none}#hePanel.drag{opacity:.25}\n#hePanel{position:absolute;",1)
r("""<button type="button" id="heC">""","""<button type="button" id="heMin" aria-label="${tr('Hide panel')}">▲</button><button type="button" id="heC">""",1)
r("$p('#heC').onclick=()=>close(false);","$p('#heMin').onclick=()=>{const m=P.classList.toggle('min');$p('#heMin').textContent=m?'▼':'▲';$p('#heMin').setAttribute('aria-label',tr(m?'Show panel':'Hide panel'))};$p('#heC').onclick=()=>close(false);",1)
# the panel fades while a control is being dragged, so nothing hides under it
r("drag.on=1;const v=cur(drag.id)","drag.on=1;P.classList.add('drag');const v=cur(drag.id)",1)
r("const up=e=>{pts.delete(e.pointerId);","const up=e=>{P.classList.remove('drag');pts.delete(e.pointerId);",1)
r("const APPLY={lang:","document.body.dataset.mtx=opt.gbx==1?'1':'0';\nconst APPLY={gbx:()=>{document.body.dataset.mtx=opt.gbx==1?'1':'0'},lang:",1)
r("amo:1,res:0","gbx:0,amo:1,res:0",1)
# the highway has its own gearbox
r("if(k.ev)c.gear=1;else if(c.v>k.GR[c.gear]*.97&&c.gear<k.ng){","if(k.ev)c.gear=1;else if(opt.gbx==1){if(c.v<1.5&&c.gear>1)c.gear=1}else if(c.v>k.GR[c.gear]*.97&&c.gear<k.ng){",1)
# a speedometer the player has placed stays visible from the driver's seat too
r("const apply=()=>{const L=all[ori()]||{};for(const id of IDS){const el=document.getElementById(id);if(el)put(el,L[id])}};","const apply=()=>{const L=all[ori()]||{};for(const id of IDS){const el=document.getElementById(id);if(el){el.toggleAttribute('data-placed',!!L[id]);put(el,L[id])}}};",1)
r('[data-cock="1"] #dial{display:none}','[data-cock="1"] #dial:not([data-placed]){display:none}',1)
# under a finger on overlapping controls, the one already selected is the one that moves
r("h.querySelectorAll('.ed').forEach(x=>{const b=x.getBoundingClientRect(),pad=10;","h.querySelectorAll('.ed').forEach(x=>{const b=x.getBoundingClientRect(),pad=10;if(x.dataset.ed===sel&&e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom){hit=x;best=-1}",1)
# a resized control stays where it was put: centre it with `translate`, which `scale` does not shrink
r("st.transform='translate(-50%,-50%)';st.transformOrigin","st.transform='none';st.translate='-50% -50%';st.transformOrigin",1)
r("'margin','transform','scale','opacity','transformOrigin','position'])","'margin','transform','translate','scale','opacity','transformOrigin','position'])",1)
