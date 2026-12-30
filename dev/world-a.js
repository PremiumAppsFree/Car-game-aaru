/* ---------- the Earth: real countries, cities, rivers and a road net; 1 degree of the map is 1 km of the game ---------- */
const O={x:0,z:0},mod=(a,n)=>((a%n)+n)%n;let WD=null;
const loadWorld=()=>{if(WD)return Promise.resolve(WD);const w=window.WORLD;const im=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);ok([c,i.width,i.height,g])};i.onerror=no;i.src=u});
 return Promise.all([im(w.map),im(w.bio)]).then(([m,b])=>{const [mc,W2,H2,mg]=m,id=new Uint8Array(W2*H2),ld=new Uint8Array(W2*H2);for(let y=0;y<H2;y+=64){const h=Math.min(64,H2-y),d=mg.getImageData(0,y,W2,h).data;for(let i=0;i<W2*h;i++){id[y*W2+i]=d[i*4];ld[y*W2+i]=d[i*4+1]}}
  const [,bw,bh,bg]=b,bd=bg.getImageData(0,0,bw,bh).data,bio=new Uint8Array(bw*bh*3);for(let i=0;i<bw*bh;i++){bio[i*3]=bd[i*4];bio[i*3+1]=bd[i*4+1];bio[i*3+2]=bd[i*4+2]}
  const city=w.city.map((c,i)=>({i,n:c[0],x:c[1]*10,z:-c[2]*10,c:c[3],cap:c[4],pop:c[5]})),cg=new Map(),put=(M,k,v)=>{const l=M.get(k);l?l.push(v):M.set(k,[v])};
  for(const c of city)put(cg,Math.floor(c.x/1000)*1e4+Math.floor(c.z/1000),c);
  /* roads: curved from the end of one main street to the end of another */
  const E=[],node=new Map(),sg=new Map();const SX=[];const addE=(e)=>{e.i=E.length;E.push(e);let L=0;e.L=[0];for(let i=2;i<e.P.length;i+=2){const x0=e.P[i-2],z0=e.P[i-1],x1=e.P[i],z1=e.P[i+1];L+=Math.hypot(x1-x0,z1-z0);e.L.push(L);const s=[x0,z0,x1,z1,e.i,i/2-1],T0=600;for(let a=Math.floor((Math.min(x0,x1)-20)/T0);a<=Math.floor((Math.max(x0,x1)+20)/T0);a++)for(let b2=Math.floor((Math.min(z0,z1)-20)/T0);b2<=Math.floor((Math.max(z0,z1)+20)/T0);b2++)put(sg,a*1e4+b2,s)}put(node,e.na,[e,1]);put(node,e.nb,[e,-1])};
  for(const c of city)addE({st:1,a:c,b:c,na:c.i*2,nb:c.i*2+1,P:[c.x,c.z-310,c.x,c.z,c.x,c.z+310]});
  for(let i=0;i<w.road.length;i+=2){const a=city[w.road[i]],b2=city[w.road[i+1]],s=b2.z>=a.z?1:-1,A=[a.x,a.z+s*310],B=[b2.x,b2.z-s*310],d=Math.hypot(B[0]-A[0],B[1]-A[1]),k=Math.min(d*.42,900),flip=(B[1]-A[1])*s<260,A1=[A[0],A[1]+s*130],B1=[B[0],B[1]-s*130],P=[A[0],A[1]],n=Math.max(8,Math.round(d/45));
   for(let j=0;j<=n;j++){const t=j/n,u=1-t,q=[A1[0],A1[1],A1[0],A1[1]+s*k,B1[0],B1[1]-s*k,B1[0],B1[1]],f=o=>u*u*u*q[o]+3*u*u*t*q[o+2]+3*u*t*t*q[o+4]+t*t*t*q[o+6],w0=Math.sin(t*Math.PI)**2*Math.min(90,d*.03)*Math.sin(t*d/420+i);const dx=(B[0]-A[0])/d,dz=(B[1]-A[1])/d;P.push(f(0)-dz*w0,f(1)+dx*w0)}
   P.push(B[0],B[1]);addE({a,b:b2,na:a.i*2+(s>0?1:0),nb:b2.i*2+(s>0?0:1),P})}
  const vg=new Map();for(const [nm,rk,o] of w.river){let x=o[0]*10,z=-o[1]*10;const hw=rk<=2?21:rk<=4?16:rk<=6?12:9;for(let i=2;i<o.length;i+=2){const x1=x+o[i]*10,z1=z-o[i+1]*10,s=[x,z,x1,z1,hw,nm],T0=600;for(let a=Math.floor((Math.min(x,x1)-60)/T0);a<=Math.floor((Math.max(x,x1)+60)/T0);a++)for(let b2=Math.floor((Math.min(z,z1)-60)/T0);b2<=Math.floor((Math.max(z,z1)+60)/T0);b2++){if((x1-x)**2+(z1-z)**2>4e6){const cx=(a+.5)*T0,cz=(b2+.5)*T0;if(segD(cx,cz,s)>700)continue}put(vg,a*1e4+b2,s)}x=x1;z=z1}}
  return WD={w,id,ld,W:W2,H:H2,bio,bw,bh,city,cg,E,node,sg,vg,names:w.names,img:mc,vis:new Set(opt.wc||[])}})};
