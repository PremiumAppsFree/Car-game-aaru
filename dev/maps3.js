/* ---------- three more countries: Egypt, Japan and the south of France. Built here; shop names are invented. ---------- */
const E3=(()=>{let R0=11;const r=()=>{R0=(R0*16807)%2147483647;return R0/2147483647},ri=(a,b)=>a+(b-a)*r(),pk=l=>l[Math.floor(r()*l.length)];
 const paint=(w,h,f,o={})=>{const c=cv(w,h,f),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(o.rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
 const speck=(g,w,h,n,a=.10)=>{for(let i=0;i<n;i++){g.fillStyle=r()<.5?`rgba(30,20,10,${a})`:`rgba(255,245,225,${a})`;g.fillRect(r()*w,r()*h,1+r()*3,1+r()*3)}};
 const courses=(base,joint,rows,cols,var_=.12)=>paint(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);const rh=h/rows;for(let y=0;y<rows;y++){let x=-r()*w/cols;while(x<w){const bw=w/cols*(.7+r()*.6);g.fillStyle=r()<.5?`rgba(60,35,10,${r()*var_})`:`rgba(255,240,205,${r()*var_})`;g.fillRect(x,y*rh,bw,rh);g.fillStyle=joint;g.fillRect(x,y*rh,2,rh);x+=bw}g.fillStyle=joint;g.fillRect(0,y*rh,w,2);g.fillStyle='rgba(255,245,215,.18)';g.fillRect(0,y*rh+2,w,2)}speck(g,w,h,5000)},{rep:1});
 const tiles=(a,b)=>paint(256,256,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){const q=g.createLinearGradient(x,0,x+16,0);q.addColorStop(0,'rgba(0,0,0,.42)');q.addColorStop(.45,'rgba(255,255,255,.14)');q.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=q;g.fillRect(x,0,16,h)}for(let y=0;y<h;y+=22){g.fillStyle=b;g.fillRect(0,y,w,3)}speck(g,w,h,1400,.14)},{rep:1});
 // one painted house front: two floors, windows with frames and shutters, a door, and a shop board
 const front=(o)=>paint(512,384,(g,w,h)=>{g.fillStyle=o.wall;g.fillRect(0,0,w,h);if(o.stones){for(let i=0;i<380;i++){g.fillStyle=`rgba(${r()<.5?'90,70,45':'255,240,210'},${.08+r()*.16})`;g.beginPath();g.ellipse(r()*w,r()*h,6+r()*16,4+r()*9,r()*.5,0,7);g.fill()}}speck(g,w,h,4200);
  const dirt=g.createLinearGradient(0,h-60,0,h);dirt.addColorStop(0,'rgba(90,65,40,0)');dirt.addColorStop(1,'rgba(90,65,40,.38)');g.fillStyle=dirt;g.fillRect(0,h-60,w,60);
  if(o.timber){g.fillStyle=o.timber;for(const x of [0,w/3,w*2/3,w-12])g.fillRect(x,0,12,h);for(const y of [0,170,h-14])g.fillRect(0,y,w,12)}
  const win=(x,y,ww,wh)=>{g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-6,y+wh,ww+12,9);g.fillStyle=o.frame;g.fillRect(x-7,y-7,ww+14,wh+14);const q=g.createLinearGradient(x,y,x+ww,y+wh);q.addColorStop(0,'#5d7684');q.addColorStop(.5,'#1d2a31');q.addColorStop(1,'#33454f');g.fillStyle=q;g.fillRect(x,y,ww,wh);
   g.fillStyle=o.frame;if(o.lattice){for(let i=1;i<4;i++)g.fillRect(x+i*ww/4-2,y,3,wh);for(let i=1;i<3;i++)g.fillRect(x,y+i*wh/3-2,ww,3)}else{g.fillRect(x+ww/2-2,y,4,wh);g.fillRect(x,y+wh*.4,ww,4)}
   if(o.shutter){g.fillStyle=o.shutter;for(const sx of [x-34,x+ww+9]){g.fillRect(sx,y-5,25,wh+10);g.fillStyle='rgba(0,0,0,.28)';for(let k=y;k<y+wh;k+=9)g.fillRect(sx+3,k,19,3);g.fillStyle=o.shutter}}
   if(o.arch){g.fillStyle=o.frame;g.beginPath();g.arc(x+ww/2,y,ww/2+7,Math.PI,0);g.fill();g.fillStyle='#24333b';g.beginPath();g.arc(x+ww/2,y,ww/2,Math.PI,0);g.fill()}};
  for(const x of [52,224,396])win(x,58,64,86);
  if(o.sign){g.fillStyle=o.sign[2];g.fillRect(16,178,w-32,52);g.fillStyle=o.sign[3];g.textAlign='center';g.textBaseline='middle';g.font=`800 30px Saira,"Noto Sans Arabic","Noto Sans JP",sans-serif`;g.fillText(o.sign[0],w/2,196,w-60);g.font='600 15px Saira,sans-serif';g.fillText(o.sign[1],w/2,219,w-60);
   for(let x=16;x<w-16;x+=34){g.fillStyle=(x/34|0)%2?o.sign[2]:'#eee6d6';g.beginPath();g.moveTo(x,232);g.lineTo(x+34,232);g.lineTo(x+40,258);g.lineTo(x-6,258);g.fill()}}
  g.fillStyle=o.frame;g.fillRect(214,266,84,118);g.fillStyle=o.door;g.fillRect(221,273,70,111);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(254,273,4,111);g.fillStyle='#d8c58a';g.fillRect(246,328,5,12);g.fillRect(262,328,5,12);win(58,282,86,66);win(372,282,86,66)});
 // a hip roof of unit size: eaves 1 x 1 at y 0, ridge at y 1
 const hip=(()=>{const a=[-.56,0,-.56],b=[.56,0,-.56],c=[.56,0,.56],d=[-.56,0,.56],e=[0,1,-.22],f=[0,1,.22],P=[],U=[];const tri=(p,q,s,uv)=>{P.push(...p,...q,...s);U.push(...uv)};
  tri(d,c,f,[0,0,3,0,1.5,2]);tri(b,a,e,[0,0,3,0,1.5,2]);tri(c,b,e,[0,0,3,0,2.2,2]);tri(c,e,f,[0,0,2.2,2,.8,2]);tri(a,d,f,[0,0,3,0,2.2,2]);tri(a,f,e,[0,0,2.2,2,.8,2]);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.computeVertexNormals();return g})();
 const unit=(()=>{const g=new T.BoxGeometry(1,1,1);g.translate(0,.5,0);return g})();
 const plain=(c,ro=.9)=>mat({color:c,roughness:ro});
 let K=null;const kit=()=>{if(K)return K;const M=(map,ro=.92)=>mat({map,roughness:ro,side:T.DoubleSide});
  const F=list=>list.map(o=>M(front(o)));
  const eg={wall:'#cfae7c',frame:'#6d4c2c',door:'#3f5a62',arch:1},jp={wall:'#e9e4d8',frame:'#3b2c21',door:'#4a3424',timber:'#3b2c21',lattice:1},fr={wall:'#cbb591',stones:1,frame:'#e8e0cf',door:'#5a4632',shutter:'#6c8aa0'};
  K={cairo:{fr:F([{...eg,sign:['مقهى النخيل','PALM CAFE','#1f5f66','#f5e6c0']},{...eg,wall:'#c59a68',shutter:'#3f7a68'},{...eg,wall:'#d8bf94',sign:['بقالة الواحة','OASIS GROCERY','#8a3a22','#ffe9b0']},{...eg,wall:'#b98f62'}]),roof:null,side:[plain('#c4a271'),plain('#b69063')]},
     kyoto:{fr:F([{...jp,sign:['さくら茶屋','SAKURA TEA HOUSE','#7a2430','#fbe9d0']},jp,{...jp,wall:'#c9b79a',sign:['山の麺','MOUNTAIN NOODLES','#1d2f4f','#f3efe2']},{...jp,wall:'#d8d2c4'}]),roof:M(tiles('#474d55','#23272d'),.6),side:[plain('#e2ddd0'),plain('#8a7258')]},
     provence:{fr:F([{...fr,sign:['BOULANGERIE DU MAS','PAIN AU LEVAIN','#2f4a5e','#f2e6c8']},fr,{...fr,wall:'#d9b98a',shutter:'#7d8f5a'},{...fr,wall:'#c9a27c',shutter:'#8a4a3a',sign:['CAVE LES OLIVIERS','VIN ET HUILE','#5a2030','#f0e0c0']}]),roof:M(tiles('#b4623c','#6e3420')),side:[plain('#bda680'),plain('#c9b08a')]},
     stone:mat({map:courses('#c9a56c','rgba(90,60,30,.55)',26,9,.3),roughness:1,flatShading:true}),red:plain('#b5301f',.55),dark:plain('#2b2420',.8),trunk:plain('#5a4334',1),jroof:M(tiles('#3c424a','#1e2126'),.55),wood:plain('#8a2a1e',.6),
     cyp:mat({color:0x26401f,roughness:1}),sak:mat({map:paint(256,256,(g,w,h)=>{for(let i=0;i<950;i++){const a=r()*6.283,d=Math.sqrt(r())*118,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d*.9;g.fillStyle=pk(['#f7c8d8','#f0a9c2','#fbdfe8','#e98fb0','#fff0f4']);for(let p=0;p<5;p++){const b=p*1.2566+i;g.beginPath();g.ellipse(x+Math.cos(b)*3.2,y+Math.sin(b)*3.2,3.4,2.1,b,0,7);g.fill()}}}),alphaTest:.45,side:T.DoubleSide,roughness:1,emissive:0x180a10}),
     lav:mat({map:paint(128,128,(g,w,h)=>{for(let i=0;i<90;i++){const x=10+r()*108,top=8+r()*55,l=r()*24-12;g.strokeStyle=pk(['#5f7a45','#718a52','#4f6a3a']);g.lineWidth=2;g.beginPath();g.moveTo(64+l,h);g.lineTo(x,top+30);g.stroke();g.fillStyle=pk(['#7a5cc0','#8e70d0','#634aa8','#a68ae0']);for(let j=0;j<9;j++){g.beginPath();g.ellipse(x+r()*6-3,top+j*4,3.2,2.6,0,0,7);g.fill()}}}),alphaTest:.5,side:T.DoubleSide,roughness:1,emissive:0x140c22}),
     soil:plain('#8d6a48',1)};
  return K};
 // cards crossed three ways, for blossom clumps and lavender bushes
 const cross=(()=>{const P=[],U=[],N=[];for(let k=0;k<3;k++){const a=k*Math.PI/3,x=Math.cos(a)*.5,z=Math.sin(a)*.5;for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){P.push((u-.5)*2*x,v-.5,(u-.5)*2*z);U.push(u,v);N.push(0,1,0)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g})();
 const houses=(g,k,list)=>{const S=kit()[k],by=S.fr.map(()=>[]),roofs=[],trim=[];for(const h of list){const i=Math.floor(r()*S.fr.length);by[i].push(h);
   if(S.roof)roofs.push({x:h.x,z:h.z,y:h.sy,sx:h.sx*1.04,sz:h.sz*1.04,sy:1.5+r()*.7});else{const s=Math.sign(h.x);trim.push({x:h.x,z:h.z,y:h.sy,sx:h.sx+.3,sz:h.sz+.3,sy:.22});if(r()<.6)trim.push({x:h.x+s*.8,z:h.z+ri(-1.5,1.5),y:h.sy,sx:h.sx*.5,sz:h.sz*.4,sy:1.6+r()*1.2})}}
  // the painted front faces the road; the other walls are plain
  by.forEach((l,i)=>{if(!l.length)return;const a=S.side[i%2];for(const s of [1,-1]){const q=l.filter(h=>Math.sign(h.x)===s);if(!q.length)continue;g.add(inst(unit,s>0?[a,S.fr[i],a,a,a,a]:[S.fr[i],a,a,a,a,a],q))}});
  if(roofs.length)g.add(inst(hip,S.roof,roofs));if(trim.length)g.add(inst(unit,S.side[1],trim))};
 const row=(step,gap,xs)=>{const l=[];for(let z=9;z<CH-8;z+=step+r()*gap)for(const s of [1,-1]){if(r()<.22)continue;const sx=ri(6,8),sz=ri(7.5,10),sy=ri(5,6.6);l.push({x:s*(xs+sx/2+r()*3),z:z+r()*4,sx,sy,sz})}return l};
 const clear=(hs,x,z,d=5.5)=>!hs.some(h=>Math.abs(h.x-x)<h.sx/2+1.5&&Math.abs(h.z-z)<h.sz/2+d-3);
 const palms=(g,l)=>{g.add(inst(veg.palm[0],mK,l.map(({c,...a})=>a)),inst(veg.palm[1],veg.mF,l))};
 const build={
  cairo(i){const g=new T.Group(),S=kit(),hs=row(15,9,17);houses(g,'cairo',hs);
   const pal=[];for(let z=6;z<CH;z+=12+r()*16)for(const s of [1,-1]){const x=s*(13.5+r()*2.5);if(r()<.65)pal.push({x,z,y:-.3,r:r()*6,s:.8+r()*.4,c:new T.Color().setHSL(.2,.3,.6+r()*.2)})}for(let k=0;k<30;k++){const x=(r()<.5?1:-1)*ri(30,85),z=r()*CH;pal.push({x,z,y:-.3,r:r()*6,s:.8+r()*.6,c:new T.Color().setHSL(.2,.3,.6+r()*.2)})}palms(g,pal);
   const sand=mat({color:0xc9a064,roughness:1}),dg=new T.SphereGeometry(1,18,8,0,6.2832,0,1.5708),du=[];for(let k=0;k<16;k++)du.push({x:(r()<.5?1:-1)*ri(130,230),z:r()*CH,y:-.6,sx:ri(14,30),sy:ri(1.5,5),sz:ri(20,40),r:r()*3});g.add(inst(dg,sand,du,0));
   const pg=new T.ConeGeometry(1,1,4,1,true);pg.rotateY(Math.PI/4);pg.translate(0,.5,0);{const u=pg.attributes.uv;for(let k=0;k<u.count;k++)u.setXY(k,u.getX(k)*16,u.getY(k)*4)}
   const s=i%2?1:-1,py=[{x:s*82,z:CH*.45,sx:58,sz:58,sy:50},{x:s*150,z:CH*.8,sx:46,sz:46,sy:40}];g.add(inst(pg,S.stone,py.map(p=>({...p,y:-1})),0));
   const ob=new T.CylinderGeometry(.42,.7,9,4);ob.rotateY(Math.PI/4);ob.translate(0,4.5,0);const tip=new T.ConeGeometry(.42,.9,4);tip.rotateY(Math.PI/4);tip.translate(0,9.45,0);const o=[{x:-s*13.8,z:CH*.62,y:-.2}];g.add(inst(ob,S.stone,o),inst(tip,mat({color:0xd9b45a,roughness:.3,metalness:.8}),o));return g},
  kyoto(i){const g=new T.Group(),S=kit(),hs=row(19,14,18);houses(g,'kyoto',hs);
   const trunk=new T.CylinderGeometry(.13,.24,2.6,7);trunk.translate(0,1.3,0);const br=new T.CylinderGeometry(.05,.11,1.8,5);br.translate(0,.9,0);br.rotateZ(.75);br.translate(0,2,0);
   const tr=[],fl=[];for(let z=5;z<CH;z+=9+r()*7)for(const s of [1,-1]){if(r()<.2)continue;const x=s*(13.4+r()*2),k=.85+r()*.45;if(!clear(hs,x,z,4))continue;tr.push({x,z,y:-.3,r:r()*6,s:k});for(let n=0;n<16;n++){const a=r()*6.283,d=Math.sqrt(r())*2.1*k;fl.push({x:x+Math.cos(a)*d,z:z+Math.sin(a)*d,y:-.3+(2.6+r()*1.5-d*.22)*k,r:r()*6,s:ri(1.3,2.1)*k})}}
   for(let n=0;n<260;n++){const x=(r()<.5?1:-1)*ri(32,95),z=r()*CH;fl.push({x,z,y:ri(1.6,3.6),r:r()*6,s:ri(2.2,3.6)});if(n%2===0)tr.push({x,z,y:-.3,s:.9})}
   g.add(inst(trunk,S.trunk,tr),inst(br,S.trunk,tr,0),inst(cross,S.sak,fl));
   // a torii gate beside the road and a five-storey pagoda further off
   const s=i%2?1:-1,post=new T.CylinderGeometry(.24,.3,6,12);post.translate(0,3,0);const tz=CH*.3,tx=s*15.5;g.add(inst(post,S.red,[{x:tx-2.1,z:tz},{x:tx+2.1,z:tz}]),inst(unit,S.red,[{x:tx,z:tz,y:4.6,sx:5,sy:.3,sz:.28},{x:tx,z:tz,y:5.85,sx:6.1,sy:.32,sz:.36}]),inst(unit,S.dark,[{x:tx,z:tz,y:6.17,sx:6.6,sy:.24,sz:.5}]));
   const px=-s*44,pz=CH*.7,body=[],eave=[];for(let f=0;f<5;f++){const w=7-f*.8,y=f*3.3;body.push({x:px,z:pz,y,sx:w*.7,sy:2.5,sz:w*.7});eave.push({x:px,z:pz,y:y+2.4,sx:w*1.15,sy:1.15,sz:w*1.15})}g.add(inst(unit,S.wood,body),inst(hip,S.jroof,eave),inst(unit,S.dark,[{x:px,z:pz,y:17.4,sx:.22,sy:4,sz:.22}]));
   const plots=[];for(let z=0;z<CH;z+=30)for(let k=0;k<3;k++){if(Math.abs(z+15-pz)>24)plots.push({x:52+k*27,z:z+15,y:-.3,sx:24,sz:27});plots.push({x:-60-k*27,z:z+15,y:-.3,sx:24,sz:27})}g.add(FARM.farm(plots,70+i));return g},
  provence(i){const g=new T.Group(),S=kit(),hs=[];for(let z=40;z<CH-20;z+=55+r()*70){const s=r()<.5?1:-1,x=s*(19+r()*8);hs.push({x,z,sx:ri(7,9),sy:ri(5,6.4),sz:ri(10,14)});if(r()<.6)hs.push({x:x+s*2,z:z+ri(11,14),sx:6,sy:ri(3.4,4.2),sz:7})}houses(g,'provence',hs);
   // lavender in long rows running away from the road, on bare reddish soil
   const lv=[],bed=[];for(const s of [1,-1])for(let z=2;z<CH;z+=2.6){let x=17;while(x<64){if(clear(hs,s*x,z,7))lv.push({x:s*(x+r()*.4),z:z+r()*.3,y:.28,r:r()*6,sx:ri(1.5,1.9),sy:ri(.75,1),sz:ri(1.5,1.9)});x+=1.6}}
   for(const s of [1,-1])for(let z=0;z<CH;z+=30)bed.push({x:s*41,z:z+15,y:-.3,sx:49,sy:.06,sz:30});g.add(inst(unit,S.soil,bed,0),inst(cross,S.lav,lv,0));
   const cg=new T.SphereGeometry(1,12,18);{const p=cg.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k),f=(1+.16*Math.sin(p.getX(k)*23+y*31)*Math.cos(p.getZ(k)*19-y*17))*(y>0?1-y*y*.55:1);p.setXYZ(k,p.getX(k)*f,y,p.getZ(k)*f)}cg.computeVertexNormals()}cg.translate(0,1,0);
   const cy=[];for(let z=4;z<CH;z+=8+r()*5)for(const s of [1,-1]){const x=s*(13.6+r()*.8);if(clear(hs,x,z,4)&&r()<.7)cy.push({x,z,y:-.2,sx:.7+r()*.2,sy:2.6+r()*1.2,sz:.7+r()*.2})}g.add(inst(cg,S.cyp,cy));
   const oak=[];for(let n=0;n<40;n++)oak.push({x:(r()<.5?1:-1)*ri(70,150),z:r()*CH,y:-.4,r:r()*6,s:ri(.9,1.5),c:new T.Color().setHSL(.23,.3,.5+r()*.2)});if(veg.oak[0])g.add(inst(veg.oak[0],mK,oak.map(({c,...a})=>a)));if(veg.oak[1])g.add(inst(veg.oak[1],veg.mL,oak));
   // one old windmill on the rise
   if(i%2===0){const wx=44,wz=CH*.5,tw=new T.CylinderGeometry(2.1,2.9,8,16);tw.translate(0,4,0);const cap=new T.ConeGeometry(2.4,2.2,16);cap.translate(0,9.1,0);g.add(inst(tw,plain('#d8cdb5'),[{x:wx,z:wz,y:-.3}]),inst(cap,S.dark,[{x:wx,z:wz,y:-.3}]));const sail=[];for(let k=0;k<4;k++){const q=new T.Mesh(new T.BoxGeometry(.9,6,.08),mat({color:0x8a7355,roughness:1}));q.geometry.translate(0,3.3,0);q.rotation.z=k*Math.PI/2+.35;q.position.set(wx,8,wz-2.75);bendy(q.material);g.add(q)}}
   return g}};
 // Mount Fuji, far behind the hills; it stays the same distance away
 let FJ=null;const fuji=()=>{if(FJ)return FJ;const prof=[];for(let k=0;k<=40;k++){const t=k/40;prof.push(new T.Vector2(330*Math.pow(1-t,1.75)+24*(1-t*.2),t*175))}const g=new T.LatheGeometry(prof,96),p=g.attributes.position,C=[],rock=new T.Color('#5f7196'),snow=new T.Color('#eef3fa'),haze=new T.Color('#b9cbe0'),c=new T.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),a=Math.atan2(z,x),edge=112+14*Math.sin(a*9)+9*Math.sin(a*23+1)+5*Math.sin(a*41);c.copy(y>edge?snow:rock).lerp(haze,clamp(.62-y/250,0,.6));C.push(c.r,c.g,c.b)}g.setAttribute('color',new T.Float32BufferAttribute(C,3));
  FJ=new T.Group();const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,fog:false}));m.position.set(-140,-12,820);FJ.add(m);FJ.visible=false;return FJ};
 return {build,fuji}})();
