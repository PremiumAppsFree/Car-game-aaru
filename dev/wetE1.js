/* ---------- Team E1: the wet street. A real mirror picture for the wet road (High, Ultra), rings and
   splashes of rain, light beams of lamps and headlights in haze. All of it runs on the game clock. ---------- */
const WETB=(()=>{
 const u={e1m:{value:null},e1o:{value:0},e1v:{value:new T.Vector2(1,1)}},cm=new T.PerspectiveCamera(),MY=new T.Matrix4().makeScale(1,-1,1),FXM=new T.Matrix4().makeScale(-1,1,1);cm.matrixAutoUpdate=false;cm.matrixWorldAutoUpdate=false;
 let rt=null,fr=0,hide=null,hk=null;
 const road=q=>{Object.assign(q.uniforms,u);q.fragmentShader='uniform sampler2D e1m;uniform float e1o;uniform vec2 e1v;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`
if(e1o>.5&&a2w>.01){float ed=length(vViewPosition);vec2 rp=vec2(0.);
 if(ed<45.){for(int k=0;k<2;k++){float fk=float(k);vec2 p=vA2.xz*(1.6+fk)+fk*7.3,c=floor(p),f=fract(p)-.5;float h0=a2h(c+fk*31.),t=fract(a2t*(1.1+h0*.5)+h0*9.);vec2 d=f-(vec2(a2h(c+3.1),a2h(c+8.7))-.5)*.4;float l=length(d),rr=t*.4;rp+=d/max(l,.02)*sin((l-rr)*50.)*smoothstep(.075,.0,abs(l-rr))*(1.-t);}rp*=smoothstep(45.,14.,ed)*a2w;}
 vec3 upv=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);float ca=clamp(dot(normalize(vViewPosition),upv),0.,1.),fr=.02+.98*pow(1.-ca,5.);
 vec2 su=gl_FragCoord.xy/e1v;su.x=1.-su.x;float rg=1.-a2p,gn=a2n(vA2.xz*vec2(11.,2.5))-.5;vec3 rf=vec3(0.);
 for(int i=0;i<4;i++){float j=(float(i)+a2h(gl_FragCoord.xy*.37+float(i)*5.1))*.25-.5;rf+=min(texture2D(e1m,clamp(su+rp*vec2(.016,.03)+vec2(gn*.014,j*.11)*rg,.003,.997),rg*1.6).rgb,vec3(14.));}
 rf*=.25;float k=clamp(.17+fr*2.7,0.,.93)*mix(.62,1.,a2p)*smoothstep(.0,.7,a2w);
 outgoingLight=mix(outgoingLight,rf,k);outgoingLight+=(rf*.5+.03)*max(0.,rp.x*.5-rp.y*.7)*(.35+.65*a2p);}
#include <opaque_fragment>`)};
 const on=()=>opt.wet&&opt.q>=1&&FX.on&&act===S;
 const size=(w,h)=>{const k=opt.q>=2?.5:.38,a=Math.max(64,w*k|0),b=Math.max(32,h*k|0);if(rt&&rt.width===a&&rt.height===b)return;rt?.dispose();rt=new T.WebGLRenderTarget(a,b,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});fr=0};
 // called just before the picture of the world is drawn; a,b = its size in pixels
 const mirror=(sc,cam,a,b)=>{const ok=on()&&sc===S;u.e1o.value=ok?1:0;if(sc===S&&opt.wet)mR.envMapIntensity=ok?.4:1.25;if(!ok){if(rt&&!opt.wet){rt.dispose();rt=null;u.e1m.value=null}return}
  u.e1v.value.set(a,b);size(a,b);if(opt.q<2&&fr++%2&&u.e1m.value)return;
  cam.updateMatrixWorld();cm.matrixWorld.multiplyMatrices(MY,cam.matrixWorld);cm.matrixWorldInverse.copy(cm.matrixWorld).invert();cm.projectionMatrix.multiplyMatrices(FXM,cam.projectionMatrix);cm.projectionMatrixInverse.copy(cm.projectionMatrix).invert();cm.near=cam.near;cm.far=cam.far;cm.layers.mask=cam.layers.mask;
  if(hk!==chunks){hk=chunks;hide=[...strips,sea,flakes,RAINA.o,sp,beams,puff.o,skid.o];for(const c of chunks)c.traverse(o=>{if(o.userData.noMir)hide.push(o)})}
  const was=hide.map(o=>o.visible);for(const o of hide)o.visible=false;const au=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;const h0=hdr.value;hdr.value=1;R.setRenderTarget(rt);R.render(sc,cm);hdr.value=h0;R.shadowMap.autoUpdate=au;hide.forEach((o,i)=>o.visible=was[i]);u.e1m.value=rt.texture};
 // drops that hit the ground
 const N=260,sg=new T.BufferGeometry();{const p=[];for(let i=0;i<N*3;i++)p.push(Math.random());sg.setAttribute('position',new T.Float32BufferAttribute(p,3))}
 const su={t:{value:0},o:{value:new T.Vector3()},H:{value:400},a:{value:.5}};
 const sp=new T.Points(sg,new T.ShaderMaterial({uniforms:su,transparent:true,depthWrite:false,vertexShader:`uniform float t,H;uniform vec3 o;varying float l;float h(float n){return fract(sin(n*12.9898)*43758.5453);}void main(){float q=t/.26+position.z*9.,n=floor(q);l=fract(q);vec3 p=vec3(o.x+(h(n+position.x*91.)-.5)*22.,.05,o.z+(h(n*1.7+position.y*57.)-.12)*34.);vec4 m=viewMatrix*vec4(p,1.);gl_PointSize=min((.07+.11*l)*H/max(1.,-m.z),40.);m.y+=(.04+.05*l);gl_Position=projectionMatrix*m;}`,
  fragmentShader:`uniform float a;varying float l;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(vec2(p.x,(p.y-.55)*2.6)),c=smoothstep(.16,.0,abs(r-(.2+.65*l)))*.55,j=smoothstep(.1,.0,abs(p.x))*smoothstep(.6-1.1*sin(l*3.14),.6,p.y)*step(p.y,.6);gl_FragColor=vec4(.86,.9,.94,(c+j)*a*(1.-l));}`}));sp.frustumCulled=false;sp.visible=false;sp.renderOrder=4;
 // soft beams, drawn as pictures with faded edges
 const bt=(f)=>{const t=new T.CanvasTexture(cv(64,128,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=f(y/(h-1),Math.abs(x/(w-1)*2-1)),i=(y*w+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=255*clamp(v,0,1);d.data[i+3]=255}g.putImageData(d,0,0)}));return t},cone=a=>(y,x)=>{const w=a+(1-a)*y,e=1-smooth(.15,1,x/w);return e*(Math.pow(1-y,1.5)*.9+.07*(1-y))/(.35+w)},smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
 let lm=null;const lampM=()=>lm||(lm=bendy(new T.MeshBasicMaterial({map:bt(cone(.09)),color:0xffd9a0,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,opacity:0})));
 const lampBeams=la=>{const g=new T.PlaneGeometry(7.5,8.2);g.translate(0,4.2,0);const o=inst(g,lampM(),la.map(a=>({x:a.x>0?a.x-2.1:a.x+2.1,y:0,z:a.z})),0);o.receiveShadow=false;o.renderOrder=3;return o};
 const hm=bendy(new T.MeshBasicMaterial({map:bt(cone(.2)),color:0xdfe9ff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,opacity:.3})),hg=new T.PlaneGeometry(5.6,17,1,6);hg.rotateX(Math.PI/2);hg.rotateY(Math.PI);{const p=hg.attributes.position,t=hg.attributes.uv;for(let i=0;i<p.count;i++){const a=(p.getZ(i)+8.5)/17;t.setY(i,1-a);p.setZ(i,a*17);p.setY(i,-.18*a)}}
 const beams=new T.InstancedMesh(hg,hm,26);beams.frustumCulled=false;beams.count=0;beams.renderOrder=3;const M=new T.Matrix4();
 const step=(d,cam)=>{E1.near(cam,d);if(!sp.parent){S.add(sp,beams)}su.t.value+=d;su.H.value=FX.px;su.o.value.set(cam.position.x,0,cam.position.z+2);sp.visible=!!opt.wet&&opt.q>=0;su.a.value=opt.night?.35:.5;
  const nt=opt.night||opt.dusk||TH3[opt.loc]?.stars;beams.visible=!!nt&&(opt.q>=1);if(beams.visible){let n=0;hm.opacity=opt.wet?.3:.12;const put=(x,z,dir,L)=>{if(n>=26)return;M.makeRotationY(dir<0?Math.PI:0);M.setPosition(x,.72,z+dir*L/2);beams.setMatrixAt(n++,M)};if(me.lt&&(opt.hcam!==0))put(-me.u,me.s,1,4.2);for(const c of fleet)if(c.on&&c.g.visible&&!c.wreck&&Math.abs(c.z-me.s)<190)put(-c.u,c.z,c.dir||1,c.k.L);beams.count=n;beams.instanceMatrix.needsUpdate=true}
  // shutter blur for the final picture (Ultra)
  A2.mb=opt.q>=2&&!paused?Math.max(0,me.v)*.0095:0;const cd=Math.abs(cam.position.z-me.s);A2.mbz=opt.hcam===0?2.4:cd+2.9};
 return {road,mirror,step,lampBeams,u,get rt(){return rt},apply(n,t){hk=null;const nt=!!t.stars;lampM().opacity=nt?(opt.wet?.34:.13)*(opt.dusk&&!opt.night?.6:1):0;lampM().visible=nt&&(opt.q>=1||!!opt.wet)}}})();
