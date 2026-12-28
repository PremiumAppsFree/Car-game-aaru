# Team W: better bodies for four everyday cars, and properly built wheels
r("""KIT.forEach((k,i)=>{if(!k.pv)return;pvKit(k);gearing(k);PLY[i]=k.kitD.X.ply||[[.5,.28],[.72,.35]];BGY[i]=k.kitD.X.bgy||[.95,.7]});""",
"""KIT.forEach((k,i)=>{if(!k.pv)return;pvKit(k);gearing(k);PLY[i]=k.kitD.X.ply||[[.5,.28],[.72,.35]];BGY[i]=k.kitD.X.bgy||[.95,.7]});
// the SUV, sedan, hatchback and small electric car keep their names and handling, on far better bodies
if(PCM&&PCM.D.mpv&&PCM.D.compact){const NEW={
 'black-suv':{m:'mpv',AX:[-1.42,1.42],WR:.355,TR:.75,zW:1.05,seat:[.38,.55,.15],wt:'y',ww:.3,rim:0xc9ced2,glass:.55,fit:[.94,1.08,.9,.08,-.05],ply:[[.6,.3],[.9,.4]],bgy:[1.05,.8]},
 'green-sedan-car':{m:'saloon',AX:[-1.399,1.399],WR:.335,TR:.755,zW:.92,seat:[.36,.42,-.1],wt:'y',ww:.3,rim:0xd8dde0,glass:.55,fit:[.93,.98,.96,-.02,-.06],ply:PLY[5],bgy:BGY[5]},
 'beige-hatchback-car':{m:'compact',AX:[-1.27,1.27],WR:.31,TR:.7,zW:.82,seat:[.33,.44,-.1],wt:'s',ww:.27,rim:0xdfe3e6,glass:.55,fit:[.84,1,.82,0,-.04],ply:PLY[2],bgy:BGY[2]},
 'white-electric-car':{m:'hatch',AX:[-1.262,1.262],WR:.325,TR:.735,zW:.9,seat:[.36,.42,-.1],wt:'y',ww:.3,rim:0xf2f4f5,glass:.55,fit:[.86,.98,.94,-.02,-.02],ply:PLY[2],bgy:BGY[2]}};
 KIT.forEach((k,i)=>{const c=NEW[k.pv];if(!c)return;const l=PCM.D[c.m].box;PC[i]=c;PLY[i]=c.ply;BGY[i]=c.bgy||[.95,.7];
  for(const n of ['pv','kitD','g','eye','bc','seat','door','col','own'])delete k[n];
  Object.assign(k,{pc:i,AX:c.AX,WR:c.WR,WRr:c.WR,TR:c.TR,side:[-1.2,c.zW],pil:9,by:.85,xl:(l[2][1]-l[2][0])/2-2.25,xw:Math.max(-.3,l[0][1]-.95),
   BT:[[l[2][0],l[0][1]*.93,.2,.6,.9,.7],[l[2][1],l[0][1]*.93,.2,.6,.9,.7]],CT:[[l[2][0],l[1][1],.8,.6],[l[2][1],l[1][1],.8,.6]],ex:[[.5,.3,l[2][0]+.06]]})})}""",1)

