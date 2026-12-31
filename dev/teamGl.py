# broken glass
r("/* ---------- damage: every car keeps front, rear, left and right wear from 0 to 100 ---------- */",open('glassX.js').read()+"\n/* ---------- damage: every car keeps front, rear, left and right wear from 0 to 100 ---------- */")
r("uniforms:{...U,m:{value:map}","uniforms:{...U,bend,m:{value:map}")
r("const mTG=mat({","const mTG=window.__mTG=mat({")
# glass is brittle: it does not bend like sheet metal
r("for(const o of meshes){if(!o||!o.geometry)continue;if(!o.userData.g0)","for(const o of meshes){if(!o||!o.geometry||GLS.isG(o))continue;if(!o.userData.g0)")
r("const mend=m=>{for(","const mend=m=>{GLS.fixList(m.filter(Boolean));for(")
r("d[zone]=Math.min(100,b0+amt);const side=","d[zone]=Math.min(100,b0+amt);GLS.hit(c,zone,b0,d[zone],c.m?c.m.g:c.g,o);const side=")
r("$('crack').toggleAttribute('hidden',f<55||!(HW.on?opt.hcam===0:opt.cam===2));$('crack').style.opacity=f<100?.4:.8","void f")
r("const fix=c=>{if(c.m.stub)return;c.dm=fresh();","const fix=c=>{if(c.m.stub)return;c.dm=fresh();GLS.fix(c.m.g);if(c===me)GLS.own();")
r("for(const b of bits)b.o.visible=false;$('crack')","GLS.clear();for(const b of bits)b.o.visible=false;$('crack')")
r("const step=(dt,floor=0)=>{for(const b of bits){","const step=(dt,floor=0)=>{GLS.step(dt,floor);for(const b of bits){")
r("window.game={get aud","window.game={dmgTest(z,a){return DMG.hitCar(me,z,a)},dmgFix(){DMG.reset()},hitCar2(i,z,a){const q=HW.fleet().filter(c=>c.on)[i];if(!q)return;HW.hitT(q,z,a,.6,.25);return q.k.n||q.label},GLS,get aud")
r("return {g,u,set,paint,tap(){","return {g,glass,u,set,paint,tap(){")
# loose pieces: torn plates and bent strips instead of little boxes, clear plastic instead of blue boxes
r("mat({color:0xbfd4da,roughness:.1,metalness:.2}),mat({color:0x8d9498,roughness:.35,metalness:.6})],gB=[box(1.35,.16,.09),box(.34,.05,.26),box(.13,.03,.1),box(.5,.05,.42)];",
"""mat({color:0xe6eeee,roughness:.06,metalness:.05,transparent:true,opacity:.42,side:T.DoubleSide,envMapIntensity:1.6}),mat({color:0x8d9498,roughness:.35,metalness:.6})],torn=(w,l,h,n,b)=>{const s=new T.Shape();for(let i=0;i<n;i++){const a=i/n*6.283,k=.62+.38*hash(i*3.1+w*40,n+l*9),q=1/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));const x=Math.cos(a)*q*w*.5*k,y=Math.sin(a)*q*l*.5*k;i?s.lineTo(x,y):s.moveTo(x,y)}const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/w,z=p.getZ(i)/l;p.setY(i,p.getY(i)+b*(x*x+.5*x*z))}g.computeVertexNormals();return g},gB=[(()=>{const g=new T.BoxGeometry(1.1,.24,.03,16,3,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),e=Math.abs(x)>.48?1:0;p.setXYZ(i,x+e*(hash(Math.round(y*40),x>0?3:7)-.5)*.2,y+.02*Math.sin(x*9),p.getZ(i)-x*x*.2+(Math.abs(y)>.1?-.03:0))}g.computeVertexNormals();return g})(),torn(.36,.26,.008,9,.12),torn(.13,.1,.005,7,.03),torn(.55,.42,.006,11,.22)];""")
# a bent panel keeps true normals: small whole-number normals became zero and burnt white
r("n0=o.geometry.attributes.normal?.array.slice(),mk=","n0=(()=>{const N=o.geometry.attributes.normal;if(!N)return null;const f=new Float32Array(N.count*3);for(let i=0;i<N.count;i++){f[i*3]=N.getX(i);f[i*3+1]=N.getY(i);f[i*3+2]=N.getZ(i)}if(!(N.array instanceof Float32Array)||N.isInterleavedBufferAttribute)o.geometry.setAttribute('normal',new T.BufferAttribute(f.slice(),3));return f})(),mk=")
r("for(let i=0;i<mk.length;i++)if(!mk[i])N.setXYZ(","for(let i=0;i<mk.length;i++)if(!mk[i]||!(N.getX(i)**2+N.getY(i)**2+N.getZ(i)**2>.2))N.setXYZ(")

r("rnd()*8-4,.07,.35+rnd()*.35,[1,.75,.35],1,9);return got","rnd()*8-4,.032,.35+rnd()*.35,[1,.75,.35],1,9);return got")
r("b.t-=dt;if(b.t<=0){","b.t-=dt;if(b.o.position.distanceToSquared(cam.position)<(document.body.dataset.cock==='1'?4.4:.8))b.t=0;if(b.t<=0){")
r("return {wip:WIP,","return {hitT,wip:WIP,")
