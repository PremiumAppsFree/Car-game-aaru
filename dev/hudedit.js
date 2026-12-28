/* ---------- custom HUD layout: move, resize and fade every control, saved per orientation ---------- */
const HUDL=(()=>{
 const IDS=['wheel','bL','bR','bG','bB','bN','bH','bW','bHn','dial','v3','top','tiltbar','pos','laps'];
 const NAME={wheel:'Steering wheel',bL:'Left',bR:'Right',bG:'Gas',bB:'Brake',bN:'Nitro',bH:'Handbrake',bW:'Horn',bHn:'Horn',dial:'Speedometer',v3:'Map',top:'Top buttons',tiltbar:'Tilt bar',pos:'Score',laps:'Stats'};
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
 // ---- the editor
 let ov=null,sel=null,draft=null;
 const css=`#hedit{position:fixed;inset:0;z-index:60;background:radial-gradient(ellipse at 50% 40%,#1c2a33f0,#05080afa);touch-action:none;user-select:none}
#hedit #hud{pointer-events:none;inset:0!important}#hedit #hud *{pointer-events:none!important;transition:none!important}
#hedit .ed{outline:2px dashed #ffffff55;outline-offset:3px;border-radius:12px}#hedit .ed.sel{outline:2px solid #ff6a2b;outline-offset:3px}
#hePanel{position:absolute;left:50%;top:calc(var(--st,0px) + 8px);translate:-50% 0;width:min(var(--w,1px)*430,92vw);max-height:92vh;overflow:auto;background:#0b0e10f2;border:1px solid #ffffff26;border-radius:16px;padding:calc(var(--w,1px)*10) calc(var(--w,1px)*12);color:#fff;font-size:calc(var(--w,1px)*13);z-index:2;box-shadow:0 8px 30px #000a}
#hePanel h3{margin:0 0 2px;font-size:15px;font-stretch:90%}#hePanel p{margin:0 0 8px;opacity:.7;font-size:12px}
#hePanel label{display:grid;grid-template-columns:minmax(calc(var(--w,1px)*70),auto) 1fr calc(var(--w,1px)*46);align-items:center;gap:8px;margin:4px 0}#hePanel input{width:100%;accent-color:#ff6a2b}
#hePanel .bt{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}#hePanel button{flex:1 0 auto;min-width:0;min-height:calc(var(--w,1px)*36);padding:4px calc(var(--w,1px)*8);border-radius:10px;background:#ffffff18;font-weight:600}
#hePanel button.go2{background:#ff6a2b;color:#111}#hePanel .nm{font-weight:700;color:#ffb08a}
@media (orientation:portrait){#hePanel{top:auto;bottom:calc(var(--sb,0px) + var(--u,1px)*290)}}`;
 const open=()=>{if(ov)return;const s=document.createElement('style');s.textContent=css;
  ov=document.createElement('div');ov.id='hedit';ov.append(s);
  const src=document.getElementById('hud'),h=src.cloneNode(true);h.hidden=false;h.removeAttribute('hidden');
  h.querySelectorAll('[hidden]').forEach(e=>{if(IDS.includes(e.id))e.hidden=false});ov.append(h);
  const P=document.createElement('div');P.id='hePanel';P.innerHTML=`<h3>${tr('Customize HUD')}<button id="heMv" type="button" style="float:right;flex:none;min-width:0;padding:2px 10px;margin:-2px 0 0" aria-label="Move panel">⇅</button></h3><p>${tr('Drag a control to move it. Tap one to change its size.')}</p>
<div class="nm" id="heName">${tr('Pick a control')}</div>
<label>${tr('Size')}<input id="heS" type="range" min="50" max="170" value="100"><b id="heSv">100%</b></label>
<label>${tr('Opacity')}<input id="heO" type="range" min="20" max="100" value="100"><b id="heOv">100%</b></label>
<div class="bt"><button id="heR">${tr('Reset')}</button><button id="heRA">${tr('Reset all')}</button><button id="heC">${tr('Cancel')}</button><button class="go2" id="heOk">${tr('Save')}</button></div>`;
  ov.append(P);document.body.append(ov);
  draft=JSON.parse(JSON.stringify(all[ori()]||{}));
  const q=id=>h.querySelector('#'+id);
  // start every control from where it is now
  for(const id of IDS){const e=q(id);if(!e)continue;if(draft[id])put(e,draft[id]);const r=e.getBoundingClientRect();if(r.width<4||getComputedStyle(e).display==='none')continue;e.classList.add('ed');e.dataset.ed=id}
  const S=P.querySelector('#heS'),O=P.querySelector('#heO');
  const cur=id=>{if(!draft[id]){const e=q(id),r=e.getBoundingClientRect(),sc=parseFloat(getComputedStyle(e).scale)||1;draft[id]={x:(r.left+r.width/2)/innerWidth,y:(r.top+r.height/2)/innerHeight,s:sc>0?sc:1,o:1}}return draft[id]};
  const pick=id=>{sel=id;h.querySelectorAll('.ed').forEach(e=>e.classList.toggle('sel',e.dataset.ed===id));const v=draft[id]||{s:1,o:1};
   P.querySelector('#heName').textContent=tr(NAME[id]||id);S.value=Math.round((v.s??1)*100);O.value=Math.round((v.o??1)*100);P.querySelector('#heSv').textContent=S.value+'%';P.querySelector('#heOv').textContent=O.value+'%'};
  S.oninput=()=>{if(!sel)return;const v=cur(sel);v.s=S.value/100;P.querySelector('#heSv').textContent=S.value+'%';put(q(sel),v)};
  O.oninput=()=>{if(!sel)return;const v=cur(sel);v.o=O.value/100;P.querySelector('#heOv').textContent=O.value+'%';put(q(sel),v)};
  P.querySelector('#heR').onclick=()=>{if(!sel)return;delete draft[sel];close(false);open()};
  P.querySelector('#heRA').onclick=()=>{draft={};all[ori()]={};store();close(false);open()};
  P.querySelector('#heC').onclick=()=>close(false);
  P.querySelector('#heMv').onclick=()=>{const b=P.style.bottom;if(b){P.style.bottom='';P.style.top=''}else{P.style.top='auto';P.style.bottom='calc(var(--sb,0px) + 8px)'}};
  P.querySelector('#heOk').onclick=()=>close(true);
  let drag=null;
  ov.addEventListener('pointerdown',e=>{if(P.contains(e.target))return;let hit=null,best=1e12;h.querySelectorAll('.ed').forEach(x=>{const q=x.getBoundingClientRect(),pad=10;if(e.clientX>=q.left-pad&&e.clientX<=q.right+pad&&e.clientY>=q.top-pad&&e.clientY<=q.bottom+pad&&q.width*q.height<best){best=q.width*q.height;hit=x}});if(!hit)return;
   const id=hit.dataset.ed;pick(id);const v=cur(id);drag={id,dx:e.clientX-v.x*innerWidth,dy:e.clientY-v.y*innerHeight,pid:e.pointerId};ov.setPointerCapture(e.pointerId);e.preventDefault()});
  ov.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.pid)return;const v=draft[drag.id];v.x=Math.min(.98,Math.max(.02,(e.clientX-drag.dx)/innerWidth));v.y=Math.min(.98,Math.max(.02,(e.clientY-drag.dy)/innerHeight));put(q(drag.id),v)});
  const up=e=>{if(drag&&e.pointerId===drag.pid)drag=null};ov.addEventListener('pointerup',up);ov.addEventListener('pointercancel',up);
  const first=IDS.find(id=>q(id)?.dataset.ed);if(first)pick(first)};
 const close=save=>{if(!ov)return;if(save){all[ori()]=draft;store();apply();try{toast(tr('Layout saved'))}catch(e){}}ov.remove();ov=null;sel=null;draft=null};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-hudedit]');if(!b)return;if(b.dataset.hudedit==='reset'){all[ori()]={};store();apply();try{toast(tr('Layout reset'))}catch(x){}}else open()});
 new MutationObserver(later).observe(document.getElementById('hud')||document.body,{attributes:true});document.addEventListener('DOMContentLoaded',later);
 return {apply,open,close,get layout(){return all}}})();window.HUDL=HUDL;
/* ---------- full screen, edge to edge ---------- */
(()=>{const touch=matchMedia('(pointer:coarse)').matches;let tried=0;
 const go=()=>{try{if(!opt.fsc||document.fullscreenElement)return;const d=document.documentElement;if(d.requestFullscreen&&document.fullscreenEnabled){d.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch(()=>{})}else if(d.webkitRequestFullscreen){d.webkitRequestFullscreen()}else if(!tried&&/iP(hone|od)/.test(navigator.userAgent)&&!navigator.standalone){tried=1;setTimeout(()=>{try{toast(I18N?I18N.tr('For full screen: tap Share, then Add to Home Screen'):'For full screen: tap Share, then Add to Home Screen')}catch(e){}},1200)}}catch(e){}};
 if(touch){addEventListener('pointerup',go,{passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>addEventListener('pointerup',go,{once:true,passive:true}),0)})}
 const fit=()=>{document.documentElement.style.setProperty('--vh',(window.visualViewport?visualViewport.height:innerHeight)+'px');dispatchEvent(new Event('resize'))};
 document.addEventListener('fullscreenchange',()=>setTimeout(fit,60));visualViewport?.addEventListener('resize',()=>document.documentElement.style.setProperty('--vh',visualViewport.height+'px'))})();
