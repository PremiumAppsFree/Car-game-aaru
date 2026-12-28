/* ---------- farm land with real crops, wild grass, and city street fronts ---------- */
const FARM=(()=>{let R0=7;const r=()=>{R0=(R0*16807)%2147483647;return R0/2147483647};
 const canvas=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
 // the ground of a plot: soil or water with rows of seedlings
 const soil=(base,dots,rows,water)=>canvas(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
  for(let i=0;i<2600;i++){g.fillStyle=r()<.5?'rgba(0,0,0,.10)':'rgba(255,240,200,.08)';g.fillRect(r()*w,r()*h,1+r()*4,1+r()*3)}
  for(let x=0;x<rows;x++){const cx=(x+.5)*w/rows;g.fillStyle=water?'rgba(150,185,195,.25)':'rgba(0,0,0,.22)';g.fillRect(cx-w/rows*.5,0,w/rows*.28,h);
   for(let y=0;y<h;y+=3){g.strokeStyle=dots[Math.floor(r()*dots.length)];g.lineWidth=1.6;g.beginPath();const px=cx+r()*5-2.5;g.moveTo(px,y+4);g.lineTo(px+r()*6-3,y-2-r()*3);g.stroke()}}});
 const blades=(cols,head)=>canvas(128,128,(g,w,h)=>{for(let i=0;i<70;i++){const x=14+r()*100,top=14+r()*50,lean=r()*34-17;g.strokeStyle=cols[Math.floor(r()*cols.length)];g.lineWidth=1.5+r()*2.2;g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x+lean*.2,(h+top)/2,x+lean,top);g.stroke();
   if(head&&r()<.55){g.fillStyle=head[Math.floor(r()*head.length)];for(let j=0;j<6;j++){g.beginPath();g.arc(x+lean+r()*8-4,top+r()*10-4,1.6+r()*2,0,7);g.fill()}}}});
 const card=(()=>{const P=[],U=[],N=[];for(let k=0;k<3;k++){const a=k*Math.PI/3,x=Math.cos(a)*.5,z=Math.sin(a)*.5;for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){P.push((u-.5)*2*x,v,(u-.5)*2*z);U.push(u,v);N.push(0,1,0)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g})();
 let M=null;const mats=()=>{if(M)return M;const P=m=>mat({map:m,roughness:1}),B=m=>mat({map:m,alphaTest:.4,side:T.DoubleSide,roughness:1});
  const G=['#3f7d1e','#5d9a2a','#7cb236','#2f6318'],Y=['#b9942f','#d6b24a','#8f7a28','#c9a53c'];
  M={ground:[P(soil('#4c5a2a',G,14)),P(soil('#7a6128',Y,12)),P(soil('#56611f',['#6d8f22','#c9b41c','#e0c81f'],10)),P(soil('#6b4a2e',['#4a3020','#8a6a44'],11)),mat({map:soil('#587e86',G,9,1),roughness:.18,metalness:.15})],
   crop:[B(blades(G)),B(blades(Y,['#d9b85a','#c49a38'])),B(blades(['#4f7d22','#6a9a2c'],['#f2d31b','#ffe23a','#e6bd10']))],
   wild:B(blades(['#56702a','#76913a','#96a24c','#a8914e','#47601f'])),mud:mat({color:0x57422c,roughness:1})};return M};
 const P1=()=>{const g=new T.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);return g};
 const tint=()=>new T.Color().setHSL(.14+r()*.14,.2,.78+r()*.2);
 // plots: list of {x,z,y,sx,sz}; crops grow on the ones near the road
 const farm=(list,seed)=>{R0=seed*977+13;const m=mats(),g=new T.Group(),by=[[],[],[],[],[]],cr=[[],[],[]],bund=[],pd=P1();
  for(const a of list){const t=[0,0,0,1,1,2,2,3,4][Math.floor(r()*9)];by[t].push({x:a.x,z:a.z,y:a.y,sx:a.sx,sz:a.sz,s:1,c:tint()});
   for(const s of [-1,1]){bund.push({x:a.x+s*(a.sx/2+.5),z:a.z,y:a.y,sx:.7,sy:.22+r()*.1,sz:a.sz+1.6,s:1},{x:a.x,z:a.z+s*(a.sz/2+.7),y:a.y,sx:a.sx,sy:.2,sz:.7,s:1})}
   if(a.x>0&&a.x<60&&t<3)for(let i=0,I=opt.q<1?6:9,J=opt.q<1?10:16;i<I;i++)for(let j=0;j<J;j++)cr[t].push({x:a.x+((i+.5)/I-.5)*a.sx+r()*.9-.45,z:a.z+((j+.5)/J-.5)*a.sz+r()*.7-.35,y:a.y,r:r()*6,sx:1.3+r()*.8,sy:(t===0?.55:.8)+r()*.35,sz:1.3+r()*.8,s:1,c:tint()})}
  by.forEach((l,t)=>{if(l.length)g.add(inst(pd,m.ground[t],l,0))});cr.forEach((l,t)=>{if(l.length)g.add(inst(card,m.crop[t],l,0))});
  const bd=new T.CylinderGeometry(.5,.72,1,4,1,false,Math.PI/4);bd.scale(1.4142,1,1.4142);bd.translate(0,.3,0);g.add(inst(bd,m.mud,bund,0));return g};
 // loose clumps of long grass in patches, so open ground is not a flat sheet
 const wild=(n,x0,x1,y,seed,len)=>{R0=seed*613+5;const l=[];for(let k=0,N=opt.q<1?n>>1:n;k<N;k++){const s=r()<.5?1:-1,x=x0+(x1-x0)*r()**1.4,z=r()*len,c=tint(),h=.3+r()*.5;for(let i=0;i<5;i++)l.push({x:s*(x+r()*3-1.5),z:z+r()*3-1.5,y,r:r()*6,sx:.8+r()*.8,sy:h*(.7+r()*.6),sz:.8+r()*.8,s:1,c})}return inst(card,mats().wild,l,0)};
 // shop fronts for the foot of the towers
 let S=null;const shops=()=>{if(S)return S;const names=['MARINE CAFE','BOOK HOUSE','CITY PHARMACY','SAGAR SWEETS','MOTO SPARES','FRESH MART','CHAI CORNER','LENS & FRAME'],cols=['#a82d22','#155e75','#2f6b34','#b7791f','#4b3a78','#22303a'];
  return S=[0,1].map(v=>mat({map:canvas(1024,128,(g,w,h)=>{g.fillStyle='#8d8981';g.fillRect(0,0,w,h);for(let i=0;i<5;i++){const x=i*w/5,c=cols[(i*2+v*3)%6];g.fillStyle='#2b2f33';g.fillRect(x+8,44,w/5-16,84);
    const l=g.createLinearGradient(0,48,0,120);l.addColorStop(0,'#c9dbe3');l.addColorStop(.5,'#587380');l.addColorStop(1,'#2e3e46');g.fillStyle=l;g.fillRect(x+14,50,w/5-28,74);g.fillStyle='#2b2f33';for(let q=1;q<4;q++)g.fillRect(x+14+q*(w/5-28)/4,50,3,74);
    // lit shelves of goods, and a glass door
    g.fillStyle='rgba(255,214,150,.22)';g.fillRect(x+14,50,w/5-28,74);for(const sy of [78,98,117]){g.fillStyle='rgba(40,30,22,.75)';g.fillRect(x+16,sy,w/5-62,2.5);for(let q=x+18;q<x+w/5-52;){const bw=4+r()*5,bh=7+r()*9;g.fillStyle=['#8a5a3c','#b08d57','#6d7f86','#9c4f46','#cfc6b4'][Math.floor(r()*5)];g.fillRect(q,sy-bh,bw,bh);q+=bw+1.5}}
    g.fillStyle='rgba(30,45,55,.8)';g.fillRect(x+w/5-44,56,28,68);g.strokeStyle='#c9ced2';g.lineWidth=2;g.strokeRect(x+w/5-44,56,28,68);g.fillStyle='#c9ced2';g.fillRect(x+w/5-40,90,3,12);
    g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=6;g.beginPath();g.moveTo(x+24,122);g.lineTo(x+66,52);g.stroke();
    g.fillStyle=c;g.fillRect(x+6,6,w/5-12,30);g.fillStyle='#fff';g.font='700 19px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(names[(i+v*4)%8],x+w/10,22);
    for(let q=0;q<10;q++){g.fillStyle=q%2?'#f1ede4':c;g.fillRect(x+8+q*(w/5-16)/10,38,(w/5-16)/10+1,13)}}}),roughness:.55})).map(m=>{m.emissive.set(0xffffff);m.emissiveMap=m.map;m.emissiveIntensity=.2;return m}) };
 const city=(list,seed)=>{R0=seed*331+9;const g=new T.Group(),S2=shops(),front=[[],[]],awn=[],bg=box(1,1,1);bg.translate(0,.5,0);
  for(const a of list){if(Math.abs(a.x)>40)continue;const s=Math.sign(a.x),x=a.x-s*(a.sx/2+.06),v=r()<.5?0:1;front[v].push({x,z:a.z,y:0,r:-s*Math.PI/2,sx:a.sz,sy:4.2,sz:1,s:1});awn.push({x:x-s*.6,z:a.z,y:4.15,sx:1.3,sy:.18,sz:a.sz,s:1,c:new T.Color(['#8c2a20','#1d5566','#315c34','#8a6520','#43365f'][Math.floor(r()*5)])})}
  const pl=new T.PlaneGeometry(1,1);pl.translate(0,.5,0);front.forEach((l,v)=>{if(l.length)g.add(inst(pl,S2[v],l,0))});g.add(inst(bg,mat({color:0xffffff,roughness:.7}),awn,0));return g};
 // upper storeys set back from the street, so the skyline is not a row of plain boxes
 const tiers=(list,seed)=>{R0=seed*71+3;const out=[],masts=[];for(const a of list){if(r()>.6)continue;const s=Math.sign(a.x),k=.45+r()*.3,h=a.sy*(.16+r()*.3),y=a.sy;out.push({x:a.x+s*a.sx*(1-k)/2,z:a.z+(r()-.5)*a.sz*(1-k),y,sx:a.sx*k,sz:a.sz*(k+.1),sy:h,s:1});if(r()<.4)masts.push({x:a.x+s*a.sx*(1-k)/2,z:a.z,y:y+h,sx:.25,sy:4+r()*9,sz:.25,s:1})}return [out,masts]};
 return {farm,wild,city,tiers,r}})();
