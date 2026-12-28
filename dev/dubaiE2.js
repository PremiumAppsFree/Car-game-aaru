/* ---- Dubai: sand haze, a second carriageway behind a palm median, a metro viaduct and rows of glass towers ---- */
E2.dubai=(()=>{const {rr,pick,ri,sh}=E2;let K=null,cnt=0;
 const skin=(gl,slab,mode)=>{const Q=E2.hiQ()?1:.5,mk=k=>{const c=document.createElement('canvas');c.width=c.height=1024*k;const g=c.getContext('2d');g.scale(k,k);return [c,g]},[a,C]=mk(Q),[b,E]=mk(.5),[d,R1]=mk(.5);
  C.fillStyle=gl[0];C.fillRect(0,0,1024,1024);E.fillStyle='#000';E.fillRect(0,0,1024,1024);R1.fillStyle='rgb(0,18,205)';R1.fillRect(0,0,1024,1024);
  for(let y=0;y<16;y++){const busy=rr()<.5?.5:.16;for(let x=0;x<16;x++){const k=.82+rr()*.36,l=C.createLinearGradient(0,y*64,0,y*64+64);l.addColorStop(0,sh(gl[1],k));l.addColorStop(1,sh(gl[0],k));C.fillStyle=l;C.fillRect(x*64,y*64,64,64);if(rr()<.12){C.fillStyle='rgba(225,220,205,.35)';C.fillRect(x*64,y*64,64,14+rr()*34)}
    if(rr()<busy){const w=rr(),L=w<.5?[255,205,140]:w<.85?[255,236,205]:[190,220,255],q=.35+rr()*.65;E.fillStyle=`rgb(${L.map(v=>v*q|0)})`;E.fillRect(x*64+3,y*64+12,58,44)}}}
  const line=(x,y,w,h,c)=>{C.fillStyle=c;C.fillRect(x,y,w,h);E.fillStyle='#000';E.fillRect(x,y,w,h);R1.fillStyle='rgb(0,120,40)';R1.fillRect(x,y,w,h)};
  for(let y=0;y<16;y++){line(0,y*64,1024,mode===1?5:13,slab);C.fillStyle='rgba(0,0,0,.3)';C.fillRect(0,y*64+(mode===1?5:13),1024,5)}for(let x=0;x<16;x++){line(x*64,0,mode===1?12:3,1024,mode===1?slab:sh(slab,.7))}
  const F=(c,s)=>tex(c,1,1,!!s),m=E2.reg(mat({map:F(a,1),emissiveMap:F(b,1),emissive:0xffffff,emissiveIntensity:.05,roughnessMap:F(d),metalnessMap:F(d),roughness:1,metalness:1,envMapIntensity:1.25}));m.userData={ni:1.15,di:.03,env:1.25};return m};
 // a tower is a section swept upwards; f(t) gives its size, turn and offset at height t
 const loft=(H,N,shape,f,{smooth=1,step=8,y0=0}={})=>{const p=[],n=[],u=[],rows=Math.max(2,Math.ceil(H/step)),pt=(i,j)=>{const t=j/rows,o=f(t),a=i/N*6.28318,[x,z]=shape(a),X=x*o.sx,Z=z*(o.sz??o.sx),c=Math.cos(o.r||0),s=Math.sin(o.r||0);return new T.Vector3(X*c-Z*s+(o.x||0),y0+H*t*(1)+(o.y?o.y(x,z)*t:0),X*s+Z*c+(o.z||0))};
  let per=[0];for(let i=0;i<N;i++)per.push(per[i]+pt(i,0).distanceTo(pt(i+1,0)));const nr=(i,j)=>{const a=pt(i-1,j),b=pt(i+1,j),c=pt(i,Math.max(0,j-1)),d=pt(i,Math.min(rows,j+1));return d.sub(c).cross(b.sub(a)).normalize()};
  for(let j=0;j<rows;j++)for(let i=0;i<N;i++){const A=pt(i,j),B=pt(i+1,j),C=pt(i+1,j+1),D=pt(i,j+1),fn=D.clone().sub(A).cross(B.clone().sub(A)).normalize(),V=[[D,i,j+1],[B,i+1,j],[A,i,j],[D,i,j+1],[C,i+1,j+1],[B,i+1,j]];for(const [v,a,b] of V){p.push(v.x,v.y,v.z);const q=smooth?nr(a,b):fn;n.push(q.x,q.y,q.z);u.push(per[a]/24,v.y/64)}}
  const top=[...Array(N)].map((_,i)=>pt(i,rows)),c=top.reduce((a,b)=>a.add(b),new T.Vector3()).multiplyScalar(1/N);for(let i=0;i<N;i++)for(const v of [c,top[(i+1)%N],top[i]]){p.push(v.x,v.y,v.z);n.push(0,1,0);u.push(.01,.002)}
  const g=new T.BufferGeometry();for(const [k,a,z] of [['position',p,3],['normal',n,3],['uv',u,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,z));g.userData.pt=(a,t)=>pt(a*N,t*rows);return g};
 const sq=e=>a=>{const c=Math.cos(a),s=Math.sin(a),k=(Math.abs(c)**e+Math.abs(s)**e)**(-1/e);return [c*k,s*k]},ell=a=>[Math.cos(a),Math.sin(a)];
 const box4=a=>{const c=Math.cos(a+.7854),s=Math.sin(a+.7854),k=1/Math.max(Math.abs(c),Math.abs(s));return [c*k,s*k]};
 const glue=l=>{const o=new T.BufferGeometry();for(const [k,z] of [['position',3],['normal',3],['uv',2]])o.setAttribute(k,new T.Float32BufferAttribute(l.flatMap(g=>Array.from(g.attributes[k].array)),z));return o};
 const atlas=()=>{const P=E2.painter();
  // 0: podium shop windows, four fronts of 512 x 256 (8 x 4 m); invented names
  const S=[['المرسى','AL MARSA CAFE','#0e3d3a','#f4e6c2'],['نخلة','NAKHLA SWEETS','#6a1f3c','#ffe9d0'],['صحراء','SAHRA TEXTILES','#143a63','#e8f3ff'],['لؤلؤة','LULUA GEMS','#1b1b1e','#ffd98a']];
  S.forEach(([ar,en,bg,fg],i)=>{const X=(i%4)*512,Y=0;P.stone(X,Y,512,256,'#cbbd9f',128,64,2,.05);P.r(X+20,Y+58,472,198,'#141a1d',{z:30,ro:.2});
   for(let k=0;k<4;k++){const x=X+26+k*117;P.grad(x,Y+64,110,186,'#40565e','#1c2528',{e:'#ffd9a0',z:44,ro:.05,me:.4});for(let q=0;q<5;q++){P.C.fillStyle=sh(pick(['#d8b27a','#b7534a','#4b86a0','#e8dcc2','#6f8f5a']),.6+rr()*.5);const w=12+rr()*16,h=20+rr()*56;P.C.fillRect(x+6+q*20,Y+246-h,w,h);P.E.fillStyle='rgba(120,70,30,.55)';P.E.fillRect(x+6+q*20,Y+246-h,w,h)}P.E.fillStyle='rgba(0,0,0,.25)';P.E.fillRect(x,Y+64,110,40)}
   P.r(X+20,Y+8,472,44,bg,{z:200,ro:.5});P.text(ar,X+150,Y+31,'700 34px Saira,system-ui,sans-serif',fg,{e:fg,dir:'rtl',max:170});P.text(en,X+350,Y+31,'700 27px Saira,sans-serif',fg,{e:fg,max:250})});
  // 256..768: pointed-arch arcade panel and plain stone, and a fine sun-screen
  P.stone(0,256,512,512,'#d6c8a8',128,64,2,.05);for(let k=0;k<3;k++)for(let j=0;j<2;j++){const x=30+k*160,y=300+j*250;for(const g of [P.C,P.H,P.E,P.R]){g.save();g.beginPath();g.moveTo(x,y+200);g.lineTo(x,y+60);g.quadraticCurveTo(x+4,y+18,x+66,y-14);g.quadraticCurveTo(x+128,y+18,x+132,y+60);g.lineTo(x+132,y+200);g.closePath();g.clip()}P.grad(x,y-20,132,220,'#54707a','#1a2529',{e:rr()<.6?'#ffcf8c':'#000',z:30,ro:.06,me:.5});for(let q=1;q<4;q++)P.r(x+q*33-2,y-20,4,220,'#a88b54',{z:80,ro:.4,me:.6});P.r(x,y+60,132,4,'#a88b54',{z:80,ro:.4,me:.6});for(const g of [P.C,P.H,P.E,P.R])g.restore()}
  P.r(512,256,512,512,'#e4dcc8',{z:190,ro:.7});for(let y=0;y<8;y++)for(let x=0;x<8;x++){const X=544+x*64,Y=288+y*64;for(const g of [P.C,P.H,P.E]){g.save();g.translate(X,Y);g.beginPath();for(let q=0;q<8;q++){const a=q*.7854,r=q%2?13:27;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath()}P.C.fillStyle='#27343a';P.C.fill();P.H.fillStyle='#202020';P.H.fill();P.E.fillStyle='#7a5226';P.E.fill();for(const g of [P.C,P.H,P.E])g.restore()}
  // concrete with formwork joints
  P.stone(1024,256,512,512,'#c2bcb0',256,128,2,.04);
  // road signs: white on blue, Arabic above English
  const sg=(x,y,ar,en,ar2,en2)=>{P.r(x,y,512,170,'#0a4f9c',{e:'#0b3a70',z:128,ro:.35});for(const g of [P.C]){g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(x+9,y+9,494,152)}const f='#fff',e='#8b9cc0';P.text(ar,x+480,y+46,'700 42px system-ui,sans-serif',f,{e,al:'right',dir:'rtl',max:260});P.text(en,x+30,y+48,'700 40px Saira,sans-serif',f,{e,al:'left',max:240});P.text(ar2,x+480,y+118,'600 36px system-ui,sans-serif',f,{e,al:'right',dir:'rtl',max:240});P.text(en2,x+30,y+120,'600 34px Saira,sans-serif',f,{e,al:'left',max:240})};
  sg(1536,256,'وسط المدينة','Downtown','المخرج ٧','Exit 7');sg(1536,426,'المرسى','Marina','٤ كم','4 km');sg(1536,596,'المطار','Airport','٢٢ كم','22 km');
  // metro train side: 512 x 128
  P.r(0,768,1024,128,'#dfe4e6',{z:150,ro:.25,me:.3});P.r(0,870,1024,14,'#1a7f8e',{z:150,ro:.3});for(let i=0;i<14;i++){const d=i%4===3;P.r(14+i*73,d?782:790,58,d?96:52,'#1a2a30',{e:'#f3ecd8',z:120,ro:.05,me:.5})}
  // billboards, 512 x 256, all invented
  const bb=(x,y,bg,a,b,c)=>{P.grad(x,y,512,256,bg[0],bg[1],{e:bg[2],ro:.5,z:128});P.text(a,x+256,y+96,'italic 800 66px Saira,sans-serif',c,{e:c,max:470});P.text(b,x+256,y+176,'600 34px Saira,sans-serif',c,{e:c,max:470})};
  bb(0,896,['#f08a24','#b3361c','#8a3a10'],'MIRAJ COLA','Cold as midnight',"#fff6e0");bb(512,896,['#12304f','#0a5f74','#0a3a50'],'DUNE AIR','Fly over the sand','#ffffff');bb(1024,896,['#efe6d2','#d8b771','#8a7448'],'QAMAR WATCHES','Made for the moon','#3a2410');bb(1536,768,['#2a0f3f','#a01c66','#5a1440'],'NOOR FESTIVAL','Lights on the creek','#ffe3f4');
  E2.swatches(P,1536,1280);const m=E2.reg(P.done());m.userData={ni:1.7,di:.12,env:.8};return m};
 const build=()=>{E2.seed(911);const m=atlas(),B=()=>E2.Mesh(1536,1280),A=E2.hiQ()?1:.6;
  const G1=skin(['#1d4a66','#7fb2cb'],'#dfe5e6',0),G2=skin(['#5a4426','#c9a26a'],'#e3d3b0',1),G3=skin(['#141e26','#4d6a7c'],'#7c8890',0);
  const N=Math.round(28*A)*2;const D=[];
  const reg=(g,mt,neon,r)=>D.push({g,m:mt,neon,r});
  // vertical and ring light strips that follow a tower
  const strips=(g,as,ts,col)=>{const p=[],c=[],C=new T.Color(col);const seg=(a,b,w)=>{const d=new T.Vector3().subVectors(b,a),o=new T.Vector3(a.x,0,a.z).normalize(),s=new T.Vector3().crossVectors(d,o).normalize().multiplyScalar(w);for(const v of [a.clone().add(s),a.clone().sub(s),b.clone().add(s),b.clone().add(s),a.clone().sub(s),b.clone().sub(s)]){v.addScaledVector(o,.35);p.push(v.x,v.y,v.z);c.push(C.r,C.g,C.b)}};
   for(const a of as)for(let j=0;j<12;j++)seg(g.userData.pt(a,j/12),g.userData.pt(a,(j+1)/12),.28);for(const t of ts)for(let i=0;i<32;i++)seg(g.userData.pt(i/32,t),g.userData.pt((i+1)/32,t),.5);
   const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('color',new T.Float32BufferAttribute(c,3));return q};
  let g=loft(205,N,sq(5),t=>({sx:14.5*(1-.22*t),r:t*1.35}),{step:7});reg(g,G1,strips(g,[.125,.375,.625,.875],[1],'#8fe2ff'),17);
  g=loft(168,N,ell,t=>({sx:17*(1-.35*t*t),sz:11*(1-.5*t*t),y:x=>x*22}),{step:12});reg(g,G2,strips(g,[],[.33,.66,1],'#ffc46a'),17);
  {const a=loft(150,4,box4,t=>({sx:9,sz:12,x:-6}),{smooth:0,step:150}),b=loft(196,4,box4,t=>({sx:8,sz:9,x:7,z:-2}),{smooth:0,step:196}),c=loft(104,4,box4,t=>({sx:7,sz:15,x:2,z:4}),{smooth:0,step:104}),s=loft(34,8,ell,t=>({sx:.9*(1-t)+.08,x:7,z:-2}),{y0:196,step:17}),q=glue([a,b,c,s]);q.userData.pt=b.userData.pt;reg(q,G3,strips(q,[0,.25,.5,.75],[1],'#ffffff'),19)}
  g=loft(132,N,sq(3),t=>({sx:15+1.8*Math.sin(t*19),sz:12+1.8*Math.sin(t*19+1)}),{step:3.5});reg(g,G1,strips(g,[],[1],'#79ffd6'),18);
  {const a=loft(150,N,ell,t=>({sx:12.5}),{step:75}),b=loft(9,N,ell,t=>({sx:12.5+3.2*Math.sin(t*1.57)}),{y0:150,step:3});g=glue([a,b]);g.userData.pt=a.userData.pt;reg(g,G2,strips(g,[],[.5,1],'#ff9ad5'),16)}
  g=loft(184,6,ell,t=>({sx:12+7*Math.sin(Math.PI*Math.min(1,t*1.12)),r:.3}),{smooth:0,step:46});reg(g,G3,strips(g,[0,1/6,1/3,.5,2/3,5/6],[],'#5aa8ff'),18);
  const neonM=bendy(new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:true}));
  // podiums: arcade and shops with real columns, canopy and recessed glass; 24 m long, front on +z
  const pod=v=>{const b=B(),W=12;for(let i=0;i<3;i++){const x=-W+i*8,c=(i+v)%4;b.q([x+.4,.3,-1.4],[x+7.6,.3,-1.4],[x+7.6,3.5,-1.4],[x+.4,3.5,-1.4],[c*512+20,60,c*512+492,254]);b.box(x+.3,x+7.7,3.5,4.5,-1.4,.15,{f:[c*512+20,8,c*512+492,52],d:'cream',u:'stone'},1,{under:1})}
   for(let i=0;i<4;i++){const x=-W+i*8;b.box(x-.45,x+.45,0,4.6,-.6,.35,[1040,270,1130,740]);b.box(x-.6,x+.6,0,.5,-.7,.5,'stone')}
   b.box(-W,W,0,.3,-16,.6,'concrete');b.box(-W-.3,W+.3,4.5,5.1,-16,2.2,{f:'cream',d:'cream',t:'concrete',u:'white'},1,{under:1});for(let i=0;i<9;i++)b.box(-W+1.5+i*2.6,-W+2+i*2.6,4.44,4.5,1.2,1.7,'lamp',1,{under:1});
   const u=v%2?[0,256,512,768]:[512,256,1024,768];for(let i=0;i<3;i++)b.q([-W+i*8,5.1,0],[-W+i*8+8,5.1,0],[-W+i*8+8,13.1,0],[-W+i*8,13.1,0],u);for(const s of [0,1]){const x=s?W:-W;s?b.q([x,0,0],[x,0,-16],[x,13.1,-16],[x,13.1,0],u):b.q([x,0,-16],[x,0,0],[x,13.1,0],[x,13.1,-16],u)}b.box(-W-.3,W+.3,13.1,14,-16,.3,{d:'cream',t:'concrete'});return b.done()};
  // the metro: pier, 30 m of deck, and a five-car train
  const via=()=>{const b=B(),c=[1030,262,1530,760];b.geo(cyl(1,1.15,7.6,14),'concrete',0,3.8,0);b.box(-3.6,3.6,7.4,8.2,-1.1,1.1,c);b.box(-2.2,2.2,6.8,7.4,-1,1,c);for(const [x0,x1,y0,y1] of [[-3.2,3.2,8.2,9.3]])for(let i=0;i<3;i++)b.box(x0,x1,y0,y1,-15+i*10,-5+i*10,{l:c,r:c,t:'concrete',d:null,u:c},1,{under:1});for(const s of [1,-1])for(let i=0;i<3;i++)b.box(s*4.3-.12,s*4.3+.12,9,10.2,-15+i*10,-5+i*10,{l:'cream',r:'cream',t:'cream',d:null,u:'cream'});for(const s of [1,-1])b.box(Math.min(s*3.1,s*4.4),Math.max(s*3.1,s*4.4),9,9.3,-15,15,{d:'cream',f:null,b:null,u:'concrete'},1,{under:1});return b.done()};
  const train=()=>{const b=B();for(let i=0;i<5;i++){const z=i*17,u=[0,768,1024,896];b.box(-1.4,1.4,9.8,13,z,z+16.4,{l:u,r:[1024,768,0,896],t:'white',f:i===4?'glass':'steel',b:i?'steel':'glass',u:'black'},1,{under:1})}return b.done()};
  // gantry over the road, readable from behind the car; a lamp mast for the median; an overpass
  const gantry=v=>{const b=B();for(const x of [-10.2,10.2]){b.box(x-.22,x+.22,0,7.7,-.22,.22,'steel');b.box(x-.45,x+.45,0,.7,-.45,.45,'concrete')}for(const y of [6.1,7.6])b.box(-10.2,10.2,y-.09,y+.09,-.09,.09,'steel',1,{under:1});for(let i=0;i<12;i++)b.bar([-10.2+i*1.7,i%2?6.1:7.6,0],[-8.5+i*1.7,i%2?7.6:6.1,0],.05,'steel');[[-5.1,v],[4.9,v+1]].forEach(([x,k])=>{const y=256+(k%3)*170;b.box(x-3.9,x+3.9,5.6,8.2,-.32,-.2,{b:[1537,y+1,2047,y+169],d:'steel'});b.box(x-3.7,x+3.7,5.35,5.45,-1.1,-.9,'lamp',1,{under:1})});return b.done()};
  const mast=()=>{const b=B();b.geo(cyl(.08,.2,11,8),'steel',0,5.5,0);for(const s of [1,-1]){b.bar([0,10.6,0],[s*3.4,11.4,0],.07,'steel');b.box(s*3.6-.6,s*3.6+.6,11.3,11.45,-.2,.2,{d:'steel',u:'lamp'},1,{under:1})}return b.done()};
  const over=()=>{const b=B(),c=[1030,262,1530,760];for(let i=0;i<9;i++)b.box(-72+i*16,-56+i*16,6.7,8,-6,6,{f:c,b:c,t:'black',u:c,d:null},1,{under:1});for(let i=0;i<9;i++)for(const z of [-6,5.8])b.box(-72+i*16,-56+i*16,8,9,z,z+.2,'cream');for(const x of [-60,-36,-11.6,11.6,34,60])for(const z of [-3.5,3.5]){b.geo(cyl(.7,.7,6.7,12),'concrete',x,3.35,z);}for(const x of [-60,-36,-11.6,11.6,34,60])b.box(x-1,x+1,5.9,6.7,-5.4,5.4,c,1,{under:1});for(let i=-5;i<=5;i++)b.box(i*1.6-.3,i*1.6+.3,6.62,6.7,-5.4,-5.2,'lamp',1,{under:1});return b.done()};
  const bill=v=>{const b=B(),u=[[0,896,512,1152],[512,896,1024,1152],[1024,896,1536,1152],[1536,768,2048,1024]][v];b.geo(cyl(.4,.5,9,10),'steel',0,4.5,0);b.box(-7,7,9,16,-.4,.4,{b:u,f:u,d:'steel'},1,{under:1});for(let i=-2;i<=2;i++)b.box(i*2.8-.3,i*2.8+.3,8.7,8.9,-1.6,-1.2,'lamp');return b.done()};
  return {m,D,neonM,pod:[0,1,2,3].map(pod),via:via(),train:train(),gan:[0,1,2].map(gantry),mast:mast(),over:over(),bill:[0,1,2,3].map(bill)}};
 return {
  night(n){if(K)K.neonM.color.setScalar(n?(opt.q>=1?3:1.2):.55)},
  build(){K??=build();const g=new T.Group(),ci=cnt++%3,G=E2.ground();E2.seed(4001+ci*77);const {m,D}=K;
   // shoulder, median with lawn, the opposite carriageway, promenade in front of the towers
   E2.flat(g,[[14.6,31.6,0,CH,.03]],G.tar,6);E2.flat(g,[[9.3,10.4,0,CH,.1],[13.6,14.6,0,CH,.1],[-15.4,-9.3,0,CH,.1],[36,44,0,CH,.06],[-44,-28,0,CH,.06]],G.pave,3);E2.kerbs(g,[[9.25,0,CH,1],[-9.25,0,CH,-1]]);
   const lm=G.lawn??=mat({map:tGr,color:0xb9c08a,roughness:1});E2.flat(g,[[10.4,13.6,0,CH,.12],[32,36,0,CH,.05],[-27,-15.4,0,CH,.05]],lm,4);
   const mk=[];for(let z=0;z<CH;z+=12)for(const x of [18.6,22.6,26.6])mk.push([x-.07,x+.07,z,z+4.5,.05]);for(const x of [15.1,31.1])mk.push([x-.08,x+.08,0,CH,.05]);E2.flat(g,mk,G.white,4,50);
   // towers: a row each side on podiums, and a paler row behind
   const T1={},P1={},put=(k,a)=>(T1[k]??=[]).push(a);let last=-1;
   for(const s of [1,-1])for(let z=24;z<CH;z+=s>0?50:60){let k;do k=Math.floor(rr()*6);while(k===last);last=k;const x=s*(s>0?66:62)+s*rr()*6,sc=.72+rr()*.5;put(k,{x,z,r:rr()*6,s:1,sx:1,sy:sc,c:new T.Color().setHSL(.1,.08*rr(),.86+rr()*.14)});const v=Math.floor(rr()*4);(P1[v]??=[]).push({x:s*(s>0?46:44.5),z,r:-s*Math.PI/2},{x:s*(s>0?46:44.5),z:z+24.6,r:-s*Math.PI/2});if(rr()<.8)put(Math.floor(rr()*6),{x:s*(125+rr()*70),z:z+rr()*30,r:rr()*6,s:1,sx:1.15,sy:.7+rr()*.75})}
   for(const k in T1){g.add(inst(D[k].g,D[k].m,T1[k],0));g.add(inst(D[k].neon,K.neonM,bare(T1[k]),0))}for(const k in P1)E2.cells(g,K.pod[k],m,P1[k]);
   // metro on the right: piers every 30 m and a train that comes towards you
   E2.cells(g,K.via,m,Array.from({length:20},(_,i)=>({x:-21,z:15+i*30})),[7,9.3,28]);const tr=new T.Mesh(K.train,m);tr.frustumCulled=false;g.add(tr);E2.MV.push(t=>{const q=(200-ci*600-t*17)%1800;tr.position.set(-21,0,((q+1800)%1800)-600);tr.visible=tr.position.z>-90&&tr.position.z<600});
   // cars on the other side, moving towards you
   const cars=[];for(const [x,d] of [[16.6,0],[20.6,20],[24.6,45],[28.8,10]])for(let z=d;z<CH;z+=95+Math.floor(rr()*4)*12)cars.push({x,z,r:Math.PI,c:new T.Color(['#e9ecec','#1b1e22','#c9ced1','#7c1a1a','#28415c','#d8c9a4'][(z*7+x*3|0)%6])});const cg=inst(E2.farCar(),mV,cars,0);const carO=[0];g.add(cg);E2.MV.push(t=>{cg.position.z=-((t*27)%CH)});const cg2=inst(E2.farCar(),mV,cars,0);if(ci===2){cg2.position.z=CH;g.add(cg2);E2.MV.push(t=>{cg2.position.z=CH-((t*27)%CH)})}
   // palms, masts, signs, bridge
   const pa=[];for(let z=6;z<CH;z+=14)pa.push({x:12+ri(-.3,.3),z,y:.05,r:rr()*6,s:.95+rr()*.25});for(let z=10;z<CH;z+=22){pa.push({x:-12.6,z,y:.05,r:rr()*6,s:.85+rr()*.2});pa.push({x:34,z:z+8,y:0,r:rr()*6,s:.9+rr()*.3})}g.add(inst(veg.palm[0],mK,pa),inst(veg.palm[1],veg.mF,pa));
   g.add(inst(veg.bush[1],veg.mL,Array.from({length:60},(_,i)=>({x:i%2?12+ri(-1,1):-16.5+ri(-1,1),z:i*10+rr()*6,y:.05,r:rr()*6,s:.5+rr()*.35})),0));
   const ma=[];for(let z=20;z<CH;z+=40)ma.push({x:9.9,z});E2.cells(g,K.mast,m,ma);g.add(inst(K.gan[ci],m,[{x:0,z:300}],0));if(ci!==1)g.add(inst(K.over,m,[{x:0,z:470}],1));g.add(inst(K.bill[ci],m,[{x:36.5,z:120,r:.35},{x:-31,z:395,r:-.3}],0),inst(K.bill[(ci+2)%4],m,[{x:36.5,z:520,r:.35}],0));
   const pl=[];for(const a of ma)pl.push([4.5,a.z,16,24,'#ffd49a'],[20,a.z,16,24,'#ffd49a']);for(const s of [1,-1])for(let z=30;z<CH;z+=30)pl.push([s*39,z,16,26,'#ffb870']);E2.pools(g,pl);
   const pe=[];for(const s of [1,-1])for(let z=4;z<CH-14;z+=9+rr()*16)pe.push({x:s>0?14.1:-(11+rr()*3.6),y:.1,z,s:.95+rr()*.1,b:rr()<.5,rg:6+rr()*7,st:rr()<.15});E1.crowd(g,pe,'b',[6,7,6,5,1,6,7,3]);return E2.seal(g)}}})();