const segD=(x,z,s)=>{const dx=s[2]-s[0],dz=s[3]-s[1],t=clamp(((x-s[0])*dx+(z-s[1])*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(x-s[0]-dx*t,z-s[1]-dz*t)};
const cityNear=(X,Z,r)=>{const o=[],n=Math.ceil(r/1000);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const l=WD.cg.get((Math.floor(X/1000)+a)*1e4+Math.floor(Z/1000)+b);if(l)for(const c of l)if(Math.hypot(c.x-X,c.z-Z)<r)o.push(c)}return o};
/* bilinear reads of the world pictures */
const landAt=(X,Z)=>{const S8=8,u=(X/1000+180)*S8-.5,v=(84+Z/1000)*S8-.5,i=Math.floor(u),j=clamp(Math.floor(v),0,WD.H-2),f=u-i,g=clamp(v-j,0,1),a=mod(i,WD.W),b=mod(i+1,WD.W),d=WD.ld,k=j*WD.W,l=k+WD.W;return ((d[k+a]*(1-f)+d[k+b]*f)*(1-g)+(d[l+a]*(1-f)+d[l+b]*f)*g)/248};
const BO=[0,0,0];const bioAt=(X,Z)=>{const u=(X/1000+180)*2-.5,v=(84+Z/1000)*2-.5,i=Math.floor(u),j=clamp(Math.floor(v),0,WD.bh-2),f=u-i,g=clamp(v-j,0,1),a=mod(i,WD.bw),b=mod(i+1,WD.bw),d=WD.bio,k=j*WD.bw,l=k+WD.bw;for(let c=0;c<3;c++)BO[c]=((d[(k+a)*3+c]*(1-f)+d[(k+b)*3+c]*f)*(1-g)+(d[(l+a)*3+c]*(1-f)+d[(l+b)*3+c]*f)*g)/252;return BO};
const cidAt=(X,Z)=>{const x=X+(vn(X/110,Z/110)-.5)*130,z=Z+(vn(X/110+40,Z/110)-.5)*130,i=mod(Math.floor((x/1000+180)*8),WD.W),j=clamp(Math.floor((84+z/1000)*8),0,WD.H-1);return WD.id[j*WD.W+i]};
/* everything that can touch one 120 m square of land */
const CT=new Map();const ctx=(I,J)=>{const k=I*1e5+J;let c=CT.get(k);if(c)return c;if(CT.size>900){let n=300;for(const q0 of CT.keys()){CT.delete(q0);if(!--n)break}}
 const X=(I+.5)*120,Z=(J+.5)*120,R=[],V=[],seen=new Set();for(let a=Math.floor((X-540)/600);a<=Math.floor((X+540)/600);a++)for(let b=Math.floor((Z-540)/600);b<=Math.floor((Z+540)/600);b++){for(const s of WD.sg.get(a*1e4+b)||[])if(!seen.has(s)){seen.add(s);if(segD(X,Z,s)<540)R.push(s)}for(const s of WD.vg.get(a*1e4+b)||[])if(!seen.has(s)){seen.add(s);if(segD(X,Z,s)<260)V.push(s)}}
 c={R,V,C:cityNear(X,Z,1150)};for(const o of c.C)o.cl??=Math.max(1.3,1.1+vn(o.x/260,o.z/260)*4.5);CT.set(k,c);return c};
const cityD=(X,Z,c)=>Math.max(Math.abs(X-c.x)-136,Z>c.z?Z-c.z-424:c.z-Z-320);
const roadD=(X,Z,R)=>{let m=1e9,e=null;for(const s of R){const d=segD(X,Z,s);if(d<m){m=d;e=s}}roadD.s=e;return m};
const rwid=(Z,c)=>c?mix(8.9,5.6,sm(330,450,Math.abs(Z-c.z))):5.6;
const rivG=(X,Z,V)=>{if(!V.length)return 1e9;const x=X+(vn(X/170,Z/170)-.5)*120+(vn(X/47,Z/47)-.5)*22,z=Z+(vn(X/170+31,Z/170)-.5)*120+(vn(X/47+9,Z/47)-.5)*22,lk=1+2.3*sm(.7,.9,vn(X/330+5,Z/330));let m=1e9;for(const s of V){const d=segD(x,z,s)-s[4]*lk;if(d<m)m=d}return m};
const TG=460,twob=(k,v,a)=>(vn(v/210+k*7.31+a,k*3.17+a)-.5)*250;
const trailG=(X,Z)=>{let m=99;for(let a=-1;a<=1;a++){const k=Math.round(X/TG)+a,l=Math.round(Z/TG)+a;m=Math.min(m,Math.abs(X-k*TG-twob(k,Z,0)),Math.abs(Z-l*TG-twob(l,X,50)))}return 1-sm(2.6,5.2,m)};
/* hills stand on a loose net of points, higher where the real world has mountains */
const HT=430,hillAt=(a,b)=>{const h1=hsh(a*1.7+3,b*2.3),h2=hsh(a*3.1,b*1.3+9),x=(a+.2+.6*hsh(a,b))*HT,z=(b+.2+.6*hsh(b+5,a))*HT,B=bioAt(x,z),r=170+150*h1,k=.3+.9*B[1]+(B[0]>.5?-.12:0);return {x,z,r,h:h2<.2?0:(.3+.7*h2)*.23*r*k,k:a+','+b}};
const HC=new Map();const hills=(a,b)=>{const k=a*1e5+b;let h=HC.get(k);if(!h){if(HC.size>4000)HC.clear();HC.set(k,h=hillAt(a,b))}return h};
const lowG=(X,Z)=>1.1+vn(X/260,Z/260)*4.5;
const relief=(X,Z,mk,mM,B)=>{let top=0,sum=0;const a=Math.floor(X/HT),b=Math.floor(Z/HT);if(mk>0)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const h=hills(a+i,b+j);if(!h.h)continue;const dx=X-h.x,dz=Z-h.z,d0=dx*dx+dz*dz;if(d0>h.r*h.r*1.6)continue;const an=Math.atan2(dx,dz),d=Math.sqrt(d0)*(1+(vn(Math.cos(an)*2.2+h.x*.13,Math.sin(an)*2.2+h.z*.13)-.5)*.36);if(d<h.r){const v=h.h*.5*(1+Math.cos(Math.PI*d/h.r));sum+=v;top=Math.max(top,v)}}
 let y=(top+(sum-top)*.2)*mk;if(B[1]>.12&&mM>0){const n=vn(X/620+3,Z/620),n2=vn(X/240,Z/240+7);y+=mM*B[1]*(sm(.25,.95,n)*150+n2*26)}
 if(B[0]>.3&&mk>0)y+=mk*sm(.3,.8,B[0])*((1-Math.abs(2*vn(X/84+Z/300,Z/150)-1))*6.5+(1-Math.abs(2*vn(X/31+Z/90,Z/60)-1))*1.6);return y};
