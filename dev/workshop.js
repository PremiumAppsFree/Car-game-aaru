/* ---------- Workshop: parts bought one by one, wheels, part colours, extras and your name on the back ---------- */
const WS=(()=>{
const gar=(i=opt.car)=>{const G=opt.gar||(opt.gar={});return G[i]||(G[i]={own:{},lv:{}})};
if(!opt.gift){opt.gift=1;opt.coins+=3000;save()}
const PARTS=[['turbo','Turbo','More pull at every speed'],['nitro','Nitro boost','Longer and harder boost'],['tyres','Sport tyres','Grip and launch'],['gear','Gearbox','Quicker shifts'],['light','Light body','Less weight']],PP=[500,1100,2200];
const WHEELS=[['stock','Original',0],['alloy','Sport five',400],['six','Six spoke',500],['ten','Ten spoke',600],['mesh','Mesh',750],['dish','Deep dish',900],['auto','Steel',250],['mud','Off road',800]];
const RIMS=['#d3d8db','#1b1d20','#6d7276','#c9a227','#b3201a','#1c5fd0','#f4f5f2','#b87333'],CALS=['#b3201a','#f2c230','#1c5fd0','#18a558','#101214','#ff6a13'];
const INK=['#d3201a','#f4f5f2','#0f5fc4','#f2a900','#15181a','#0c7a5b','#ff6a13','#8b929a','#7b2cbf','#ff4d8d','#17c3b2','#6b3e26'];
const ZONES=[['zh','Bonnet'],['zr','Roof'],['zs','Bumpers and skirts']],ZP=150;
const GLASS=[null,['#080c0f',.3],['#05070a',.78],['#000000',.93],['#123a6b',.55],['#5a3a14',.55],['#3c1a5e',.55]],GN=['Original','Clear','Smoke','Black','Blue','Bronze','Purple'];
const FIN=['Gloss','Metallic','Matte','Chrome'],SPOIL=[['None',0],['Lip',300],['GT wing',800],['Drag wing',1200]],NEON=[null,'#00e5ff','#ff2bd6','#39ff14','#ff6a13','#3d6bff','#ffffff','rgb'];
const LAMPS=[null,'#f4f8ff','#ffc978','#2f7bff','#ff2b2b','#22ff6a','#b04bff','rgb'],LN=['Off','White','Warm','Blue','Red','Green','Purple','RGB'];
const rgb=m=>{const q=new T.Color();return function(){q.setHSL((performance.now()/4200)%1,1,.55);this.material.color.copy(q)}};
const glowT=()=>geoC.glowT??=new T.CanvasTexture(cv(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}));
const basic=k=>k.pv&&!k.col; // texture-painted vehicles keep their paint
// ---- driving
const tune=k=>{const l=gar().lv,v=n=>l[n]||0;k.P*=(1+.05*v('turbo'))*(1+.02*v('light'));k.D*=1-.012*v('light');k.mu*=(1+.02*v('tyres'))*(1+.008*v('light'));k.tr*=1+.05*v('tyres');k.bk*=1+.02*v('tyres');k.nos=(k.nos||1)*(1+.14*v('nitro'));k.nb=(k.nb||1)*(1+.07*v('nitro'));gearing(k);k.sft*=1-.2*v('gear');return k};
// ---- looks
const geoC={};
const tint=(g0,rim,cal,key)=>geoC[key]??=(()=>{const g=g0.clone(),a=g.attributes.color;if(!a)return g;const R=rim&&new T.Color(rim),C=cal&&new T.Color(cal);for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),red=x>.08&&x>y*2.2,l=.3*x+.6*y+.1*z;if(red){if(C)a.setXYZ(i,C.r,C.g,C.b)}else if(R&&l>.07){const f=Math.min(1.5,l*2);a.setXYZ(i,R.r*f,R.g*f,R.b*f)}}return g})();
const wheels=(m,k,d)=>{if(!m.wh||k.real)return;const style=d.w||'stock';if(style==='stock'&&!d.rim&&!d.cal)return;
  m.wh.forEach(([h,w,fr],n)=>{const r=fr?k.WR:k.WRr||k.WR,side=Math.sign(h.position.x)||1;const g=w.geometry;g.boundingBox||g.computeBoundingBox();
   if(style!=='stock'){const wd=clamp(g.boundingBox.max.x-g.boundingBox.min.x,r*.45,r*1.1);w.geometry=geoC[['w',style,r,wd.toFixed(2),side,d.rim,d.cal].join()]??=hqW(r,wd,side,style,{rim:d.rim,cal:d.cal});w.material=pvM.wh??=mat({vertexColors:true,roughness:.42,metalness:.38,side:T.DoubleSide});for(const c of h.children)if(c!==w)c.visible=false}
   else{w.geometry=tint(g,d.rim,d.cal,['t',opt.car,n,d.rim,d.cal,g.attributes.position.count].join());for(const c of h.children)if(c!==w&&c.geometry&&d.cal)c.geometry=tint(c.geometry,null,d.cal,['c',opt.car,n,d.cal].join())}})};
