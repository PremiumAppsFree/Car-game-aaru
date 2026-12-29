# satellite navigation, digital instruments, automatic/manual switch and a music button; drawn icons only, no emoji
nv_js=r'''
const NAV=(()=>{const Q=[];let end=0,X=0,Y=0,Hd=0,trail=[],dest=0,at=3000,t=0,seed=7;const rr=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const KM=[3000,7000,12000],places=()=>{const l=(TH3[opt.loc]?.signs||[]).slice(0,3).map(a=>String(a[0]));return l.length===3?l:['Marine City','Harbour Road','Airport']};
 // the bends of the road are planned ahead, so the map shows the road that is really coming
 const grow=s=>{while(end<s+3200){const L=260+rr()*420;Q.push([end,end+L,rr()<.3?0:(rr()-.5)*.0042]);end+=L}};
 const reset=()=>{Q.length=0;seed=1+Math.floor(Math.random()*1e9);end=350;Q.push([-1e9,350,0]);X=Y=Hd=0;trail=[];dest=0;at=KM[0];grow(0)};
 const next=s=>{grow(s);while(Q.length>1&&Q[0][1]<=s)Q.shift();return [Q[0][1],Q[0][2]]};
 const turned=s=>{Q.length=0;Q.push([-1e9,s+350,0]);end=s+350;grow(s);Hd+=Math.PI};
 const pick=i=>{dest=i;at=me.s+KM[i];ui()};
 const move=(ds,k)=>{X+=Math.sin(Hd)*ds;Y+=Math.cos(Hd)*ds;Hd+=k*ds;const l=trail[trail.length-1];if(!l||Math.hypot(X-l[0],Y-l[1])>14){trail.push([X,Y]);if(trail.length>60)trail.shift()}};
 const ahead=()=>{const p=[[X,Y,Hd,me.s]];let x=X,y=Y,h=Hd,s=me.s,k=cur;for(let i=0;i<110&&s<at;i++){const q=Q.find(a=>a[1]>s),w=q?q[2]:0;k=mix(k,w,.35);h+=k*24;x+=Math.sin(h)*24;y+=Math.cos(h)*24;s+=24;p.push([x,y,h,s])}return p};
 const guide=()=>{const left=at-me.s,q=Q.find(a=>a[0]>me.s+20&&Math.abs(a[2])>.0007),d=q?q[0]-me.s:1e9;if(left<450)return {k:'pin',t:'Arriving soon',d:left};if(d<900)return {k:q[2]>0?'r':'l',t:q[2]>0?'Bend right':'Bend left',d};return {k:'s',t:'Go straight',d:Math.min(left,q?d:left)}};
 const dist=m=>m<950?Math.max(0,Math.round(m/10)*10)+' m':(m/1000).toFixed(1)+' km',mins=()=>Math.max(1,Math.ceil((at-me.s)/Math.max(me.v,16)/60))+' min';
 const ICON={s:'M12 20V5M6 11l6-6 6 6',r:'M6 20v-7q0-4 4-4h8M13 4l5 5-5 5',l:'M18 20v-7q0-4-4-4H6M11 4 6 9l5 5',pin:'M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5'};
 // the moving map: heading up, the real road ahead in blue, side streets in grey
 const map=(g,w,h,o={})=>{const sc=o.sc||.34,cx=w/2,cy=h*.76,lw=o.lw||1;g.save();g.beginPath();g.rect(0,0,w,h);g.clip();g.fillStyle='#101a21';g.fillRect(0,0,w,h);const c=Math.cos(Hd),s=Math.sin(Hd),P=p=>{const dx=p[0]-X,dy=p[1]-Y;return [cx+(dx*c-dy*s)*sc,cy-(dx*s+dy*c)*sc]},A=ahead();
  g.lineCap=g.lineJoin='round';g.strokeStyle='#33434d';g.lineWidth=5*lw;
  // side streets sit at fixed points of the road, so they pass by as you drive
  for(const p of A){const n=Math.floor(p[3]/24);if(n%7)continue;const z=Math.abs(Math.sin(n*12.9898)*43758.5)%1,L=140+z*420,a=p[2]+Math.PI/2+(z-.5)*.5;for(const d of z<.35?[1]:z<.7?[-1]:[1,-1]){const e=[p[0]+Math.sin(a)*L*d,p[1]+Math.cos(a)*L*d];g.beginPath();g.moveTo(...P(p));g.lineTo(...P(e));g.stroke();if(z>.5){const q=[(p[0]+e[0])/2,(p[1]+e[1])/2],b=a+1.57;g.beginPath();g.moveTo(...P(q));g.lineTo(...P([q[0]+Math.sin(b)*170,q[1]+Math.cos(b)*170]));g.stroke()}}}
  const line=(l,col,wd)=>{g.strokeStyle=col;g.lineWidth=wd*lw;g.beginPath();l.forEach((p,i)=>{const q=P(p);i?g.lineTo(...q):g.moveTo(...q)});g.stroke()};
  if(trail.length>1)line([...trail,[X,Y]],'#4b5d68',11);line(A,'#0c3f8f',14);line(A,'#3d8bff',9);
  const e=A[A.length-1];if(e[3]>=at-30){const [x,y]=P(e);g.fillStyle='#ff4a2e';g.beginPath();g.arc(x,y-14,9,0,7);g.fill();g.beginPath();g.moveTo(x-7,y-9);g.lineTo(x,y+3);g.lineTo(x+7,y-9);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y-14,3.5,0,7);g.fill()}
  for(const f of fleet)if(f.on&&f.pol){const k=f.z-me.s;if(k<-60||k>500)continue;const [x,y]=P(A[clamp(Math.round(k/24),0,A.length-1)]);g.fillStyle=Math.sin(clock*12)>0?'#ff3b28':'#3f7bff';g.beginPath();g.arc(x,y,6,0,7);g.fill()}
  g.translate(cx,cy);g.scale(lw,lw);g.fillStyle='#fff';g.beginPath();g.moveTo(0,-15);g.lineTo(11,12);g.lineTo(0,6);g.lineTo(-11,12);g.closePath();g.fill();g.fillStyle='#3d8bff';g.beginPath();g.moveTo(0,-9);g.lineTo(6.5,7);g.lineTo(0,3);g.lineTo(-6.5,7);g.closePath();g.fill();g.restore()};
 const icon=(g,k,x,y,z,col)=>{g.save();g.translate(x,y);g.scale(z/24,z/24);g.strokeStyle=col;g.lineWidth=2.6;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(ICON[k]));g.restore()};
 // the screen in the middle of the dashboard
 const dash=()=>{const g=cl.rv.getContext('2d'),G=guide();map(g,384,232);g.fillStyle='#0b5a3c';rr(g,6,6,172,58,8);const F=z=>g.font=z+' Saira,"Noto Sans Arabic","Noto Sans JP",sans-serif';icon(g,G.k,12,13,44,'#fff');g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#fff';F('700 26px');g.fillText(dist(G.d),62,34);F('600 15px');g.fillText(G.t,62,54);
  g.fillStyle='#0a1116e8';g.fillRect(0,196,384,36);g.fillStyle='#fff';F('700 19px');g.fillText(places()[dest],10,220,170);g.textAlign='right';g.fillStyle='#7fe0a4';g.fillText(mins()+'   '+dist(at-me.s),374,220);
  if(STEREO.on){g.fillStyle='#0a1116d8';rr(g,206,6,172,30,8);g.fillStyle='#fff';F('600 14px');g.textAlign='left';g.fillText(STEREO.title||'',216,26,152)}cl.rt.needsUpdate=true};
 // the card on the driving screen, and the large map behind it
 let el,pan,cvs,lk='';const ui=()=>{if(!pan||pan.hidden)return;pan.querySelectorAll('[data-d]').forEach((b,i)=>{b.setAttribute('aria-pressed',i===dest);b.firstChild.textContent=places()[i];b.lastChild.textContent=(KM[i]/1000)+' km'})};
 const init=()=>{el=$('nav');pan=$('navP');cvs=$('navC');el.addEventListener('pointerdown',e=>{if(document.body.dataset.hudedit)return;e.stopPropagation();pan.hidden=!pan.hidden;$('muP').hidden=true;ui()});pan.addEventListener('pointerdown',e=>e.stopPropagation());pan.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d)pick(+b.dataset.d);else pan.hidden=true}};
 const tick2=d=>{if((t-=d)>0)return;t=.12;const show=HW.on&&!run.dead&&!run.busted;el.hidden=!show;if(!show){pan.hidden=true;return}
  if(me.s>=at){say('Arrived: '+places()[dest],2.6);run.coins=(run.coins||0)+50;dest=(dest+1)%3;at=me.s+KM[dest];ui()}
  const G=guide();if(lk!==G.k){lk=G.k;el.querySelector('path').setAttribute('d',ICON[G.k])}txt($('nvD'),dist(G.d));txt($('nvR'),G.t);txt($('nvT'),places()[dest]);txt($('nvK'),dist(at-me.s)+' · '+mins());if(!pan.hidden){const g=cvs.getContext('2d');map(g,cvs.width,cvs.height,{sc:.42,lw:1.5})}};
 return {reset,next,move,turned,dash,tick:tick2,init,get dest(){return dest},get left(){return at-me.s},pick,places,Q}})();window.__nav=NAV;
'''
r("/* ---------- run ---------- */\nlet on=false,run={},",nv_js+"/* ---------- run ---------- */\nlet on=false,run={},")
r("nextB=me.s+260+rnd()*420;want=rnd()<.3?0:(rnd()-.5)*.0042}","[nextB,want]=NAV.next(me.s+1)}")
r("head+=cur*me.v*d;if(run.dead","head+=cur*me.v*d;NAV.move(me.v*d,cur);if(run.dead")
r("cur=want=0;nextB=350;head=0;","cur=want=0;nextB=350;head=0;NAV.reset();")
r("cur=want=0;nextB=c.s+350;st.flips++;","cur=want=0;nextB=c.s+350;NAV.turned(c.s);st.flips++;")
r("hud2(d);\n if(ck&&tick%2===1)VIS.dash(cl.vrt);","hud2(d);NAV.tick(d);\n if(ck){if(cl.scr.map!==cl.rt)cl.scr.map=cl.rt;if(tick%5===1)NAV.dash()}")
r("if(!on){if(tick%2===1)VIS.dash(cl.vrt);mirror(c,scene)}","if(!on){if(cl.scr.map!==cl.vrt.texture)cl.scr.map=cl.vrt.texture;if(tick%2===1)VIS.dash(cl.vrt);mirror(c,scene)}")
r("new T.MeshBasicMaterial({map:cl.vrt.texture})","cl.scr=new T.MeshBasicMaterial({map:cl.vrt.texture})")
# fully digital instruments in every car
_a=s.index("const drawCluster=()=>{");_b=s.index("const drawRadar=",_a)
s=s[:_a]+r'''const drawCluster=()=>{const g=cl.cv.getContext('2d'),k=me.m.k,v=Math.round(Math.abs(me.v)*3.6),x=tachMax(k),f=clamp(rpm*k.red/x,0,1),rz=k.ev?1:k.red/x*.93,hot=!k.ev&&rpm>.94,F=(w,z)=>g.font=w+' '+z+'px Saira,sans-serif';
 const bg=g.createLinearGradient(0,0,0,208);bg.addColorStop(0,'#0b1218');bg.addColorStop(1,'#030608');g.fillStyle=bg;g.fillRect(0,0,512,208);
 // rev bar across the top, turning red near the limit
 for(let i=0;i<40;i++){const a=i/40,l=a<f,rd=a>=rz,h=14+a*16;g.fillStyle=l?(rd||hot?'#ff3b28':a>rz*.8?'#ffc43d':'#39c6ff'):(rd?'#4a1712':'#1b2a33');g.fillRect(14+i*12.2,42-h,9,h)}
 g.textBaseline='alphabetic';g.textAlign='center';g.fillStyle='#fff';F(800,88);g.fillText(v,256,136);g.fillStyle='#8fa6b2';F(600,17);g.fillText('km/h',256,158);
 g.fillStyle=hot?'#ff3b28':'#39c6ff';F(800,58);g.fillText(me.v<-.3?'R':k.ev?'D':me.gear,90,122);g.fillStyle='#8fa6b2';F(600,15);g.fillText(k.ev?'ELECTRIC':opt.gbx==1?'MANUAL':'AUTO',90,146);
 g.textAlign='right';g.fillStyle='#fff';F(700,26);g.fillText(k.ev?Math.round(rpm*100)+' %':Math.round(rpm*k.red/50)*50,462,92);g.fillStyle='#8fa6b2';F(600,14);g.fillText(k.ev?'power':'rpm',498,92);
 const bar=(y,lab,q,c)=>{g.textAlign='left';g.fillStyle='#8fa6b2';F(600,14);g.fillText(lab,366,y);g.fillStyle='#1b2a33';g.fillRect(430,y-11,68,11);g.fillStyle=c;g.fillRect(430,y-11,68*clamp(q,0,1),11)};bar(118,'Throttle',me.thr?1:0,'#5fd67a');bar(138,'Brake',me.brk?1:0,'#ff4a2e');bar(158,'Nitro',me.nos,'#39c6ff');
 g.fillStyle='#16222a';g.fillRect(14,172,484,1.5);const d=new Date();g.textAlign='left';g.fillStyle='#dfe8ec';F(600,17);g.fillText(String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),16,196);g.textAlign='center';g.fillText(k.n,256,196);g.textAlign='right';g.fillText(HW.on?(Math.max(0,me.s)/1000).toFixed(1)+' km':'',498,196);
 if(me.lt){g.fillStyle=me.lt===2?'#4d8dff':'#5fd67a';g.beginPath();g.arc(158,104,9,Math.PI/2,Math.PI*1.5);g.fill();for(let i=0;i<4;i++)g.fillRect(163,96+i*5,12,2.5)}cl.tx.needsUpdate=true};
'''+s[_b:]
# buttons
_ic=lambda d:'<svg viewBox="0 0 24 24"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
r('role="button" aria-label="Gear up">▲<small','role="button" aria-label="Gear up">'+_ic('M5 15l7-7 7 7')+'<small')
r('role="button" aria-label="Gear down">▼<small','role="button" aria-label="Gear down">'+_ic('M5 9l7 7 7-7')+'<small')
r('<div class="pad" id="bUg" role="button">Light</div>','<div class="pad" id="bUg" role="button">Light</div>\n  <div class="pad" id="bGx" role="button">Auto</div>\n  <div class="pad" id="bMu" role="button" aria-label="Music">'+_ic('M9 18V6l10-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z')+'</div>\n  <button type="button" id="nav" hidden aria-label="Navigation, tap for the large map">'+_ic('M12 20V5M6 11l6-6 6 6')+'<span><b id="nvD"></b><em id="nvR"></em></span><span class="nvb"><i id="nvT" data-i18n="off"></i><i id="nvK" data-i18n="off"></i></span></button>\n  <div id="navP" hidden><canvas id="navC" width="560" height="270"></canvas><div>'+''.join('<button type="button" class="alt" data-d="%d" data-i18n="off"><b></b><small></small></button>'%i for i in range(3))+'<button type="button" class="alt">Close</button></div></div>\n  <div id="muP" hidden></div>')
r("#bUg{--s:calc(var(--u)*54);left:calc(var(--u)*14);top:calc(var(--sat,0px) + var(--u)*132)}",
"""#bUg,#bGx,#bMu{--s:calc(var(--u)*50);top:calc(var(--u)*134);font-size:calc(var(--u)*11.5)}#bUg{left:calc(var(--u)*14)}#bGx{left:calc(var(--u)*70)}#bMu{left:calc(var(--u)*126)}#bMu svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}#bMu.on,#bGx.on{background:#1d5fd0!important;color:#fff!important;border-color:#8fc0ff!important}@media(orientation:landscape){#gi{left:calc(var(--u)*182)!important;top:calc(var(--u)*134)!important}}
#nav{position:absolute;pointer-events:auto;left:calc(var(--u)*212);top:calc(var(--u)*10);width:calc(var(--u)*146);display:grid;grid-template-columns:auto 1fr;gap:0 calc(var(--u)*8);align-items:center;text-align:left;padding:calc(var(--u)*7) calc(var(--u)*9);border-radius:calc(var(--u)*12);border:0;background:#0b5a3cf0;color:#fff;line-height:1.15;min-height:0}#nav[hidden],#navP[hidden],#muP[hidden]{display:none}#nav svg{width:calc(var(--u)*28);height:calc(var(--u)*28)}#nav b{display:block;font-size:calc(var(--u)*17)}#nav em{font-style:normal;font-size:calc(var(--u)*11.5)}#nav .nvb{grid-column:1/3;display:grid;margin-top:calc(var(--u)*5);padding-top:calc(var(--u)*5);border-top:1px solid #ffffff40}#nav i{font-style:normal;font-size:calc(var(--u)*11);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#navP,#muP{position:absolute;pointer-events:auto;z-index:6;left:50%;top:calc(var(--u)*12);transform:translateX(-50%);width:min(calc(var(--u)*400),94%);padding:calc(var(--u)*10);border-radius:calc(var(--u)*14);background:#0a1116f5;color:#fff}#navC{width:100%;height:auto;display:block;border-radius:calc(var(--u)*8)}#navP>div{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*6);margin-top:calc(var(--u)*8)}#navP button{min-width:0;min-height:calc(var(--u)*42);padding:calc(var(--u)*4);font-size:calc(var(--u)*12);display:grid;align-content:center;line-height:1.15;color:#fff;overflow:hidden}#navP button b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#navP button[aria-pressed=true]{background:#1d5fd0}#muP{width:min(calc(var(--u)*300),94%)}#muP>button{width:100%;margin-top:calc(var(--u)*8)}
.stBtns svg{width:22px;height:22px;display:block;margin:auto}""")
r("#bUg{top:calc(var(--sat,0px) + var(--u)*236)}","#bUg{top:calc(var(--u)*240)}#bGx{left:calc(var(--u)*14);top:calc(var(--u)*298)}#bMu{left:calc(var(--u)*14);top:calc(var(--u)*356)}#nav{left:calc(var(--u)*84);top:calc(var(--u)*78);width:calc(var(--u)*136)}#navP,#muP{top:calc(var(--u)*88)}")
r("'bUg','bHn',","'bUg','bGx','bMu','nav','bHn',")
r("bUg:'Under lights button',","bUg:'Under lights button',bGx:'Gearbox button',bMu:'Music button',nav:'Navigation',")
r("setInterval(()=>{const m=me.m;","""window.__nav.init();{const gx=$('bGx'),paint2=()=>{const t=opt.gbx==1?'Manual':'Auto';if(gx._t!==t)gx.textContent=gx._t=t;gx.classList.toggle('on',opt.gbx==1);$('bMu').classList.toggle('on',STEREO.on)},mp=$('muP');
 gx.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(document.body.dataset.hudedit)return;const m=opt.gbx==1?0:1;opt.gbx=m;opt.auto=m?0:1;save();marks();for(const k of ['gbx','auto'])APPLY[k]?.();document.body.dataset.auto=opt.auto;say(m?'Manual gears':'Automatic gears',1.6);paint2()});
 $('bMu').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(document.body.dataset.hudedit)return;if(!mp.firstChild){mp.append(STEREO.panel(true));const c=document.createElement('button');c.type='button';c.className='alt';c.textContent='Close';c.onclick=()=>mp.hidden=true;mp.append(c);mp.addEventListener('pointerdown',q=>q.stopPropagation())}mp.hidden=!mp.hidden;$('navP').hidden=true});setInterval(paint2,300)}
setInterval(()=>{const m=me.m;""")
# drawn icons in the stereo
_f=lambda d:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="'+d+'"/></svg>'
r('aria-label="Previous song">⏮</button>','aria-label="Previous song">'+_f('M6 5h2.500v14H6zM20 5v14L9.500 12z')+'</button>')
r('aria-label="Next song">⏭</button>','aria-label="Next song">'+_f('M15.500 5H18v14h-2.500zM4 5v14l10.500-7z')+'</button>')
r("(on?'♪ ':'')+L[","L[")
r(".textContent=on?'⏸':'▶'}",".innerHTML=on?'"+_f('M6 5h4v14H6zM14 5h4v14h-4z')+"':'"+_f('M7 4.500v15l12-7.500z')+"'}")
r("window.game={garA","window.game={NAV:window.__nav,garA")
