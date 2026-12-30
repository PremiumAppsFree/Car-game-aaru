# films on the car's centre screen: a video from the phone is drawn on the screen itself; a YouTube link plays in YouTube's own player, set over that screen
# the second display is part of the instrument panel: same frame, same height, right beside the speed and the gear. It never moves
r("g.position.set(.04,-.235,.535);g.rotation.set(-.14,Math.PI+.3,0);cock.add(g);","A(box(.66,.176,.014),mD2,-.205,-.234,.603,-.22);g.position.set(.018,-.226,.574);g.rotation.set(-.2,Math.PI+.1,0);cock.add(g);cl.scrG=g;")
r("A(box(.29,.18,.016),mD2,0,0,-.01,0,0,0,g);A(new T.PlaneGeometry(.272,.164),","A(box(.288,.169,.016),mD2,0,0,-.01,0,0,0,g);A(new T.PlaneGeometry(.272,.153),")
# held upright, a phone only shows the speed display: the film takes its left half, speed and gear the right half
r("}cl.tx.needsUpdate=true};\nconst drawRadar","""}if(cl.tvP){g.fillStyle='#050a0e';g.fillRect(0,44,512,164);g.textAlign='center';g.fillStyle='#fff';F(800,66);g.fillText(v,328,126);g.fillStyle='#8fa6b2';F(600,17);g.fillText(UN(),328,152);g.fillStyle=hot?'#ff3b28':'#39c6ff';F(800,58);g.fillText(me.v<-.3?'R':k.ev?'D':me.gear,424,122);g.fillStyle='#8fa6b2';F(600,14);g.fillText(k.ev?'EV':opt.gbx==1?'MANUAL':'AUTO',424,146);g.fillStyle='#1b2a33';g.fillRect(280,176,170,9);g.fillStyle='#39c6ff';g.fillRect(280,176,170*clamp(me.nos,0,1),9)}cl.tx.needsUpdate=true};\nconst drawRadar""")
r("window.game={files:",r"""const TV=(()=>{let el=null,tx=null,mode='',url='',old=null,yt=null,tall=null,last=null,vis=null,blk=null;const cl=HW.cl,glass=cl.scrG.children.find(o=>o.material===cl.scr),HOLE=new T.ShaderMaterial({vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}',blending:T.NoBlending}),home=cl.scrG.position.clone(),turn=cl.scrG.rotation.clone(),PW=356,PH=200;
 const seat=()=>{const p=!!mode&&W<H;if(p===tall)return;tall=p;cl.tvP=p;const g=cl.scrG;if(p){g.position.set(cl.E+.097,-.213,.581);g.rotation.set(-.2,Math.PI,0);g.scale.setScalar(.64)}else{g.position.copy(home);g.rotation.copy(turn);g.scale.setScalar(1)}};
 const inside=()=>{if(me.m.k.bike)toast(I18N.tr('A motorcycle has no screen. Choose a car'));opt.hcam=0;opt.cam=2;save();marks()};
 const stop=()=>{if(el){el.pause();el.removeAttribute('src');el.load()}if(url){URL.revokeObjectURL(url);url=''}cl.tv=0;if(old){cl.scr.map=old;cl.scr.needsUpdate=true;old=null}tx?.dispose();tx=null;if(yt){yt.remove();yt=null}glass.material=cl.scr;window.__hole=0;mode='';seat();ui()};
 const file=f=>{if(!f)return;stop();el??=Object.assign(document.createElement('video'),{playsInline:true,loop:true});url=URL.createObjectURL(f);el.src=url;el.volume=clamp(opt.vMu/100,0,1);window.__stereo?.stop?.();
  el.onerror=()=>{if(mode){stop();toast(I18N.tr('This video cannot be played here'))}};el.onloadeddata=()=>{tx=new T.VideoTexture(el);tx.colorSpace=T.SRGBColorSpace;const a=el.videoWidth/el.videoHeight/(.272/.153);tx.center.set(.5,.5);if(a>1)tx.repeat.set(1,a);else tx.repeat.set(1/a,1);tx.offset.set(0,0);cl.tv=1;old=cl.vrt.texture;cl.scr.map=tx;cl.scr.toneMapped=false;
   cl.scr.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(vMapUv.x<0.||vMapUv.x>1.||vMapUv.y<0.||vMapUv.y>1.)diffuseColor.rgb=vec3(0.);')};cl.scr.needsUpdate=true};
  mode='file';el.play().catch(()=>{});inside();ui();toast(I18N.tr('Playing on the car screen'))};
 const idOf=s=>{s=String(s||'').trim();const m=s.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live|v)\/)([\w-]{11})/);return m?m[1]:/^[\w-]{11}$/.test(s)?s:null};
 const link=s=>{const id=idOf(s);if(!id){toast(I18N.tr('This is not a YouTube link'));return}stop();window.__stereo?.stop?.();mode='yt';yt=document.createElement('div');yt.id='ytv';cl.tv=1;glass.material=HOLE;last=null;vis=null;
  const f=document.createElement('iframe');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';f.title='YouTube';f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0&loop=1&enablejsapi=1&playlist='+id;yt.append(f);document.body.append(yt);
  inside();ui();toast(I18N.tr('Stop the car and tap the video twice for its YouTube buttons'))};
 // some places (such as a preview inside another site) do not let YouTube in
 document.addEventListener('securitypolicyviolation',e=>{if(yt&&/youtube/.test(e.blockedURI)){stop();toast(I18N.tr('YouTube is blocked in this preview. Open the game from its own web address.'))}});
 // YouTube's player is laid exactly over the glass of that display, in the same perspective
 const v=new T.Vector3(),CN=[[-.136,.0765],[.136,.0765],[.136,-.0765],[-.136,-.0765]];
 const step=()=>{seat();if(!yt)return;const on=!me.m.k.bike&&cock.visible!==false&&(HW.on||state!=='menu')&&state!=='menu'&&(HW.on?opt.hcam===0:opt.cam===2);window.__hole=on?1:0;if(up1&&(!on||Math.abs(me.v)>.6))lower();if(on!==vis){vis=on;yt.style.visibility=on?'':'hidden';try{yt.firstChild.contentWindow.postMessage(JSON.stringify({event:'command',func:on?'playVideo':'pauseVideo',args:[]}),'*')}catch(e){}}if(!on)return;
  cam.updateMatrixWorld();cl.scrG.updateWorldMatrix(true,false);const P=CN.map(([x,y])=>{v.set(x,y,.001).applyMatrix4(cl.scrG.matrixWorld).project(cam);return [(v.x+1)/2*W,(1-v.y)/2*H]}),wd=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]);if(P.flat().some(n=>!isFinite(n))||v.z>1)return;
  // the film is a little larger than its window, so small shakes of the car never move it
  if(last&&last.every((n,i)=>Math.abs(n-P.flat()[i])<Math.max(1,wd*.012)))return;last=P.flat();{const cx=(P[0][0]+P[2][0])/2,cy=(P[0][1]+P[2][1])/2;for(const p of P){p[0]+=(p[0]-cx)*.045;p[1]+=(p[1]-cy)*.045}}
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=P,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/D,h=(dx1*sy-sx*dy1)/D,a=x1-x0+g*x1,b=x3-x0+h*x3,d=y1-y0+g*y1,e=y3-y0+h*y3;
  yt.style.transform=`matrix3d(${[a/PW,d/PW,0,g/PW,b/PH,e/PH,0,h/PH,0,0,1,0,x0,y0,0,1].map(n=>+n.toFixed(8)).join()})`};
 // YouTube's own buttons: only with the car standing still, by two quick taps on the film. It goes back behind the hands as soon as the car rolls
 let up1=0,lt2=0;const lower=()=>{up1=0;if(yt)yt.style.zIndex=-1};document.addEventListener('pointerdown',e=>{if(!yt||!vis||!/^(view|pads|hud)$/.test(e.target.id))return;const r=yt.getBoundingClientRect(),hit=e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom;if(up1){if(!hit)lower();return}if(!hit||Math.abs(me.v)>.4){lt2=0;return}const n=e.timeStamp;if(n-lt2<380){up1=1;yt.style.zIndex=4;lt2=0}else lt2=n},true);
 const cock=HW.cock,ui=()=>{const b=$('tvStop');if(b)b.disabled=!mode};
 $('tvGo').onclick=()=>{opt.yt=$('tvUrl').value.trim();save();link(opt.yt);if(mode)window.__set.close()};$('tvUrl').value=opt.yt||'';$('tvUrl').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('tvGo').click()};$('tvUrl').onkeyup=e=>e.stopPropagation();
 $('tvFile').onchange=e=>{file(e.target.files[0]);e.target.value='';window.__set.close()};$('tvStop').onclick=stop;ui();
 return {file,link,stop,step,idOf,get mode(){return mode}}})();
window.game={TV,files:""")
r("frame(dt);BIRDS.step(dt","frame(dt);TV.step(dt);BIRDS.step(dt")
r("antialias:!opt.q,powerPreference","alpha:true,antialias:!opt.q,powerPreference")
r("br:{value:1}};\nconst mC","br:{value:1},hl:{value:0}};\nconst mC")
r("split,grain,mb,mz;\n","split,grain,mb,mz,hl;\n")
r("vec2(12.9898,78.233)))*43758.5453)-.5)/255.;}`,uC","vec2(12.9898,78.233)))*43758.5453)-.5)/255.;if(hl>.5){float al=texture2D(t,clamp(u*s,px*.5,vec2(s)-px*.5)).a;gl_FragColor=vec4(min(gl_FragColor.rgb,vec3(al)),al);}}`,uC")
r("uC.tm.value=(uC.tm.value+1.37)%61","uC.tm.value=(uC.tm.value+1.37)%61;uC.hl.value=window.__hole||0")
r("/* settings screen */","""body{background:none}#ytv{position:fixed;left:0;top:0;width:356px;height:200px;transform-origin:0 0;z-index:-1;background:#000;overflow:hidden}#ytv iframe{width:100%;height:100%;border:0;display:block}body:has(#set:not([hidden])) #ytv,body:has(#hedit) #ytv{visibility:hidden}
.tvu{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:calc(var(--w)*8)}.tvu input{min-width:0;min-height:calc(var(--w)*44);border-radius:calc(var(--w)*10);border:calc(var(--w)*1) solid var(--line);background:var(--deep);color:#fff;padding:0 calc(var(--w)*12);font-size:max(16px,calc(var(--w)*15))}.tvu .alt{padding:0 calc(var(--w)*18)}label.alt.tvf{display:grid;place-items:center;text-align:center;cursor:pointer;min-height:calc(var(--w)*44)}#tvStop:disabled{opacity:.45}
/* settings screen */""")
r("if(cl.scr.map!==cl.vrt.texture)cl.scr.map=cl.vrt.texture;if(tick%2===1)","if(cl.scr.map!==cl.vrt.texture&&!cl.tv)cl.scr.map=cl.vrt.texture;if(tick%2===1&&!cl.tv)")
r("if(cl.scr.map!==cl.rt)cl.scr.map=cl.rt;if(tick%5===1)NAV.dash()","if(!cl.tv){if(cl.scr.map!==cl.rt)cl.scr.map=cl.rt;if(tick%5===1)NAV.dash()}")
# sky: lit, layered clouds
r("uniform float st,cl,ul;","uniform float st,cl,ul,hq;")
r("ul:{value:0}};\nconst skM","ul:{value:0},hq:{value:1}};\nconst skM")
r("c=mix(c,mix(sc,hor,.35)*(1.05-.3*fb(q*2.4+4.)),k*.8);","if(hq>0.&&k>0.){float f1=fb(q*1.2),f2=fb(q*1.2+sun.xz/(sun.y+.35)*.16),lt=clamp(.62+(f1-f2)*3.4,0.,1.),ed=1.-smoothstep(0.,.55,k);vec3 dkc=mix(hor,top,.35)*.72,ltc=mix(sc,vec3(1.),.45)*1.18;c=mix(c,mix(dkc,ltc,lt)+sc*ed*pow(s,6.)*.55,min(1.,k*1.05));}else c=mix(c,mix(sc,hor,.35)*(1.05-.3*fb(q*2.4+4.)),k*.8);")
r("U.ul.value=t.ul||0;","U.ul.value=t.ul||0;U.hq.value=opt.q&&!t.stars?1:0;")