# wheels made of real parts: rounded tyre with tread and sidewall, dished rim, hub, nuts, brake behind
r("const OWNW={aero:(r,w,s)=>{","""const hqW=(r,w,s,t,o)=>{const V=(x,y)=>new T.Vector2(x,y),hw=w/2,N=48,rz=-s*Math.PI/2,L=[],
 rim={truck:.6,bus:.6,auto:.56,mud:.6,alloy:.69,six:.69,ten:.7,mesh:.71,dish:.72}[t],silver=o?.rim||{truck:'#aeb4b8',bus:'#c2c7ca',auto:'#b9bec2',mud:'#c5cacd'}[t]||'#d3d8db';
 const lathe=(pts,col,off=0)=>L.push([new T.LatheGeometry(pts.map(p=>V(...p)),N),col,s*off,0,0,0,0,rz]);
 // tyre: bead, bulging sidewall, shoulder, tread face
 lathe([[r*rim,-hw*.78],[r*(rim+.07),-hw*.98],[r*.86,-hw*1.06],[r*.945,-hw*.97],[r*.985,-hw*.8],[r,-hw*.6],[r,hw*.6],[r*.985,hw*.8],[r*.945,hw*.97],[r*.86,hw*1.06],[r*(rim+.07),hw*.98],[r*rim,hw*.78]],'#111214');
 // moulded rings on the sidewall
 for(const [k,c] of [[rim+.1,'#1d1e20'],[.86,'#232427'],[.9,'#08090a']])L.push([new T.TorusGeometry(r*k,r*.006,5,N),c,s*hw*1.055,0,0,0,Math.PI/2,0]);
 // tread: rib grooves round the tyre and cross blocks on the shoulders
 for(const x of [-.34,0,.34])L.push([new T.TorusGeometry(r*.999,r*.009,4,N),'#030303',x*w,0,0,0,Math.PI/2,0]);
 const big=t==='mud',nb=big?26:44;for(let i=0;i<nb;i++){const a=i/nb*Math.PI*2;for(const q of [1,-1]){const b=a+(q>0?Math.PI/nb:0);L.push([box(w*(big?.34:.22),r*(big?.045:.016),r*(big?.1:.05)),big?'#1a1b1c':'#1c1d1f',q*w*.33,Math.cos(b)*(r*(big?1:.997)),Math.sin(b)*(r*(big?1:.997)),b,0,0])}}
 const face=t==='truck'||t==='bus'?.3:.55;
 // inner barrel, brake disc and caliper seen through the rim
 lathe([[r*rim*.99,-hw*.75],[r*rim*.99,hw*.72]],'#303336');
 L.push([cyl(r*rim*.86,r*rim*.86,w*.05,N),'#5d6165',-s*hw*.12,0,0,0,0,Math.PI/2],[box(w*.16,r*.2,r*.34),o?.cal||'#b3201a',-s*hw*.02,r*rim*.6,-r*.12,.35,0,0],[cyl(r*rim*.97,r*rim*.97,.01,N),'#101113',-s*hw*.6,0,0,0,0,Math.PI/2]);
 // outer lip
 lathe([[r*(rim+.012),hw*.8],[r*rim*1.0,hw*.98],[r*rim*.93,hw*.93],[r*rim*.9,hw*.7]],silver);
 const at=(a,q,x)=>[s*hw*x,Math.cos(a)*r*q,Math.sin(a)*r*q];
 if(t!=='truck'&&t!=='bus'&&t!=='auto'){const n={alloy:5,mud:6,six:6,ten:10,mesh:12,dish:5}[t],x=t==='dish'?.34:.7,arm=(m,wd,d,xx)=>L.push([box(w*d,r*rim*.82,r*wd),silver,...at(m,rim*.57,xx),m,0,0]);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;if(t==='alloy')for(const d of [-.13,.13])arm(a+d*.55,.055,.09,x);else if(t==='mesh')for(const q of [-1,1])L.push([box(w*.06,r*rim*.86,r*.028),silver,...at(a,rim*.57,x+q*.02),a+q*.32,0,0]);else arm(a,t==='ten'?.05:t==='dish'?.15:.12,.09,x)}
  if(t==='dish'){lathe([[r*rim*.93,hw*.93],[r*rim*.84,hw*.9],[r*rim*.8,hw*.4]],silver);L.push([cyl(r*.2,r*.2,w*.1,24),silver,s*hw*.34,0,0,0,0,Math.PI/2])}
  if(t==='mesh')L.push([new T.TorusGeometry(r*rim*.55,r*.012,5,N),silver,s*hw*.72,0,0,0,Math.PI/2,0]);
  lathe([[r*.19,hw*.66],[r*.17,hw*.82],[r*.09,hw*.86],[.001,hw*.87]],silver);
  L.push([cyl(r*.055,r*.055,w*.05,20),'#15171a',s*hw*.89,0,0,0,0,Math.PI/2]);for(let i=0;i<5;i++)L.push([cyl(r*.022,r*.022,w*.06,8),'#44484c',...at(i*Math.PI*.4+.3,.125,.86),0,0,Math.PI/2])}
 else{ // pressed steel: dished disc, hand holes, hub and wheel nuts
  lathe([[r*rim*.91,hw*.72],[r*rim*.72,hw*(face+.18)],[r*rim*.55,hw*face],[r*.2,hw*face],[r*.19,hw*(face+.1)]],silver);
  const nh=t==='auto'?4:8,nn=t==='auto'?4:10;
  for(let i=0;i<nh;i++){const a=i/nh*Math.PI*2+.2;L.push([cyl(r*rim*.13,r*rim*.13,w*.06,18),'#0c0d0e',...at(a,rim*.69,face+.2),0,0,Math.PI/2]);L.push([new T.TorusGeometry(r*rim*.14,r*.008,5,18),'#8b9094',...at(a,rim*.69,face+.27),0,Math.PI/2,0])}
  const hub=t==='truck'?.62:t==='bus'?.34:.5;
  lathe([[r*.21,hw*(face+.08)],[r*.17,hw*(face+.2)],[r*.13,hw*(hub+.45)],[r*.08,hw*(hub+.6)],[.001,hw*(hub+.66)]],t==='truck'?'#9b2f22':silver);
  for(let i=0;i<nn;i++){const a=i/nn*Math.PI*2;L.push([cyl(r*.026,r*.03,w*.1,6),'#d5d9dc',...at(a,.27,face+.12),0,0,Math.PI/2])}}
 return join(L)};
const OWNW={mud:(r,w,s)=>hqW(r,w,s,'mud'),aero:(r,w,s)=>hqW(r,w,s,'alloy')};
const OWNW0={aero:(r,w,s)=>{""",1)

r("const h=new T.Group(),w=new T.Mesh(s.g,m0);w.castShadow=true;h.position.set(s.x,y,z);",
"""s.g.boundingBox||s.g.computeBoundingBox();const pt=k.pv==='auto-rickshaw'?'auto':k.pv==='indian-decorated-truck'?'truck':'bus',pw=clamp(s.g.boundingBox.max.x-s.g.boundingBox.min.x,y*.36,y*.72),side=Math.sign(s.x)||1;s.hq??=hqW(y,pw,side,pt);
  const h=new T.Group(),w=new T.Mesh(s.hq,pvM.wh??=mat({vertexColors:true,roughness:.42,metalness:.38,side:T.DoubleSide}));w.castShadow=true;h.position.set(s.x,y,z);""",1)
