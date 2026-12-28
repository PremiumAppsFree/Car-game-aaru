/* ---------- vehicles built for this game: decorated truck, city bus, auto rickshaw ---------- */
const OWNV={};
const vkit=()=>{const P=[],C=[],K=[],G=[],A=[],H=[],Tl=[],D=[];
 const RB=(w,h,d,r=.04)=>{const s=new T.Shape(),x=w/2-r,y=h/2-r;s.moveTo(-x,-h/2);s.lineTo(x,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-y);s.lineTo(w/2,y);s.quadraticCurveTo(w/2,h/2,x,h/2);s.lineTo(-x,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,y);s.lineTo(-w/2,-y);s.quadraticCurveTo(-w/2,-h/2,-x,-h/2);
  const t=Math.min(r,d*.3),dp=d-2*t,g=new T.ExtrudeGeometry(s,{depth:dp,bevelEnabled:true,bevelThickness:t,bevelSize:t*.6,bevelOffset:-t*.6,bevelSegments:3,curveSegments:5});g.translate(0,0,-dp/2);return g};
 const profile=(draw,w,r=.07)=>{const s=new T.Shape();draw(s);const g=new T.ExtrudeGeometry(s,{depth:w-2*r,bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:4,curveSegments:14});g.translate(0,0,-(w-2*r)/2);g.rotateY(-Math.PI/2);return g};
 const art=(w,h,f,pw,ph,x,y,z,ry=0,rx=0,o={})=>{const g=new T.PlaneGeometry(pw,ph);A.push([g,pvArt(w,h,f,{side:T.FrontSide,roughness:.34,...o}),x,y,z,ry,rx])};
 return {P,C,K,G,A,H,Tl,D,RB,profile,art,done:extra=>({body:join(P),black:join(C),chrome:join(K),glass:join(G),head:join(H),tail:join(Tl),pilot:D.length?join(D):null,art:A,...extra})}};
