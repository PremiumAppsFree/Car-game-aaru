s=open('jungle.js').read()
def r(a,b,c=1):
    global s; assert s.count(a)==c,(a[:100],s.count(a)); s=s.replace(a,b)
# ---------- traffic of the open world: a real body once it has been touched
r("L.push({m,on:false,","L.push({m,k:m.k,name:m.k.n,i:900+i,dm:null,vx:0,vz:0,w:0,free:0,wreck:false,dead:false,on:false,")
r(" const step=dt=>{if(!L.length)return;const X=me.x+O.x,Z=me.z+O.z;",r''' const MS=c=>clamp((c.k.mass||1)*1.15,.9,2.4),pilotDown=c=>{c.dead=true;c.wreck=true;GLS.slump(c.m.g,false,false);c.hk=0;const t9=c.t;c.t=0;SFX.honk(c,5+rnd()*5);c.t=t9;run.kills=(run.kills||0)+1;say('Driver killed',2.4)};
 const renew=c=>{if(c.dm)DMG.fix(c);c.dm=null;c.wreck=c.dead=false;c.free=0;c.vx=c.vz=c.w=0;c.tc=0;c.smk=0;if(c.hn){c.hn.stop();c.hn=null}};
 /* back to the road: the nearest place on its own road */const rejoin=c=>{const P=c.e.P,l=c.e.L;let b=1e9,bs=c.s;for(let i=1;i<l.length;i++){const x0=P[i*2-2],z0=P[i*2-1],dx=P[i*2]-x0,dz=P[i*2+1]-z0,t=clamp(((c.x-x0)*dx+(c.z-z0)*dz)/(dx*dx+dz*dz||1),0,1),d=Math.hypot(c.x-x0-dx*t,c.z-z0-dz*t);if(d<b){b=d;bs=l[i-1]+(l[i]-l[i-1])*t}}c.s=bs;c.v=0;c.stop=1.2;c.free=0;c.back=1.6};
 const loose=(c,dt)=>{const s=Math.sin(c.h),k=Math.cos(c.h),v=Math.hypot(c.vx,c.vz);c.psh=Math.max(0,(c.psh||0)-dt);const fr=(c.psh>0?1.5:c.wreck?6.5:7.5)*dt;let f=c.vx*s+c.vz*k,l=c.vx*k-c.vz*s;f-=clamp(f,-fr,fr);l-=clamp(l,-9*dt,9*dt)*(c.psh>0?.55:1);c.vx=f*s+l*k;c.vz=f*k-l*s;c.w*=Math.exp(-(c.psh>0?1.2:2.2)*dt);if(v<.4&&!(c.psh>0))c.w*=.86;c.x+=c.vx*dt;c.z+=c.vz*dt;c.h=wrapA(c.h+c.w*dt);
  /* trees, rocks and walls stop it, the ground carries it */const gx=Math.floor(c.x/CS),gz=Math.floor(c.z/CS);if(v>.3)for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const q9=getCell(gx+a,gz+b);if(q9)for(const t of q9){if(!t.up&&!t.rock||t.bx)continue;for(const lz of [1.4,0,-1.4]){const dx=c.x+s*lz-t.x,dz=c.z+k*lz-t.z,d=Math.hypot(dx,dz),m=.86+t.r*.85;if(d>=m||d<1e-4)continue;const nx=dx/d,nz=dz/d,p=-(c.vx*nx+c.vz*nz);c.x+=nx*(m-d);c.z+=nz*(m-d);if(p>0){c.vx+=nx*p*1.15;c.vz+=nz*p*1.15;c.w+=(lz>0?1:-1)*(nx*k-nz*s)*p*.12;if(p>4)hurt9(c,nx,nz,p*.8,{x:c.vx,z:c.vz},false)}}}}
  c.v=f;if(!c.wreck&&v<.5&&!(c.psh>0)){c.free-=dt;if(c.free<=0)rejoin(c)}else if(!c.wreck)c.free=1.6};
 /* damage where it was hit: nx,nz is the way the blow pushes this car */
 const hurt9=(c,nx,nz,p,v,mine)=>{const s=Math.sin(c.h),k=Math.cos(c.h),lf=nx*s+nz*k,sd=nx*k-nz*s,side=Math.abs(lf)<.72,zone=side?(sd>0?'right':'left'):lf>0?'rear':'front',amt=Math.min(95,Math.max(0,p-1.6)*(side?3.4:2.9));if(amt<1.5)return 0;c.free=1.6;const vv=[c.vx,c.vz];DMG.hitCar(c,zone,amt,(rnd()-.5)*(side?1.6:1));const t=DMG.total(c.dm),d=c.dm[zone];if(!c.wreck&&(amt>27||t>=70||d>=100)){c.wreck=true}if(mine&&!c.dead&&(amt>=(side?38:48)||d>=100&&amt>18))pilotDown(c);return amt};
 const step=dt=>{if(!L.length)return;const X=me.x+O.x,Z=me.z+O.z;''')
