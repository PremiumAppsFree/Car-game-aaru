# a clear view of the road: one button switches all writing off, and every part can be switched on its own
_eye='<svg class="i" viewBox="0 0 24 24"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/><path class="sl" d="M4 4l16 16"/></svg>'
r('<span class="slot"><button id="bPause"','<span class="slot"><button id="bEye" aria-label="Clear screen: writing on or off">'+_eye+'</button></span>\n  <span class="slot"><button id="bPause"')
r("'bReset','bPause',","'bReset','bEye','bPause',")
r("bPause:'Pause button'","bEye:'Clear screen button',bPause:'Pause button'")
r("ver:5,map3:1,","ver:5,clean:0,hScore:1,hNav:1,hMsg:1,hDmg:1,hMap:1,hDial:1,hBtn:1,hLab:1,map3:1,")
_row=lambda n,k:f'<div class="row"><span>{n}</span><div class="seg" data-k="{k}"><button data-v="1">On</button><button data-v="0">Off</button></div></div>\n '
r('<template id="ctl">\n','<template id="ctl">\n '+_row('Clear screen','clean')+'<p class="note2 cln">Clear screen hides all writing while you drive. Or switch off only what you do not want:</p>\n <div class="hs">'+''.join(_row(n,k) for n,k in [('Score and coins','hScore'),('Navigation card','hNav'),('Messages','hMsg'),('Damage','hDmg'),('Small map','hMap'),('Speedometer','hDial'),('Light, gear and music buttons','hBtn'),('Names on buttons','hLab')])+'</div>\n')
r("const APPLY={gbx:","const HK=['hScore','hNav','hMsg','hDmg','hMap','hDial','hBtn','hLab'],hidePaint=()=>{document.body.dataset.h=opt.clean?'hScore hNav hMsg hDmg hMap hBtn hLab hClean':HK.filter(k=>!+opt[k]).join(' ');$('bEye').dataset.on=opt.clean?1:0};hidePaint();$('bEye').onclick=()=>{opt.clean=opt.clean?0:1;save();marks();hidePaint()};\nconst APPLY={...Object.fromEntries([...HK,'clean'].map(k=>[k,hidePaint])),gbx:")
r("</style>\n<div id=\"cut\" hidden>","""
/* clear view */
body:not(:has(#hedit))[data-h~=hScore] :is(#pos,#laps),body:not(:has(#hedit))[data-h~=hNav] :is(#nav,#navP),body:not(:has(#hedit))[data-h~=hMsg] :is(#msg,#tag),body:not(:has(#hedit))[data-h~=hDmg] #dmg,body:not(:has(#hedit))[data-h~=hMap] :is(#v3,#map),body:not(:has(#hedit))[data-h~=hDial] :is(#dial,#gi),body:not(:has(#hedit))[data-h~=hBtn] :is(#bUg,#bGx,#bMu){display:none!important}
body[data-h~=hMsg]:not([data-cut]) #hud~#toast,body[data-h~=hMsg] #feed{display:none!important}
body[data-h~=hLab] #pads .pad:not(#bH,#bW,#bUg,#bGx){font-size:0}body[data-h~=hLab] #pads .pad small{display:none}
body[data-h~=hClean]:not(:has(#hedit)) #pads>:is(.pad,#wheel){opacity:.5}body[data-h~=hClean] #dial{opacity:.85}body[data-h~=hClean]:not(:has(#hedit)) #top .slot:not(:has(#bEye)):not(:has(#bPause)):not(:has(#bCam)){display:none}
#bEye .sl{display:none}#bEye[data-on="1"] .sl{display:inline}#bEye[data-on="1"]{background:#1d5fd0;color:#fff}.hs .row>span{font-size:.92em}
/* messages are small and stay high up, never over the road ahead */
#msg,[data-hw] #msg,[data-cock="1"] #msg{font-size:calc(var(--u)*19)!important;font-style:normal;font-stretch:100%;left:50%!important;right:auto!important;width:max-content;max-width:min(60%,calc(var(--u)*330));transform:translateX(-50%);padding:calc(var(--u)*3) calc(var(--u)*12)!important;border-radius:calc(var(--u)*9);background:#0a0c0e99;line-height:1.25}#msg:empty{display:none}#tag{font-size:calc(var(--u)*13)!important}
@media(orientation:landscape){#msg,[data-hw] #msg,[data-cock="1"] #msg{top:calc(var(--u)*106)!important}#tag,[data-hw] #tag,[data-cock="1"] #tag{top:calc(var(--u)*134)!important}#nav{width:calc(var(--u)*128)!important;left:calc(var(--u)*220)!important;padding:calc(var(--u)*5) calc(var(--u)*8)!important;background:#0b5a3cb8!important}#nav svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}#nav b{font-size:calc(var(--u)*15)}#nav .nvb{margin-top:calc(var(--u)*3);padding-top:calc(var(--u)*3);grid-template-columns:1fr;line-height:1.2}#nav #nvT{display:none}
 #bUg,#bGx,#bMu{--s:calc(var(--u)*40)!important;font-size:calc(var(--u)*9.5)!important;opacity:.75;top:calc(var(--u)*88)!important}#bGx{left:calc(var(--u)*60)!important}#bMu{left:calc(var(--u)*106)!important}#gi{left:calc(var(--u)*14)!important;top:calc(var(--u)*134)!important;width:calc(var(--u)*42);height:calc(var(--u)*42)}[data-hw] #pos{font-size:calc(var(--u)*24)!important}[data-hw] #laps{top:calc(var(--u)*42)!important;font-size:calc(var(--u)*12)!important}}
#rv{inset:calc(var(--u)*99) 0 auto!important}@media(orientation:portrait){#nav{top:calc(var(--u)*102)!important;padding:calc(var(--u)*5) calc(var(--u)*8)!important}#nav #nvT{display:none}}
#toast{font-size:calc(var(--w)*11.5)!important;opacity:.9}
</style>
<div id="cut" hidden>""")
# the tilt notice is shown once, not at every start
r("toast('Tilt steering is blocked in this app, so the wheel is on. Open in Chrome or Safari to tilt.')","!opt.tiltN&&(opt.tiltN=1,save(),toast('Tilt steering is blocked in this app, so the wheel is on. Open in Chrome or Safari to tilt.'))")

# the small 3D map is drawn by the game itself, so it has to be told too
r("draw(){BIRDS.step","draw(){BIRDS.step",1)
s=s.replace("VIS.inset()","(/hMap/.test(document.body.dataset.h||'')&&!document.getElementById('hedit')||VIS.inset())")