const truckParts=()=>{const {P,C,K,G,A,H,Tl,RB,profile,art,done}=vkit();
 const RED='#b81d18',BLUE='#1247a8',YEL='#f2b21b',GRN='#0d7a4b',ORG='#e86a12',CRM='#f4ecd8',WOOD='#7b4a22',STEEL='#c9ced2',BLK='#121416';
 // ---- chassis
 for(const s of [1,-1])C.push([RB(.14,.24,7.2),BLK,s*.45,.74,-.2]);for(const z of [-3.3,-2.2,-1,.2,1.3])C.push([box(.9,.12,.1),BLK,0,.72,z]);
 K.push([cyl(.29,.29,.95,24),STEEL,1.02,.72,.35,Math.PI/2]);for(const z of [0,.7])C.push([cyl(.3,.3,.06,24),BLK,1.02,.72,z,Math.PI/2]);
 C.push([RB(.4,.4,.85),BLK,-1.02,.72,.4]);for(const s of [1,-1])K.push([box(.05,.05,2.6),STEEL,s*1.2,.62,-.55],[box(.05,.05,2.6),STEEL,s*1.2,.9,-.55]);
 // ---- cab
 const cab=s=>{s.moveTo(1.98,.9);s.lineTo(2.34,.9);s.absarc(2.936,.5,.62,Math.PI*.8,Math.PI*.2,true);s.lineTo(3.56,.74);s.lineTo(3.84,.74);s.quadraticCurveTo(3.9,.76,3.9,.9);s.lineTo(3.9,1.68);s.quadraticCurveTo(3.89,1.76,3.86,1.82);s.lineTo(3.72,2.62);s.quadraticCurveTo(3.68,2.78,3.5,2.8);s.quadraticCurveTo(2.8,2.86,2.12,2.8);s.quadraticCurveTo(1.98,2.78,1.98,2.64);s.closePath()};
 P.push([profile(cab,2.42),BLUE]);
 // colour bands round the cab
 for(const s of [1,-1]){P.push([box(.012,.13,1.86),YEL,s*1.214,1.66,2.93],[box(.014,.035,1.86),RED,s*1.215,1.56,2.93],[box(.012,.2,1.86),RED,s*1.214,1.43,2.93],[box(.016,.02,1.86),CRM,s*1.216,1.745,2.93]);
  P.push([new T.TorusGeometry(.66,.055,8,30,Math.PI),ORG,s*1.19,.5,2.936,0,Math.PI/2]);
  // door: outline, handle, step
  for(const z of [2.2,3.42])C.push([box(.008,1.45,.014),BLK,s*1.218,1.82,z]);C.push([box(.008,.014,1.22),BLK,s*1.218,1.1,2.81]);K.push([RB(.035,.04,.17,.012),STEEL,s*1.24,1.62,2.38],[box(.28,.05,.5),STEEL,s*1.14,.7,2.2]);
  // window: frame and glass
  K.push([RB(1.06,.7,.03,.09),STEEL,s*1.213,2.18,2.84,0,s*Math.PI/2]);G.push([new T.PlaneGeometry(.98,.62),'#101b22',s*1.232,2.18,2.84,0,s*Math.PI/2]);
  art(256,256,(g,w)=>{pvFlower(g,w/2,w/2,100,'#ffd23a','#ff5a3a',10);pvFlower(g,w/2,w/2,46,'#fff4f0','#e0246a',8)},0,0,.3,.3,s*1.228,1.2,2.45,s*Math.PI/2);
  // mirrors on stalks
  C.push([cyl(.018,.018,.34,8),BLK,s*1.36,2.34,3.66,0,0,Math.PI/2],[cyl(.018,.018,.34,8),BLK,s*1.36,1.86,3.66,0,0,Math.PI/2],[RB(.17,.46,.09,.035),BLK,s*1.55,2.1,3.66]);K.push([box(.13,.4,.008),'#dfe8ee',s*1.55,2.1,3.608])}
 // ---- windscreen, two panes in a chrome surround
 const tl=-.172,wy=2.21,wz=3.825;K.push([RB(2.3,.82,.04,.08),STEEL,0,wy,wz-.012,tl]);
 for(const s of [1,-1]){G.push([new T.PlaneGeometry(1.06,.72),'#14222b',s*.56,wy,wz+.014,tl]);C.push([box(.55,.014,.012),BLK,s*.6,wy-.2,wz+.062,tl,0,s*.42])}
 K.push([box(.05,.74,.03),STEEL,0,wy,wz+.015,tl]);
 art(1024,128,(g,w,h)=>{g.fillStyle='#b3150f';g.fillRect(0,0,w,h);g.fillStyle='#ffd23a';for(let x=16;x<w;x+=44){g.beginPath();g.moveTo(x,h);g.lineTo(x+16,h-30);g.lineTo(x+32,h);g.fill()}g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 62px '+PVF;g.fillText('★  शुभ यात्रा  ★',w/2,h*.42)},2.24,.2,0,2.67,3.785,0,tl);
 // ---- nose: painted panel, chrome grille, lamps, bumper
 art(1024,440,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#c8221a');q.addColorStop(1,'#8c120e');g.fillStyle=q;g.beginPath();g.roundRect(4,4,w-8,h-8,34);g.fill();g.strokeStyle='#f2c230';g.lineWidth=12;g.stroke();g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.roundRect(20,20,w-40,h-40,24);g.stroke();
  g.fillStyle='#f4ecd8';g.beginPath();g.roundRect(262,40,500,96,20);g.fill();g.fillStyle='#8c120e';g.textAlign='center';g.textBaseline='middle';g.font='800 76px '+PVF;g.fillText('RAJA HD',w/2,92);
  for(const x of [132,w-132]){pvFlower(g,x,92,62,'#ffd23a','#0d7a4b',10);g.fillStyle='#0d7a4b';g.beginPath();g.arc(x,300,104,0,7);g.fill();g.strokeStyle='#f2c230';g.lineWidth=8;g.stroke()}
  g.fillStyle='#f2c230';g.font='700 34px '+PVF;g.fillText('MARINE ROADWAYS',w/2,412)},2.24,.96,0,1.24,3.905);
 K.push([RB(1.04,.5,.04,.05),'#8d949a',0,1.12,3.915]);C.push([box(.96,.42,.02),BLK,0,1.12,3.935]);for(let i=0;i<8;i++)K.push([RB(.96,.022,.025,.008),STEEL,0,.93+i*.054,3.952]);K.push([new T.TorusGeometry(.075,.014,8,24),STEEL,0,1.12,3.972],[cyl(.068,.068,.012,24),YEL,0,1.12,3.966,Math.PI/2]);
 for(const s of [1,-1]){const x=s*.82;K.push([new T.TorusGeometry(.15,.03,10,32),STEEL,x,1.13,3.93],[new T.TorusGeometry(.185,.012,6,32),STEEL,x,1.13,3.915]);
  const l=new T.SphereGeometry(.14,24,10,0,Math.PI*2,0,1.15);l.rotateX(Math.PI/2);l.scale(1,1,.42);H.push([l,'#ffffff',x,1.13,3.885]);K.push([cyl(.05,.05,.03,16),ORG,s*1.04,1.45,3.9,Math.PI/2])}
 K.push([RB(2.52,.2,.2,.06),STEEL,0,.66,3.95]);C.push([box(2.3,.05,.03),BLK,0,.66,4.056]);for(const x of [-.95,-.6,.6,.95])C.push([box(.16,.07,.03),x*x>.5?RED:CRM,x,.66,4.062]);
 for(let i=0;i<13;i++){const x=-1.08+i*.18;K.push([cyl(.004,.004,.1,5),STEEL,x,.51,4.0],[new T.ConeGeometry(.028,.09,8),i%2?YEL:'#d8dde0',x,.43,4.0])}
 // ---- the crown over the cab
 {const s=new T.Shape();s.moveTo(-1.2,0);s.lineTo(1.2,0);s.lineTo(1.2,.3);s.quadraticCurveTo(.95,.42,.78,.3);s.quadraticCurveTo(.55,.68,.3,.5);s.quadraticCurveTo(0,.95,-.3,.5);s.quadraticCurveTo(-.55,.68,-.78,.3);s.quadraticCurveTo(-.95,.42,-1.2,.3);s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelOffset:-.025,bevelSegments:3,curveSegments:16});P.push([g,ORG,0,2.8,3.4]);
  const f=new T.ShapeGeometry(s,16),u=f.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(u.getX(i)+1.2)/2.4,u.getY(i)/.82);
  A.push([f,pvArt(1024,352,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1a8a57');q.addColorStop(1,'#0c5c3a');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#b3150f';g.fillRect(0,h-92,w,92);g.fillStyle='#f2c230';g.fillRect(0,h-100,w,10);g.fillRect(0,h-12,w,12);
    pvBird(g,238,h-168,1.05,1);pvBird(g,w-238,h-168,1.05,-1);pvFlower(g,w/2,124,86,'#ffd23a','#e0246a',12);pvFlower(g,w/2,124,38,'#fff4f0','#ff7a1a',8);for(const x of [66,w-66])pvFlower(g,x,h-160,40,'#ffd23a','#fff',8);
    g.fillStyle='#ffe9a8';g.textAlign='center';g.textBaseline='middle';g.font='800 56px '+PVF;g.fillText('जय भारत',w/2,h-52);for(let x=26;x<w;x+=52){g.beginPath();g.arc(x,h-110,7,0,7);g.fill()}},{side:T.FrontSide,roughness:.3}),0,2.8,3.51,0,0])}
 for(const x of [-.95,-.5,0,.5,.95])K.push([cyl(.05,.05,.07,16),STEEL,x,2.9,3.62,Math.PI/2]),H.push([new T.CircleGeometry(.038,14),x?'#ffc25a':'#ffffff',x,2.9,3.658]);
 for(const s of [1,-1])K.push([new T.ConeGeometry(.1,.38,20,1,true),STEEL,s*.66,2.95,2.95,-Math.PI/2],[cyl(.022,.03,.34,8),STEEL,s*.66,2.95,2.62,Math.PI/2]);
 // ---- cargo body
 const Z0=-3.9,Z1=1.84,Y0=1.06,Y1=2.98,L=Z1-Z0,ZC=(Z0+Z1)/2;
 P.push([RB(2.44,.14,L,.03),'#5a2f14',0,Y0,ZC]);
 for(const s of [1,-1]){P.push([box(.07,Y1-Y0,L),WOOD,s*1.19,(Y0+Y1)/2,ZC]);
  for(let i=0;i<=6;i++){const z=Z0+.04+i*(L-.08)/6;P.push([RB(.07,Y1-Y0+.06,.09,.02),RED,s*1.245,(Y0+Y1)/2+.03,z]);K.push([new T.SphereGeometry(.055,12,8),STEEL,s*1.24,Y1+.11,z])}
  for(const [y,c] of [[Y0+.03,YEL],[Y1-.02,GRN]])P.push([RB(.075,.11,L,.025),c,s*1.25,y,ZC]);
  art(2048,672,(g,w,h)=>{const n=6,pw=w/n;
    // upper planks, painted
    for(let j=0;j<3;j++){g.fillStyle=['#e86a12','#d95a0c','#e86a12'][j];g.fillRect(0,j*46,w,44);g.fillStyle='rgba(60,20,0,.55)';g.fillRect(0,j*46+44,w,3)}
    for(let x=20;x<w;x+=92){pvFlower(g,x+26,68,34,'#fff4d8','#b3150f',8)}
    g.fillStyle='#1247a8';g.fillRect(0,140,w,h-140);
    for(let i=0;i<n;i++){const x=i*pw,cx=x+pw/2,cy=(140+h-70)/2+4,bg=['#b3150f','#0d7a4b','#1247a8'][i%3];
     g.fillStyle='#f2c230';g.beginPath();g.roundRect(x+20,158,pw-40,h-250,26);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(x+32,170,pw-64,h-274,20);g.fill();
     const q=g.createRadialGradient(cx,cy,20,cx,cy,220);q.addColorStop(0,bg);q.addColorStop(1,'#10233f');g.fillStyle=q;g.beginPath();g.roundRect(x+40,178,pw-80,h-290,16);g.fill();
     if(i%2)pvBird(g,cx+(s>0?-12:12),cy+34,1.7,s);else{pvFlower(g,cx,cy,104,'#ff4f86','#ffe4ec',12);pvFlower(g,cx,cy,44,'#ffd23a','#fff',8)}
     for(const a of [-1,1])for(const b of [-1,1])pvFlower(g,cx+a*(pw/2-72),cy+b*130,27,'#ffd23a','#ff7a1a',6)}
    g.fillStyle='#8c120e';g.fillRect(0,h-70,w,70);for(let x=0;x<w;x+=64){g.fillStyle=(x/64)%2?'#f2c230':'#f7f3e6';g.beginPath();g.moveTo(x+32,h-62);g.lineTo(x+56,h-35);g.lineTo(x+32,h-8);g.lineTo(x+8,h-35);g.fill();g.fillStyle='#0d7a4b';g.beginPath();g.arc(x+32,h-35,8,0,7);g.fill()}
    for(const y of [142,h-78]){g.fillStyle='#fff';g.fillRect(0,y,w,6)}},L-.16,Y1-Y0-.14,s*1.232,(Y0+Y1)/2,ZC,s*Math.PI/2);
  // hanging chains and mud guards
  for(let i=0;i<22;i++){const z=Z0+.2+i*.25;K.push([cyl(.004,.004,.12,5),STEEL,s*1.25,Y0-.1,z],[new T.ConeGeometry(.026,.08,8),i%2?YEL:'#d8dde0',s*1.25,Y0-.19,z,Math.PI])}
  P.push([new T.TorusGeometry(.6,.05,8,28,Math.PI),BLK,s*1.12,.5,-3.03,0,Math.PI/2]);C.push([box(.55,.5,.03),BLK,s*.92,.55,-3.86])}
 // front board above the cab, tail gate with the old highway greeting
 P.push([RB(2.44,Y1-Y0,.09,.03),WOOD,0,(Y0+Y1)/2,Z1]);P.push([RB(2.46,.13,.12,.04),GRN,0,Y1,Z1]);
 P.push([RB(2.44,Y1-Y0,.09,.03),WOOD,0,(Y0+Y1)/2,Z0]);
 art(1024,800,(g,w,h)=>{g.fillStyle='#1247a8';g.fillRect(0,0,w,h);g.strokeStyle='#f2c230';g.lineWidth=18;g.strokeRect(20,20,w-40,h-40);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(42,42,w-84,h-84);g.textAlign='center';g.textBaseline='middle';
   g.fillStyle='#b3150f';g.beginPath();g.roundRect(90,80,w-180,170,30);g.fill();g.fillStyle='#ffe9a8';g.font='800 104px '+PVF;g.fillText('HORN OK PLEASE',w/2,170,w-240);
   pvBird(g,250,470,2,1);pvBird(g,w-250,470,2,-1);pvFlower(g,w/2,420,110,'#ff4f86','#ffe4ec',12);pvFlower(g,w/2,420,46,'#ffd23a','#fff',8);g.fillStyle='#f4ecd8';g.font='800 70px '+PVF;g.fillText('फिर मिलेंगे',w/2,640);g.font='700 44px '+PVF;g.fillText('USE DIPPER AT NIGHT',w/2,730)},2.3,1.8,0,(Y0+Y1)/2,Z0-.052,Math.PI);
 C.push([box(2.3,.2,.08),BLK,0,.78,-3.88]);for(const s of [1,-1]){K.push([cyl(.1,.1,.04,24),STEEL,s*.95,.78,-3.93,Math.PI/2]);Tl.push([cyl(.072,.072,.03,24),'#ffffff',s*.95,.78,-3.95,Math.PI/2],[box(.16,.09,.02),'#ffffff',s*.68,.78,-3.93])}
 return done({
  wheels:k=>{const L=[];for(const [z,fr] of [[k.AX[0],false],[k.AX[1],true]])for(const side of [1,-1])L.push({z,fr,side,x:side*(fr?1.02:1.06),r:.5,w:fr?.36:.32,dual:fr?0:.34,type:'truck'});return L},blob:[2.5,7.9]})};