const shp=(X,Z,c)=>{let dc=1e9,C0=null;for(const o of c.C){const d=cityD(X,Z,o);if(d<dc){dc=d;C0=o}}if(dc<=0)return C0.cl;const rd=c.R.length?roadD(X,Z,c.R):1e9,B=bioAt(X,Z),d1=B[0],lf=landAt(X,Z)+(vn(X/90,Z/90)-.5)*.14,lo=lowG(X,Z),mk=Math.min(sm(15,150,rd),sm(12,240,dc));
 let y=lo+relief(X,Z,mk,Math.min(sm(22,430,rd),sm(30,560,dc)),B)+((vn(X/38,Z/38)-.5)*1.6+(vn(X/13,Z/13)-.5)*.4)*sm(9,24,rd)*sm(2,30,dc)+(vn(X/60+7,Z/60+2)-.5)*5*mk*(1-d1);
 y=Math.max(y,.35);if(lf<.66)y=mix(-6.5,Math.min(y,mix(.5,y,sm(.52,.66,lf))),sm(.36,.54,lf));
 const rv=rivG(X,Z,c.V);if(rv<62&&y>-2){y=Math.min(y,mix(.25+vn(X/9,Z/9)*.5,y,sm(10,62,rv)));if(rv<13){const ford=rv>-14&&rd>40?trailG(X,Z):0,bed=mix(-1.75,-2.7,sm(-8,-34,rv))+(vn(X/7,Z/7)-.5)*.35;y=mix(mix(bed,-.82,ford),y,sm(4.5+vn(X/16,Z/16)*3,12.5,rv))}}
 if(rd<40){const w=rwid(Z,C0&&dc<200?C0:null),rl=mix(C0?C0.cl:lo,Math.max(lo,1.1),sm(0,150,dc));y=mix(rl,y,sm(w+1.4,w+(y<rl?8:15),rd))}
 return dc<70?mix(C0.cl,y,sm(0,70,dc)):y};
