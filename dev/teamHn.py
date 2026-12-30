# the driver's own arms and hands on the wheel, and the wheel itself as the control in the cockpit view
r(''.join(["cl.w.rotation.z=-whS*Math.PI/180*(k.bar?.17:1);tick++;"]),"cl.w.rotation.z=-whS*Math.PI/180*(k.bar?.17:1);HND.step(k,dt);tick++;")
# full round steering wheels, like a costly car: no cut, flat or yoke wheels
a=s.index(" // the rim as a tube along its own outline");b=s.index("// cockpits of the big and the small")
s=s[:a]+r''' // every wheel is a full circle: a padded leather rim, metal-edged spokes, a soft airbag cover in the middle
 const pad=PADS.has(k.n),D2=Math.PI/180,Lp=[],Mp=[],Gp=[],accent=q.c,t0=q.t==='flat'||q.t==='yoke'?'twin':q.t,cls=q.t==='classic';
 {const n=112,m=14,p=[],nn=[],ix=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,da=Math.min(Math.abs(wrapA(a-1.18)),Math.abs(wrapA(a+1.18))),th=q.rim*(cls?1:1+.13*Math.exp(-((da/.42)**4))),c=Math.sin(a),h=Math.cos(a);for(let j=0;j<=m;j++){const b=j/m*Math.PI*2,u=Math.cos(b),z=Math.sin(b);p.push(c*(R0+u*th),h*(R0+u*th),z*th*1.06);nn.push(c*u,h*u,z);if(i<n&&j<m){const o=i*(m+1)+j;ix.push(o,o+1,o+m+1,o+1,o+m+2,o+m+1)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));g.setAttribute('uv',new T.Float32BufferAttribute(p.length/3*2,2));g.setIndex(ix);
  if(q.wood)A(g,swM.w);else{Lp.push([g,'#24282b']);for(let i=0;i<84;i++){const a=i/84*Math.PI*2,rr=R0-q.rim*.74;Lp.push([box(.0078,.0014,.0014),accent,Math.sin(a)*rr,Math.cos(a)*rr,q.rim*.82,0,0,-a+(i%2?.16:-.16)])}
   for(const a of [38,-38,102,-102])Lp.push([new T.TorusGeometry(q.rim*1.075,.0009,6,20),'#0d0f11',Math.sin(a*D2)*R0,Math.cos(a*D2)*R0,0,Math.PI/2,0,0])}}
 if(q.mark)Lp.push([box(.018,q.rim*2.14,q.rim*2.2),accent,0,R0,0]);
 const ext=(pts,dp,bv,hole)=>{const sh=new T.Shape();pts.forEach((v,i)=>{if(!i)sh.moveTo(v[0],v[1]);else if(v.length===4)sh.quadraticCurveTo(v[2],v[3],v[0],v[1]);else sh.lineTo(v[0],v[1])});return new T.ExtrudeGeometry(sh,{depth:dp,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:3,curveSegments:8})};
 // a spoke that widens toward the hub and into the rim
 const spoke=(a,w0,w1,w2,gr=0)=>{const r0=.03,r1=R0-.012,mid=(r0+r1)*.56,S=k2=>[[-w0-k2,r0],[-w1-k2,mid,-w1-k2,r0+.03],[-w2-k2,r1,-w1-k2,r1-.02],[w2+k2,r1],[w1+k2,mid,w1+k2,r1-.02],[w0+k2,r0,w1+k2,r0+.03]];Lp.push([ext(S(0),.007,.002),'#1b1f22',0,0,d-.001,0,0,-a]);Mp.push([ext(S(.0022),.004,.0012),'#c3cacf',0,0,d-.0025,0,0,-a])};
 if(cls){for(const a of [90,-90,180]){const o=A(box(.03,R0-.04,.007),swM.a,Math.sin(a*D2)*(R0/2),Math.cos(a*D2)*(R0/2),d*.45,0,0,-a*D2);for(let i=0;i<3;i++){const t=.07+i*.034;A(cyl(.0085,.0085,.0095,14),swM.d,Math.sin(a*D2)*t,Math.cos(a*D2)*t,d*.45,Math.PI/2)}}}
 else{for(const s of [1,-1])spoke(s*(t0==='big'?84:93)*D2,.034,t0==='big'?.026:.02,.03);
  if(t0==='big'||t0==='four')for(const s of [1,-1])spoke(s*152*D2,.018,.0115,.018);
  else if(t0==='twin')for(const s of [1,-1])spoke(s*168*D2,.012,.0075,.012);
  else spoke(Math.PI,.026,.015,.024)}
 // airbag cover: a soft shield with a metal ring round the badge
 const hr=cls?.036:t0==='big'?.074:.062;
 if(cls){const hub=new T.SphereGeometry(hr,28,14);hub.scale(1,1,.42);A(hub,swM.d,0,0,d*.3)}
 else{const a=hr*1.16,b=hr*.92,c=hr*.62;Lp.push([ext([[-a,c*.7],[-a*.72,b,-a,b],[a*.72,b],[a,c*.7,a,b],[a*.8,-b*.55],[a*.36,-b*1.12,a*.7,-b*1.1],[-a*.36,-b*1.12],[-a*.8,-b*.55,-a*.7,-b*1.1]],.014,.006),'#1f2427',0,0,d+.004]);
  Lp.push([new T.SphereGeometry(hr*.9,28,12,0,Math.PI*2,0,Math.PI/2),'#1f2427',0,0,d+.021,Math.PI/2,0,0,1.02,.16,.86]);Mp.push([new T.TorusGeometry(.0245,.0016,8,36),'#d5dbdf',0,0,d+.0305]);
  // thumb controls on both sides, gloss black with small lit keys and a metal roller
  for(const s of [1,-1]){const x=s*(hr*1.16+.034);Gp.push([ext([[-.02,.004],[-.012,.017,-.02,.017],[.014,.013],[.02,.004,.02,.012],[.018,-.011],[.01,-.017,.018,-.017],[-.013,-.017],[-.02,-.01,-.02,-.017]],.003,.0015),'#0b0d0f',x,-.003,d+.009]);
   for(let i=0;i<4;i++)Gp.push([box(.0105,.0085,.002),i===1?accent:'#363d42',x+(i%2?.0065:-.0065),i>1?-.0125:.006,d+.0145]);Mp.push([cyl(.0034,.0034,.014,12),'#c3cacf',x,-.0035,d+.0145,0,0,Math.PI/2])}}
 const e=emT[k.n]??=new T.CanvasTexture(cv(128,128,g=>emblem(g,k.n,64,64,62)));e.colorSpace=T.SRGBColorSpace;const em=swM['e'+k.n]??=mat({map:e,transparent:true,roughness:.3,metalness:.3});A(new T.PlaneGeometry(.044,.044),em,0,0,cls?d*.3+hr*.42+.0012:d+.0318);
 if(k.ng>5&&!k.ev&&!pad)for(const s of [1,-1])Mp.push([ext([[-.009,-.04],[-.009,.045],[.012,.052,0,.054],[.009,-.036]],.003,.001),'#8d969c',s*(R0-.05),.045,-.034,0,0,s*-.16,s,1,1]);
 swM.J??=mat({vertexColors:true,roughness:.56,envMapIntensity:.85});swM.JM??=mat({vertexColors:true,roughness:.27,metalness:.82,side:T.DoubleSide});swM.JG??=mat({vertexColors:true,roughness:.2,envMapIntensity:.9});
 for(const [l,m] of [[Lp,swM.J],[Mp,swM.JM],[Gp,swM.JG]])if(l.length)A(join(l),m);
 // the gear paddles of a supercar: two long curved blades behind the wheel, standing out past the rim, pulled with the fingers
 w.userData.pads=null;if(pad&&!k.ev)w.userData.pads=[1,-1].map(s=>{const m=swM['pd'+s]??=mat({color:0x2a3036,metalness:.75,roughness:.3,emissive:0x39c6ff,emissiveIntensity:0}),at=(r,a)=>[s*Math.sin(a*D2)*r,Math.cos(a*D2)*r],band=(r0,r1,a0,a1)=>{const P=[];for(let i=0;i<=14;i++)P.push(at(r1,a0+(a1-a0)*i/14));P.push(at((r0+r1)/2,a1+2.5));for(let i=14;i>=0;i--)P.push(at(r0,a0+(a1-a0)*i/14));P.push(at((r0+r1)/2,a0-2.5));return P};
  const o=A(ext(band(R0-.058,R0+.027,44,122),.008,.0025),m,0,0,-.046),add=(g,mt,x=0,y=0,z=0)=>{const q=new T.Mesh(g,mt);q.position.set(x,y,z);o.add(q);return q},edge=swM.pedge??=mat({color:0xd3d9dd,metalness:.9,roughness:.22}),ink=swM.pink??=mat({color:0xf4f8fa,roughness:.4,emissive:0xffffff,emissiveIntensity:.35});
  add(ext(band(R0+.019,R0+.031,47,119),.012,.0012),edge,0,0,-.002);
  for(const a of [50,109]){const [x,y]=at(R0-.037,a);add(box(.019,.0048,.003),ink,x,y,.0125);if(s>0)add(box(.0048,.019,.003),ink,x,y,.0125)}
  return {o,m,s,t:0,c:at(R0-.02,104)}})};

'''+s[b:]
r("const q=SW[k.n]||SW['Kestrel GT'],w=cl.w;for(const o","const q=swQ(k),w=cl.w;for(const o")
r("let swK=null;const swM={},emT={};","let swK=null;const swM={},emT={},swQ=k=>{const q=SW[k.n]||SW['Kestrel GT'];return q.f??=(q.f=1,q.r=Math.max(q.r,q.t==='classic'?.186:.188),q.rim=q.t==='classic'?q.rim:Math.max(q.rim,.0168),q.dish=q.t==='classic'?q.dish||.012:.02,1),q};")
r("[t,c]=q;if(t==='bar')","[t1,c]=q,t=t1==='flat'||t1==='yoke'?'round':t1;if(t==='bar')")
a=s.index("const q0=new T.Quaternion(),flip=")
s=s[:a]+r'''// driver's arms: real scanned hands closed around the rim. Two bones and a hand each side, solved from the wheel back to the shoulder.
const HND=(()=>{const rigs={},un=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
const V=()=>new T.Vector3(),Qn=()=>new T.Quaternion(),one=new T.Vector3(1,1,1),X=new T.Vector3(1,0,0),v1=V(),v2=V(),v3=V(),f=V(),p=V(),t=V(),ro=V(),n=V(),W_=V(),E_=V(),S_=V(),qH=Qn(),qF=Qn(),qU=Qn(),qa=Qn(),m4=new T.Matrix4();
const make=key=>{const D=window.HANDS[key],g=new T.BufferGeometry(),k=.01/500,A=(o,n2,a,c)=>o.setAttribute(n2,new T.BufferAttribute(a,c)),pos=Float32Array.from(un(D.p,Int16Array),v=>v*k),N=pos.length/3;
 A(g,'position',pos,3);A(g,'uv',Float32Array.from(un(D.u,Uint16Array),v=>v/65535),2);const w3=un(D.w,Uint8Array),si=new Uint16Array(N*4),sw=new Float32Array(N*4);for(let i=0;i<N;i++){const sum=w3[i*3]+w3[i*3+1]+w3[i*3+2]||1;for(let j=0;j<3;j++){si[i*4+j]=j;sw[i*4+j]=w3[i*3+j]/sum}}A(g,'skinIndex',si,4);A(g,'skinWeight',sw,4);
 g.setIndex(new T.BufferAttribute(un(D.i,Uint16Array),1));g.computeVertexNormals();{const a=g.attributes.normal,m=new Map(),q=pos;for(let i=0;i<N;i++){const h=Math.round(q[i*3]*2e4)+','+Math.round(q[i*3+1]*2e4)+','+Math.round(q[i*3+2]*2e4);(m.get(h)||m.set(h,[]).get(h)).push(i)}for(const l of m.values())if(l.length>1){v1.set(0,0,0);for(const i of l)v1.add(v2.fromBufferAttribute(a,i));v1.normalize();for(const i of l)a.setXYZ(i,v1.x,v1.y,v1.z)}}
 g.morphAttributes.position=[D.o,D.t].map(o=>new T.BufferAttribute(Float32Array.from(un(o,Int16Array),v=>v*k),3));g.morphTargetsRelative=true;
 let left=2;const tx2=(u,c)=>{const x=new T.TextureLoader().load(u,()=>{if(!--left)root.userData.ok=1});if(c)x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return x},mt=mat({map:tx2(D.c,1),normalMap:tx2(D.n),roughness:.74,metalness:0,envMapIntensity:.8,emissive:0xffffff,emissiveIntensity:.13});mt.emissiveMap=mt.map;mt.normalScale.set(.8,.8);
 const B=D.bones.map(a=>{const m=new T.Matrix4().fromArray(a);m.elements[12]*=.01;m.elements[13]*=.01;m.elements[14]*=.01;return m}),inv=[...B.map(m=>m.clone().invert()),new T.Matrix4()],d=B.map(m=>{const q=Qn();m.decompose(v1,q,v2);return q}),P0=B.map(m=>V().setFromMatrixPosition(m));
 const root=new T.Group(),S=[1,-1].map(s=>{const a=new T.Group(),bn=[0,1,2].map(()=>new T.Bone());a.scale.x=s;a.add(...bn);const o=new T.SkinnedMesh(g,mt);o.frustumCulled=false;o.receiveShadow=true;a.add(o);o.bind(new T.Skeleton(bn,inv),new T.Matrix4());root.add(a);return {s,a,bn,o,hold:null,lift:0,from:0,to:0,open:0,pt:0,task:null,w:0,tap:0,next:3+Math.random()*4,rest:0,rg:0}});
 return {root,S,L1:P0[0].distanceTo(P0[1]),L2:P0[1].length(),qF0:d[1],qU0:d[0].clone(),qFU:d[1].clone().invert().multiply(d[0]),C:new T.Vector3(...D.C).multiplyScalar(.01),tip:new T.Vector3(...D.tip).multiplyScalar(.01).add(new T.Vector3(.018,.004,0)),ax:new T.Vector3(...D.ax),fem:key==='woman'}};
let cur=null,wn=0,car=null;
// where the rim runs at an angle measured on the wheel itself (0 at the top)
const rim=(q,a,o)=>o.set(Math.sin(a)*q.r,Math.cos(a)*q.r);
const r2=new T.Vector2(),r3=new T.Vector2();
const HOME={big:1.02,classic:1.2};
const TUNE={beta:.1,sh:[.2,-.2,-.06],pole:[.75,-1,-.1],up:1.22};
const arm=(R,h,k,q,rot,dt,other)=>{const w=cl.w,col=w.parent,s=h.s;let P;
 if(k.bar){// handlebar: a fist over each grip, thumbs inward
  const c=Math.cos(rot*s),z=Math.sin(rot*s);v1.set(.285*c,.285*z*1,.0);t.set(-c,-z,0);n.set(0,0,1);f.set(0,-.35,-1).normalize();p.crossVectors(t,f).normalize();if(h.s>0&&h.tw>0){h.tw=Math.max(0,h.tw-dt/.45);const e=Math.sin(h.tw*Math.PI)*.5;f.set(0,-.35-e,-1).normalize();p.crossVectors(t,f).normalize()}h.open=0}
 else{const home=(HOME[q.t]??TUNE.up)+h.rest,sg=rot*s;if(h.hold==null||car!==k.n)h.hold=home;
  // the hand travels with the rim; when it has gone too far round, it lets go, comes back and takes a new hold
  let a=h.hold-sg;if(h.lift>0){h.lift=Math.max(0,h.lift-dt/.3);const u=1-h.lift,e=u*u*(3-2*u);a=mix(h.from,h.to,e);h.open=Math.sin(u*Math.PI);if(!h.lift){h.hold=a+sg;h.open=0}}else if(h.w>.99)h.hold=home+sg,a=home;
  else{h.open=0;const off=a-home;if((off>.8||off<-.55)&&!other.lift&&!other.task){h.lift=1;h.from=a;h.to=home+(off>0?-.3:.4);h.open=0}if(!h.lift&&(off>1.05||off<-.7)){a=home+(off>0?1.05:-.7);h.hold=a+sg}}
  // rim point: the shape turns with the wheel
  rim(q,a+sg,r2);const co=Math.cos(sg),si=Math.sin(sg),x=r2.x*co-r2.y*si,y=r2.x*si+r2.y*co;rim(q,a+sg-.06,r3);const x3=r3.x*co-r3.y*si,y3=r3.x*si+r3.y*co;
  v1.set(x,y,0);t.set(x3-x,y3-y,0).normalize();ro.set(t.y,-t.x,0);if(ro.dot(v1)<0)ro.negate();n.set(0,0,1);
  const b=TUNE.beta;f.copy(n).multiplyScalar(-Math.cos(b)).addScaledVector(ro,-Math.sin(b));p.copy(ro).multiplyScalar(-Math.cos(b)).addScaledVector(n,Math.sin(b));
  if(h.open)v1.addScaledVector(n,.055*h.open).addScaledVector(ro,.03*h.open)}
 // wheel plane -> the space of the arm (x to the driver's own side, y up, z forward)
 const c=Math.cos(col.rotation.x),z=Math.sin(col.rotation.x),tr=o=>{const y=o.y,m=-o.z;o.y=y*c-m*z;o.z=y*z+m*c;return o};tr(v1);tr(t);tr(f);tr(p);tr(n);const sc=w.scale.x;v1.multiplyScalar(sc).add(v2.set(0,col.position.y,col.position.z));
 v3.copy(t).negate();m4.makeBasis(f,p,v3);qH.setFromRotationMatrix(m4);
 W_.copy(R.C).applyQuaternion(qH).negate().add(v1);
 // small life of its own: breath, road, the pull of a bend
 const lx=(car===k.n?sway:0)*s*.02,lz=Math.sin(clock*1.7+s)*.0016;
 // a gesture: the hand leaves the rim, does its job and comes back to it
 let act2=0;if(h.w>0&&h.task){const q9=h.task,e=h.w*h.w*(3-2*h.w);target(q9,h,R,k,s);W2.lerpVectors(W_,W3,e);W2.addScaledVector(n,.05*Math.sin(e*Math.PI));W2.y+=.03*Math.sin(e*Math.PI);W_.copy(W2);qH.slerp(q3,e);act2=Math.sin(Math.min(1,h.w)*Math.PI);h.o.morphTargetInfluences[0]=clamp(mix(h.open,q9.open,e)+act2*.55*(1-q9.point),0,1);h.o.morphTargetInfluences[1]=q9.point*e}
 else{h.o.morphTargetInfluences[0]=Math.max(h.open,h.pad>0?.55*Math.sin((1-h.pad/.34)*Math.PI):0);h.o.morphTargetInfluences[1]=h.tap>0?.3*Math.max(0,Math.sin(h.tap*17)):0}
 S_.fromArray(TUNE.sh);if(R.fem)S_.x-=.03;S_.x+=lx;S_.y+=lz;S_.z+=(act2||h.w)*.05;v2.subVectors(W_,S_);let d=v2.length();const mx=(R.L1+R.L2)*.985;if(d>mx){S_.addScaledVector(v2,(d-mx)/d);v2.subVectors(W_,S_);d=mx}v2.divideScalar(d);
 const ca=clamp((R.L1*R.L1+d*d-R.L2*R.L2)/(2*R.L1*d),-1,1);v3.fromArray(TUNE.pole).addScaledVector(v2,-v3.dot(v2)).normalize();E_.copy(S_).addScaledVector(v2,R.L1*ca).addScaledVector(v3,R.L1*Math.sqrt(1-ca*ca));
 qF.copy(qH).multiply(R.qF0);v2.copy(X).applyQuaternion(qF);v3.subVectors(W_,E_).normalize();qF.premultiply(qa.setFromUnitVectors(v2,v3));
 qU.copy(qF).multiply(R.qFU);v2.copy(X).applyQuaternion(qU);v3.subVectors(E_,S_).normalize();qU.premultiply(qa.setFromUnitVectors(v2,v3));
 h.bn[0].position.copy(S_);h.bn[0].quaternion.copy(qU);h.bn[1].position.copy(E_);h.bn[1].quaternion.copy(qF);h.bn[2].position.copy(W_);h.bn[2].quaternion.copy(qH)};
// a floor lever with a stitched boot, on the driver's left
const LV=new T.Vector3(.238,-.33,.425);let lever=null,lvA=0,lvS=0,lvT=0;const mkLever=()=>{const G2=new T.Group(),P=[[box(.17,.05,.36),'#1b1f22',0,-.155,.02],[box(.15,.012,.3),'#2a2f33',0,-.128,.03],[box(.004,.014,.3),'#aab2b7',.077,-.127,.03],[box(.004,.014,.3),'#aab2b7',-.077,-.127,.03],[new T.TorusGeometry(.044,.004,8,28),'#c3cacf',0,-.12,0,Math.PI/2]];const base=new T.Mesh(join(P),swM.J);G2.add(base);
 const st=new T.Group();st.position.y=-.13;const S1=[[new T.CylinderGeometry(.012,.042,.06,20,1),'#22272b',0,.034,0],[cyl(.0062,.0062,.09,12),'#c9d0d4',0,.075,0]],K=[];K.push([new T.SphereGeometry(.0215,22,16),'#17191b',0,.13,0,0,0,0,1,1.12,1]);for(let i=0;i<3;i++)S1.push([new T.TorusGeometry(.036-i*.008,.0035,6,20),'#1a1e21',0,.012+i*.014,0,Math.PI/2]);
 st.add(new T.Mesh(join([S1[0],...S1.slice(2),...K]),swM.J),new T.Mesh(join([S1[1],[new T.TorusGeometry(.0195,.0016,8,24),'#d5dbdf',0,.118,0,Math.PI/2],[cyl(.0125,.0125,.002,20),'#d5dbdf',0,.1545,0]]),swM.JM));G2.add(st);G2.userData.st=st;return G2};
const W2=V(),W3=V(),q3=Qn(),mA=new T.Matrix4(),f3=V(),p3=V(),z3=V(),at3=V();let sway=0,gear0=null,mus='',lt0=0,idle=5,hb=0,press2=0,settle=.5;
const pose3=(fx,fy,fz,px,py,pz)=>{f3.set(fx,fy,fz).normalize();p3.set(px,py,pz);p3.addScaledVector(f3,-p3.dot(f3)).normalize();z3.crossVectors(f3,p3);mA.makeBasis(f3,p3,z3);q3.setFromRotationMatrix(mA)};
// where the hand has to be for a job, in the space of its own arm (x outward, y up, z forward)
const PALM=new T.Vector3(.078,.028,.004),target=(q9,h,R,k,s)=>{const col=cl.w.parent;if(q9.k==='gear'||q9.k==='brake'){pose3(-.12,-.3,1,-.1,-1,-.3);const st=lever.userData.st;at3.set(0,.13,0).applyEuler(st.rotation).add(st.position).add(LV);W3.copy(R.C).applyQuaternion(q3).negate().add(at3)}
 else if(q9.k==='horn'){const c=Math.cos(col.rotation.x),z=Math.sin(col.rotation.x);pose3(-.55,.75,.5,-.05,-.35,1);at3.set(.012,-z*-.0+.006,-.052+press2*.012);at3.y+=col.position.y+.018;at3.z+=col.position.z;W3.copy(PALM).applyQuaternion(q3).negate().add(at3)}
 else if(q9.k==='touch'){cock.updateMatrixWorld();cl.scrG.updateMatrixWorld();at3.set(q9.x,q9.y,.004-.02*(1-press2)*-1);cl.scrG.localToWorld(at3);h.a.worldToLocal(at3);pose3(.42*s,.12,1,-.35*s,-1,.1);W3.copy(R.tip).applyQuaternion(q3).negate().add(at3)}
 else if(q9.k==='mirror'){cock.updateMatrixWorld();at3.set(0,-.043,.012);cl.mir.localToWorld(at3);h.a.worldToLocal(at3);pose3(.05,.75,.65,-.35,-.45,.82);W3.copy(R.tip).applyQuaternion(q3).negate().add(at3)}
 else{// a knob on the dash beside the wheel
  at3.set(.285,-.235,.55-.02*(1-press2));pose3(.05,.1,1,-.3,-1,.1);W3.copy(R.tip).applyQuaternion(q3).negate().add(at3)}};
const start=(R,i,kind,o={})=>{const h=R.S[i];if(h.task||h.lift||R.S[1-i].task||R.S[1-i].lift)return false;h.task={k:kind,open:0,point:0,t:0,n:1,...o};return true};
// decides what the hands do: the gears, the horn, the music, the lamps, the handbrake, and small habits in between
const direct=(R,k,dt,rot)=>{const turn=Math.abs(rot),free=turn<1.15,L=R.S[0],r_=R.S[1],box1=!k.bar&&!k.ev&&!PADS.has(k.n),pads=cl.w.userData.pads;sway=mix(sway,clamp((me.steer||0)*Math.abs(me.v)/30,-1,1),1-Math.exp(-3*dt));
 if(!lever){lever=mkLever();cock.add(lever)}lever.visible=box1;lever.position.set(cl.E+LV.x,LV.y,LV.z);
 const g=me.gear;if(gear0===null)gear0=g;if(g!==gear0){const up=g>gear0;gear0=g;if(box1&&state!=='menu'&&free&&Math.abs(me.v)>1){if(L.task?.k==='gear'){L.task.n=1;L.task.t=0;L.task.up=up}else start(R,0,'gear',{up})}else if(k.bar)L.tw=1;else if(pads&&state!=='menu'){const i=up?0:1,h=up?r_:L;pads[i].t=h.pad=.34}}
 if(pads)for(const q of pads){q.t=Math.max(0,q.t-dt);const v=Math.sin(q.t/.34*Math.PI);q.o.position.z=-.046+v*.01;q.o.rotation.y=-q.s*v*.15;q.m.emissiveIntensity=v*.6}
 if(HORN.on&&free&&!L.task&&!r_.task)start(R,k.bar?0:0,'horn',{open:.75,stay:()=>HORN.on});
 const S9=window.__stereo,m=(S9?.on?1:0)+'|'+(S9?.title||'')+'|'+(TV.mode||0);if(mus!==m){if(mus&&free&&state!=='menu')start(R,0,'touch',{point:1,x:(Math.random()-.5)*.09,y:-.03+Math.random()*.03,n:2});mus=m}
 const l=me.lt||0;if(lt0!==l){lt0=l;if(free&&!k.bar)start(R,1,'knob',{point:.8})}
 if(inp.h&&box1&&!hb&&free){start(R,0,'brake',{stay:()=>inp.h&&Math.abs(cl.w.rotation.z)<1.9});hb=1}if(!inp.h)hb=0;
 // habits, only on a calm stretch
 if((idle-=dt)<0){idle=4+Math.random()*6;const h=R.S[Math.random()<.5?0:1],calm=turn<.12&&!L.task&&!r_.task&&!L.lift&&!r_.lift;if(calm&&!k.bar){const q=Math.random();if(q<.45)h.tap=.55+Math.random()*.5;else{const to=q<.72?(Math.random()-.5)*.3:q<.88?.62:0;h.lift=1;h.from=h.hold-rot*h.s;h.rest=to;h.to=h.from=h.hold-rot*h.s;h.to=(HOME[swQ(k).t]??TUNE.up)+to}}}
 if(turn>.35)L.rest=r_.rest=0;
 // after a bend the hands go back to their places, one after the other
 if(turn<.3&&!k.bar&&!L.task&&!r_.task&&!L.lift&&!r_.lift){const hm=HOME[swQ(k).t]??TUNE.up,h=R.S.map(h=>[Math.abs(h.hold-rot*h.s-hm-h.rest),h]).sort((a,b)=>b[0]-a[0])[0];if(h[0]>.3){if((settle-=dt)<0){settle=.35;const q=h[1];q.lift=1;q.from=q.hold-rot*q.s;q.to=hm+q.rest}}else settle=.5}else settle=.5;
 for(const h of R.S){if(h.tap>0)h.tap-=dt;if(h.pad>0)h.pad-=dt;const q=h.task;if(!q){h.w=0;continue}const done=q.t>.24*q.n&&!(q.stay&&q.stay())||turn>1.6&&q.k!=='brake';if(!done){h.w=Math.min(1,h.w+dt/.27);if(h.w>=1)q.t+=dt}else{h.w-=dt/.3;if(h.w<=0){h.w=0;h.task=null}}}
 const a=R.S.find(h=>h.task),q=a?.task;press2=mix(press2,q&&a.w>=1&&(q.k==='touch'||q.k==='knob'?Math.sin(q.t/.24*Math.PI)>0:true)?1:0,1-Math.exp(-28*dt));
 // the lever: forward for odd gears, back for even ones, across the gate as it goes
 const gi=clamp(me.gear||1,1,8),on=L.task?.k==='gear'&&L.w<1&&L.task.t<=0;if(!on&&!(L.task?.k==='gear'&&L.task.t<.05)){lvT=(gi%2?.2:-.2);lvS=((Math.ceil(gi/2)-2)*-.09)}if(L.task?.k==='brake'&&L.w>=1)lvT=-.34;const e=1-Math.exp(-16*dt);lvA=mix(lvA,lvT,e);const st=lever.userData.st;st.rotation.x=lvA;st.rotation.z=mix(st.rotation.z,lvS,e)};
// the touch area lies over the wheel as it stands on the screen
const G={x:0,y:0,rx:1,ry:1,on:false},gr=document.createElement('div');gr.id='grab';$('pads').prepend(gr);let gt=0;
const area=k=>{const R=(k.bar?.3:swQ(k).r)*cl.w.scale.x,w=cl.w,W=innerWidth,H=innerHeight;cam.updateMatrixWorld();w.parent.updateWorldMatrix(true,true);const pr=(x,y)=>{v1.set(x,y,0).applyMatrix4(w.parent.matrixWorld).project(cam);return [(v1.x+1)/2*W,(1-v1.y)/2*H]},c=pr(0,0),l=pr(-R,0),q=pr(R,0),u=pr(0,R);G.x=c[0];G.y=c[1];G.rx=Math.max(40,Math.abs(q[0]-l[0])/2);G.ry=k.bar?G.rx:Math.max(40,Math.abs(c[1]-u[1]));
 const st=gr.style,e=1.2;st.left=(G.x-G.rx*e).toFixed(0)+'px';st.top=(G.y-G.ry*e).toFixed(0)+'px';st.width=(G.rx*2*e).toFixed(0)+'px';st.height=(G.ry*2*e).toFixed(0)+'px'};
let tap=null;addEventListener('pointerdown',e=>{tap=null;if(!G.on||!cl.w.userData.pads||state==='menu'||!/^(view|pads|hud|grab)$/.test(e.target.id))return;const W=innerWidth,H=innerHeight;cl.w.updateWorldMatrix(true,false);
 for(const q of cl.w.userData.pads){let d=1e9;for(const a of [50,77,104]){const r=Math.hypot(...q.c);v1.set(q.s*Math.sin(a*Math.PI/180)*r,Math.cos(a*Math.PI/180)*r,-.04).applyMatrix4(cl.w.matrixWorld).project(cam);d=Math.min(d,Math.hypot((v1.x+1)/2*W-e.clientX,(1-v1.y)/2*H-e.clientY))}if(d<34&&(!tap||d<tap.d))tap={d,up:q.s>0,x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId}}},true);
addEventListener('pointerup',e=>{const q=tap;if(!q||e.pointerId!==q.id)return;tap=null;if(e.timeStamp-q.t<450&&Math.hypot(e.clientX-q.x,e.clientY-q.y)<14)paddle(q.up?1:-1)},true);
// the rear-view mirror is set by hand: touch it, the driver takes hold of it, and a drag turns it
let mh=null,rel=0,mk='';const mbox=()=>{const g=cl.mir;if(!g||!g.visible||document.body.dataset.cock!=='1'||me.m.k.bar||state==='menu')return null;g.updateWorldMatrix(true,false);const P=[[-.131,.039],[.131,.039],[.131,-.039],[-.131,-.039]].map(([x,y])=>{v1.set(x,y,0).applyMatrix4(g.matrixWorld).project(cam);return [(v1.x+1)/2*innerWidth,(1-v1.y)/2*innerHeight]}),X=P.map(q=>q[0]),Y=P.map(q=>q[1]);return [Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]};
addEventListener('pointerdown',e=>{if(!/^(view|pads|hud|grab)$/.test(e.target.id))return;const b=mbox();if(!b||e.clientX<b[0]-14||e.clientX>b[2]+14||e.clientY<b[1]-10||e.clientY>b[3]+18)return;e.stopImmediatePropagation();e.preventDefault();mh={id:e.pointerId,x:e.clientX,y:e.clientY,mx:opt.mirX||0,my:opt.mirY||0};if(cur)start(cur,0,'mirror',{open:.55,point:1,stay:()=>!!mh||performance.now()<rel})},true);
addEventListener('pointermove',e=>{if(!mh||e.pointerId!==mh.id)return;opt.mirX=clamp(mh.mx+(e.clientX-mh.x)/900,-.1,.1);opt.mirY=clamp(mh.my+(e.clientY-mh.y)/600,-.1,.1)},true);
for(const n of ['pointerup','pointercancel'])addEventListener(n,e=>{if(mh&&e.pointerId===mh.id){mh=null;rel=performance.now()+450;save()}},true);
const e0=new T.Vector3(),e1=new T.Vector3(),seat=()=>{const g=cl.mir;if(!g||!g.visible||me.m.k.bar||document.body.dataset.cock!=='1'||state==='menu')return;const W=innerWidth,H=innerHeight,por=W<H,px=W*(por?.43:.34),py=por?H*.262:H*.105;
 cam.updateMatrixWorld();g.parent.updateWorldMatrix(true,false);cam.getWorldPosition(e0);e1.set(px/W*2-1,1-py/H*2,.5).unproject(cam);g.parent.worldToLocal(e0);g.parent.worldToLocal(e1);const q=(.5-e0.z)/(e1.z-e0.z);if(q>0){g.position.lerpVectors(e0,e1,q);g.scale.setScalar(por?.7:1)}};
const tilt=()=>{seat();const g=cl.mir,m=cl.mirG;if(!g||!m)return;const x=opt.mirX||0,y=opt.mirY||0,key=x+','+y;if(key===mk)return;mk=key;const u=m.geometry.attributes.uv,o=m.userData.uv??=u.array.slice();for(let i=0;i<u.count;i++)u.setXY(i,.5+(o[i*2]-.5)*.8+x,.5+(o[i*2+1]-.5)*.8+y);u.needsUpdate=true;g.rotation.set(.1-y*1.1,Math.PI+.3+x*1.4,0)};
return {mbox,tilt,G,TUNE,paddle:d=>paddle(d),get rig(){return cur},
 step(k,dt){dt=clamp(dt||.016,.001,.05);tilt();if(!opt.mirN&&mbox()){opt.mirN=1;save();say('Touch the rear-view mirror to adjust it',2.6)}const key=opt.driver===2?'woman':'man',file=key==='woman'?'hand-f':'hand-m';if(!window.HANDS?.[key]){if(!wn){wn=1;need(file).catch(()=>{}).finally(()=>wn=0)}}else{const R=rigs[key]??=make(key);if(cur!==R){cur?.root.removeFromParent();cur=R}if(R.root.parent!==cock)cock.add(R.root);R.root.visible=!!R.root.userData.ok;R.root.position.set(cl.E,0,0);
   const q=swQ(k),rot=whS*Math.PI/180*(k.bar?.17:1);direct(R,k,dt,rot);R.S.forEach((h,i)=>arm(R,h,k,q,rot,dt,R.S[1-i]));car=k.n}
  if((gt-=dt)<=0){gt=.15;area(k)}},
 sync(){const on=document.body.dataset.cock==='1'&&es()==='wheel';if(on!==G.on){G.on=on;document.body.dataset.grab=on?1:0;gt=0;if(on&&!opt.grabN){opt.grabN=1;save();say('Turn the steering wheel with your finger',2.6)}}},
 // angle and distance of a finger about the hub, in rim radii
 at(e){const x=(e.clientX-G.x)/G.rx,y=(e.clientY-G.y)/G.ry;return [Math.atan2(y,x),Math.hypot(x,y)]}}})();
'''+s[a:]
r("else if(c===me&&opt.gbx==1){if(vf<1.5&&c.gear>1)c.gear=1}","else if(c===me&&(opt.gbx==1||(c.padT-=dt)>0)){if(vf<1.5&&c.gear>1)c.gear=1}")
r("if(k.ev)c.gear=1;else if(opt.gbx==1){","if(k.ev)c.gear=1;else if(opt.gbx==1||(c.padT-=dt)>0){")
r("A(fl(.248,.064),mm,0,0,0,0,0,0,g);","cl.mir=g;cl.mirG=A(fl(.248,.064),mm,0,0,0,0,0,0,g);")
# keep PVC from hiding the arms: they are not part of the base cockpit
r("if(!base.size)for(const o of cock.children)base.set(o,","if(!base.size)for(const o of cock.children)if(o!==HND.rig?.root)base.set(o,")
r("document.body.dataset.cock=ck&&!tw?1:0}","document.body.dataset.cock=ck&&!tw?1:0;HND.sync()}")
# touch: the car's own wheel
r("const ang=e=>{const b=$('wheel')","const ang=e=>{if(HW.hnd.G.on)return HW.hnd.at(e)[0];const b=$('wheel')")
r("else if(wid===null&&es()==='wheel'&&e.target.closest?.('#wheel'))","else if(wid===null&&es()==='wheel'&&(HW.hnd.G.on?state!=='menu'&&(e.target.id==='grab'||e.clientY>innerHeight*.42&&(e.target===$('view')||e.target.id==='pads'||e.target.id==='hud')):e.target.closest?.('#wheel')))")
r("const a=ang(e),d=wrapA(a-wa0)*180/Math.PI;wa0=a;","const a=ang(e);let d=wrapA(a-wa0)*180/Math.PI;wa0=a;if(HW.hnd.G.on){const q=HW.hnd.at(e)[1];d*=q<.22?0:(q>1.25?Math.min(q*1.4,3.6):Math.max(1,q))*(me.m.k.bar?3:1)}")
r("#cut{position:fixed;inset:0;pointer-events:none;z-index:9}","#grab{display:none;position:fixed;touch-action:none;pointer-events:auto;border-radius:50%}[data-grab=\"1\"] #grab{display:block}[data-grab=\"1\"] #wheel{display:none}#hedit #grab{display:none}#hedit #wheel{display:block}\n#cut{position:fixed;inset:0;pointer-events:none;z-index:9}")
r('return {BUMP,BURN,locs:','return {hnd:HND,BUMP,BURN,locs:')
r('window.game={TV,','window.game={TV,wheel(a){whOn=a!=null;whA=a||0;if(whOn)whS=whA;read()},')
# look a little lower, and bring the wheel up, so that the whole wheel is in sight on a wide screen
r("eul.set(por?-.2:-.125,(por?.0:.035)-c.steer*.05,0)","eul.set(por?k.eye&&!k.bar?-.3:-.2:k.eye?k.bar?-.2:-.37:-.25,(por?.0:.02)-c.steer*.05,0)")
r("HND.step(k,dt);tick++;","if(!k.eye&&cl.w.parent.position.y<-.3){cl.w.parent.position.set(cl.E,-.286,.495);cl.w.parent.rotation.x=.3}if(k.eye)cl.w.scale.setScalar(por&&!k.bar?.8:1);HND.step(k,dt);tick++;")
# the dash display stands a little higher, so that it is read through the upper half of the wheel
r("E,-.24,.588,-.22,Math.PI)","E,-.21,.588,-.2,Math.PI)");r("A(g,mD2,E,-.262,.64)","A(g,mD2,E,-.232,.64)");r("A(bk,mD2,E,-.262,.70,0,Math.PI)","A(bk,mD2,E,-.232,.70,0,Math.PI)")
r("mD2,-.205,-.234,.603,-.22)","mD2,-.205,-.206,.603,-.2)");r("g.position.set(.018,-.226,.574)","g.position.set(.018,-.198,.574)")
r("Math.round(rpm*k.red/50)*50,462,92)","Math.round(rpm*k.red/50)*50,452,92)")
r("const driveFiles=()=>{const hi=opt.q>0,m=opt.mode;","const driveFiles=()=>{const hi=opt.q>0,m=opt.mode;if((m<2?opt.cam===2:opt.hcam===0)&&m!==4)return [...driveF0(hi,m),opt.driver===2?'hand-f':'hand-m'];return driveF0(hi,m)};const driveF0=(hi,m)=>{")
r("'Sagar Bus':{t:'big',r:.25,","'Sagar Bus':{t:'big',r:.222,");r("'Raja HD':{t:'big',r:.255,","'Raja HD':{t:'big',r:.226,");r("o.position.set(E,-.40,.47);o.rotation.x=.9","o.position.set(E,-.385,.48);o.rotation.x=.8")
r("const press=on=>{if(!A||","const press=on=>{HORN.on=!!on;if(!A||")
r("const HND=(()=>{const rigs={}","// pulled with automatic gears, a paddle holds the chosen gear for a few seconds, then the box takes over again\nconst paddle=d=>{if(me.k.ev||state==='menu')return;const g=me.gear+d;if(g<1||g>me.k.ng||d<0&&Math.abs(me.v)>me.k.GR[g]*1.12)return;if(opt.gbx!=1)me.padT=6;me.gear=g;me.shift=me.k.sft};\nconst HORN={on:false},PADS=new Set(['Kestrel GT','Zephyr X','Aurora One','Trishul V10','Trishul S','Baaz R','Baaz R Track','Cheetah LT']);\nconst HND=(()=>{const rigs={}")
r("// keep PVC","// keep PVC",0) if False else None
r("if(o!==HND.rig?.root)base.set(o,","if(o!==HND.rig?.root&&o!==HND.lever)base.set(o,")
r("get rig(){return cur},","get rig(){return cur},get lever(){return lever},start:(i,k,o)=>start(cur,i,k,o),")
