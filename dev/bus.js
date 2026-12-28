const busParts=()=>{const {P,C,K,G,H,Tl,RB,profile,art,done}=vkit();
 const RED='#b01c2a',CRM='#f1ede2',YEL='#f2b21b',BLK='#121416',STEEL='#c6ccd0',DRED='#7d1620';
 const zf=4.78,zb=-4.78;
 // ---- shell with wheel arches
 const side=s=>{s.moveTo(zb,.72);s.lineTo(-3.43-.55,.72);s.absarc(-3.43,.5,.55,Math.PI*.87,Math.PI*.13,true);s.lineTo(3.69-.55,.72);s.absarc(3.69,.5,.55,Math.PI*.87,Math.PI*.13,true);s.lineTo(zf,.72);s.lineTo(zf,1.5);s.quadraticCurveTo(zf+.03,1.62,zf,1.72);s.lineTo(zf-.14,2.72);s.quadraticCurveTo(zf-.22,3.02,zf-.6,3.04);s.quadraticCurveTo(0,3.14,zb+.5,3.04);s.quadraticCurveTo(zb+.04,3.0,zb,2.66);s.closePath()};
 P.push([profile(side,2.56,.14),RED]);
 // cream roof, yellow waist band and dark skirt line
 P.push([RB(2.4,.12,9.0,.06),CRM,0,3.08,-.05]);
 for(const s of [1,-1]){P.push([box(.012,.3,9.3),YEL,s*1.283,1.34,0],[box(.016,.035,9.3),CRM,s*1.285,1.52,0],[box(.016,.035,9.3),CRM,s*1.285,1.16,0],[box(.012,.1,9.3),CRM,s*1.283,2.62,0]);
  for(const z of [-3.43,3.69])C.push([new T.TorusGeometry(.58,.05,8,30,Math.PI*.76),BLK,s*1.27,.5,z,0,Math.PI/2,0],[box(.06,.55,.9),BLK,s*1.0,.75,z]);
  art(1024,96,(g,w,h)=>{g.fillStyle=DRED;g.textAlign='center';g.textBaseline='middle';g.font='800 66px '+PVF;g.fillText(s>0?'SAGAR BUS SERVICE':'সাগর পরিবহন',w/2,h/2+3)},2.9,.272,s*1.293,1.34,-.3,s*Math.PI/2,0,{alphaTest:.4})}
 // ---- windows with aluminium frames and guard bars
 const win=(s,z,w,bars=1)=>{K.push([RB(w+.08,.86,.02,.08),STEEL,s*1.278,2.08,z,0,Math.PI/2]);G.push([new T.PlaneGeometry(w-.02,.76),'#101b22',s*1.296,2.08,z,0,s*Math.PI/2]);
  if(bars){for(const y of [1.82,1.94])K.push([cyl(.011,.011,w-.04,6),STEEL,s*1.31,y,z,Math.PI/2]);K.push([box(.012,.76,.022),STEEL,s*1.305,2.08,z])}};
 for(const s of [1,-1])for(let i=0;i<7;i++){const z=-4.15+i*1.03;if(s>0&&i===6)continue;win(s,z,.92)}
 // driver's window on the right, passenger door on the left
 win(1,3.55,.7,0);win(1,4.2,.45,0);
 {const s=-1;P.push([box(.014,1.95,.98),DRED,s*1.285,1.72,3.62]);for(const z of [3.38,3.86]){G.push([new T.PlaneGeometry(.38,.9),'#101b22',s*1.296,2.12,z,0,-Math.PI/2]);K.push([cyl(.014,.014,.9,8),STEEL,s*1.32,1.55,z+.17])}C.push([box(.016,1.95,.02),BLK,s*1.29,1.72,3.62]);K.push([box(.3,.05,.9),STEEL,s*1.2,.72,3.62]);win(-1,4.3,.34,0)}
 // ---- front: two-piece windscreen, destination board, grille, lamps, bumper
 const tl=-.138,wz=zf-.05;K.push([RB(2.42,1.04,.04,.1),STEEL,0,2.2,wz-.012,tl]);for(const s of [1,-1]){G.push([new T.PlaneGeometry(1.12,.94),'#14222b',s*.59,2.2,wz+.015,tl]);C.push([box(.6,.016,.012),BLK,s*.62,1.86,wz+.065,tl,0,s*.4])}K.push([box(.05,.96,.03),STEEL,0,2.2,wz+.016,tl]);
 art(768,132,(g,w,h)=>{g.fillStyle='#0b0d0e';g.fillRect(0,0,w,h);g.fillStyle='#ffb020';g.textAlign='center';g.textBaseline='middle';g.font='800 66px '+PVF;g.fillText('12  MARINE BAY',w/2,h/2+4,w-40);g.fillStyle='#0b0d0e';for(let i=0;i<w;i+=5)g.fillRect(i,0,1.6,h);for(let i=0;i<h;i+=5)g.fillRect(0,i,w,1.6)},1.5,.26,0,2.84,zf-.165,0,tl,{emissive:0xffffff,emissiveIntensity:.35});
 K.push([RB(1.2,.42,.04,.05),'#8d949a',0,1.12,zf+.005]);C.push([box(1.12,.34,.02),BLK,0,1.12,zf+.028]);for(let i=0;i<6;i++)K.push([RB(1.12,.022,.025,.008),STEEL,0,.98+i*.056,zf+.044]);
 for(const s of [1,-1]){const x=s*.93;K.push([new T.TorusGeometry(.135,.028,10,30),STEEL,x,1.12,zf+.02]);const l=new T.SphereGeometry(.125,24,10,0,Math.PI*2,0,1.15);l.rotateX(Math.PI/2);l.scale(1,1,.4);H.push([l,'#ffffff',x,1.12,zf-.02]);K.push([cyl(.055,.055,.03,16),'#ff8a1a',s*1.08,1.42,zf+.01,Math.PI/2]);
  C.push([cyl(.016,.016,.42,8),BLK,s*1.42,2.48,zf-.05,0,0,Math.PI/2],[RB(.19,.44,.1,.04),BLK,s*1.62,2.26,zf+.02]);K.push([box(.15,.38,.008),'#dfe8ee',s*1.62,2.26,zf-.035])}
 K.push([RB(2.6,.22,.22,.07),STEEL,0,.66,zf+.03]);C.push([box(2.4,.05,.03),BLK,0,.66,zf+.145]);
 // ---- back: window, ladder, lamps, bumper
 K.push([RB(2.1,.82,.03,.1),STEEL,0,2.16,zb-.005]);G.push([new T.PlaneGeometry(2.0,.72),'#101b22',0,2.16,zb-.025,0,Math.PI]);
 art(768,160,(g,w,h)=>{g.fillStyle=YEL;g.beginPath();g.roundRect(4,4,w-8,h-8,22);g.fill();g.fillStyle=DRED;g.textAlign='center';g.textBaseline='middle';g.font='800 58px '+PVF;g.fillText('SAGAR BUS SERVICE',w/2,h/2+3,w-50)},1.9,.4,0,1.42,zb-.035,Math.PI);
 for(const s of [1,-1]){Tl.push([cyl(.08,.08,.03,20),'#ffffff',s*1.0,1.05,zb-.02,Math.PI/2],[cyl(.062,.062,.03,20),'#ffffff',s*1.0,.87,zb-.02,Math.PI/2]);K.push([new T.TorusGeometry(.092,.012,6,20),STEEL,s*1.0,1.05,zb-.02])}
 for(const x of [-.95,-.65])K.push([cyl(.018,.018,2.3,8),STEEL,x,1.95,zb-.1]);for(let y=.95;y<3.1;y+=.3)K.push([cyl(.014,.014,.3,8),STEEL,-.8,y,zb-.1,0,0,Math.PI/2]);
 K.push([RB(2.6,.2,.2,.06),STEEL,0,.66,zb-.02]);
 // ---- roof rack with luggage
 for(const s of [1,-1]){K.push([cyl(.022,.022,6.4,8),STEEL,s*1.05,3.34,-1.2,Math.PI/2]);for(let z=-4.4;z<=2;z+=.8)K.push([cyl(.018,.018,.22,6),STEEL,s*1.05,3.23,z])}
 for(const z of [-4.4,2])K.push([cyl(.022,.022,2.1,8),STEEL,0,3.34,z,0,0,Math.PI/2]);
 [['#6b4a2a',-.45,-3.6,.8,.3,.9],['#2f4f6e',.5,-2.7,.7,.26,.8],['#8a2a22',-.3,-1.5,.9,.24,.7],['#4a4f3a',.4,-.2,.8,.3,1.0]].forEach(([c,x,z,w,h,d])=>C.push([RB(w,h,d,.09),c,x,3.2+h/2,z]));
 return done({wheels:k=>{const L=[];for(const [z,fr] of [[-3.43,false],[3.69,true]])for(const s of [1,-1])L.push({z,fr,side:s,x:s*(fr?1.12:1.14),r:.5,w:fr?.34:.3,dual:fr?0:.32,type:'bus'});return L},blob:[2.6,9.6]})};
