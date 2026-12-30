# rain on the windscreen, seen from the driver's seat, and wipers that clear it
r("[cyl(.005,.005,.34,6),'#101214',.12,-.12,.8,-.25,0,.7],","")
r(",...[1,-1].map(s=>[cyl(.007,.007,.62,6),'#101214',c+s*.5,-.2,1.04,-.06,0,s*.6]));",");")
a=s.index("// driver's arms: real scanned hands")
s=s[:a]+r'''// the windscreen in the rain. Every drop is worked out in the shader; the time since the blade passed decides what may stand there.
const WIP=(()=>{const A0=.05,A1=1.78,g=new T.Group();g.visible=false;const V=()=>new T.Vector3();
const u={t:{value:0},ph:{value:0},rs:{value:900},om:{value:4},run:{value:0},pv:{value:[new T.Vector3(),new T.Vector3()]},sky:{value:new T.Color()},gnd:{value:new T.Color()},hw:{value:new T.Vector2(.84,.62)},L:{value:1},wet:{value:0},gl:{value:0}};
const m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false,defines:{FULL:WEAK?0:1},
 vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 p;uniform float t,ph,rs,om,run,L,wet,gl;uniform vec3 pv[2];uniform vec3 sky,gnd;uniform vec2 hw;
 vec3 h3(vec2 q){vec3 a=fract(vec3(q.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yxz+33.33);return fract((a.xxy+a.yzz)*a.zyx);}
 // seconds since the nearer blade went over this point; line: how close the blade is behind it
 float since(out float rr){float best=rs/om+30.;rr=0.;for(int i=0;i<2;i++){if(pv[i].z<.01)continue;vec2 d=p-pv[i].xy;float r=length(d),a=atan(d.y,-d.x);if(r<pv[i].z*.17||r>pv[i].z||a<${A0.toFixed(3)}||a>${A1.toFixed(3)})continue;
   float f=acos(clamp(1.-2.*(a-${A0.toFixed(3)})/${(A1-A0).toFixed(3)},-1.,1.)),s=ph>=6.28318-f?ph-6.28318+f:ph>=f?ph-f:ph+f+rs;if(s/om<best){best=s/om;rr=r;}}return best;}
 vec4 acc=vec4(0.);
 void drop(vec2 d,float a){float r=dot(d,d);if(r>1.)return;float e=1.-smoothstep(.72,1.,r);vec3 c=mix(sky*1.12,gnd,smoothstep(-.45,.62,d.y+d.x*.12));c*=1.-.5*smoothstep(.35,1.,r);c+=(.55+gl)*smoothstep(.12,.0,dot(d-vec2(-.34,.4),d-vec2(-.34,.4)));float k=e*a;acc=vec4(mix(acc.rgb,c,k),acc.a+(1.-acc.a)*k);}
 // drops that land, stand and dry off or join: each cell has its own clock
 void beads(vec2 q,float sc,float sd,float w,float life,float dens,float al){vec2 c=q*sc,i=floor(c);vec3 h=h3(i+sd);float k=t/life/(.7+h.z*.6)+h.x*7.,n=floor(k),b=fract(k);h=h3(i+sd+n*17.31);if(h.z>dens)return;float age=min(b*life,w-h.y*1.6);if(age<0.)return;
  float gr=smoothstep(0.,.12,age)*(1.-smoothstep(.86,1.,b));vec2 o=.5+(h.xy-.5)*.52;float rad=(.12+.2*h.z*h.x+.05)*gr;if(rad<.01)return;vec2 d=(c-i-o)/rad;d.y*=.86;d.x*=1.+.12*sin(d.y*3.+h.x*9.);drop(d,al);}
 // drops that run over the glass and leave a wet trail; the wind of driving pushes them upward
 void rivers(vec2 q,float sc,float sd,float w,float al){float x=q.x*sc,i=floor(x);vec3 h=h3(vec2(i,sd));float y=q.y*2.6-run*(.55+h.x*.9)*2.6+h.y*13.,j=floor(y);vec3 k=h3(vec2(i+sd*3.,j));if(k.x>.55||w<k.y*2.2+.25)return;float f=fract(y),cx=.5+(k.z-.5)*.4+.1*sin(q.y*21.+h.x*30.)+.05*sin(q.y*47.+k.z*20.);
  vec2 d=vec2((x-i-cx)/.2,(f-.5)*sc/2.6/.24);drop(d,al);float up=run>0.?.0:1.,tr=up>.5?f-.5:.5-f;if(tr>0.&&tr<.5){float a=(1.-smoothstep(.0,.075,abs(x-i-cx)))*(1.-tr*2.)*.2;acc=vec4(mix(acc.rgb,sky,a),acc.a+(1.-acc.a)*a);}}
 void main(){float yy=p.y/L;if(yy<0.||yy>1.||abs(p.x)>mix(hw.x,hw.y,yy))discard;float rr,w=since(rr);
  float film=.075*smoothstep(.2,5.,w)*wet;acc=vec4(sky,film);
  // thin streaks just behind the rubber
  if(w<.7&&rr>0.){float n=h3(vec2(floor(rr*230.),floor(ph*.3))).x;acc=vec4(mix(acc.rgb,sky*1.1,.6),max(acc.a,(1.-w/.7)*(.05+.3*step(.72,n))*smoothstep(.04,.13,w)*wet));}
  beads(p+.31,64.,3.,w,3.2,.8,.72*wet);
  beads(p,25.,11.,w-.35,6.,.62,.88*wet);
  if(FULL==1){beads(p+.17,41.,29.,w-.1,4.4,.6,.8*wet);rivers(p,17.,5.,w,.85*wet);}
  if(acc.a<.012)discard;gl_FragColor=acc;}`});
const glass=new T.Mesh(new T.PlaneGeometry(1,1),m);glass.frustumCulled=false;glass.renderOrder=6;g.add(glass);
const arms=[0,1].map(()=>{const a=new T.Group();g.add(a);return a});let key='',P=null;
const build=k=>{key=k.n;const E=cl.E;
 if(k.bar)P={x:E,y0:-.3,z0:.86,y1:.35,z1:.63,w0:.6,w1:.58,pv:[[.24,.52]]};
 else if(k.eye){const w=k.W/2-.1,c=Math.abs(k.eye[0]);P={x:E+c,y0:-.47,z0:1.07,y1:.43,z1:1.01,w0:w,w1:w,pv:[[-c+.3,.78],[-c+.3+Math.min(.95,w*.9),.78]]}}
 else P={x:0,y0:-.225,z0:1.1,y1:.33,z1:.27,w0:.9,w1:.66,pv:[[-.07,.63],[.56,.6]]};
 const L=Math.hypot(P.y1-P.y0,P.z1-P.z0),y=V().set(0,(P.y1-P.y0)/L,(P.z1-P.z0)/L),x=V().set(1,0,0),z=V().crossVectors(x,y);g.position.set(P.x,P.y0,P.z0);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
 u.L.value=L;u.hw.value.set(P.w0,P.w1);glass.scale.set(1,1,1);glass.geometry.dispose();glass.geometry=new T.PlaneGeometry(P.w0*2,L);glass.geometry.translate(0,L/2,0);
 swM.J??=mat({vertexColors:true,roughness:.56,envMapIntensity:.85});arms.forEach((a,i)=>{for(const o of [...a.children]){a.remove(o);o.geometry.dispose()}const q=P.pv[i];a.visible=!!q;u.pv.value[i].set(q?q[0]:0,q?.015:0,q?q[1]:0);if(!q)return;const l=q[1];a.position.set(q[0],.015,.02);
  a.add(new T.Mesh(join([[cyl(.013,.015,.022,16),'#16191b',0,0,0,Math.PI/2],[box(l*.62,.010,.006),'#1d2124',l*.31,.002,.024],[box(.045,.02,.02),'#1d2124',l*.6,0,.014],[box(l*.83,.0095,.008),'#0a0b0c',l*.585,-.004,0]]),swM.J))})};
let run=false,ph=0,rest=1e3,said=0,side=0,snd=null;
const swish=(v,om)=>{if(!opt.snd||!A||!S.nb)return;try{if(!snd){snd={g:A.createGain(),f:A.createBiquadFilter(),n:A.createBufferSource(),h:A.createOscillator(),q:A.createGain()};snd.n.buffer=S.nb;snd.n.loop=true;snd.f.type='bandpass';snd.f.Q.value=.8;snd.g.gain.value=0;snd.q.gain.value=0;snd.n.connect(snd.f);snd.f.connect(snd.g);snd.g.connect(S.vX||S.m);snd.h.type='triangle';snd.h.frequency.value=86;snd.h.connect(snd.q);snd.q.connect(S.vX||S.m);snd.n.start();snd.h.start()}
 const t=A.currentTime;snd.g.gain.setTargetAtTime(v*.085*(opt.wet?1:1.7),t,.03);snd.f.frequency.setTargetAtTime(opt.wet?650+v*900:1500+v*1900,t,.04);snd.q.gain.setTargetAtTime(run?.012:0,t,.05);snd.h.frequency.setTargetAtTime(70+om*7,t,.05)}catch(e){}};
const NM=['Off','Slow','Fast','Auto'],btn=$('bWi');
const paint=()=>{document.body.dataset.wip=KIT[opt.car]?.bike?0:1;btn.classList.toggle('on',opt.wip>0);btn.lastElementChild.textContent=NM[opt.wip|0]};
const set=v=>{opt.wip=v;save();marks();paint();if(document.body.dataset.cock==='1')HND.start(1,'knob',{point:.8})};
btn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(document.body.dataset.hudedit)return;set(((opt.wip|0)+1)%4)});addEventListener('keydown',e=>{if(e.code==='KeyO'&&!e.repeat&&state!=='menu')set(((opt.wip|0)+1)%4)});paint();setInterval(paint,700);
return {g,u,set,paint,tap(){const n=((opt.wip|0)+1)%4;set(n);say(I18N.tr('Wipers')+': '+I18N.tr(NM[n]),1.4)},get ph(){return ph},off(){swish(0,0)},
 step(k,dt){const wet=!!opt.wet;if(btn._w!==opt.wip){btn._w=opt.wip;paint()}
  g.visible=!k.bike;if(!g.visible)return;if(g.parent!==cock)cock.add(g);if(key!==k.n)build(k);
  const w=opt.wip|0,v=Math.abs(k===me.k?me.v:0),T1=w===2?.82:w===1?1.65:1.25,gap=w===3?wet?clamp(2.6-v*.045,.35,2.6):1e9:0;if(!run&&w&&(w!==3||wet)&&rest>=gap){run=true;ph=0}
  const om=Math.PI*2/T1;if(run){ph+=om*dt;if(ph>=Math.PI*2){ph=0;run=false;rest=0;if(w&&w!==3){run=true}}}else rest+=dt;
  u.t.value=(u.t.value+dt)%3600;u.ph.value=ph;u.om.value=om;u.rs.value=run&&rest===0?0:Math.min(rest,60)*om;u.run.value+=dt*clamp(-.1+v*.011,-.1,.42);u.wet.value=mix(u.wet.value,wet?1:0,1-Math.exp(-dt*1.5));glass.visible=u.wet.value>.02;
  const a=A0+(A1-A0)*(.5-.5*Math.cos(ph));for(const o of arms)o.rotation.z=Math.PI-a;swish(run?Math.abs(Math.sin(ph))**.7:0,om);
  const f=(act.fog||scene.fog)?.color;if(f){u.sky.value.copy(f).multiplyScalar(opt.night?1.6:1.12);u.gnd.value.copy(f).multiplyScalar(opt.night?.35:.3);u.gl.value=opt.night?.25:0}
  if(wet&&!w&&!opt.wipN&&state!=='menu'&&!opt.clean){opt.wipN=1;save();say('Rain: tap the windscreen for the wipers',3.2)}if(!wet)said=0}}})();
'''+s[a:]
r("HND.step(k,dt);tick++;","HND.step(k,dt);WIP.step(k,dt);tick++;")
r("return {hnd:HND,","return {wip:WIP,hnd:HND,")
r("if(o!==HND.rig?.root&&o!==HND.lever)base","if(o!==HND.rig?.root&&o!==HND.lever&&o!==WIP.g)base")
r("document.body.dataset.cock=ck&&!tw?1:0;HND.sync()","document.body.dataset.cock=ck&&!tw?1:0;HND.sync();if(!ck||tw)WIP.off()")
r('  <div class="pad" id="bUg" role="button">Light</div>','  <div class="pad" id="bWi" role="button" aria-label="Wipers"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path fill="none" d="M3 9.500C8 5 16 5 21 9.500l-3 9.500H6zM12 19 7.500 10.500M9 13.300l4-2.200"/></svg><small data-i18n="on">Off</small></div>\n  <div class="pad" id="bUg" role="button">Light</div>')
r("#cut{position:fixed;inset:0;pointer-events:none;z-index:9}","#bWi{display:none;--s:calc(var(--u)*56);left:calc(var(--u)*14);bottom:calc(var(--u)*194);width:var(--s);height:var(--s);padding:0}#bWi svg{fill:none!important;width:calc(var(--u)*25);height:calc(var(--u)*25)}#bWi small{display:block!important;font-size:calc(var(--u)*11);line-height:1;margin-top:calc(var(--u)*-1)}#bWi.on{background:#1d5fd0!important;color:#fff!important}body[data-wip=\"1\"] #bWi,#hedit #bWi{display:grid;align-content:center;justify-items:center}@media(orientation:portrait){#bWi{left:auto;right:calc(var(--u)*14);bottom:auto;top:calc(var(--u)*180)}}body:not(:has(#hedit))[data-h~=oWi] #bWi{display:none!important}\n#cut{position:fixed;inset:0;pointer-events:none;z-index:9}")
r("'bW','bUg','bGx'","'bW','bWi','bUg','bGx'")
r("bUg:'Under lights button',","bWi:'Wipers',bUg:'Under lights button',")
r("'oHn','oDr','oWh']","'oHn','oDr','oWh','oWi']")
r("oHn:1,oDr:1,oWh:1,","oHn:1,oDr:0,oWh:1,oWi:0,sdr:1,wip:0,")
# drifting lives in the steering: turn the wheel hard past its normal lock and the tail steps out, straighten up and it grips again
r("let rpm=.2;\nconst sound=dt=>{","const DRF={on:false,t:0,h:0,step(dt){const k=me.k,v=Math.abs(me.v),s=Math.abs(inp.s),ok=opt.sdr&&(state==='race'||state==='hw')&&!paused&&!k.hv&&!k.bike&&!k.bar&&!me.boost;if(!ok||v<8){this.off();return}const w=es(),sg=Math.sign(inp.s);\n if(!this.on){const hard=w==='wheel'&&whA?inp.x>.1:s>.96;this.t=hard&&v>12.5?this.t+dt:Math.max(0,this.t-dt*3);if(this.t>(w==='wheel'&&whA?.06:w==='tilt'?.4:.85)){this.on=true;this.h=0;this.sg=sg;inp.h=1}}\n else{this.h+=dt;if(this.h>.35&&(s<.4||sg!==this.sg)||this.h>6){this.off();this.t=-.5}else inp.h=1}},off(){if(this.on){this.on=false;read()}this.t=Math.min(this.t,0)}};\nlet rpm=.2;\nconst sound=dt=>{DRF.step(dt);")
r("inp.h=key.Space||pad.bH?1:0;","inp.h=key.Space||pad.bH||DRF.on?1:0;")
r("addEventListener('pointerdown',e=>{const i=find(e);if(i){","addEventListener('pointerdown',e=>{const i=find(e);if(!i&&opt.wet&&document.body.dataset.cock==='1'&&state!=='menu'&&!paused&&!document.body.dataset.hudedit&&e.clientY<innerHeight*.42&&(e.target===$('view')||e.target.id==='pads'||e.target.id==='hud')){HW.wip.tap();return}if(i){")
r("if(!opt.v33){opt.v33=1;","if(!opt.v39){opt.v39=1;opt.oDr=0;opt.oWi=0;save()}if(!opt.v33){opt.v33=1;")
