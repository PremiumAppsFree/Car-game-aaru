# picture menu: every map the game has, old and new, on its own tab
import base64,io
from PIL import Image as _I
def _th(k):
  i=_I.open(f'thumbs/{k}.webp').convert('RGB');b=io.BytesIO();i.save(b,'WEBP',quality=74,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
_M=[('coast','Coast'),('village','Village'),('city','City'),('desert','Desert'),('snow','Snow'),('mumbai','Mumbai'),('dhaka','Dhaka'),('dubai','Dubai'),('london','London'),('newyork','New York'),('cairo','Egypt'),('kyoto','Japan'),('provence','France'),('volcano','Fire Mountain'),('circuit','Circuit'),('arena','Arena')]
r('<button role="tab" data-t="race">Race</button>','<button role="tab" data-t="map">Maps</button><button role="tab" data-t="race">Race</button>',1)
r(' <div class="pane" id="p-race" hidden>',' <div class="pane" id="p-map" hidden><div id="maps">'+''.join(f'<button type="button" data-l="{k}"><img alt="" src="{_th(k)}"><b>{n}</b></button>' for k,n in _M)+'</div></div>\n <div class="pane" id="p-race" hidden>',1)
r("for(const i of ['car','race','ctl','dsp'])","for(const i of ['car','map','race','ctl','dsp'])",1)
r("document.querySelectorAll('[data-m]').forEach(e=>e.hidden=!e.dataset.m.includes(opt.mode));best()};","document.querySelectorAll('[data-m]').forEach(e=>e.hidden=!e.dataset.m.includes(opt.mode));{const c=opt.mode===2||opt.mode===3?opt.loc:opt.mode===4?'arena':'circuit';document.querySelectorAll('#maps button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===c))}best()};",1)
r("stickOn();cars.forEach((c,i)=>{if(i)","$('maps').onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=b.dataset.l;if(l==='circuit')opt.mode=opt.mode===1?1:0;else if(l==='arena')opt.mode=4;else{opt.loc=l;if(opt.mode!==3)opt.mode=2}save();marks();APPLY.mode()};\nstickOn();cars.forEach((c,i)=>{if(i)",1)
# a new country no longer changes the map the player chose
r("HW.plates?.();homeMap()},","HW.plates?.()},",1)
r("</style>\n<div id=\"garage\">","""#maps{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--w)*10);padding-bottom:calc(var(--w)*10)}
#maps button{position:relative;padding:0;border-radius:calc(var(--w)*10);overflow:hidden;background:#1b1f23;aspect-ratio:16/9;outline:calc(var(--w)*3) solid transparent;outline-offset:calc(var(--w)*-3)}
#maps img{display:block;width:100%;height:100%;object-fit:cover}
#maps b{position:absolute;left:0;right:0;bottom:0;padding:calc(var(--w)*14) calc(var(--w)*10) calc(var(--w)*6);text-align:left;font-size:calc(var(--w)*15);color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.78))}
#maps button[aria-pressed=true]{outline-color:var(--hot)}#maps button[aria-pressed=true] img{opacity:1}#maps button img{opacity:.86}
@media (max-width:900px){.tabs{gap:calc(var(--w)*12)}}
</style>
<div id="garage">""",1)