const autoParts=()=>{const {P,C,K,G,H,Tl,D,RB,profile,art,done}=vkit();
 const GRN='#12803f',YEL='#f4c20d',BLK='#141618',STEEL='#c6ccd0',SEAT='#6b2b1c';
 // ---- rear tub, floor, nose
 const tub=s=>{s.moveTo(-1.36,.42);s.lineTo(-1.24,.42);s.absarc(-.94,.25,.34,Math.PI*.85,Math.PI*.15,true);s.lineTo(-.55,.34);s.lineTo(-.34,.34);s.lineTo(-.34,.86);s.quadraticCurveTo(-.5,1.0,-.75,.99);s.lineTo(-1.3,.98);s.quadraticCurveTo(-1.4,.96,-1.4,.82);s.closePath()};
 P.push([profile(tub,1.3,.07),GRN]);C.push([RB(1.18,.07,1.3,.03),BLK,0,.36,.28]);
 const nose=s=>{s.moveTo(.76,.36);s.lineTo(.96,.36);s.quadraticCurveTo(1.0,.56,1.18,.58);s.lineTo(1.3,.58);s.quadraticCurveTo(1.44,.66,1.4,.86);s.quadraticCurveTo(1.34,1.04,1.1,1.08);s.lineTo(.94,1.1);s.quadraticCurveTo(.78,1.08,.76,.92);s.closePath()};
 P.push([profile(nose,.8,.16),YEL]);P.push([RB(1.22,.66,.07,.03),GRN,0,.72,.8]);P.push([RB(1.24,.09,.09,.03),YEL,0,1.07,.81]);
 // front mudguard and fork
 P.push([new T.TorusGeometry(.29,.055,10,24,Math.PI*.85),GRN,0,.25,1.142,0,Math.PI/2,0,1,1,2.1]);for(const s of [1,-1])K.push([cyl(.022,.022,.46,8),STEEL,s*.11,.46,1.1,-.22]);
 // ---- windscreen, pillars, canvas hood
 for(const s of [1,-1]){P.push([cyl(.028,.028,.76,10),YEL,s*.56,1.44,.78,-.07]);C.push([cyl(.022,.022,.98,10),BLK,s*.6,1.33,-.36]);K.push([cyl(.012,.012,.62,8),STEEL,s*.64,.72,-.02,Math.PI/2])}
 P.push([RB(1.18,.08,.07,.03),YEL,0,1.8,.76]);G.push([new T.PlaneGeometry(1.06,.66),'#16262e',0,1.44,.785,-.07]);K.push([box(.02,.66,.02),STEEL,0,1.44,.795,-.07]);C.push([box(.34,.014,.012),BLK,.08,1.22,.815,0,0,.5]);
 const roof=s=>{s.moveTo(-1.3,1.82);s.lineTo(.84,1.82);s.quadraticCurveTo(.86,1.93,.55,1.97);s.quadraticCurveTo(-.3,2.05,-1.05,1.97);s.quadraticCurveTo(-1.34,1.93,-1.3,1.82)};
 C.push([profile(roof,1.34,.09),BLK]);C.push([RB(1.3,.86,.05,.02),'#1d1f22',0,1.42,-1.31]);G.push([new T.PlaneGeometry(.5,.24),'#2a3942',0,1.52,-1.34,0,Math.PI]);
 for(const s of [1,-1])C.push([box(.03,.3,.62),'#1d1f22',s*.64,1.7,-1.0]);P.push([RB(1.34,.06,2.1,.02),YEL,0,1.815,-.23]);
 // ---- seats, handlebar, meter
 C.push([RB(1.1,.14,.4,.05),SEAT,0,.78,-.92],[RB(1.1,.5,.1,.04),SEAT,0,1.1,-1.16,-.08],[RB(.4,.1,.34,.04),SEAT,0,.7,.1],[RB(.36,.34,.08,.03),SEAT,0,.92,-.08,-.1]);
 K.push([cyl(.02,.02,.6,8),STEEL,0,1.14,.6,0,0,Math.PI/2],[cyl(.025,.03,.4,10),STEEL,0,.94,.68,-.35]);for(const s of [1,-1])C.push([cyl(.03,.03,.11,10),BLK,s*.33,1.14,.6,0,0,Math.PI/2],[RB(.1,.075,.035,.014),BLK,s*.72,1.36,.84]),K.push([cyl(.007,.007,.2,6),STEEL,s*.65,1.3,.83,0,0,s*-.8]);
 // driver
 D.push([RB(.34,.44,.2,.08),'#8a7b52',0,1.08,.08,.08],[new T.SphereGeometry(.105,18,14),'#b07a55',0,1.44,.11],[new T.SphereGeometry(.11,16,8,0,6.3,0,1.3),'#15110e',0,1.46,.095]);
 for(const s of [1,-1])D.push([cyl(.04,.035,.46,8),'#8a7b52',s*.23,1.14,.34,1.1,0,s*-.12],[cyl(.06,.05,.44,8),'#3a3f4a',s*.12,.74,.34,1.3]);
 // ---- lamps, grille, plate surrounds and signs
 {const l=new T.SphereGeometry(.085,20,10,0,Math.PI*2,0,1.2);l.rotateX(Math.PI/2);l.scale(1,1,.45);H.push([l,'#ffffff',0,.9,1.385]);K.push([new T.TorusGeometry(.092,.018,8,24),STEEL,0,.9,1.41])}
 for(const s of [1,-1]){K.push([cyl(.035,.035,.03,14),'#ff8a1a',s*.3,.86,1.34,Math.PI/2]);Tl.push([cyl(.05,.05,.03,16),'#ffffff',s*.5,.84,-1.41,Math.PI/2],[box(.06,.08,.02),'#ffffff',s*.5,.7,-1.4])}
 K.push([RB(1.3,.07,.07,.025),STEEL,0,.46,-1.4]);for(let i=0;i<5;i++)C.push([box(.5,.016,.02),BLK,0,.56+i*.04,-1.405]);
 for(const s of [1,-1])art(768,240,(g,w,h)=>{g.fillStyle=YEL;g.fillRect(0,0,w,42);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 80px '+PVF;g.fillText('মেরিন অটো',w/2,120);g.font='700 44px '+PVF;g.fillText('MARINE CITY  •  24 HRS',w/2,200)},.86,.27,s*.657,.72,-.84,s*Math.PI/2,0,{alphaTest:.3});
 return done({wheels:k=>[{z:-.94,fr:false,side:1,x:.56,r:.25,w:.15,type:'auto'},{z:-.94,fr:false,side:-1,x:-.56,r:.25,w:.15,type:'auto'},{z:1.142,fr:true,side:1,x:0,r:.24,w:.12,type:'auto'}],blob:[1.3,2.8]})};