const zones=(m,k,d)=>{const u=m.paint?.userData.stk;if(!u?.zh)return;const g=m.ext[0].geometry;g.boundingBox||g.computeBoundingBox();const b=g.boundingBox;
  u.zP.value.set(k.side?.[1]??.9,b.max.y-.2,b.min.y+.27);for(const [z] of ZONES){const c=d[z];if(c){const q=new T.Color(c);u[z].value.set(q.r,q.g,q.b,1)}else u[z].value.w=0}};
const finish=(m,d)=>{const p=m.paint,f=d.fin||0;if(!p||!f)return;if(f===1){p.metalness=.75;p.roughness=.26}else if(f===2){p.metalness=.15;p.roughness=.72;p.clearcoat=0;p.envMapIntensity=.6}else{p.metalness=1;p.roughness=.06;p.envMapIntensity=1.7}};
const extras=(m,k,d)=>{const body=m.ext[0];if(!body?.geometry.attributes.position)return;body.geometry.boundingBox||body.geometry.computeBoundingBox();const b=body.geometry.boundingBox,hx=b.max.x;
  if(d.sp&&!k.hv){const ray=new T.Raycaster(),probe=new T.Mesh(body.geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));probe.updateMatrixWorld();const z=b.min.z+.28,x=Math.min(.55,hx*.6);ray.set(new T.Vector3(x,9,z),new T.Vector3(0,-1,0));const t=ray.intersectObject(probe,false)[0],y=t?t.point.y:b.max.y*.6,W2=hx*1.72,c=d.spc||'#141618',L=[];
   if(d.sp===1)L.push([box(W2*.82,.035,.2),c,0,y+.035,z,.18,0,0]);else{const h=d.sp===2?.24:.5,dp=d.sp===2?.3:.46;L.push([box(W2,.035,dp),c,0,y+h,z-.04,.12,0,0]);for(const s of [1,-1])L.push([box(.045,h,.13),'#17191b',s*x,y+h/2,z,-.12,0,0],[box(.025,.15,dp+.04),c,s*W2/2,y+h,z-.04,.12,0,0])}
   const q=new T.Mesh(join(L),new T.MeshPhysicalMaterial({vertexColors:true,roughness:.28,metalness:.4,clearcoat:1}));q.castShadow=true;m.b.add(q);m.ext.push(q)}
  if(d.neon){const c=NEON[d.neon],t=geoC.neonT??=(()=>{const x=new T.CanvasTexture(cv(128,256,g=>{g.filter='blur(14px)';g.strokeStyle='#fff';g.lineWidth=20;g.beginPath();g.roundRect(30,32,68,192,28);g.stroke();g.lineWidth=7;g.stroke()}));return x})();
   const q=new T.Mesh(new T.PlaneGeometry(hx*3.1,(b.max.z-b.min.z)*1.3),new T.MeshBasicMaterial({map:t,color:c==='rgb'?'#fff':c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));if(c==='rgb')q.onBeforeRender=rgb();q.rotation.x=-Math.PI/2;q.position.set(0,.07,(b.max.z+b.min.z)/2);q.renderOrder=2;m.g.add(q)}
  lamps(m,k,d)};