r("Object.assign(c,{on:true,e,s:","renew(c);Object.assign(c,{on:true,e,s:")
r("  const fx=Math.sin(c.h),fz=Math.cos(c.h),len=c.e.L","  const LS=c.wreck||c.free>0;if(LS)loose(c,dt);const fx=Math.sin(c.h),fz=Math.cos(c.h),len=c.e.L")
r("let tv=c.e.st?10:19;","if(!LS){let tv=c.e.st?10:19;")
r("   const [x,z,h]=place(c),k=1-Math.exp(-6*dt);","   c.back=Math.max(0,(c.back||0)-dt);const [x,z,h]=place(c),k=1-Math.exp(-(c.back>0?1.6:6)*dt);")
r("c.h=wrapA(c.h+wrapA(h-c.h)*k);const D=Math.hypot(c.x-X,c.z-Z);if(D>520){","c.h=wrapA(c.h+wrapA(h-c.h)*k)}\n   if(c.dm&&c.dm.front>=40){const y9=c.m.g.position;DMG.smoke(c,{x:y9.x+fx*1.5,y:y9.y+.95,z:y9.z+fz*1.5},{x:c.vx,z:c.vz},dt)}const D=Math.hypot(c.x-X,c.z-Z);if(D>(c.wreck?300:520)){renew(c);")
i=s.index(" const touch=(c,s,k)=>{const X=c.x+O.x");j=s.index(" return {init,step,touch,list:()=>L",i)
s=s[:i]+r''' const touch=(c,s,k)=>{const X=c.x+O.x,Z=c.z+O.z;for(const o of L){if(!o.on||Math.hypot(o.x-X,o.z-Z)>7||Math.abs(o.m.g.position.y-c.y)>2)continue;const fx=Math.sin(o.h),fz=Math.cos(o.h),free=o.wreck||o.free>0;if(!free){o.vx=fx*o.v;o.vz=fz*o.v}
   for(const lz of [1.4,0,-1.4]){const px=X+s*lz,pz=Z+k*lz,dx=px-o.x,dz=pz-o.z,a=clamp(dx*fx+dz*fz,-1.5,1.5),nx=dx-fx*a,nz=dz-fz*a,d=Math.hypot(nx,nz);if(d>=1.78||d<1e-3)continue;const ux=nx/d,uz=nz/d,p=-((c.vx-o.vx)*ux+(c.vz-o.vz)*uz),mc=1.3*(c.k?.mass||1),mo=MS(o),ov=1.78-d,sh=mc/(mc+mo);
    c.x+=ux*ov*(1-sh)*.6;c.z+=uz*ov*(1-sh)*.6;o.x-=ux*ov*(sh+(1-sh)*.4);o.z-=uz*ov*(sh+(1-sh)*.4);
    if(p>0){const j=p*(p>3?1.12:1)*mc*mo/(mc+mo);const hard=p>3.2;c.vx+=ux*j/mc*(hard?.8:1);c.vz+=uz*j/mc*(hard?.8:1);o.vx-=ux*j/mo;o.vz-=uz*j/mo;/* a push off centre turns the car */o.w=clamp(o.w+((fz*ux-fx*uz)*a)*-j/mo*.16,-2.6,2.6);
     if(hard&&!(o.cd>clock)){o.cd=clock+.3;const v0={x:o.vx,z:o.vz};hurt9(o,-ux,-uz,p,v0,true);if(c.hitT<=0){const lf=ux*s+uz*k;DMG.hitCar(c,Math.abs(lf)>.6?(lf<0?'front':'rear'):(ux*k-uz*s>0?'right':'left'),Math.min(34,(p-3)*1.25),0)}bump(c,p*.8,(c.x+o.x-O.x)/2,(c.z+o.z-O.z)/2);hit=Math.max(hit,Math.min(1,p/16));if(p>9)thud(Math.min(1,p/18))}}
    o.psh=.25;o.free=Math.max(o.free,1.6);if(Math.hypot(c.vx,c.vz)>3&&rnd()<.12)puff.add((c.x+o.x-O.x)/2,c.y+.4,(c.z+o.z-O.z)/2,c.vx*.6+rnd()*2-1,.6+rnd()*2,c.vz*.6+rnd()*2-1,.03,.3+rnd()*.25,[1,.75,.35],1,9)}}};
'''+s[j:]
r("reset:()=>{for(const c of L){c.on=false;","reset:()=>{for(const c of L){renew(c);c.on=false;")
r(" return {init,step,touch,list:()=>L,"," const hear=()=>{const a=Math.sin(me.h),b=Math.cos(me.h),o=[];for(const c of L){if(!c.on&&!c.hn)continue;const x=c.x-me.x-O.x,z=c.z-me.z-O.z,d=Math.hypot(x,z)||1;if(d>130&&!c.hn)continue;const fr=c.wreck||c.free>0,vx=fr?c.vx:Math.sin(c.h)*c.v,vz=fr?c.vz:Math.cos(c.h)*c.v;o.push({src:c,t:0,dx:-x*b+z*a,dz:x*a+z*b,sp:c.dead?0:Math.hypot(vx,vz),rv:((vx-me.vx)*x+(vz-me.vz)*z)/d})}return o};\n return {hear,init,step,touch,list:()=>L,")
open('jungle.js','w').write(s)
