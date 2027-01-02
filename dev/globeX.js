/* ---------- the round Earth: NASA's pictures on a ball, sharp borders, city lights on the night side.
   It is drawn with the game's own renderer while the game stands still, and only when something moves ---------- */
const GLB=(()=>{let S=null,C=null,U=null,LN={},SU=null,stars=null,hi=0,rdy=null,tiny=null;const D2R=Math.PI/180,v=new T.Vector3(),w=new T.Vector3(),cam9={lon:80,lat:20,d:2.6,ox:0,oy:0};
 const P=(lon,lat,o=new T.Vector3(),r=1)=>{const a=lon*D2R,b=lat*D2R,c=Math.cos(b)*r;return o.set(c*Math.sin(a),Math.sin(b)*r,c*Math.cos(a))};
 const pic=async(src,mips=true)=>{const im=new Image();im.src=src;try{await im.decode()}catch(e){await new Promise((ok,no)=>{if(im.complete&&im.width)ok();else{im.onload=ok;im.onerror=no}})}const t=new T.Texture(im);t.colorSpace=T.NoColorSpace;t.generateMipmaps=mips;t.minFilter=mips?T.LinearMipmapLinearFilter:T.LinearFilter;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t};
 const small=(t,m)=>{const i=t.image;if(i.width<=m)return t;const c=cv(m,Math.round(i.height*m/i.width),(g,a,b)=>{g.imageSmoothingQuality='high';g.drawImage(i,0,0,a,b)});t.image=c;t.needsUpdate=true;return t};
 const nextF=()=>new Promise(r=>requestAnimationFrame(()=>r()));
 const dec=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Int16Array(u.buffer)};
 /* lines of an even width on the screen; the far side of the ball is left out */
 const lines=(a,width,col,op)=>{const A=[],B=[],q=new T.Vector3();for(let i=0;i<a.length;){let n=a[i++],x=0,y=0,l=null;while(n--){x+=a[i++];y+=a[i++];P(x/50,y/50,q,1.0006);if(l){A.push(l[0],l[1],l[2]);B.push(q.x,q.y,q.z)}l=[q.x,q.y,q.z]}}
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,-1,0,1,-1,0,1,1,0,0,1,0],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('a',new T.InstancedBufferAttribute(Float32Array.from(A),3));g.setAttribute('b',new T.InstancedBufferAttribute(Float32Array.from(B),3));
  const m=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{rs:{value:new T.Vector2()},wd:{value:width},co:{value:new T.Color(col)},op:{value:op},ey:{value:new T.Vector3()}},vertexShader:`attribute vec3 a,b;uniform vec2 rs;uniform float wd;uniform vec3 ey;varying float e,f;
void main(){vec3 p=mix(a,b,position.x);float h=dot(normalize(p),normalize(ey)),k=1./length(ey);f=smoothstep(k,k+.06,h);vec4 A=projectionMatrix*viewMatrix*vec4(a,1.),B=projectionMatrix*viewMatrix*vec4(b,1.);vec2 d=(B.xy/B.w-A.xy/A.w)*rs;float l=length(d);d=l>1e-4?d/l:vec2(1.,0.);vec4 q=position.x<.5?A:B;q.xy+=(vec2(-d.y,d.x)*position.y+d*(position.x-.5)*.6)*(wd+1.)/rs*q.w;e=position.y;gl_Position=f<=0.?vec4(2.,2.,2.,1.):q;}`,fragmentShader:`uniform vec3 co;uniform float op,wd;varying float e,f;void main(){float a=clamp((1.-abs(e))*(wd+1.)*.9,0.,1.);gl_FragColor=vec4(co,a*op*f);}`});
  const o=new T.Mesh(g,m);o.frustumCulled=false;o.renderOrder=3;return o};
 const build=async()=>{const E=window.EARTH;const [day,mix9,tile]=await Promise.all([pic(E.day),pic(E.mix),pic(E.tile)]);const lo=MEM<3&&WEAK;if(lo)small(mix9,1024);await nextF();R.initTexture(day);await nextF();R.initTexture(mix9);await nextF();R.initTexture(tile);await nextF();
  mix9.wrapS=T.RepeatWrapping;mix9.needsUpdate=true;S=new T.Scene();C=new T.PerspectiveCamera(34,1,.01,60);
  U={tD:{value:day},tM:{value:mix9},tT:{value:tile},ex:{value:new T.Vector4(...E.ext)},sun:{value:new T.Vector3(0,0,1)},ey:{value:new T.Vector3()},cu:{value:0},ca:{value:1},zm:{value:0}};
  const g=new T.SphereGeometry(1,160,96);g.rotateY(-Math.PI/2);/* lon 0 looks to +z */
  const m=new T.ShaderMaterial({uniforms:U,vertexShader:`varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(position);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D tD,tM,tT;uniform vec4 ex;uniform vec3 sun,ey;uniform float cu,ca,zm;varying vec2 u;varying vec3 n;
vec3 L(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
void main(){vec3 N=normalize(n),V=normalize(ey-n);vec3 d=texture2D(tD,u).rgb;vec2 q=(u-ex.xy)/(ex.zw-ex.xy);vec2 e=smoothstep(vec2(0.),vec2(.07),q)*smoothstep(vec2(0.),vec2(.07),1.-q);float k=e.x*e.y;if(k>0.)d=mix(d,texture2D(tT,q).rgb,k);
vec3 m=texture2D(tM,u).rgb;float cl=texture2D(tM,vec2(u.x+cu,u.y)).g,sh=texture2D(tM,vec2(u.x+cu+.0016,u.y-.0012)).g;
float l=dot(N,sun),lit=smoothstep(-.16,.42,l),nv=max(dot(N,V),0.);vec3 c=L(d)*(.035+1.08*lit)*(1.-.45*sh*ca);
c+=vec3(1.,.72,.38)*pow(m.r,1.7)*(1.-smoothstep(-.14,.16,l))*2.2;
vec3 H=normalize(sun+V);c+=vec3(1.,.93,.8)*m.b*(1.-cl*ca)*(pow(max(dot(N,H),0.),90.)*.55+pow(max(dot(N,H),0.),14.)*.07)*lit;
c=mix(c,vec3(.015,.02,.035)+vec3(1.02,1.04,1.08)*lit,smoothstep(.16,.95,cl)*.86*ca);
float f=pow(1.-nv,3.2);c=mix(c,vec3(.22,.5,1.)*(.05+1.15*lit),f*.62*(1.-zm*.6));c+=vec3(.16,.36,.8)*pow(1.-nv,1.6)*lit*.1;
c=c*1.12;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);}`});
  const ball=new T.Mesh(g,m);S.add(ball);
  const am=new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{sun:U.sun,ey:U.ey},vertexShader:'varying vec3 n;void main(){n=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:`uniform vec3 sun,ey;varying vec3 n;void main(){vec3 d=normalize(n-ey);float b=dot(-ey,d);vec3 q=ey+d*b;float h=length(q);float a=exp(-max(h-1.,0.)*26.)*step(1.,h)+step(h,1.)*.0;float l=smoothstep(-.35,.5,dot(normalize(q),sun));gl_FragColor=vec4(vec3(.24,.52,1.)*a*(.05+.95*l)*.95,1.);}`});
  const at=new T.Mesh(new T.SphereGeometry(1.22,64,40),am);at.renderOrder=-1;S.add(at);
  {const n=MEM<3?700:1700,p=new Float32Array(n*3),c=new Float32Array(n*3);let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<n;i++){const z=r()*2-1,a=r()*6.283,k=Math.sqrt(1-z*z)*30,b=.18+.82*Math.pow(r(),5),h=r();p.set([Math.cos(a)*k,z*30,Math.sin(a)*k],i*3);c.set([b*(.85+.15*h),b*.92,b*(1.05-.2*h)],i*3)}const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(p,3));q.setAttribute('color',new T.BufferAttribute(c,3));stars=new T.Points(q,new T.PointsMaterial({size:1.6,sizeAttenuation:false,vertexColors:true,toneMapped:false,depthWrite:false}));stars.renderOrder=-2;S.add(stars)}
  await nextF();LN.b=lines(dec(E.bor),1.25,'#fff3cf',.72);S.add(LN.b);await nextF();LN.s=lines(dec(E.st),.8,'#ffe9b0',.5);S.add(LN.s);if(!lo){await nextF();LN.c=lines(dec(E.sea),.7,'#dff1ff',.42);S.add(LN.c)}E.bor=E.st=E.sea=E.day=E.mix=E.tile='';
  return true};
 const load=()=>rdy??=(window.EARTH?Promise.resolve():lib('earth.js')).then(build).catch(e=>{rdy=null;throw e});
 /* the sharper picture comes later and never while a finger is on the ball */
 const sharper=async(idle)=>{if(hi||MEM<3||R.capabilities.maxTextureSize<4096)return;hi=1;try{await farLib('earth-hi.js');const t=await pic(EARTH_HI);window.EARTH_HI='';while(!idle())await new Promise(r=>setTimeout(r,250));R.initTexture(t);const o=U.tD.value;U.tD.value=t;o.dispose();return true}catch(e){hi=0}};
 /* height of the eye at which the whole ball fits a field of n pixels */
 const fitD=(W2,H2,n)=>1/Math.sin(Math.atan(Math.tan(17*D2R)*n/H2));
 const place=(W2,H2)=>{const c=cam9;C.aspect=W2/H2;if(c.ox||c.oy)C.setViewOffset(W2,H2,-c.ox,-c.oy,W2,H2);else C.clearViewOffset();C.near=Math.max(.01,(c.d-1)*.4);P(c.lon,c.lat,C.position,c.d);C.up.set(0,1,0);C.lookAt(0,0,0);C.updateProjectionMatrix();C.updateMatrixWorld();
  U.ey.value.copy(C.position);const z=clamp(1-(c.d-1.12)/1.3,0,1);U.zm.value=z;U.ca.value=clamp((c.d-1.25)/.7,0,1)*.92;/* the sun stands a little to the left and above the eye, higher when one comes near */const a=mix(-58,-24,z),b=mix(20,26,z);P(c.lon+a,clamp(c.lat*.6+b,-75,75),U.sun.value)};
 const vp=new T.Vector4();
 const draw=(W2,H2,t)=>{place(W2,H2);U.cu.value=(t*.00016)%1;const p=R.getPixelRatio();for(const k in LN){LN[k].material.uniforms.rs.value.set(W2*.5*p/p,H2*.5);LN[k].material.uniforms.ey.value.copy(C.position)}const z=U.zm.value;LN.b.material.uniforms.op.value=mix(.34,.85,z);LN.b.material.uniforms.wd.value=mix(.7,1.5,z);LN.s.visible=z>.35;LN.s.material.uniforms.op.value=clamp((z-.35)*1.6,0,.6);if(LN.c)LN.c.material.uniforms.op.value=mix(.08,.5,z);
  const cc=R.getClearColor(new T.Color()),ca=R.getClearAlpha(),ac=R.autoClear,sh=R.shadowMap.autoUpdate;R.setRenderTarget(null);R.getViewport(vp);R.setViewport(0,0,W2,H2);R.setScissorTest(false);R.autoClear=true;R.shadowMap.autoUpdate=false;R.setClearColor(0x03060c,1);R.render(S,C);R.setViewport(vp);R.setClearColor(cc,ca);R.autoClear=ac;R.shadowMap.autoUpdate=sh};
 /* a place on the ball to a point on the screen; the third number tells how squarely it faces us (0 = edge) */
 const at=(lon,lat,W2,H2,o)=>{P(lon,lat,v,1);const k=1/C.position.length(),h=w.copy(C.position).normalize().dot(v);v.project(C);o[0]=(v.x+1)/2*W2;o[1]=(1-v.y)/2*H2;o[2]=(h-k)/(1-k);return o};
 const ray=(x,y,W2,H2)=>{v.set(x/W2*2-1,1-y/H2*2,.5).unproject(C).sub(C.position).normalize();const b=C.position.dot(v),c=C.position.lengthSq()-1,q=b*b-c;if(q<0)return null;w.copy(C.position).addScaledVector(v,-b-Math.sqrt(q));return [Math.atan2(w.x,w.z)/D2R,Math.asin(clamp(w.y,-1,1))/D2R]};
 return {load,sharper,draw,at,ray,fitD,cam:cam9,get ok(){return !!S}}})();
