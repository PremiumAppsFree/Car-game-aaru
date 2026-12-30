# films on the car's centre screen: a video from the phone is drawn on the screen itself; a YouTube link plays in YouTube's own player, set over that screen
r("g.rotation.set(-.14,Math.PI+.3,0);cock.add(g);","g.rotation.set(-.14,Math.PI+.3,0);cock.add(g);cl.scrG=g;")
r("window.game={files:",r"""const TV=(()=>{let el=null,tx=null,mode='',url='',old=null,yt=null,t=0;const cl=HW.cl,home=cl.scrG.position.clone();
 // the screen comes up out of the dashboard and grows while something plays
 const raise=on=>{cl.scrG.position.copy(home);cl.scrG.scale.setScalar(1);cl.scrG.rotation.y=Math.PI+.3;if(on){const p=W<H;if(p){cl.scrG.position.set(-.3,home.y+.17,home.z+.05);cl.scrG.scale.setScalar(.95);cl.scrG.rotation.y=Math.PI+.06}else{cl.scrG.position.set(home.x-.05,home.y+.115,home.z-.005);cl.scrG.scale.setScalar(1.4)}}};
 const inside=()=>{opt.hcam=0;opt.cam=2;save();marks()};
 const stop=()=>{if(el){el.pause();el.removeAttribute('src');el.load()}if(url){URL.revokeObjectURL(url);url=''}cl.tv=0;if(old){cl.scr.map=old;cl.scr.needsUpdate=true;old=null}tx?.dispose();tx=null;if(yt){yt.remove();yt=null}mode='';raise(false);ui()};
 const file=f=>{if(!f)return;stop();el??=Object.assign(document.createElement('video'),{playsInline:true,loop:true});url=URL.createObjectURL(f);el.src=url;el.volume=clamp(opt.vMu/100,0,1);window.__stereo?.stop?.();
  el.onerror=()=>{if(mode){stop();toast(I18N.tr('This video cannot be played here'))}};el.onloadeddata=()=>{tx=new T.VideoTexture(el);tx.colorSpace=T.SRGBColorSpace;const a=el.videoWidth/el.videoHeight/(.272/.164);tx.center.set(.5,.5);if(a>1)tx.repeat.set(1,a);else tx.repeat.set(1/a,1);tx.offset.set(0,0);cl.tv=1;old=cl.vrt.texture;cl.scr.map=tx;cl.scr.toneMapped=false;
   cl.scr.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(vMapUv.x<0.||vMapUv.x>1.||vMapUv.y<0.||vMapUv.y>1.)diffuseColor.rgb=vec3(0.);')};cl.scr.needsUpdate=true;raise(true)};
  mode='file';el.play().catch(()=>{});inside();ui();toast(I18N.tr('Playing on the car screen'))};
 const idOf=s=>{s=String(s||'').trim();const m=s.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live|v)\/)([\w-]{11})/);return m?m[1]:/^[\w-]{11}$/.test(s)?s:null};
 const link=s=>{const id=idOf(s);if(!id){toast(I18N.tr('This is not a YouTube link'));return}stop();window.__stereo?.stop?.();mode='yt';yt=document.createElement('div');yt.id='ytv';const h=document.createElement('div');h.className='bar';h.innerHTML='<b>Car screen</b><button type="button" aria-label="Close"><svg viewBox="0 0 24 24" class="i"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';h.querySelector('button').onclick=stop;
  const f=document.createElement('iframe');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';f.title='YouTube';f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0&loop=1&playlist='+id;yt.append(h,f);document.body.append(yt);
  let d=null;h.onpointerdown=e=>{if(e.target.closest('button'))return;const r=yt.getBoundingClientRect();d=[e.clientX-r.left,e.clientY-r.top];h.setPointerCapture(e.pointerId);yt.dataset.own=1;e.stopPropagation()};h.onpointermove=e=>{if(!d)return;yt.style.left=clamp(e.clientX-d[0],0,W-yt.offsetWidth)+'px';yt.style.top=clamp(e.clientY-d[1],0,H-yt.offsetHeight)+'px'};h.onpointerup=()=>{d=null};
  inside();raise(true);t=0;ui()};
 // some places (such as a preview inside another site) do not let YouTube in
 document.addEventListener('securitypolicyviolation',e=>{if(yt&&/youtube/.test(e.blockedURI)){stop();toast(I18N.tr('YouTube is blocked in this preview. Open the game from its own web address.'))}});
 // beside the steering wheel, never over it; it can be dragged anywhere by its bar
 const step=()=>{const n=performance.now();if(!yt||yt.dataset.own||n<t)return;t=n+500;const p=W<H,w=p?Math.min(W-16,300):Math.max(240,Math.min(W*.34,360)),h=Math.max(200,w*9/16)+30,q=$('wheel').getBoundingClientRect(),x=p?(W-w)/2:q.width?q.right+6:12,y=p?H*.27:6;
  yt.style.width=w+'px';yt.style.height=h+'px';yt.style.left=clamp(x,4,W-w-4)+'px';yt.style.top=clamp(y,4,H-h-4)+'px'};
 const cock=HW.cock,ui=()=>{const b=$('tvStop');if(b)b.disabled=!mode};
 $('tvGo').onclick=()=>{opt.yt=$('tvUrl').value.trim();save();link(opt.yt);if(mode)window.__set.close()};$('tvUrl').value=opt.yt||'';$('tvUrl').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('tvGo').click()};$('tvUrl').onkeyup=e=>e.stopPropagation();
 $('tvFile').onchange=e=>{file(e.target.files[0]);e.target.value='';window.__set.close()};$('tvStop').onclick=stop;ui();
 return {file,link,stop,step,idOf,get mode(){return mode}}})();
window.game={TV,files:""")
r("frame(dt);BIRDS.step(dt","frame(dt);TV.step(dt);BIRDS.step(dt")
r("/* settings screen */","""#ytv{position:fixed;z-index:20;display:grid;grid-template-rows:30px 1fr;border-radius:calc(var(--w)*9);overflow:hidden;background:#0a0d10;box-shadow:0 0 0 calc(var(--w)*3) #15191d,0 calc(var(--w)*6) calc(var(--w)*20) #000a}#ytv .bar{display:flex;align-items:center;justify-content:space-between;padding-left:10px;touch-action:none;cursor:grab;color:#cfd6da;font-size:13px}#ytv button{width:44px;height:30px;background:none;color:#fff;padding:0}#ytv svg{width:16px;height:16px;margin:auto;display:block}#ytv iframe{width:100%;height:100%;border:0;display:block}body:has(#set:not([hidden])) #ytv,body:has(#hedit) #ytv{visibility:hidden}
.tvu{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:calc(var(--w)*8)}.tvu input{min-width:0;min-height:calc(var(--w)*44);border-radius:calc(var(--w)*10);border:calc(var(--w)*1) solid var(--line);background:var(--deep);color:#fff;padding:0 calc(var(--w)*12);font-size:max(16px,calc(var(--w)*15))}.tvu .alt{padding:0 calc(var(--w)*18)}label.alt.tvf{display:grid;place-items:center;text-align:center;cursor:pointer;min-height:calc(var(--w)*44)}#tvStop:disabled{opacity:.45}
/* settings screen */""")
r("if(cl.scr.map!==cl.vrt.texture)cl.scr.map=cl.vrt.texture;if(tick%2===1)","if(cl.scr.map!==cl.vrt.texture&&!cl.tv)cl.scr.map=cl.vrt.texture;if(tick%2===1&&!cl.tv)")
r("if(cl.scr.map!==cl.rt)cl.scr.map=cl.rt;if(tick%5===1)NAV.dash()","if(!cl.tv){if(cl.scr.map!==cl.rt)cl.scr.map=cl.rt;if(tick%5===1)NAV.dash()}")
# sky: lit, layered clouds
r("uniform float st,cl,ul;","uniform float st,cl,ul,hq;")
r("ul:{value:0}};\nconst skM","ul:{value:0},hq:{value:1}};\nconst skM")
r("c=mix(c,mix(sc,hor,.35)*(1.05-.3*fb(q*2.4+4.)),k*.8);","if(hq>0.&&k>0.){float f1=fb(q*1.2),f2=fb(q*1.2+sun.xz/(sun.y+.35)*.16),lt=clamp(.62+(f1-f2)*3.4,0.,1.),ed=1.-smoothstep(0.,.55,k);vec3 dkc=mix(hor,top,.35)*.72,ltc=mix(sc,vec3(1.),.45)*1.18;c=mix(c,mix(dkc,ltc,lt)+sc*ed*pow(s,6.)*.55,min(1.,k*1.05));}else c=mix(c,mix(sc,hor,.35)*(1.05-.3*fb(q*2.4+4.)),k*.8);")
r("U.ul.value=t.ul||0;","U.ul.value=t.ul||0;U.hq.value=opt.q&&!t.stars?1:0;")
