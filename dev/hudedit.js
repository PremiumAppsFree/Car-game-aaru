/* ---------- custom HUD layout: move, resize and fade every control, saved per orientation ---------- */
const HUDL=(()=>{
 const IDS=['wheel','slide','bL','bR','bG','bB','bN','bH','bW','bHn','dial','v3','map','top','tiltbar','pos','laps','dmg','heat'];
 const NAME={wheel:'Steering wheel',bL:'Left',bR:'Right',bG:'Gas',bB:'Brake',bN:'Nitro',bH:'Handbrake',bW:'Horn',bHn:'Horn',dial:'Speedometer',v3:'Map',top:'Top buttons',tiltbar:'Tilt bar',pos:'Score',laps:'Stats',slide:'Slide',map:'Map',dmg:'Damage',heat:'Police stars'};
 const KEY='mc-hud';let all={};try{all=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){all={}}
 const ori=()=>innerWidth>=innerHeight?'L':'P';
 const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(all))}catch(e){}};
 const tr=t=>window.I18N?I18N.tr(t):t;
 // put one element at a saved centre (fractions of the screen), size and opacity
 const put=(el,v)=>{const st=el.style;if(!v){for(const k of ['left','top','right','bottom','margin','transform','scale','opacity','transformOrigin'])st[k]='';return}
  const p=el.offsetParent||document.body,r=p.getBoundingClientRect();
  st.right='auto';st.bottom='auto';st.margin='0';st.left=(v.x*innerWidth-r.left).toFixed(1)+'px';st.top=(v.y*innerHeight-r.top).toFixed(1)+'px';
  st.transform='translate(-50%,-50%)';st.transformOrigin='50% 50%';st.scale=String(v.s??1);st.opacity=String(v.o??1);
  // whatever the screen, a control never ends up outside it
  const c=getComputedStyle(document.documentElement),i=k=>parseFloat(c.getPropertyValue(k))||0,q=el.getBoundingClientRect();if(q.width){const L=i('--sl')+2,T=i('--st')+2,R=innerWidth-i('--sr')-2,B=innerHeight-i('--sb')-2,dx=q.left<L?L-q.left:q.right>R?Math.max(L-q.left,R-q.right):0,dy=q.top<T?T-q.top:q.bottom>B?Math.max(T-q.top,B-q.bottom):0;if(dx)st.left=(parseFloat(st.left)+dx).toFixed(1)+'px';if(dy)st.top=(parseFloat(st.top)+dy).toFixed(1)+'px'}};
 const apply=()=>{const L=all[ori()]||{};for(const id of IDS){const el=document.getElementById(id);if(el)put(el,L[id])}};
 let raf=0;const later=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>requestAnimationFrame(apply))};
 addEventListener('resize',later);addEventListener('orientationchange',later);document.addEventListener('fullscreenchange',later);
 // ---- the editor: the whole screen as it looks while driving, with a small bar in the empty middle
 let ov=null,sel=null,draft=null,ds=null,was='';
 const css=`#hedit{position:fixed;inset:0;z-index:60;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden;background:#0d1216}
#hedit>img{position:absolute;inset:-12px;width:calc(100% + 24px);height:calc(100% + 24px);object-fit:cover;filter:blur(3px) brightness(.72)}#hedit.helive{background:#0004}
#hedit #hud{pointer-events:none;z-index:1}#hedit #hud *{pointer-events:none!important;transition:none!important;animation:none!important}
#hedit .ed{outline:1.5px dashed #ffffffa0;outline-offset:2px}#hedit .ed.sel{outline:2.5px solid #ff6a2b;outline-offset:3px}
#hedit #v3{background:linear-gradient(#5b7d9c 0 38%,#3b434a 38%);overflow:hidden}#hedit #v3::before{content:'';position:absolute;left:50%;top:38%;bottom:0;width:4%;translate:-50% 0;background:repeating-linear-gradient(#fff 0 12%,#0000 12% 26%)}
#hedit #map{background:#0a0c0e90;border-radius:14px}
#heH{position:absolute;z-index:3;width:44px;height:44px;margin:-22px 0 0 -22px;display:grid;place-items:center;touch-action:none}#heH i{width:22px;height:22px;border-radius:50%;background:#ff6a2b;border:3px solid #fff;box-shadow:0 1px 6px #000a}
#hePanel{position:absolute;left:50%;top:calc(var(--st,0px) + var(--u,1px)*112);translate:-50% 0;width:min(var(--u,1px)*372,94vw);box-sizing:border-box;background:#0b0e10e8;border:1px solid #ffffff30;border-radius:14px;padding:6px 10px 8px;color:#fff;font-size:13px;z-index:4;touch-action:none}
#hePanel .hd1{display:flex;align-items:center;gap:8px;min-height:34px}#hePanel .nm{flex:1;font-weight:700;font-size:15px;color:#ffb08a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:move}#hePanel .nm::before{content:'☰';margin-right:8px;color:#fff9;font-weight:400}
#hePanel label{display:grid;grid-template-columns:62px 34px 1fr 34px 44px;align-items:center;gap:6px;margin:3px 0}#hePanel label b{text-align:right;font-variant-numeric:tabular-nums}
#hePanel input{width:100%;min-width:0;margin:0;height:28px;accent-color:#ff6a2b}
#hePanel button{min-height:32px;min-width:0;padding:3px 10px;border-radius:9px;background:#ffffff20;color:#fff;font-weight:600;font-size:13px;line-height:1.1}#hePanel label button{padding:0;font-size:19px}
#hePanel button.go2{background:#ff6a2b;color:#140700}#hePanel .bt{display:flex;gap:6px;margin-top:5px}#hePanel .bt button{flex:1 1 auto}
@media (orientation:portrait){#hePanel{top:44%}#hePanel button{min-height:38px}}`;
 const MODES=['wheel','btn','slide','tilt'],MN={wheel:'Wheel',btn:'Buttons',slide:'Slide',tilt:'Tilt'};
 const open=(keep,view)=>{if(ov)return;const B=document.body.dataset,live=B.hw!==undefined||!document.getElementById('hud').hidden;
  if(!ds)ds={hw:B.hw,steer:B.steer,cock:B.cock,auto:B.auto};was=ori();
  // same rules as on the road: highway layout, chosen steering, outside camera
  if([2,3].includes(opt.mode))B.hw='1';else delete B.hw;B.cock='0';B.steer=view||B.steer||opt.steer;if(view)B.auto='0';
  const s=document.createElement('style');s.textContent=css;ov=document.createElement('div');ov.id='hedit';ov.append(s);
  if(live)ov.classList.add('helive');else{const k=opt.mode===4?'arena':opt.mode<2?'circuit':opt.loc,im=document.querySelector(`#maps [data-l="${k}"] img`);if(im){const g=im.cloneNode();ov.append(g)}}
  const src=document.getElementById('hud'),h=src.cloneNode(true);h.hidden=false;h.querySelectorAll('#crack,#tag,#msg,#lights,#feed').forEach(e=>e.remove());
  h.querySelectorAll('[hidden]').forEach(e=>{if(IDS.includes(e.id)&&(e.id!=='heat'||opt.mode===3))e.removeAttribute('hidden')});ov.append(h);const q=id=>h.querySelector('#'+id);
  if(!q('pos').textContent.trim())q('pos').textContent=opt.mode>1?'1250':'P1';if(!q('laps').textContent.trim())q('laps').innerHTML=opt.mode>1?`<div>${tr('Distance')} 1.20 km</div><div></div><div>${tr('Coins')} 24</div>`:'<div>1/3</div>';
  if(q('kmh').textContent==='0'){q('kmh').textContent='120';q('gear').textContent='km/h 4'}
  document.body.append(ov);const base=keep||all[ori()]||{};draft=JSON.parse(JSON.stringify(base));
  const P=document.createElement('div');P.id='hePanel';P.innerHTML=`<div class="hd1"><span class="nm" id="heName">${tr('Pick a control')}</span><button type="button" id="heC">${tr('Cancel')}</button><button type="button" class="go2" id="heOk">${tr('Save')}</button></div>
<label>${tr('Size')}<button type="button" data-d="s-">−</button><input id="heS" type="range" min="40" max="220" value="100"><button type="button" data-d="s+">+</button><b id="heSv">100%</b></label>
<label>${tr('Opacity')}<button type="button" data-d="o-">−</button><input id="heO" type="range" min="15" max="100" value="100"><button type="button" data-d="o+">+</button><b id="heOv">100%</b></label>
<div class="bt"><button type="button" id="heR">${tr('Reset')}</button><button type="button" id="heRA">${tr('Reset all')}</button><button type="button" id="heV">${tr(MN[B.steer]||'Wheel')} ⟳</button></div>`;
  const H=document.createElement('div');H.id='heH';H.innerHTML='<i></i>';H.hidden=true;ov.append(P,H);
  const seen=id=>{const e=q(id);if(!e||getComputedStyle(e).display==='none')return null;const r=e.getBoundingClientRect();return r.width<4||r.height<4?null:e};
  for(const id of IDS){const e=q(id);if(!e)continue;put(e,draft[id]);if(seen(id)){e.classList.add('ed');e.dataset.ed=id}}
  const $p=s=>P.querySelector(s),S=$p('#heS'),O=$p('#heO');
  const cur=id=>{if(!draft[id]){const r=q(id).getBoundingClientRect(),cs=getComputedStyle(q(id)),sc=parseFloat(cs.scale)||1;draft[id]={x:(r.left+r.width/2)/innerWidth,y:(r.top+r.height/2)/innerHeight,s:sc,o:+cs.opacity||1}}return draft[id]};
  const val=id=>draft[id]||{s:parseFloat(getComputedStyle(q(id)).scale)||1,o:+getComputedStyle(q(id)).opacity||1};
  const show=()=>{if(!sel){H.hidden=true;return}const v=val(sel),r=q(sel).getBoundingClientRect();S.value=Math.round(v.s*100);O.value=Math.round(v.o*100);$p('#heSv').textContent=Math.round(v.s*100)+'%';$p('#heOv').textContent=Math.round(v.o*100)+'%';H.hidden=false;H.style.left=Math.min(innerWidth-12,r.right+3)+'px';H.style.top=Math.min(innerHeight-12,r.bottom+3)+'px'};
  const pick=id=>{sel=id;h.querySelectorAll('.ed').forEach(e=>e.classList.toggle('sel',e.dataset.ed===id));$p('#heName').textContent=tr(NAME[id]||id);show()};
  const size=s=>{if(!sel)return;const v=cur(sel);v.s=Math.min(2.2,Math.max(.4,s));put(q(sel),v);show()},fade=o=>{if(!sel)return;const v=cur(sel);v.o=Math.min(1,Math.max(.15,o));put(q(sel),v);show()};
  S.oninput=()=>size(S.value/100);O.oninput=()=>fade(O.value/100);
  P.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(!sel)return;const v=val(sel),d=b.dataset.d,k=d[1]==='+'?.05:-.05;d[0]==='s'?size(Math.round((v.s+k)*20)/20):fade(Math.round((v.o+k)*20)/20)});
  $p('#heR').onclick=()=>{if(!sel)return;delete draft[sel];put(q(sel),null);show()};
  $p('#heRA').onclick=()=>{draft={};for(const id of IDS){const e=q(id);if(e)put(e,null)}show()};
  $p('#heC').onclick=()=>close(false);$p('#heOk').onclick=()=>close(true);
  // see and arrange the controls of the other steering types too
  $p('#heV').onclick=()=>{const d=draft,n=MODES[(MODES.indexOf(B.steer)+1)%4];shut();open(d,n)};
  const pts=new Map();let drag=null,pin=null,bar=null;const dist=()=>{const [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
  ov.addEventListener('pointerdown',e=>{if(e.target.closest('#heName')){const r=P.getBoundingClientRect();bar={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top};ov.setPointerCapture(e.pointerId);return}if(P.contains(e.target))return;
   pts.set(e.pointerId,{x:e.clientX,y:e.clientY});ov.setPointerCapture(e.pointerId);e.preventDefault();
   if(pts.size===2&&sel){drag=null;pin={d:dist(),s:cur(sel).s};return}
   if(H.contains(e.target)&&sel){const v=cur(sel),cx=v.x*innerWidth,cy=v.y*innerHeight;drag={size:1,pid:e.pointerId,cx,cy,d:Math.max(12,Math.hypot(e.clientX-cx,e.clientY-cy)),s:v.s};return}
   let hit=null,best=1e12;h.querySelectorAll('.ed').forEach(x=>{const b=x.getBoundingClientRect(),pad=10;if(e.clientX>=b.left-pad&&e.clientX<=b.right+pad&&e.clientY>=b.top-pad&&e.clientY<=b.bottom+pad&&b.width*b.height<best){best=b.width*b.height;hit=x}});if(!hit)return;
   const id=hit.dataset.ed;pick(id);const r=hit.getBoundingClientRect();drag={pid:e.pointerId,id,dx:e.clientX-r.left-r.width/2,dy:e.clientY-r.top-r.height/2,x:e.clientX,y:e.clientY,on:0}});
  ov.addEventListener('pointermove',e=>{if(bar&&e.pointerId===bar.id){const w=P.offsetWidth,g=P.offsetHeight;P.style.translate='none';P.style.left=Math.min(innerWidth-w,Math.max(0,e.clientX-bar.x))+'px';P.style.top=Math.min(innerHeight-g,Math.max(0,e.clientY-bar.y))+'px';return}
   if(pts.has(e.pointerId))pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pin&&pts.size===2){size(pin.s*dist()/Math.max(20,pin.d));return}
   if(!drag||e.pointerId!==drag.pid)return;if(drag.size){size(drag.s*Math.hypot(e.clientX-drag.cx,e.clientY-drag.cy)/drag.d);return}
   if(!drag.on&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<4)return;drag.on=1;const v=cur(drag.id),el=q(drag.id);v.x=(e.clientX-drag.dx)/innerWidth;v.y=(e.clientY-drag.dy)/innerHeight;put(el,v);const r=el.getBoundingClientRect();v.x=(r.left+r.width/2)/innerWidth;v.y=(r.top+r.height/2)/innerHeight;show()});
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pin=null;if(drag&&e.pointerId===drag.pid)drag=null;if(bar&&e.pointerId===bar.id)bar=null};ov.addEventListener('pointerup',up);ov.addEventListener('pointercancel',up);
  const first=IDS.find(id=>q(id)?.dataset.ed);if(first)pick(first)};
 const shut=()=>{ov?.remove();ov=null;sel=null};
 const close=save=>{if(!ov)return;if(save){all[was]=draft;store()}shut();draft=null;const B=document.body.dataset;for(const k in ds)if(ds[k]===undefined)delete B[k];else B[k]=ds[k];ds=null;apply();if(save)try{toast(tr('Layout saved'))}catch(e){}};
 // turning the phone while arranging: keep the work and open the other layout
 addEventListener('resize',()=>{if(ov&&ori()!==was){all[was]=draft;store();const v=document.body.dataset.steer;shut();open(null,ds&&v!==ds.steer?v:undefined)}});
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-hudedit]');if(!b)return;if(b.dataset.hudedit==='reset'){all[ori()]={};store();apply();try{toast(tr('Layout reset'))}catch(x){}}else open()});
 new MutationObserver(later).observe(document.getElementById('hud')||document.body,{attributes:true});document.addEventListener('DOMContentLoaded',later);
 return {apply,open,close,get layout(){return all}}})();window.HUDL=HUDL;
/* ---------- full screen, edge to edge ---------- */
(()=>{const touch=matchMedia('(pointer:coarse)').matches;let tried=0;
 const go=()=>{try{if(!opt.fsc||document.fullscreenElement)return;const d=document.documentElement;if(d.requestFullscreen&&document.fullscreenEnabled){d.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch(()=>{})}else if(d.webkitRequestFullscreen){d.webkitRequestFullscreen()}else if(!tried&&/iP(hone|od)/.test(navigator.userAgent)&&!navigator.standalone){tried=1;setTimeout(()=>{try{toast(I18N?I18N.tr('For full screen: tap Share, then Add to Home Screen'):'For full screen: tap Share, then Add to Home Screen')}catch(e){}},1200)}}catch(e){}};
 if(touch){addEventListener('pointerup',go,{passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>addEventListener('pointerup',go,{once:true,passive:true}),0)})}
 const fit=()=>{document.documentElement.style.setProperty('--vh',(window.visualViewport?visualViewport.height:innerHeight)+'px');dispatchEvent(new Event('resize'))};
 document.addEventListener('fullscreenchange',()=>setTimeout(fit,60));visualViewport?.addEventListener('resize',()=>document.documentElement.style.setProperty('--vh',visualViewport.height+'px'))})();
