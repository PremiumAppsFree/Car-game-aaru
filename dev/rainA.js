/* ---------- Team A: rain on the highway. Grey sky and haze, a darker shiny road, falling streaks
   around the camera and spray thrown up by every car. ---------- */
const RAINA=(()=>{const n=1700,p=new Float32Array(n*6),e=new Float32Array(n*2);
 for(let i=0;i<n;i++){const x=(Math.random()-.5)*44,y=Math.random()*22,z=(Math.random()-.5)*60;p.set([x,y,z,x,y,z],i*6);e[i*2]=0;e[i*2+1]=1}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('e',new T.BufferAttribute(e,1));
 const u={t:{value:0},o:{value:new T.Vector3()},w:{value:new T.Vector3()},a:{value:.32}};
 const m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,fog:false,
  vertexShader:`attribute float e;uniform float t;uniform vec3 o,w;varying float vE;void main(){
   vec3 q=vec3(mod(position.x-o.x,44.)-22.+o.x,o.y-8.+mod(position.y-t*17.,22.),mod(position.z-o.z,60.)-15.+o.z);
   q+=vec3(0.,17.,w.z*.55)*.03*e;vE=e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
  fragmentShader:`uniform float a;varying float vE;void main(){gl_FragColor=vec4(.78,.82,.86,a*(1.-vE*.7));}`});
 const o=new T.LineSegments(g,m);o.frustumCulled=false;o.visible=false;o.renderOrder=5;
 let on=0,base=null,sp=0;
 const apply=(S,U,sun,hemi,mR,mG)=>{
  if(!base)base={roughness:mR.roughness,env:mR.envMapIntensity,ns:mR.normalScale.x};
  on=!!opt.wet;o.visible=on;if(!o.parent)S.add(o);
  mR.roughness=on?.32:base.roughness;mR.envMapIntensity=on?1.25:base.env;mR.normalScale.setScalar(on?.25:base.ns);
  if(!on)return;const nt=!!opt.night||U.st.value>.5;u.a.value=nt?.1:.16;const grey=new T.Color(nt?0x1a2027:0x8d979d);
  U.top.value.lerp(new T.Color(nt?0x0b0f15:0x5b6670),.85);U.hor.value.lerp(grey,.8);U.sc.value.multiplyScalar(.2);U.cl.value=1;
  S.fog.color.lerp(grey,.85);S.fog.near*=.35;S.fog.far*=.55;sun.intensity*=.28;hemi.intensity*=1.15;
  mR.color.multiplyScalar(.72);mG.color.multiplyScalar(.8)};
 // call every frame; px,pz is the player, cars is the traffic list
 const step=(d,cam,me,fleet,puff)=>{if(!on)return;u.t.value+=d;u.o.value.copy(cam.position);u.w.value.set(0,0,me.v);
  sp+=d*60;if(sp<1)return;sp=0;
  const spray=(x,z,v,dir)=>{if(v<9)return;const k=Math.min(1,v/40);for(const s of [1,-1])puff.add(x+s*.85,.2,z-dir*2.1,(Math.random()-.5)*1.4,.4+Math.random()*.6,v*dir*.6,.45,1.4+k*1.8,[.74,.77,.8],.055*k)};
  spray(-me.u,me.s,me.v,1);for(const c of fleet)if(c.on&&c.g.visible&&Math.abs(c.s-me.s)<90)spray(-c.u,c.s,Math.abs(c.v),c.dir||1)};
 return {o,apply,step,get on(){return on}}})();
