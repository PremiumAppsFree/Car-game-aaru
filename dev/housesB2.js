/* ---------- Team B2: houses, conifers, mountains, scattered verge detail ----------
   Every building is merged into one mesh per design and drawn instanced. Walls and roofs
   sample a small atlas of real-world surfaces (stone, planks, logs, plaster, clay tiles,
   slate, shingles, corrugated metal, snow) mapped by position in metres, so a texture keeps
   its size on every wall. Glass is a separate mesh; half the windows glow at night. */
const HB2=(()=>{
 const N=4,S=256,R0=(()=>{let x=99;return ()=>((x=(x*16807)%2147483647)/2147483647)})();
 const ID={stone:0,plank:1,plaster:2,tile:3,slate:4,snow:5,brick:6,log:7,board:8,metal:9,wood:10,shingle:11,thatch:12,render:13,paint:14,rock:15};
 const rr=(a,b)=>a+(b-a)*R0(),jit=(c,k)=>{const v=(R0()-.5)*k;return c.map(x=>Math.max(0,Math.min(255,x+v)))};
 const atlas=cv(N*S,N*S,(g)=>{
  const cell=(i,f)=>{const x=(i%N)*S,y=Math.floor(i/N)*S;g.save();g.beginPath();g.rect(x,y,S,S);g.clip();g.translate(x,y);f(g);g.restore()};
  const noise=(lo,hi,a=1)=>{const d=g.getImageData(0,0,1,1);for(let k=0;k<2600*a;k++){const v=rr(lo,hi);g.fillStyle=`rgba(${v},${v},${v},.12)`;g.fillRect(rr(0,S),rr(0,S),rr(1,3),rr(1,3))}};
  const fill=c=>{g.fillStyle=c;g.fillRect(0,0,S,S)};
  // 0 dry-laid stone
  cell(0,g=>{fill('#57524b');for(let r=0;r<9;r++){let x=-rr(0,30);const h=S/9;while(x<S){const w=rr(30,62),c=jit([150,142,130],70);g.fillStyle=`rgb(${c})`;const y=r*h+rr(1,4);g.beginPath();g.roundRect?g.roundRect(x+2,y,w-4,h-4,7):g.rect(x+2,y,w-4,h-4);g.fill();g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+5,y+2,w-12,3);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x+4,y+h-9,w-8,4);x+=w}}noise(60,200)});
  // 1 horizontal lap siding / planks
  cell(1,g=>{for(let r=0;r<8;r++){const c=jit([196,190,180],26);g.fillStyle=`rgb(${c})`;g.fillRect(0,r*32,S,32);g.fillStyle='rgba(0,0,0,.42)';g.fillRect(0,r*32+29,S,3);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,r*32,S,3);for(let k=0;k<14;k++){g.fillStyle=`rgba(80,60,40,${rr(.03,.1)})`;g.fillRect(rr(0,S),r*32+rr(4,26),rr(30,140),1)}g.fillStyle='rgba(0,0,0,.3)';g.fillRect(rr(0,S),r*32,2,29)}});
  // 2 lime plaster (tinted by colour)
  cell(2,g=>{fill('#e9e6e0');noise(150,255,2);for(let k=0;k<30;k++){g.fillStyle=`rgba(120,110,95,${rr(.02,.06)})`;g.beginPath();g.arc(rr(0,S),rr(0,S),rr(8,40),0,7);g.fill()}});
  // 3 clay barrel tiles
  cell(3,g=>{fill('#5a2a18');for(let r=0;r<7;r++)for(let c=0;c<8;c++){const x=c*32+(r%2)*16,y=r*36.6,col=jit([178,84,48],46),gr=g.createLinearGradient(x,0,x+32,0);gr.addColorStop(0,`rgb(${col.map(v=>v*.62)})`);gr.addColorStop(.45,`rgb(${col})`);gr.addColorStop(1,`rgb(${col.map(v=>v*.55)})`);g.fillStyle=gr;g.fillRect(x+1,y,30,40);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+1,y+33,30,4);g.fillStyle='rgba(30,30,20,.12)';g.fillRect(x+rr(2,20),y+rr(4,30),rr(3,9),rr(3,9))}});
  // 4 slate
  cell(4,g=>{fill('#26292c');for(let r=0;r<10;r++)for(let c=-1;c<6;c++){const x=c*48+(r%2)*24,y=r*25.6,col=jit([84,88,94],30);g.fillStyle=`rgb(${col})`;g.fillRect(x+1,y+1,46,24);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+2,y+2,44,3)}});
  // 5 snow
  cell(5,g=>{fill('#eef3f7');for(let k=0;k<60;k++){g.fillStyle=`rgba(150,175,200,${rr(.03,.09)})`;g.beginPath();g.ellipse(rr(0,S),rr(0,S),rr(10,50),rr(5,20),rr(0,3),0,7);g.fill()}for(let k=0;k<500;k++){g.fillStyle='rgba(255,255,255,.9)';g.fillRect(rr(0,S),rr(0,S),1,1)}});
  // 6 brick
  cell(6,g=>{fill('#b9afa1');for(let r=0;r<12;r++)for(let c=-1;c<5;c++){const x=c*64+(r%2)*32,y=r*21.33,col=jit([150,66,44],46);g.fillStyle=`rgb(${col})`;g.fillRect(x+2,y+2,60,18)}noise(80,200)});
  // 7 round logs
  cell(7,g=>{fill('#2c1e14');for(let r=0;r<6;r++){const y=r*42.6,col=jit([150,104,66],30),gr=g.createLinearGradient(0,y,0,y+42);gr.addColorStop(0,`rgb(${col.map(v=>v*.5)})`);gr.addColorStop(.4,`rgb(${col})`);gr.addColorStop(1,`rgb(${col.map(v=>v*.45)})`);g.fillStyle=gr;g.fillRect(0,y+1,S,40);for(let k=0;k<10;k++){g.fillStyle=`rgba(60,40,25,${rr(.08,.2)})`;g.fillRect(rr(0,S),y+rr(8,34),rr(20,90),1.5)}}});
  // 8 vertical board and batten
  cell(8,g=>{for(let c=0;c<8;c++){const col=jit([170,150,128],30);g.fillStyle=`rgb(${col})`;g.fillRect(c*32,0,32,S);for(let k=0;k<10;k++){g.fillStyle=`rgba(70,50,30,${rr(.05,.12)})`;g.fillRect(c*32+rr(3,28),rr(0,S),1,rr(30,120))}g.fillStyle='rgba(0,0,0,.35)';g.fillRect(c*32+28,0,4,S);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(c*32+24,0,3,S)}});
  // 9 corrugated metal
  cell(9,g=>{for(let x=0;x<S;x++){const v=150+60*Math.sin(x/S*Math.PI*2*16);g.fillStyle=`rgb(${v},${v+3},${v+6})`;g.fillRect(x,0,1,S)}for(let k=0;k<40;k++){g.fillStyle=`rgba(120,70,40,${rr(.04,.12)})`;g.fillRect(rr(0,S),rr(0,S),rr(2,10),rr(20,90))}});
  // 10 dark timber
  cell(10,g=>{fill('#6c4a32');for(let k=0;k<120;k++){g.fillStyle=`rgba(${rr(30,90)},${rr(20,60)},${rr(10,40)},.25)`;g.fillRect(0,rr(0,S),S,rr(1,3))}});
  // 11 wooden shingles
  cell(11,g=>{fill('#2a2119');for(let r=0;r<11;r++){let x=-rr(0,20);while(x<S){const w=rr(14,26),col=jit([118,96,78],40);g.fillStyle=`rgb(${col})`;g.fillRect(x+1,r*23.3,w-2,22);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x+1,r*23.3+18,w-2,4);x+=w}}});
  // 12 thatch
  cell(12,g=>{fill('#6e5a35');for(let k=0;k<1600;k++){const x=rr(0,S),y=rr(0,S),c=jit([176,148,92],60);g.strokeStyle=`rgba(${c},.6)`;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-3,3),y+rr(8,22));g.stroke()}});
  // 13 cement render
  cell(13,g=>{fill('#c9c6c0');noise(120,230,2.5);for(let k=0;k<12;k++){g.fillStyle=`rgba(90,85,80,${rr(.03,.08)})`;g.fillRect(rr(0,S),rr(0,S),rr(2,5),rr(30,140))}});
  // 14 painted wood (frames, rails): near white so colour sets it
  cell(14,g=>{fill('#f1f0ec');noise(200,255,.6)});
  // 15 rock
  cell(15,g=>{fill('#77736d');for(let k=0;k<90;k++){const c=jit([120,116,110],60);g.fillStyle=`rgba(${c},.5)`;g.beginPath();g.ellipse(rr(0,S),rr(0,S),rr(6,40),rr(4,18),rr(0,3),0,7);g.fill()}noise(50,200,2)});
 });
 const tA=tex(atlas);tA.wrapS=tA.wrapT=T.ClampToEdgeWrapping;
 const ROOF=[3,4,9,11,12].map(String);
 const wrap=m=>{const prev=m.onBeforeCompile;m.onBeforeCompile=(q,r)=>{prev&&prev(q,r);
  q.vertexShader='attribute float mt;varying vec3 vP;varying vec3 vNo;varying float vM;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vNo=normal;vM=mt;');
  q.fragmentShader='varying vec3 vP;varying vec3 vNo;varying float vM;\n'+q.fragmentShader.replace('#include <map_fragment>',`{
   float SC[16]=float[16](1.8,1.25,2.6,1.5,1.3,3.2,1.3,1.5,1.4,1.6,1.,1.2,2.,2.4,1.,3.);
   int k=int(vM+.5);vec3 an=abs(vNo);bool roof=(k==3||k==4||k==9||k==11||k==12);
   vec2 tp=an.y>max(an.x,an.z)?(roof&&an.x<an.z?vP.xz:vP.zx):(an.x>an.z?vP.zy:vP.xy);tp/=SC[k];
   vec2 cell=vec2(float(k-4*(k/4)),float(k/4));vec2 uA=vec2((cell.x+.03+fract(tp.x)*.94)/4.,1.-(cell.y+.03+(1.-fract(tp.y))*.94)/4.);
   vec4 tx=textureGrad(map,uA,dFdx(tp)*.235,dFdy(tp)*.235);diffuseColor*=tx;}`)};
  return m};
 const wall=wrap(mat({map:tA,vertexColors:true,roughness:.9,envMapIntensity:.35}));
 wall.name='hb2-wall';
 const glass=mat({color:0x2b3a44,roughness:.08,metalness:.35,envMapIntensity:1.4,emissive:0xffb565,emissiveIntensity:0});glass.name='hb2-glass';
 {const prev=glass.onBeforeCompile;glass.onBeforeCompile=(q,r)=>{prev&&prev(q,r);q.vertexShader='attribute float mt;varying float vLt;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLt=mt;');q.fragmentShader='varying float vLt;\n'+q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=vLt;')}}
 const lit=glass;
 // ---- merge parts: [geometry, colour, surface, x,y,z, rx,ry,rz, sx,sy,sz]
 const bake=parts=>{const p=[],n=[],c=[],t=[],M4=new T.Matrix4(),e=new T.Euler(),q=new T.Quaternion(),C=new T.Color();
  for(const [g0,col,mt,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1] of parts){const g=g0.index?g0.toNonIndexed():g0.clone();M4.compose(new T.Vector3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),new T.Vector3(sx,sy,sz));g.applyMatrix4(M4);if(!g.attributes.normal)g.computeVertexNormals();
   const a=g.attributes;C.set(col);for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));c.push(C.r,C.g,C.b);t.push(typeof mt==='number'?mt:ID[mt]??14)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('mt',new T.Float32BufferAttribute(t,1));g.computeBoundingSphere();return g};
 const B=(x,y,z)=>new T.BoxGeometry(x,y,z),C=(a,b,h,s=10)=>new T.CylinderGeometry(a,b,h,s);
 const tri=(w,h,d)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false})};
 const FACE={'+z':0,'+x':Math.PI/2,'-z':Math.PI,'-x':-Math.PI/2};
 // one house under construction
 const house=()=>{const P=[],G=[],L=[],chim=[];let nw=0;
  const at=(face,u,y,off=0)=>{const a=FACE[face];return [Math.sin(a)*off+Math.cos(a)*u,y,Math.cos(a)*off-Math.sin(a)*u,a]};
  const o={P,G,L,chim,
   add(...a){P.push(a);return o},
   // a window centred at u along the wall, sill height y, in the wall plane that is `off` from the centre
   win(face,off,u,y,w,h,{frame='#f2efe8',shut=null,snow=false,grill=false,sill=true,lit=null}={}){const [x0,,z0,a]=at(face,u,0,off),put=(g,col,mt,lx,ly,lz)=>{const cx=Math.cos(a),sx=Math.sin(a);P.push([g,col,mt,x0+cx*lx+sx*lz,y+ly,z0-sx*lx+cx*lz,0,a,0])};
    const f=.08,dp=.14;put(B(w+f*2,f,dp),frame,'paint',0,h+f/2,.02);put(B(w+f*2,f,dp),frame,'paint',0,-f/2,.02);put(B(f,h,dp),frame,'paint',-w/2-f/2,h/2,.02);put(B(f,h,dp),frame,'paint',w/2+f/2,h/2,.02);put(B(.045,h,.06),frame,'paint',0,h/2,.03);put(B(w,.045,.06),frame,'paint',0,h*.62,.03);
    if(sill){put(B(w+.3,.07,.24),'#d8d4cc','render',0,-.1,.09);if(snow)put(B(w+.24,.09,.2),'#ffffff','snow',0,-.02,.09)}
    if(shut){put(B(w*.5,h,.05),shut,'board',-w*.75-f,h/2,.04);put(B(w*.5,h,.05),shut,'board',w*.75+f,h/2,.04)}
    if(grill)for(let i=1;i<5;i++)put(C(.012,.012,h,5),'#2a2a2a','paint',-w/2+i*w/5,h/2,.06);
    G.push([B(w,h,.03),'#fff',(lit??(nw++%5<3))?1:0,x0+Math.sin(a)*-.02,y+h/2,z0+Math.cos(a)*-.02,0,a,0]);return o},
   door(face,off,u,w=1,h=2.1,col='#5b3a26',canopy=null,y0=0){const [x0,,z0,a]=at(face,u,0,off),cx=Math.cos(a),sx=Math.sin(a),put=(g,c,mt,lx,ly,lz)=>P.push([g,c,mt,x0+cx*lx+sx*lz,y0+ly,z0-sx*lx+cx*lz,0,a,0]);
    put(B(w,h,.08),col,'board',0,h/2,.02);put(B(w+.24,.1,.16),'#efece6','paint',0,h+.05,.04);put(B(.1,h,.16),'#efece6','paint',-w/2-.05,h/2,.04);put(B(.1,h,.16),'#efece6','paint',w/2+.05,h/2,.04);put(C(.035,.035,.05,8),'#c9a95a','paint',w*.36,h*.48,.09);
    if(!y0)put(B(w+.4,.16,.5),'#8c8780','render',0,.08,.3);
    if(canopy){put(B(w+.9,.08,.9),canopy,'render',0,h+.42,.45);if(canopy==='snow')put(B(w+.8,.12,.8),'#fff','snow',0,h+.52,.45)}return o},
   // gable roof, ridge along z
   gable(w,d,wh,pitch,{over=.6,oz=.6,mt='tile',col='#ffffff',snow=0,gm='plaster',gc='#ffffff',fascia='#5a3a26'}={}){const a=pitch*Math.PI/180,rise=w/2*Math.tan(a),hw=w/2+over,L=hw/Math.cos(a),th=.16,D=d+oz*2;
    for(const s of [1,-1]){const cx=s*hw/2,cy=wh+rise-hw*Math.tan(a)/2;P.push([B(L,th,D),col,mt,cx-s*Math.sin(a)*th/2,cy+Math.cos(a)*th/2,0,0,0,-s*a]);
     P.push([B(L,.06,.18),fascia,'wood',cx,cy-.05,D/2-.05,0,0,-s*a],[B(L,.06,.18),fascia,'wood',cx,cy-.05,-D/2+.05,0,0,-s*a]);
     P.push([B(.12,.22,D),fascia,'wood',s*(hw-.04),wh-over*Math.tan(a)-.08,0]);
     if(snow){const t2=.14+.12*snow;P.push([B(L*.985,t2,D-.06),'#ffffff','snow',cx-s*Math.sin(a)*(th+t2/2),cy+Math.cos(a)*(th+t2/2),0,0,0,-s*a]);P.push([C(t2*.62,t2*.62,D-.1,8),'#ffffff','snow',s*(hw-.02),wh-over*Math.tan(a)+.02,0,Math.PI/2,0,0])}}
    P.push([B(.24,.22,D+.02),snow?'#ffffff':'#7a3a24',snow?'snow':mt,0,wh+rise+.1,0]);
    for(const s of [1,-1])P.push([tri(w,rise,.2),gc,gm,0,wh,s>0?d/2-.2:-d/2]);return o},
   // hip roof
   hip(w,d,wh,pitch,{over=.6,mt='tile',col='#ffffff',fascia='#efece6'}={}){const a=pitch*Math.PI/180,rise=Math.min(w,d)/2*Math.tan(a),e=w/2+over,f=d/2+over,yE=wh-over*Math.tan(a),yR=wh+rise,r=Math.max(0,(d-w)/2),r2=Math.max(0,(w-d)/2);
    const v=[],face=(...pts)=>{const n=new T.Vector3().crossVectors(new T.Vector3().subVectors(pts[1],pts[0]),new T.Vector3().subVectors(pts[2],pts[0]));if(n.y<0)pts.reverse();for(let i=1;i<pts.length-1;i++)v.push(pts[0],pts[i],pts[i+1])};
    const V3=(x,y,z)=>new T.Vector3(x,y,z),A=V3(-e,yE,-f),Bq=V3(e,yE,-f),Cq=V3(e,yE,f),Dq=V3(-e,yE,f),R1=V3(-r2,yR,-r),R2=V3(r2,yR,r),R3=V3(r2,yR,-r),R4=V3(-r2,yR,r);
    if(d>=w){face(Bq,Cq,R2,R1);face(Dq,A,R1,R2);face(Cq,Dq,R2);face(A,Bq,R1)}else{face(Cq,Dq,R4,R2);face(A,Bq,R3,R1);face(Bq,Cq,R2,R3);face(Dq,A,R1,R4)}
    const g=new T.BufferGeometry();g.setFromPoints(v);g.computeVertexNormals();P.push([g,col,mt]);const g2=g.clone();g2.translate(0,-.14,0);{const ix=g2.attributes.position;for(let i=0;i<ix.count;i+=3){const t=[ix.getX(i),ix.getY(i),ix.getZ(i)];ix.setXYZ(i,ix.getX(i+2),ix.getY(i+2),ix.getZ(i+2));ix.setXYZ(i+2,...t)}g2.computeVertexNormals()}P.push([g2,'#d9d4ca','render']);
    for(const [lx,lz,sx,sz] of [[0,f,e*2,.08],[0,-f,e*2,.08],[e,0,.08,f*2],[-e,0,.08,f*2]])P.push([B(sx||.08,.2,sz||.08),fascia,'paint',lx,yE-.1,lz]);return o},
   chimney(x,z,top,{mt='stone',col='#ffffff',snow=false}={}){P.push([B(.7,top,.7),col,mt,x,top/2,z],[B(.86,.12,.86),'#8c8882','render',x,top+.06,z],[C(.12,.14,.4,8),'#8a5a40','brick',x+.14,top+.3,z]);if(snow)P.push([B(.8,.1,.8),'#fff','snow',x,top+.17,z]);chim.push([x+.14,top+.55,z]);return o},
   rail(x0,z0,x1,z1,y,{col='#5a3a26',post=.9,snow=false}={}){const len=Math.hypot(x1-x0,z1-z0),a=Math.atan2(x1-x0,z1-z0),n=Math.max(2,Math.round(len/post));for(let i=0;i<=n;i++){const t=i/n;P.push([B(.08,.95,.08),col,'wood',x0+(x1-x0)*t,y+.47,z0+(z1-z0)*t])}P.push([B(.07,.08,len),col,'wood',(x0+x1)/2,y+.95,(z0+z1)/2,0,a,0],[B(.05,.05,len),col,'wood',(x0+x1)/2,y+.5,(z0+z1)/2,0,a,0]);if(snow)P.push([B(.12,.07,len),'#fff','snow',(x0+x1)/2,y+1.02,(z0+z1)/2,0,a,0]);return o},
   done(){return {g:bake(P),g1:G.length?bake(G):null,chim}}};return o};

 // ================= designs =================
 const D={};
 // alpine chalet: stone ground floor, timber upper floor, wide snowy roof, balcony on the gable
 D.chalet=(v=0)=>{const h=house(),w=8.4,d=10,b=1.5,wh=5,tc=['#b27a4e','#9a6540','#c08a5a'][v%3],sh=['#2f5a3a','#7a2a22','#2d3f5a'][v%3];
  h.add(B(w,b,d),'#ffffff','stone',0,b/2,0).add(B(w-.04,wh-b,d-.04),tc,'plank',0,b+(wh-b)/2,0);
  for(const s of [1,-1])h.add(B(.2,wh-b,.2),'#5a3a26','wood',s*(w/2-.02),b+(wh-b)/2,d/2-.02).add(B(.2,wh-b,.2),'#5a3a26','wood',s*(w/2-.02),b+(wh-b)/2,-d/2+.02);
  h.add(B(w+.1,.18,d+.1),'#5a3a26','wood',0,b+.05,0);
  h.gable(w,d,wh,26,{over:1.3,oz:1.5,mt:'shingle',snow:1,gm:'board',gc:tc,fascia:'#4a2e1e'});
  // balcony on the front gable
  h.add(B(w-1,.16,1.5),'#5a3a26','wood',0,b+1.5,d/2+.75).add(B(w-1,.12,1.4),'#fff','snow',0,b+1.64,d/2+.72);
  for(const s of [1,-1])h.add(B(.18,b+1.5,.18),'#4a2e1e','wood',s*(w/2-.6),(b+1.5)/2,d/2+1.4);
  h.rail(-w/2+.5,d/2+1.45,w/2-.5,d/2+1.45,b+1.58,{col:'#4a2e1e',post:.3,snow:true}).rail(-w/2+.5,d/2,-w/2+.5,d/2+1.45,b+1.58,{col:'#4a2e1e',post:.3}).rail(w/2-.5,d/2,w/2-.5,d/2+1.45,b+1.58,{col:'#4a2e1e',post:.3});
  h.win('+z',d/2,-2.2,b+1.75,1.1,1.5,{shut:sh,frame:'#ece6da'}).win('+z',d/2,2.2,b+1.75,1.1,1.5,{shut:sh,frame:'#ece6da'}).win('+z',d/2,0,wh+.6,.9,1.2,{frame:'#ece6da',lit:true});
  h.door('+z',d/2,0,1.1,2.2,'#4a2e1e').win('+z',d/2,-2.6,.6,.8,.8,{shut:sh,snow:true}).win('+z',d/2,2.6,.6,.8,.8,{shut:sh,snow:true});
  for(const f of ['+x','-x']){for(const u of [-3,0,3])h.win(f,w/2,u,b+1.0,1,1.3,{shut:sh,snow:true,frame:'#ece6da'});h.win(f,w/2,-2,.55,.7,.6,{snow:true})}
  h.win('-z',d/2,-1.5,b+1,1,1.3,{shut:sh,snow:true});h.chimney(2.2,-2.6,wh+2.9,{snow:true});
  // woodpile under the eaves
  for(let i=0;i<4;i++)h.add(C(.12,.12,2.6,7),'#8a6444','log',w/2+.45,.25+i*.22,-1-i%2*.1,Math.PI/2,0,0);
  return h.done()};
 // stone cottage with a steep slate roof and two chimneys
 D.cottage=(v=0)=>{const h=house(),w=7,d=9.5,wh=3.3,sc=['#ffffff','#e8ddcf','#d6d9dc'][v%3];
  h.add(B(w,wh,d),sc,'stone',0,wh/2,0);h.gable(w,d,wh,40,{over:.45,oz:.35,mt:'slate',snow:1,gm:'stone',gc:sc,fascia:'#3a3a3a'});
  h.chimney(0,d/2-.55,wh+4.4,{snow:true}).chimney(0,-d/2+.55,wh+4.4,{snow:true});
  for(const f of ['+x','-x']){h.win(f,w/2,-2.5,1,1,1.25,{snow:true,frame:'#f2efe8'}).win(f,w/2,2.5,1,1,1.25,{snow:true,frame:'#f2efe8'});}
  h.door('+x',w/2,0,1,2.1,'#2d4a3a','snow');h.win('+z',d/2,0,1.2,.8,1,{snow:true});
  // porch posts and a lean-to roof
  h.add(B(1.6,.1,2.6),'#3a3a3a','slate',w/2+.8,2.6,0,0,0,-.25).add(B(1.6,.18,2.6),'#fff','snow',w/2+.82,2.72,0,0,0,-.25);for(const z of [-1.2,1.2])h.add(B(.14,2.4,.14),'#5a3a26','wood',w/2+1.5,1.2,z);
  return h.done()};
 // log cabin, two floors, red shutters
 D.logs=(v=0)=>{const h=house(),w=7.5,d=8.5,wh=4.6;h.add(B(w+.4,.6,d+.4),'#ffffff','stone',0,.3,0).add(B(w,wh-.6,d),'#ffffff','log',0,.6+(wh-.6)/2,0);
  for(const [sx,sz] of [[1,1],[1,-1],[-1,1],[-1,-1]])for(let i=0;i<7;i++)h.add(C(.17,.17,.6,8),'#8a6040','log',sx*(w/2+.15),.8+i*.55,sz*(d/2-.1),0,0,Math.PI/2);
  h.gable(w,d,wh,32,{over:.9,oz:1.1,mt:'metal',col:['#6a2622','#2f3e48','#3b4a34'][v%3],snow:1,gm:'log',gc:'#ffffff',fascia:'#3a2618'});
  const sh='#8d241c';for(const f of ['+z','-z']){h.win(f,d/2,-1.8,1.1,1.1,1.2,{shut:sh,snow:true}).win(f,d/2,1.8,1.1,1.1,1.2,{shut:sh,snow:true}).win(f,d/2,0,wh+.4,1,1.1,{snow:true})}
  h.door('+x',w/2,-1,1,2.1,'#3a2618','snow');h.win('+x',w/2,2,1.1,1.1,1.2,{shut:sh,snow:true});h.win('-x',w/2,0,1.1,1.1,1.2,{shut:sh,snow:true});h.chimney(-1.4,2.2,wh+3.3,{snow:true,mt:'stone'});
  return h.done()};
 // A-frame with a glass gable
 D.aframe=()=>{const h=house(),w=7,d=8,a=58,rise=w/2*Math.tan(a*Math.PI/180);h.add(B(w-.6,.5,d),'#fff','stone',0,.25,0);
  h.gable(w,d,.4,a,{over:.5,oz:.7,mt:'shingle',snow:.6,gm:'board',gc:'#a56e44',fascia:'#3a2618'});
  // big glazed front: a frame grid over glass
  h.G.push([tri(w-1.2,rise-1,.03),'#fff',0,0,.6,d/2-.1],[B(1.4,1.6,.03),'#fff',1,0,1.3,d/2-.05]);for(const x of [-1.5,0,1.5])h.add(B(.08,rise-1,.1),'#3a2618','wood',x,.6+(rise-1)/2-.6*Math.abs(x),d/2-.05);for(const y of [1.6,3.2])h.add(B(w-1.2-(y-.6)*2/Math.tan(a*Math.PI/180),.08,.1),'#3a2618','wood',0,y,d/2-.05);
  h.add(B(w+1,.2,2.2),'#6e4a30','plank',0,.55,d/2+1.1).add(B(w+.9,.1,2.1),'#fff','snow',0,.7,d/2+1.1);h.rail(-w/2-.4,d/2+2.15,w/2+.4,d/2+2.15,.6,{col:'#3a2618',post:.4,snow:true});h.chimney(1.2,-1.5,rise+.6,{snow:true});
  return h.done()};

 // tropical village / lakeside: plastered walls, clay-tiled roofs, sunshades over the windows
 const pastel=['#f2e3c4','#e9c7a3','#d9e6df','#f0d8d0','#e6e0f0','#f6efe0','#cfe0e8'];
 D.twostorey=(v=0)=>{const h=house(),w=8,d=9,wh=6.4,pc=pastel[v%7],sh=['#2f5a4a','#3a4f78','#7a3a2a'][v%3];
  h.add(B(w,wh,d),pc,'plaster',0,wh/2,0).add(B(w+.2,.4,d+.2),'#b6b0a6','render',0,.2,0).add(B(w+.1,.16,d+.1),'#e9e6e0','render',0,3.2,0);
  h.hip(w,d,wh,24,{over:.8,mt:'tile'});
  for(const f of ['+z','-z']){for(const u of [-2.2,2.2]){h.win(f,d/2,u,1,1.2,1.4,{shut:sh,grill:true}).add(B(1.8,.08,.6),'#dcd8d0','render',...(()=>{const a=FACE[f];return [Math.sin(a)*(d/2+.3)+Math.cos(a)*u,2.65,Math.cos(a)*(d/2+.3)-Math.sin(a)*u,0,a,0]})())}h.win(f,d/2,-2.2,4.2,1.1,1.3,{shut:sh}).win(f,d/2,2.2,4.2,1.1,1.3,{shut:sh})}
  // front balcony with a parapet and pillars below
  h.add(B(4.4,.2,1.6),'#e9e6e0','render',0,3.2,d/2+.8);for(const x of [-2,2])h.add(C(.16,.18,3.1,12),'#efece6','render',x,1.55,d/2+1.45);h.add(B(4.4,.8,.12),pc,'plaster',0,3.7,d/2+1.55).add(B(4.5,.08,.2),'#ffffff','render',0,4.12,d/2+1.55);
  h.door('+z',d/2,0,1.1,2.2,'#6a3b22');h.door('+z',d/2,0,1,2.1,'#6a3b22',null,3.3);
  for(const f of ['+x','-x'])h.win(f,w/2,0,1,1.2,1.4,{shut:sh,grill:true}).win(f,w/2,0,4.2,1.1,1.3,{shut:sh});
  return h.done()};
 D.flat=(v=0)=>{const h=house(),w=7.5,d=8,wh=3.4,pc=pastel[(v+3)%7],sh=['#3a4f78','#2f5a4a','#8a5a2a'][v%3];
  h.add(B(w,wh,d),pc,'plaster',0,wh/2,0).add(B(w+.2,.4,d+.2),'#a9a39a','render',0,.2,0).add(B(w+.3,.2,d+.3),'#dcd8d0','render',0,wh+.1,0);
  for(const [x,z,sx,sz] of [[0,d/2+.05,w+.3,.14],[0,-d/2-.05,w+.3,.14],[w/2+.05,0,.14,d+.3],[-w/2-.05,0,.14,d+.3]])h.add(B(sx,.9,sz),pc,'plaster',x,wh+.65,z);
  h.add(C(.65,.65,1.2,16),'#1d1f20','paint',-2,wh+.85,-2).add(B(2.4,2.4,2.4),pc,'plaster',2,wh+1.4,-2).add(B(2.7,.15,2.7),'#dcd8d0','render',2,wh+2.66,-2);h.door('+x',3.2,2,.9,2,'#6a3b22',null,wh+.2);
  for(const u of [-2.3,2.3])h.win('+z',d/2,u,1,1.2,1.3,{shut:sh,grill:true}).add(B(1.8,.08,.6),'#dcd8d0','render',u,2.6,d/2+.3);
  h.door('+z',d/2,0,1.1,2.2,'#6b2f22','#dcd8d0');for(const f of ['+x','-x','-z'])h.win(f,f==='-z'?d/2:w/2,0,1,1.2,1.3,{shut:sh,grill:true});
  // a small iron gate and boundary wall in front
  for(const s of [1,-1])h.add(B(3,1.1,.22),'#d0c9bc','render',s*2.4,.55,d/2+3.2);h.add(B(1.6,1.2,.05),'#2a2a2a','paint',0,.6,d/2+3.2);
  return h.done()};
 D.verandah=(v=0)=>{const h=house(),w=8,d=7,wh=3,pc=pastel[(v+5)%7];
  h.add(B(w,wh,d),pc,'plaster',0,wh/2,0).add(B(w+2.6,.45,d+.3),'#9e9890','render',0,.22,1.2);
  h.gable(w+.2,d+3,wh,30,{over:.7,oz:.4,mt:'tile',gm:'plaster',gc:pc,fascia:'#6a3b22'});
  for(const x of [-3.4,-1.2,1.2,3.4])h.add(C(.13,.15,wh-.45,10),'#efece6','render',x,.45+(wh-.45)/2,d/2+1.3);
  h.add(B(w,.5,.25),'#efece6','render',0,.7,d/2+1.4);h.door('+z',d/2,0,1.1,2.2,'#5b2f1d');h.win('+z',d/2,-2.5,1,1.1,1.3,{shut:'#2f5a4a',grill:true}).win('+z',d/2,2.5,1,1.1,1.3,{shut:'#2f5a4a',grill:true});
  for(const f of ['+x','-x'])h.win(f,w/2,0,1,1,1.2,{grill:true});return h.done()};
 // boathouse on stilts with a tin roof, open towards the water (+z)
 D.boathouse=()=>{const h=house(),w=6,d=8,y0=.6,wh=3;for(const x of [-2.6,0,2.6])for(const z of [-3.6,0,3.6])h.add(C(.12,.12,2.4,7),'#4a3626','wood',x,y0-1.2,z);
  h.add(B(w+.4,.2,d+.4),'#7a5a3e','plank',0,y0,0).add(B(.12,wh,d),'#ffffff','board',w/2,y0+wh/2,0).add(B(.12,wh,d),'#ffffff','board',-w/2,y0+wh/2,0).add(B(w,wh,.12),'#ffffff','board',0,y0+wh/2,-d/2);
  h.gable(w,d,y0+wh,22,{over:.5,oz:.8,mt:'metal',col:'#9fa6a8',gm:'board',gc:'#ffffff',fascia:'#4a3626'});h.win('+x',w/2,0,y0+1.2,.9,.8,{});h.win('-x',w/2,0,y0+1.2,.9,.8,{});
  return h.done()};

 // Mediterranean-style hillside house for the coast: whitewash, blue shutters, terracotta hip roof
 D.villa=(v=0)=>{const h=house(),w=8,d=9,wh=v%2?6.2:3.4,pc=['#f4efe6','#efe3cf','#e8c9a4','#d9a585','#cfdad6'][v%5],sh=['#2c5d8a','#2f6a5a','#7a4a2a'][v%3];
  h.add(B(w,wh+2,d),pc,'plaster',0,wh/2-1,0);h.hip(w,d,wh,22,{over:.6,mt:'tile'});
  for(const f of ['+z','-z'])for(const u of [-2.2,2.2]){h.win(f,d/2,u,.9,1.1,1.4,{shut:sh});if(wh>4)h.win(f,d/2,u,4,1.1,1.3,{shut:sh})}
  for(const f of ['+x','-x'])h.win(f,w/2,0,.9,1.1,1.4,{shut:sh});h.door('+z',d/2,0,1.1,2.2,'#6a3b22','#dcd8d0');return h.done()};

 // jetty: an 18 m plank walk on posts, along x
 D.jetty=()=>{const h=house();h.add(B(18,.14,2.2),'#9c7652','plank',0,.32,0,0,Math.PI/2,0);for(let x=-9;x<=9;x+=2.25)for(const z of [-1,1])h.add(C(.1,.1,1.6,7),'#4a3626','wood',x,-.4,z);h.add(B(.12,.1,2.3),'#4a3626','wood',-9,.45,0).add(B(.12,.1,2.3),'#4a3626','wood',9,.45,0);
  for(const x of [-8.6,8.6])for(const z of [-1.05,1.05])h.add(C(.09,.09,1.1,7),'#4a3626','wood',x,.8,z);return h.done()};
 // small wooden boat
 D.boat=()=>{const h=house(),hull=new T.SphereGeometry(1,14,6,0,Math.PI*2,Math.PI/2,Math.PI/2);h.add(hull,'#7a4a2c','plank',0,.35,0,0,0,0,.75,.42,2.3).add(B(1.36,.06,.2),'#5a3a26','wood',0,.38,.6).add(B(1.36,.06,.2),'#5a3a26','wood',0,.38,-.6);
  const rim=new T.TorusGeometry(1,.035,6,24);h.add(rim,'#2f5a7a','paint',0,.35,0,Math.PI/2,0,0,.75,2.3,1);return h.done()};
 // fence panel 2.5 m long along z (variant 1 carries snow)
 D.fence=(v=0)=>{const h=house();h.rail(0,-1.25,0,1.25,0,{col:'#6b4a30',post:1.25,snow:!!v});return h.done()};
 const cache={};const get=(k,v=0)=>cache[k+v]??=D[k](v);
 // place a list of {x,z,r,s} instances of design k; returns meshes and chimney tops in chunk space
 const place=(g,k,v,list,yb=0)=>{if(!list.length)return [];const d=get(k,v),M4=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),out=[];
  for(const [geo,m] of [[d.g,wall],[d.g1,glass]]){if(!geo)continue;const o=new T.InstancedMesh(geo,m,list.length);list.forEach((a,i)=>{M4.compose(new T.Vector3(a.x,(a.y??yb),a.z),q.setFromEuler(e.set(0,a.r||0,0)),new T.Vector3(a.s||1,a.s||1,a.s||1));o.setMatrixAt(i,M4);if(a.c&&m===wall)o.setColorAt(i,a.c)});o.castShadow=m===wall;o.receiveShadow=true;o.frustumCulled=false;g.add(o)}
  for(const a of list)for(const [x,y,z] of d.chim){const c=Math.cos(a.r||0),s=Math.sin(a.r||0),S2=a.s||1;out.push([a.x+(c*x+s*z)*S2,(a.y??yb)+y*S2,a.z+(-s*x+c*z)*S2])}return out};

 // ---- conifers: drooping, uneven branch tiers, snow sitting on their upper faces
 const conifer=(snowy,v)=>{const parts=[],tiers=8+v%2,H=9+v*1.3;let y=1.1;const nz=(a,b)=>Math.sin(a*12.9898+b*78.233)*43758.5453%1;
  for(let k=0;k<tiers;k++){const t=k/tiers,r=(2.6-2.3*t)*(.85+.3*Math.abs(nz(k,v))),h=1.25+.45*(1-t),g=new T.ConeGeometry(r,h,8,2,true),p=g.attributes.position;
   for(let i=0;i<p.count;i++){const yy=(p.getY(i)+h/2)/h,ring=1-yy,a=Math.atan2(p.getZ(i),p.getX(i)),f=1+(.2*Math.sin(a*6+k*2.1+v)+.12*Math.sin(a*13+k*1.7))*ring;p.setX(i,p.getX(i)*f);p.setZ(i,p.getZ(i)*f);p.setY(i,p.getY(i)-.42*ring*ring*f)}
   g.computeVertexNormals();const col=new Float32Array(p.count*3);
   for(let i=0;i<p.count;i++){const yy=(p.getY(i)+h/2)/h,a=Math.atan2(p.getZ(i),p.getX(i)),nzv=.5+.5*Math.sin(a*9.7+k*3.1+i*.37),sn=snowy&&yy>.18+.42*Math.abs(Math.sin(a*3.3+k*1.3+v))&&nzv>.25?1:0,d=(.5+.5*yy)*(.85+.3*nzv);const c=sn?[.9+.06*nzv,.93+.05*nzv,.97]:[.085*d,.17*d,.12*d];col.set(c,i*3)}
   g.setAttribute('color',new T.BufferAttribute(col,3));parts.push([g,'#ffffff',0,(nz(k,v+3)-.5)*.15,y+h/2,(nz(k+5,v)-.5)*.15,(nz(k,1)-.5)*.12,k*.9,(nz(k,2)-.5)*.12]);y+=(H-1.4)/tiers*(.9+.2*Math.abs(nz(k+9,v)))}
  parts.push([C(.14,.3,y+.6,7),'#4a3a2c',0,0,(y+.6)/2,0]);
  const p=[],n=[],c=[],M4=new T.Matrix4(),e=new T.Euler(),q=new T.Quaternion(),Cc=new T.Color();
  for(const [g0,col,,x,yy,z,rx,ry,rz] of parts){const g=g0.index?g0.toNonIndexed():g0.clone();M4.compose(new T.Vector3(x,yy,z),q.setFromEuler(e.set(rx||0,ry||0,rz||0)),new T.Vector3(1,1,1));g.applyMatrix4(M4);const a=g.attributes;Cc.set(col);for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));if(a.color)c.push(a.color.getX(i),a.color.getY(i),a.color.getZ(i));else c.push(.3,.22,.16)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g};
 const treeM=mat({vertexColors:true,roughness:.95,side:T.DoubleSide});treeM.name='hb2-tree';
 const trees=(snowy)=>[0,1,2].map(v=>cache['tree'+snowy+v]??=conifer(snowy,v));

 // ---- scattered verge detail
 const rockG=(()=>{const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=.75+.35*Math.abs(Math.sin(x*3.1+y*5.3)*Math.cos(z*4.7-y*2.2));p.setXYZ(i,x*f,Math.max(y*f*.62,-.2),z*f)}g.computeVertexNormals();return g})();
 const rockCol=(g,snowy)=>{const p=g.attributes.position,nn=g.attributes.normal,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const up=nn.getY(i),k=.42+.12*Math.sin(p.getX(i)*9+p.getZ(i)*7);c.set(snowy&&up>.55?[.92,.94,.97]:[k,k*.97,k*.92],i*3)}const o=g.clone();o.setAttribute('color',new T.BufferAttribute(c,3));return o};
 const rockM=mat({vertexColors:true,roughness:.92});
 const flowerG=(()=>{const parts=[];const cols=['#f2d24a','#f4f1ea','#d65a8a','#e9873a','#9a7ad8'];for(let i=0;i<9;i++){const a=i*2.4,r=.15+.12*(i%3);parts.push([new T.CylinderGeometry(.012,.012,.32,3,1,true),'#4d6b2a',0,Math.cos(a)*r,.16,Math.sin(a)*r],[new T.OctahedronGeometry(.055,0),cols[i%5],0,Math.cos(a)*r,.34,Math.sin(a)*r])}
  const p=[],n=[],c=[],Cc=new T.Color();for(const [g0,col,,x,y,z] of parts){const g=g0.index?g0.toNonIndexed():g0.clone();g.translate(x,y,z);const a=g.attributes;Cc.set(col);for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));c.push(Cc.r,Cc.g,Cc.b)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g})();
 const reedG=(()=>{const parts=[];for(let i=0;i<14;i++){const a=i*2.4,r=.1+.35*Math.sqrt(i/14),h=1.1+.9*((i*7)%5)/5;const g=new T.ConeGeometry(.03,h,3,1,true);g.rotateZ((i%2?.12:-.1));g.translate(Math.cos(a)*r,h/2,Math.sin(a)*r);parts.push(g);if(i%4===0){const t=new T.CylinderGeometry(.04,.04,.25,4,1,true);t.translate(Math.cos(a)*r,h*.9,Math.sin(a)*r);parts.push(t)}}
  const p=[],n=[],c=[];parts.forEach((g0,j)=>{const g=g0.index?g0.toNonIndexed():g0;const a=g.attributes;for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));const top=a.position.getY(i)>.9;c.push(...(g.attributes.position.count<30&&top?[.36,.25,.16]:[.42-.1*top,.5-.05*top,.22]))}});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g})();
 const plantM=mat({vertexColors:true,roughness:.85,side:T.DoubleSide});
 // clustered by noise so the verge has patches, not an even sprinkle
 const scatter=(n,x0,x1,len,keep=()=>true)=>{const l=[];let t=0;while(l.length<n&&t++<n*12){const s=rnd()<.5?1:-1,x=s*(x0+(x1-x0)*rnd()**1.4),z=rnd()*len;if(noise(x*.06+3,z*.06)<.5)continue;if(!keep(x,z))continue;l.push({x,z})}return l};

 // ---- distant mountains for the snow road: rock faces, snow above a ragged snow line, hazed by distance
 const ridge=(R,M,rows,hMin,hMax,seedK,col)=>{const p=[],c=[],ix=[];const prof=[];
  for(let i=0;i<=M;i++){const q=i%M,a=q/M*6.283;let h=0,amp=1,fr=1;for(let o=0;o<5;o++){h+=amp*(1-Math.abs(Math.sin(a*3*fr+seedK*1.7+o)*Math.cos(a*5.3*fr-seedK+o*2.1)));amp*=.5;fr*=2.1}prof.push(hMin+(hMax-hMin)*Math.pow(h/1.9,2.2))}
  for(let i=0;i<=M;i++){const a=i/M*6.283,h=prof[i],dh=(prof[Math.min(M,i+1)]-prof[Math.max(0,i-1)]);
   for(let j=0;j<rows;j++){const f=j/(rows-1),y=-60+(h+60)*f,rr2=R-f*f*R*.012;p.push(Math.sin(a)*rr2,y,Math.cos(a)*rr2);const sn=y>col.snow*hMax*(1+.18*Math.sin(i*.7+seedK))&&f>.45,lit=1+clamp(dh*.02,-.25,.25);
    const base=sn?col.snowC:col.rock;const k=sn?lit:lit*(.8+.2*f);c.push(...base.map((v,u)=>v*k*(1-col.haze)+col.hz[u]*col.haze))}
   if(i<M)for(let j=0;j<rows-1;j++){const A=i*rows+j;ix.push(A,A+rows,A+1,A+1,A+rows,A+rows+1)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);return g};
 const alps=()=>{const hz=new T.Color('#d3dde5'),hzA=[hz.r,hz.g,hz.b],m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}),g=new T.Group();
  const far=new T.Mesh(ridge(2300,420,7,140,620,1.3,{snow:.42,snowC:[.95,.97,1],rock:[.42,.47,.56],haze:.42,hz:hzA}),m),near=new T.Mesh(ridge(2150,300,5,40,170,4.1,{snow:.75,snowC:[.9,.93,.97],rock:[.2,.28,.27],haze:.3,hz:hzA}),m);
  far.frustumCulled=near.frustumCulled=false;g.add(far,near);g.userData.m=m;g.visible=false;return g};
 const night=v=>{glass.emissiveIntensity=v?1.7:0;glass.envMapIntensity=v?.5:1.4};
 return {ID,wall,glass,lit,get,place,trees,treeM,rockG,rockCol,rockM,flowerG,reedG,plantM,scatter,alps,night}})();
