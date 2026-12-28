/* ---------- Team D1: turning wheels, breakdowns and loose parts for every other car ---------- */
const d1M=new T.Vector3(),mLoose=mat({color:0x1b1e20,roughness:.75});
// two extra meshes per car: the front pair steers and spins, the rear pair spins
const d1Wheels=c=>{for(const o of c.whl||[])o.removeFromParent();c.whk=c.k;c.whl=(c.k.whl||[]).map((w,i)=>{const o=new T.Mesh(w.g,c.k.mat);o.position.set(0,w.y,w.z);o.rotation.order='YXZ';o.userData.r=w.r;o.userData.front=!i;o.castShadow=true;c.g.add(o);return o});for(const o of c.g.children)if(o.material===mBlob)o.renderOrder=1};
const d1Loose=(c,zone)=>{c.loose??={};if(c.loose[zone]||zone!=='front'&&zone!=='rear')return;const k=c.k,s=zone==='front'?1:-1,o=new T.Mesh(box(k.W*.84,.15,.09),mLoose),t=rnd()<.5?1:-1;o.position.set(t*.1,Math.min(.44,k.H*.26),s*(k.L/2-.1));o.rotation.set(s*.25,t*s*.1,t*.2);o.castShadow=true;c.g.add(o);c.loose[zone]=o};
const d1Clean=c=>{for(const o of Object.values(c.loose||{}))o.removeFromParent();c.loose={};c.limp=0;c.wr=null;for(const o of c.whl||[])o.rotation.z=0};
// after a hit: a badly damaged car is a wreck, a damaged one gives up and pulls over
const d1Hit=(q,zone,amt,push,spin)=>{const d=q.dm;if(!d)return;if(d[zone]>=36)d1Loose(q,zone);const t=DMG.total(d),m=Math.max(d.front,d.rear,d.left,d.right);
 if(!q.wreck&&(m>=100||t>=76)){q.wreck=true;q.sig=0;q.vu=push*1.5;q.w=spin;q.yaw=q.g.rotation.y;q.block=false}else if(!q.wreck&&!q.pol&&t>=24&&!q.limp){q.limp=1;q.sig=0}
 if((d.left>=84||d.right>=84||q.wreck&&m>=100)&&q.whl?.[0])q.whl[0].rotation.z=(d.left>d.right?1:-1)*.09};
const limpStep=(c,dt)=>{const s=opt.way?Math.sign(LANE[c.dir>0?0:3]):Math.sign(c.u)||1,tu=s*(EDGE-c.k.W/2-.2),far=Math.abs(tu-c.u),sp=Math.abs(c.v),tv=far>.35?Math.max(5,Math.min(sp,10)):0,n=sp+clamp(tv-sp,-4.500*dt,2*dt);c.v=n<.15&&!tv?0:n*c.dir;c.z+=c.v*dt;c.lu=mix(c.lu,clamp((tu-c.u)*1.200,-2.200,2.200)*Math.min(1,n/4),1-Math.exp(-3*dt));c.u+=c.lu*dt;c.brk=.3;c.tail.material=mT1;
 const b=(clock*2.6%1)<.55;c.bl[0].visible=c.bl[1].visible=b;c.g.position.set(-c.u,0,c.z);c.g.rotation.y=(c.dir<0?Math.PI:0)-Math.atan2(c.lu,Math.max(4,n))*c.dir};
const d1Step=d=>{const dt=Math.max(d,1e-4);gRed.opacity=gBlu.opacity=opt.night?1:.05;if(opt.q>=1&&opt.arrest&&PPL)PPL.hd();
 for(const c of fleet){if(!c.on&&!c.g.visible)continue;if(c.whk!==c.k)d1Wheels(c);
  if(c.pol&&run.caught&&!cut){const t=(clock*2.300+c.idx*.31)%1,a=t<.5,q=(t*12|0)%2===0;if(c.wreck){for(const l of c.gl)l.visible=false;if(c.z<me.s-150){c.on=false;c.g.visible=false;continue}}else if(c.li){c.li[0].material=a&&q?mRed:mRedO;c.li[1].material=!a&&q?mBlu:mBluO;c.gl[0].visible=a&&q;c.gl[1].visible=!a&&q}}
  if(c.dm&&(c.dm.front>=40||c.dm.rear>=40))c.bl[0].visible=c.bl[1].visible=false;
  if(!c.whl.length||!d)continue;const p=c.g.position,far=Math.abs(p.z-cam.position.z)>170,w=c.wr||(c.wr={x:p.x,z:p.z,a:0,st:0,v:0,h:c.g.rotation.y}),h=c.g.rotation.y;
  d1M.set(p.x-w.x,0,p.z-w.z);const f=d1M.x*Math.sin(h)+d1M.z*Math.cos(h),l=d1M.x*Math.cos(h)-d1M.z*Math.sin(h);let dh=h-w.h;dh=Math.atan2(Math.sin(dh),Math.cos(dh));w.x=p.x;w.z=p.z;w.h=h;
  if(Math.abs(f)<9){const v=f/dt;w.v=mix(w.v,v,1-Math.exp(-14*dt));
   // the front wheels point where the car is going, and into the turn
   const st=c.wreck?w.st:Math.abs(f)>.004?clamp(Math.atan2(l,Math.abs(f))*1.6+dh*c.k.L*.6/Math.max(.02,Math.abs(f))*Math.sign(f),-.55,.55):w.st*.98;w.st=mix(w.st,st,1-Math.exp(-7*dt))}
  for(const o of c.whl){o.visible=!far;if(far)continue;const r=o.userData.r,q=w.v/r,lock=c.wreck&&Math.abs(w.v)>1&&!o.userData.front;
   // a camera cannot follow a wheel at speed: keep the turn per frame below the point where it seems to stand still
   if(!lock)o.rotation.x+=24*Math.tanh(q/24)*dt;if(o.userData.front)o.rotation.y=w.st;o.castShadow=c.sh!==false}
  if((c.wreck||c.limp)&&c.dm&&c.dm.front<55&&Math.abs(c.z-me.s)<120&&Math.random()<dt*(c.wreck?12:6)){const g=c.g.localToWorld(d1M.set((Math.random()-.5)*.7,.95,c.k.L/2-.7)),k=.7+Math.random()*.15;puff.add(g.x,g.y,g.z,(Math.random()-.5)*.6,1+Math.random()*.6,(c.v||0)*.5,.5+Math.random()*.25,1.9,[k,k,k],.26)}
 }};
