/* ---------- Team D3: drifting, the handbrake turn and turning round on the highway ----------
   The highway code always drives "forwards" along s. While the car slides it gets a real heading (p, to the
   right of the road direction) and a velocity in two directions (me.v along the road, me.lv across it).
   When the nose has swung past sideways the whole frame is turned by half a circle: road, scenery, traffic,
   police, smoke and camera together, so nothing moves on the screen and everything else keeps working. */
const D3=(()=>{
 let sg=1,C=0,cy=0;const st={flips:0,get sg(){return sg},get cy(){return cy}};
 const sm=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)},spd=()=>Math.hypot(me.v,me.lv),geoS=()=>C+sg*me.s;
 const sync=()=>{geo.value.set(sg,C);WG.rotation.y=sg>0?0:Math.PI;WG.position.z=-sg*C};
 const reset=()=>{sg=1;C=0;cy=0;st.flips=0;me.dr=null;me.hx=0;sync()};
 const wrong=()=>sg<0&&!opt.way;
 // place road strips, scenery and sea so that there is always road where the camera looks
 const world=()=>{const g=geoS(),mid=me.dr&&Math.abs(me.dr.p)>.8||Math.abs(cy)>.8,z=mid?Math.floor((g-500)/60)*60:sg>0?Math.floor(g/60)*60:Math.ceil((g-1000)/60)*60;for(const o of strips)o.position.z=z;
  chunks.forEach((c,i)=>{const b=(i-1)*CH,p=CH*3;c.position.z=mid?b+Math.round((g-CH/2-b)/p)*p:sg>0?b+Math.ceil((g-110-CH-b)/p)*p:b+Math.floor((g+110-b)/p)*p});sea.position.set(-840,-3.5,g+(mid?0:900*sg))};
 const start=()=>{me.dr={p:Math.atan2(me.lv,Math.max(10,me.v)),r:0,pts:0,t:0,turn:0,off:0};me.hx=0};
 const bank=d=>{const n=Math.round(d.pts/10)*10;if(n>=80){const m=d.t>4?3:d.t>2?2:1;run.score+=n*m;run.coins+=n*m/60;run.drift=(run.drift||0)+n*m;run.bestDrift=Math.max(run.bestDrift||0,n*m);say('Drift  +'+n*m,1.3)}};
 const flip=()=>{const c=me,d=c.dr,z0=c.s,g=geoS();sg=-sg;C=g-sg*z0;const k=Math.sign(d.p)||1;d.p-=k*Math.PI;c.u=-c.u;c.v=-c.v;c.lv=-c.lv;c.la=0;cy=cy+k*Math.PI;cam0=-cam0;slide0=0;cur=want=0;nextB=c.s+350;st.flips++;
  for(const q of fleet){if(!q.on)continue;q.z=2*z0-q.z;q.u=-q.u;q.v=-(q.v||0);q.lu=-(q.lu||0);q.rel=q.z-z0;if(q.vu)q.vu=-q.vu;if(q.yaw!=null)q.yaw+=Math.PI;
   if(q.pol){if(!q.block||ch&&ch.car===q){if(!q.wreck){q.ut={k:0,side:q.u>c.u?1:-1};q.yaw=0}}}
   else{q.v0=-(q.v0||0);q.dir=-q.dir;q.lane=3-q.lane;q.to=3-q.to;q.sig=-q.sig;q.done=q.rel<-1}
   q.g.position.set(-q.u,0,q.z);q.g.rotation.y+=Math.PI}
  if(ch){ch.k=-ch.k;if(ch.wait0)ch.car.ut=null;if(ch.film){ch.film=ch.officer=false;gun.visible=false;if(PPL){const {cop}=people();cop.g.visible=false;legs(cop,1)}}}
  puff.flip(z0);skid.flip(z0);sync();say(wrong()?'Wrong way!':'Turned round',1.6)};
 // a police car that you have just turned away from brakes, turns round and comes after you
 const uturn=(c,dt)=>{const o=c.ut;if(c.v<0){c.v=Math.min(0,c.v+9*dt);c.z+=c.v*dt;if(Math.abs(c.z-me.s)<16&&Math.abs(c.u-me.u)<2.6)c.u+=o.side*3.2*dt}if(c.v>-5)o.k=Math.min(1,o.k+dt/1.9);
  c.u=clamp(c.u+(o.k>0&&o.k<1?-Math.sign(c.u||1)*1.6*dt:0),-EDGE+1.4,EDGE-1.4);c.brk=.3;c.lu=0;c.g.position.set(-c.u,0,c.z);c.g.rotation.y=Math.PI*(1-sm(0,1,o.k))*o.side;if(o.k>=1&&c.v>-.1){c.ut=null;c.v=2;c.ram=2.5;c.g.rotation.y=0}};
 const half=c=>{const p=c.dr.p;return [Math.abs(Math.cos(p))*.92+Math.abs(Math.sin(p))*2.15,Math.abs(Math.cos(p))*2.2+Math.abs(Math.sin(p))*.92]};
 // one physics step while sliding; c.v and c.lv stay the velocity along and across the road
 const step=(dt,b,g)=>{const c=me,d=c.dr,k=c.k,hb=!!inp.h,s=c.steer,cs=Math.cos(d.p),sn=Math.sin(d.p),v=spd(),vl=c.v*cs+c.lv*sn,vr=-c.v*sn+c.lv*cs,be=v>.6?Math.atan2(vr,vl):0,gr=(opt.loc==='snow'?.55:opt.wet?.8:1)*k.mu,slow=1-sm(17,25,v),free=Math.abs(s)<.12;
  d.t+=dt;
  // yaw: the steering turns the nose, the tyres pull it back towards the way the car is moving
  let R,K,q=7;const xs=1+.3*(inp.x||0);if(hb){R=s*xs*mix(1.55,3.1,slow);K=mix(13.5,.6,slow)}else{const m=sm(3,9,v);R=mix(s*clamp(vl*.35,-1,1.5)+s*.25,s*1.15,m);K=11*m}
  let tq=(R-d.r)*q+K*Math.sin(be);if(free&&!hb){const w=Math.max(.35,Math.min(1,v/5));tq+=(-clamp((d.p+clamp(c.u*.02,-.08,.08))*2.4,-2.3,2.3)*w-d.r)*5}
  d.r=clamp(d.r+tq*dt,-3.4,3.4);d.p+=d.r*dt;d.turn+=d.r*dt;
  // tyres: weak sideways when the rear is locked, engine or brakes along the car
  const mL=(hb?.5:.78)*G*gr,aR=-Math.sign(vr)*Math.min(mL*Math.tanh(Math.abs(vr)/1.4),Math.abs(vr)/dt);let aL=0;
  if(hb)aL=-Math.sign(vl)*Math.min(.3*G*gr,Math.abs(vl)/dt);else if(b)aL=-Math.sign(vl)*Math.min(.8*G*gr,Math.abs(vl)/dt);else if(g||c.boost)aL=Math.min(.68*G*gr,pull(c,v,1.35*k.mu))*(free&&vl>1&&Math.abs(d.p)>.45&&v<14?.35:1)+(vl<0?3:0)+(c.boost?NOS:0);aL-=Math.sign(vl)*Math.min(dragOf(c,vl)+.2,Math.abs(vl)/dt);
  const wide=v>18?.55:1;c.v=clamp(c.v+(aL*cs-aR*sn)*dt,-95,95);c.lv+=(aL*sn+aR*cs)*dt*wide;if(free&&!hb)c.lv*=Math.exp(-1.3*dt);
  c.u+=(c.lv-cur*c.v*c.v*.2*Math.max(0,cs))*dt;c.ay=-aR;c.ax=mix(c.ax,aL,.12);c.brk=!!b||hb;
  c.slip=Math.min(6.5,Math.abs(Math.sin(be))*Math.min(v,22)*.5+(hb&&v>4?2.4:0));const ang=Math.abs(Math.atan2(vr,Math.abs(vl)));c.drift=ang>.17&&v>6;
  if(c.drift){d.pts+=ang*57*v*.1*dt;d.off=0;c.nos=Math.min(1,c.nos+.12*dt);if(Math.abs(c.u)>EDGE-1.4)d.pts*=1-dt}else d.off+=dt;
  if(Math.abs(d.turn)>Math.PI*2){d.turn=0;run.score+=500;run.coins+=8;say('Full spin  +500',1.2)}
  if(Math.abs(d.p)>Math.PI/2+.45)flip();
  if(!hb&&vlOk(c)&&Math.abs(d.p)<.1&&Math.abs(be)<.1&&Math.abs(d.r)<.35||!hb&&v<.7&&Math.abs(d.p)<.14){const h=Math.atan2(c.lv,Math.max(10,c.v));c.hx=d.p-h;bank(d);c.dr=null;c.drift=false}};
 const vlOk=c=>c.v*Math.cos(c.dr.p)+c.lv*Math.sin(c.dr.p)>-.5;
 // tyre marks and smoke from the rear wheels, wherever they point
 let em=0;const marks2=dt=>{const c=me,h=c.h,s=Math.sin(h),k=Math.cos(h),ra=c.k.AX?.[0]??-1.35,v=spd(),on2=c.dr&&c.slip>1&&!run.dead,sw=c.slip/6.5;
  const lk=!on2&&c.brk&&c.v>14&&tyre>.5;if(on2||lk){const a=clamp((on2?sw:.5)*.6,0,.55)*(opt.wet?.3:1)*(opt.loc==='snow'?.35:1);for(const [i,w] of [[0,.8],[1,-.8]])skid.put(i,-c.u+s*ra+k*w,.035,c.s+k*ra-s*w,h,a)}else skid.lift();
  if(!on2)return;em+=dt*(opt.q?46:24)*sw*Math.min(1,v/8);const sn2=opt.loc==='snow';while(em>1){em--;const w=rnd()<.5?.8:-.8,a=c.lv,b2=c.v;puff.add(-c.u+s*ra+k*w+rnd()*.3-.15,.22,c.s+k*ra-s*w+rnd()*.3-.15,-a*.25+rnd()-.5,.5+rnd()*.5,b2*.25+rnd()-.5,.75+rnd()*.4,1.5+rnd()*.9,sn2?[.95,.96,.98]:[.87,.87,.87],(opt.wet?.12:.34)*Math.min(1,sw*1.3))}};
 // the camera follows between the way the car moves and the way it points, and swings right round in a turn
 const O=new T.Vector3();const camera=dt=>{let t=0;if(me.dr){const a=Math.abs(me.h);t=me.h*(.5+.5*sm(1,2.1,a))}cy+=(t-cy)*(1-Math.exp(-(me.dr?5:3.5)*dt));if(Math.abs(cy)<.0005&&!t)cy=0;if(!cy)return;const s=Math.sin(cy),k=Math.cos(cy);for(const p of [cam.position,V2]){O.set(p.x+me.u,0,p.z-me.s);p.x=-me.u+O.x*k+O.z*s;p.z=me.s-O.x*s+O.z*k}cam.position.x=clamp(cam.position.x,-EDGE-3.5,EDGE+3.5)};
 // the road's curve is drawn by depth, so it fades out while the camera looks sideways
 const bendK=()=>clamp(1-Math.abs(cy)*1.6,0,1);
 return {st,reset,world,start,step,flip,uturn,half,marks2,camera,bendK,wrong,spd,sun:v=>sg>0?v:O.set(-v.x,v.y,-v.z),rot:()=>sg>0?0:Math.PI,toW:(x,z)=>[sg*x,sg*(z-C)]}})();