const makeOwn=(ki,col)=>{const k=KIT[ki],o=pvKit(k),p=OWNV[k.pv]??=(k.pv==='indian-decorated-truck'?truckParts:k.pv==='auto-rickshaw'?autoParts:busParts)(),g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';
 const paint=paintMat('#ffffff');paint.vertexColors=true;paint.metalness=.22;paint.roughness=.38;paint.userData.own=1;
 const chrome=pvM.tch??=mat({vertexColors:true,roughness:.2,metalness:.85,envMapIntensity:1.3}),black=pvM.tbk??=mat({vertexColors:true,roughness:.62,metalness:.15}),gl=pvM.tgl??=mat({color:0x070d12,roughness:.05,metalness:.15,envMapIntensity:.75});
 const M=(ge,m,sh=1)=>{const q=new T.Mesh(ge,m);q.castShadow=!!sh;q.receiveShadow=true;b.add(q);return q};
 const body=M(p.body,paint);body.userData.keep=1;const cab=M(p.glass,gl,0);M(p.chrome,chrome);M(p.black,black);
 M(p.head,mat({color:0xf2f6f8,roughness:.08,emissive:0xfff3da,emissiveIntensity:.8}),0);const tail=mat({color:0x5a0906,roughness:.2,emissive:0xff1606,emissiveIntensity:.6});M(p.tail,tail,0);
 if(p.pilot){const q=M(p.pilot,black);q.userData.pilot=1}
 for(const [ge,m,x,y,z,ry,rx] of p.art){const q=M(ge,m,0);q.position.set(x,y,z);q.rotation.order='YXZ';q.rotation.set(rx,ry,0);q.userData.art=1}
 const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute([],3));const hood=new T.Mesh(E,paint);hood.visible=false;b.add(hood);const fl=new T.Mesh(k.g.flame,mFlame);fl.position.z=k.g.fz;fl.visible=false;fl.renderOrder=4;b.add(fl);
 const wm=pvM.wh??=mat({vertexColors:true,roughness:.42,metalness:.38,side:T.DoubleSide}),wh=[],C2=pvM.ow??={};
 for(const s of p.wheels(k)){const geo=C2[k.pv+s.side+s.r+s.w]??=hqW(s.r,s.w,s.side||1,s.type),h=new T.Group(),w=new T.Mesh(geo,wm);w.castShadow=true;h.position.set(s.x,s.r,s.z);h.userData.dy=s.r-k.WR-.012;h.userData.r=s.r;h.add(w);if(s.dual){const w2=new T.Mesh(geo,wm);w2.position.x=-s.side*s.dual;w.add(w2)}g.add(h);wh.push([h,w,s.fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(p.blob[0]*1.42,p.blob[1]*1.2),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,0);bl.renderOrder=1;g.add(bl);g.add(b);const ext=b.children.filter(q=>q!==hood&&q!==fl);scene.add(g);
 return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