const worldY=(X,Z)=>shp(X,Z,ctx(Math.floor(X/120),Math.floor(Z/120)));

/* ---------- the land round the car: 10 x 10 squares that are made anew in front as they fall behind ---------- */
const CN=10,CW=120,GN=300,NT=150;let slots=[],PAV=null,TRK=null,spD=null,splat=null,bioT=null,bioD=null,hTx=null,mmP=null,gmat=null;const SM=()=>q?60:40;
const slotOf=(I,J)=>slots[mod(J,CN)*CN+mod(I,CN)];
const height=(x,z)=>{const X=x+O.x,Z=z+O.z,gx=X/CEL,gz=Z/CEL,i=Math.floor(gx),j=Math.floor(gz),sl=slots.length&&slotOf(Math.floor(i/30),Math.floor(j/30));if(!sl)return 0;if(!sl.ok||sl.I!==Math.floor(i/30)||sl.J!==Math.floor(j/30))return worldY(X,Z);const fx=gx-i,fz=gz-j,a0=mod(i,GN),b0=mod(j,GN),a1=(a0+1)%GN,b1=(b0+1)%GN,a=H[b0*GN+a0],b=H[b0*GN+a1],c=H[b1*GN+a0],d=H[b1*GN+a1];return fx+fz<=1?a+(b-a)*fx+(c-a)*fz:d+(c-d)*(1-fx)+(b-d)*(1-fz)};
const slopeAt=(x,z)=>Math.hypot(height(x+3,z)-height(x-3,z),height(x,z+3)-height(x,z-3))/6;
const spI=(x,z)=>{const n=SM()*CN;return mod(Math.floor((z+O.z)/1200*n),n)*n+mod(Math.floor((x+O.x)/1200*n),n)};
const trailAt=(x,z)=>TRK[spI(x,z)]/255,pavedAt=(x,z)=>PAV[spI(x,z)]>0;
const densG=(X,Z)=>sm(.16,.5,vn(X/62+3,Z/62+8));