BUILD.cairo=i=>E3.build.cairo(i||0);BUILD.kyoto=i=>E3.build.kyoto(i||0);BUILD.provence=i=>E3.build.provence(i||0);
TH3.cairo={top:'#2f6fb4',hor:'#ead9b4',gr:'#c0a06c',sunC:'#fff0cf',sun:[.45,.68,-.5],si:3.5,hi:1.25,hemi:['#d6e4f0','#b89668'],fog:'#e0cea8',f:[130,900],exp:.9,hill:'#cbb088',ground:[1.3,1.02,.68],stars:0,cl:.25,left:false,mix:{0:4,1:4,2:3,3:2,4:.8,5:.8,6:.6},signs:[['Cairo','القاهرة · 12 km'],['Giza Pyramids','الأهرام · Exit 3'],['Nile Road','Keep right']]};
TH3.kyoto={top:'#4f86c6',hor:'#dfe8f2',gr:'#6f7a55',sunC:'#fff1e2',sun:[-.45,.66,-.45],si:3.2,hi:1.35,hemi:['#d8e6f4','#6e7450'],fog:'#d3deea',f:[150,900],exp:.92,hill:'#7d93a6',ground:[.4,.54,.2],stars:0,cl:.75,left:true,mix:{0:4,1:5,2:3,3:4,4:.6,5:.6},signs:[['Kyoto','京都 · 18 km'],['Sakura Valley','Exit 4, 1 km'],['Fuji Road','Keep left']]};
TH3.provence={top:'#2f77c0',hor:'#d9e6ea',gr:'#8a7a50',sunC:'#ffedc8',sun:[-.55,.55,-.45],si:3.6,hi:1.1,hemi:['#cfe2f4','#7a6a48'],fog:'#cdd9da',f:[170,900],exp:.9,hill:'#8d9c8a',ground:[.62,.55,.3],stars:0,cl:.5,left:false,mix:{0:5,1:5,2:3,3:3,4:.6,5:.6},signs:[['Avignon','24 km'],['Route de la Lavande','Sortie 7'],['Village du Mas','Keep right']]};