// a lamp under each of the four corners: a coloured pool on the road that shows by day, plus a glow at night
const lamps=(m,k,d)=>{if(m.lampG){m.g.remove(m.lampG);m.lampG=null}d.lamp??=3;const body=m.ext[0];if(!d.lamp||!body?.geometry.attributes.position)return;body.geometry.boundingBox||body.geometry.computeBoundingBox();
  const bx=body.geometry.boundingBox,b=k.bike?{min:{z:-1.05,y:.16},max:{z:1.05}}:bx,hx=k.bike?.34:bx.max.x,c=LAMPS[d.lamp],isR=c==='rgb',col=isR?'#fff':c,G=m.lampG=new T.Group();
  const soft=new T.MeshBasicMaterial({map:glowT(),color:col,transparent:true,opacity:.85,depthWrite:false,toneMapped:false}),pool=new T.MeshBasicMaterial({map:glowT(),color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),bulb=new T.MeshBasicMaterial({color:col,toneMapped:false});
  const put=(q,x,y,z,o)=>{q.position.set(x,y,z);q.renderOrder=o;if(isR)q.onBeforeRender=rgb();G.add(q);return q};
  for(const sx of [1,-1])for(const sz of [1,-1]){const x=sx*hx*.86,z=sz>0?b.max.z-.3:b.min.z+.3,y=Math.max(.17,b.min.y+.02);
    for(const [mt,size,h,o] of k.bike?[[soft,.95,.012,2],[pool,1.3,.016,3]]:[[soft,1.7,.012,2],[pool,2.3,.016,3]]){const p=new T.Mesh(new T.PlaneGeometry(size,size),mt);p.rotation.x=-Math.PI/2;p.userData.road=h;mt.polygonOffset=true;mt.polygonOffsetFactor=-4;mt.polygonOffsetUnits=-8;put(p,x*1.25,h,z,o)}
    if(!k.bike)put(new T.Mesh(new T.BoxGeometry(.05,.035,.05),bulb),x*1.03,y,z,0);const halo=new T.Sprite(new T.SpriteMaterial({map:glowT(),color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));halo.scale.set(.55,.55,1);put(halo,x*1.08,y,z,4)}
  if(!k.bike)for(const sx of [1,-1])put(new T.Mesh(new T.BoxGeometry(.035,.035,(b.max.z-b.min.z)*.52),bulb),sx*hx*.9,Math.max(.17,b.min.y+.02),(b.max.z+b.min.z)/2,0);
  m.g.add(G)};
const lampNext=(m,ki)=>{const d=gar(ki);d.lamp=((d.lamp??3)+1)%LAMPS.length;(d.own||={}).lamp=1;save();lamps(m,KIT[ki],d);return LN[d.lamp]};
const lampSet=(m,ki)=>lamps(m,KIT[ki],gar(ki));
const look=(m,ki)=>{const d=gar(ki),k=KIT[ki];
  if(d.body&&m.paint&&!basic(k))m.paint.color.set(d.body);
  wheels(m,k,d);zones(m,k,d);finish(m,d);
  if(d.glass&&m.cab?.material){const g=m.cab.material=m.cab.material.clone();g.onBeforeCompile=pvM.gl?.onBeforeCompile||g.onBeforeCompile;g.color.set(GLASS[d.glass][0]);g.opacity=GLASS[d.glass][1];g.transparent=true}
  extras(m,k,d);return m};
const nameOf=ki=>{const d=gar(ki);return d.name?{t:d.name,c:d.nameC||'#f4f7f9'}:null};
// ---- the shop itself
let sec='parts';
const pay=(key,price)=>{const d=gar();if(d.own[key]||!price)return true;if(opt.coins<price){toast('Not enough coins. Drive to earn more.');return false}opt.coins-=price;d.own[key]=1;return true};
const redo=()=>{save();setCar(opt.car)};
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const head=(box,t)=>box.append(el('h3',null,t));
const grid=(box,items,cls='wsg')=>{const g=el('div',cls);for(const it of items){const b=el('button',null);b.type='button';b.setAttribute('aria-pressed',!!it.on);if(it.c!==undefined){b.style.background=it.c||'transparent';b.setAttribute('aria-label',it.n||it.c||'Original');if(!it.c)b.textContent='✕'}else{b.append(el('b',null,it.n));if(it.sub)b.append(el('small',null,it.sub))}b.disabled=!!it.off;b.onclick=it.go;g.append(b)}box.append(g);return g};
const colours=(box,list,cur,set,none=true)=>{const g=grid(box,[...(none?[{c:null,on:!cur,go:()=>set(null)}]:[]),...list.map(c=>({c,on:cur===c,go:()=>set(c)}))],'wsc');const i=el('input');i.type='color';i.value=cur||list[0];i.setAttribute('aria-label','Any colour');i.onchange=()=>set(i.value);g.append(i)};
const price=(d,key,p,on)=>on?'Fitted':!p?'Free':d.own[key]?'Owned':p+' coins';
const draw=()=>{const box=$('wsBody');if(!box)return;const k=KIT[opt.car],d=gar();box.textContent='';$('wsCar').textContent=k.n;
 for(const b of $('wsTabs').children)b.setAttribute('aria-pressed',b.dataset.s===sec);$('ups').hidden=sec!=='parts';
 if(sec==='parts'){head(box,'More parts');grid(box,PARTS.map(([id,n,t])=>{const lv=d.lv[id]||0;return {n:n+'  '+'●'.repeat(lv)+'○'.repeat(3-lv),sub:lv<3?t+' · '+PP[lv]+' coins':t+' · Max',off:lv>2||opt.coins<PP[lv],go:()=>{if(opt.coins<PP[lv])return;opt.coins-=PP[lv];d.lv[id]=lv+1;save();coin();draw()}}}),'wsl')}
 else if(sec==='wheels'){if(k.real){head(box,'This car keeps its own wheels');return}head(box,'Wheel design');grid(box,WHEELS.map(([id,n,p])=>{const on=(d.w||'stock')===id;return {n,on,sub:price(d,'w'+id,p,on),go:()=>{if(!pay('w'+id,p))return;d.w=id;redo()}}}));
  head(box,'Rim colour');colours(box,RIMS,d.rim,c=>{d.rim=c;redo()});head(box,'Brake caliper colour');colours(box,CALS,d.cal,c=>{d.cal=c;redo()})}
 else if(sec==='paint'){if(basic(k)){head(box,'This vehicle keeps its own hand-painted body')}else{head(box,'Body');colours(box,INK,d.body,c=>{if(c)d.body=c;else delete d.body;redo()});
   head(box,'Finish');grid(box,FIN.map((n,i)=>{const p=i?[0,200,300,900][i]:0,on=(d.fin||0)===i;return {n,on,sub:price(d,'f'+i,p,on),go:()=>{if(!pay('f'+i,p))return;d.fin=i;redo()}}}));
   if(!k.real)for(const [z,n] of ZONES){head(box,n);if(d.own[z])colours(box,INK,d[z],c=>{d[z]=c;redo()});else grid(box,[{n:'Unlock separate colour',sub:ZP+' coins',go:()=>{if(!pay(z,ZP))return;d[z]='#15181a';redo()}}],'wsl')}}
  if(!k.pv){head(box,'Window tint');grid(box,GN.map((n,i)=>{const p=i>1?200:0,on=(d.glass||0)===i;return {n,on,sub:price(d,'g'+i,p,on),go:()=>{if(!pay('g'+i,p))return;d.glass=i;redo()}}}))}}
 else if(sec==='extras'){if(!k.hv){head(box,'Spoiler');grid(box,SPOIL.map(([n,p],i)=>{const on=(d.sp||0)===i;return {n,on,sub:price(d,'s'+i,p,on),go:()=>{if(!pay('s'+i,p))return;d.sp=i;redo()}}}));if(d.sp){head(box,'Spoiler colour');colours(box,INK,d.spc,c=>{d.spc=c;redo()})}}
  head(box,'Corner lights under the car');grid(box,LN.map((n,i)=>{const on=(d.lamp??3)===i;return {n,on,sub:on?'On':'Free',go:()=>{d.lamp=i;redo()}}}));
  head(box,'Neon under the car');grid(box,NEON.map((c,i)=>({c:c==='rgb'?'conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)':c,n:'Neon '+i,on:(d.neon||0)===i,go:()=>{if(i&&!pay('neon',600))return;d.neon=i;redo()}})),'wsc');if(!d.own.neon)box.append(el('p','note2','Neon kit: 600 coins, every colour included.'))}
 else if(sec==='music'){head(box,'Car stereo');box.append(STEREO.panel(true));box.append(el('p','note2','The three tunes are made for this game. Songs you add stay on this device.'))}
 else{head(box,'Your name on the back of the car');const f=el('input','wsName');f.id='wsName';f.maxLength=14;f.placeholder='Type a name';f.value=d.name||'';f.autocomplete='off';box.append(f);
  grid(box,[{n:'Put it on the car',sub:d.own.name?'Owned':'300 coins',go:()=>{const v=f.value.trim();if(v&&!pay('name',300))return;d.name=v;redo()}},{n:'Remove',off:!d.name,go:()=>{d.name='';redo()}}],'wsl');
  head(box,'Letter colour');colours(box,INK,d.nameC,c=>{d.nameC=c;redo()});box.append(el('p','note2','Drag the car to see it from behind.'))}};
$('wsTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;sec=b.dataset.s;draw()};
$('wsOpen').onclick=()=>tab('shop');
document.querySelector('.sw[data-k=col]').addEventListener('click',e=>{if(e.target.closest('button'))delete gar().body},true);
return {tune,look,nameOf,draw,gar,lampNext,lampSet}})();
window.__ws=WS;
