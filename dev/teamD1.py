# ===== TEAM D1: people, wheels of other cars, contact shadows, crash damage to others =====
import json as _j
_w={'indian-state-transport-bus':[[.525,-.5048,.152],[-.43,-.5048,.152]],'indian-decorated-truck':[[.525,-.6204,.203],[-.565,-.6024,.209]],'auto-rickshaw':[[.775,-.5271,.176,1],[-.64,-.5361,.158]],'indian-police-car':[[.56,-.2658,.167],[-.58,-.2688,.167]],'green-sedan-car':[[.585,-.1601,.138],[-.53,-.1631,.14]],'beige-hatchback-car':[[.57,-.1846,.149],[-.62,-.1846,.149]],'black-suv':[[.585,-.2341,.176],[-.53,-.2341,.176]],'white-electric-car':[[.595,-.1402,.146],[-.57,-.1372,.145]]}
# --- wheels cut out of the one-piece vehicle models (axle z, y and radius in the model's own units)
r("const vehMade={};","const VWHL="+_j.dumps(_w,separators=(',',':'))+";\nconst vehMade={};",1)
r("return vehMade[n]={g,m,W,H,L:extra||kz*ml>=L?L:kz*ml}};",r"""m.vertexColors=true;g.setAttribute('color',new T.BufferAttribute(new Uint8Array(P.length).fill(255),3,true));
 const ix=g.index.array,full=g.clone(),used=new Uint8Array(ix.length/3),whl=(VWHL[n]||VWHL['white-electric-car']).map(([z0,y0,r0,mid1])=>{const zc=z0*kz+extra/2*clamp(z0/mid,-1,1),yc=(y0-bb[1][0])*ky,ry=r0*ky,rz=r0*kz,list=[];
  for(let t=0;t<ix.length;t+=3){let ok=true;for(let e=0;e<3&&ok;e++){const v=ix[t+e]*3;ok=Math.hypot((P[v+2]-zc)/rz,(P[v+1]-yc)/ry)<1.05&&(mid1?Math.abs(P[v])<W*.2:Math.abs(P[v])>W*.2)}if(ok){list.push(ix[t],ix[t+1],ix[t+2]);used[t/3]=1}}
  // its own small mesh around the axle, made exactly round so that it does not wobble
  const map=new Map(),nx=new Uint16Array(list.length),uv=g.attributes.uv.array;list.forEach((v,i)=>{let q=map.get(v);if(q===undefined)map.set(v,q=map.size);nx[i]=q});const p=new Float32Array(map.size*3),no=new Float32Array(map.size*3),u=new Float32Array(map.size*2);
  for(const [v,q] of map){p[q*3]=P[v*3];p[q*3+1]=P[v*3+1]-yc;p[q*3+2]=(P[v*3+2]-zc)*ry/rz;no[q*3]=Nn[v*3];no[q*3+1]=Nn[v*3+1];no[q*3+2]=Nn[v*3+2];u[q*2]=uv[v*2];u[q*2+1]=uv[v*2+1]}
  const w=new T.BufferGeometry();w.setAttribute('position',new T.BufferAttribute(p,3));w.setAttribute('normal',new T.BufferAttribute(no,3));w.setAttribute('uv',new T.BufferAttribute(u,2));w.setAttribute('color',new T.BufferAttribute(new Uint8Array(p.length).fill(255),3,true));w.setIndex(new T.BufferAttribute(nx,1));return {g:w,z:zc,y:yc,r:ry}});
 {const keep=[];for(let t=0;t<ix.length;t+=3)if(!used[t/3])keep.push(ix[t],ix[t+1],ix[t+2]);g.setIndex(new T.BufferAttribute(new Uint16Array(keep),1))}
 return vehMade[n]={g,full,whl,m,W,H,L:extra||kz*ml>=L?L:kz*ml}};""",1)
r("return {paint:v.g,mat:v.m,rest,","return {paint:v.g,full:v.full,whl:v.whl,mat:v.m,rest,",1)
r("g.add(inst(k0.paint,mat({color:0xffffff,roughness:.35","g.add(inst(k0.full||k0.paint,mat({color:0xffffff,roughness:.35",1)
r("const frame=dt=>{puff.m.uniforms.H",open('d1cars.js').read()+"const frame=dt=>{puff.m.uniforms.H",1)
r("if(d)B2smoke(d);","if(d)B2smoke(d);d1Step(d);",1)
# --- contact shadow: dark under the sills and tyres, fading out, and following the bend of the road
r("const tBlob=new T.CanvasTexture(cv(64,128,(g)=>{g.filter='blur(9px)';g.fillStyle='#000';g.fillRect(14,14,36,100)}));","const tBlob=new T.CanvasTexture(cv(128,256,g=>{const d=g.createImageData(128,256);for(let y=0;y<256;y++)for(let x=0;x<128;x++){const a=Math.abs(x-63.5)/63.5/.69,b=Math.abs(y-127.5)/127.5/.835,ox=Math.max(0,a-.8)*.69,oy=Math.max(0,b-.9)*1.2,q=Math.hypot(ox,oy)/.36,e=Math.max(0,1-q);d.data[(y*128+x)*4+3]=255*e*e*(3-2*e)*(.86+.14*Math.min(1,a*1.2))}g.putImageData(d,0,0)}));",1)
r("mBlob=new T.MeshBasicMaterial({map:tBlob,transparent:true,opacity:.7,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});","mBlob=new T.MeshBasicMaterial({map:tBlob,color:0x000000,transparent:true,opacity:.88,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});mBlob.onBeforeCompile=q=>bendV(q);",1)
# --- dents: smooth folds instead of spikes, scraped paint, and the rest of the body keeps its own shading
r("const dent=(meshes,p,dir,power)=>{const R1=.75+power*.9,D=.1+power*.5,","const dent=(meshes,p,dir,power)=>{const R1=.75+power*.9,D=.1+power*.44,",1)
r("const a=o.geometry.attributes.position;let hit=0;","const a=o.geometry.attributes.position,co=o.material?.vertexColors&&o.geometry.attributes.color?.normalized?o.geometry.attributes.color:null,n0=o.geometry.attributes.normal?.array.slice(),mk=new Uint8Array(a.count);let hit=0;",1)
r("k=D*f*(.55+.9*h);a.setXYZ(i,n.x+dir.x*k+(h-.5)*.12*f*power,n.y+dir.y*k+(hash(h*90,3)-.35)*.2*f*power,n.z+dir.z*k);hit++}","w=Math.sin(n.x*9.1+n.y*13.7+p.x*5)*Math.sin(n.z*8.3-n.y*11.9+p.z*3),k=D*f*(.8+.32*w+.16*h);a.setXYZ(i,n.x+dir.x*k+w*.045*f*power,n.y+dir.y*k+w*.06*f*power,n.z+dir.z*k);mk[i]=1;hit++;if(co&&f*(.5+h)>.42){const e=Math.min(1,(f*(.5+h)-.42)*2.2)*Math.min(1,power*2.4),z=co.getX(i)*(1-e)+(.2+.2*h)*e;co.setXYZ(i,z,z,z)}}",1)
r("if(hit){a.needsUpdate=true;if(o.geometry.index)o.geometry.computeVertexNormals()}","if(hit){a.needsUpdate=true;if(co)co.needsUpdate=true;if(o.geometry.index){o.geometry.computeVertexNormals();if(n0){const N=o.geometry.attributes.normal;for(let i=0;i<mk.length;i++)if(!mk[i])N.setXYZ(i,n0[i*3],n0[i*3+1],n0[i*3+2])}}}",1)
# --- the other car breaks down: wreck, limp to the edge, loose bumper
r("else if(q.wreck){q.vu+=push*.6;q.w+=spin*.5}};","else if(q.wreck){q.vu+=push*.6;q.w+=spin*.5}d1Hit(q,zone,amt,push,spin)};",1)
r("const clean=c=>{if(c.dm)DMG.mend(c.body);","const clean=c=>{d1Clean(c);if(c.dm)DMG.mend(c.body);",1)
r("if(c.pol){cop(c,dt);continue}let tv=c.v0*c.dir","if(c.pol){cop(c,dt);continue}if(c.limp){limpStep(c,dt);continue}let tv=c.v0*c.dir",1)
# side contact with a police car: the police car takes it, yours is only pushed
r("DMG.hitCar(c,mine,amt,side?dz*.5:-du*.6);hitT(q,other(q,dz,side?sg:0),amt*(q.t>3&&q.t<6?.6:1.100),","const ps=q.pol&&side;DMG.hitCar(c,mine,ps?Math.min(2,amt*.1):amt,side?dz*.5:-du*.6);hitT(q,other(q,dz,side?sg:0),ps?clamp(amt*2,8,18):amt*(q.t>3&&q.t<6?.6:1.100),",1)
# a pile-up behind you does not knock out the police car that is after you: only you can do that
r("const hitT=(q,zone,amt,push,spin)=>{const k=q.k,","let d1By=0;const hitT=(q,zone,amt,push,spin)=>{if(ch&&q===ch.car&&!d1By)amt=Math.min(amt,4);const k=q.k,",1)
r("const ps=q.pol&&side;","const ps=q.pol&&side;d1By=1;",1)
r("(rnd()-.5)*amt*.09-sg*amt*.02);run.mul=1;","(rnd()-.5)*amt*.09-sg*amt*.02);d1By=0;run.mul=1;",1)
# --- chase: the police car rams you side-on, and a wrecked one is replaced by the next unit
r(" const gapz=me.s-car.z;\n"," const gapz=me.s-car.z;if(car.wreck){c.film=c.officer=false;gun.visible=false;for(const p of Object.values(PPL?.cache||{})){legs(p,1);p.g.visible=false}c.ram=0;c.box=0;c.boxed=0;run.esc++;if(!car.out){car.out=true;run.cops++;run.coins+=40;run.score+=400}if(c.unit>=3){c.free=true;run.coins+=150;run.score+=1800;csub('Police car wrecked!','You got away, +150 coins',3.5);SFX.siren(null);pools(false)}else{c.gone=5;csub('Police car wrecked!','Another unit is coming',3)}return}\n c.ram=(c.ram||0)-dt;if(!c.wait0&&!run.flat&&!run.limp&&me.v>10&&gapz<15&&gapz>-1&&(c.ramN||0)<2&&c.ram<-6&&w>1.6){c.ram=2.6;c.ramN=(c.ramN||0)+1;c.film=c.officer=false;gun.visible=false;for(const p of Object.values(PPL?.cache||{}))p.g.visible=false}if(c.ram>0&&me.v<9)c.ram=0;const rmg=c.ram>0;\n",1)
r("const lat=(run.flat||run.limp)&&me.v<18?3.1:2.6;","const lat=rmg?(c.ram<1.1?1.4:2.8):(run.flat||run.limp)&&me.v<18?3.1:2.6;",1)
r("const gap=(run.flat||run.limp)&&me.v<18?.8:c.film?8.2:11;","const gap=rmg?.3:(run.flat||run.limp)&&me.v<18?.8:c.film?8.2:11;",1)
r("if(Math.abs(car.u-me.u)<1.9)car.z=Math.min(car.z,me.s-4.6);","if(Math.abs(car.u-me.u)<1.9&&c.ram<-1&&gapz>0)car.z=Math.min(car.z,me.s-4.6);if(c.ram>-2&&car.z>me.s+1.2){car.z=me.s+1.2;c.cv=car.v=Math.min(c.cv,me.v+1)}else if(gapz<-5&&me.v<5)car.z-=5*dt;",1)
r("const near=!c.wait0&&gapz<16&&gapz>2;","const near=!c.wait0&&!rmg&&gapz<16&&gapz>2;",1)
r("c.shots=0;c.next=run.wait+(n===1?6:2.5);","c.shots=0;c.ram=-6;c.ramN=n===1?0:1;c.next=run.wait+(n===1?6:2.5);",1)
r("wait0:false,shots:0,next:6,","wait0:false,ram:-6,shots:0,next:6,",1)
# --- people: natural faces, sharper textures on High and Ultra, skin and hair shading
r("const use=names.map(n=>by[n]);","""const use=names.map(n=>/_(M|L|R)(Jaw|Mouth|Masseter|Caninus|Nose|Upperlip|OuterEyebrow|Cheek|BottomLip|UpperLip|InnerEyebrow|MiddleEyebrow|Eye|EyeBlink|Tongue)/.test(n)?null:by[n]);
 // the body recordings carry another person's face: keep this face as it was modelled, and let it blink and speak
 const fb=['Bip01_MJaw','Bip01_LEyeBlinkTop','Bip01_REyeBlinkTop','Bip01_LEye','Bip01_REye'].map(n=>by[n]),fq=fb.map(b=>b?.quaternion.clone()),zx=new T.Vector3(0,0,1),lx=fb.map(b=>b?.position.x);let ft=rnd()*4,nb=1+rnd()*3,talk=0;
 const face=dt=>{ft+=dt;talk=Math.max(0,talk-dt*3);if(ft>nb+.16)nb=ft+1.600+rnd()*3.200;const k=ft>nb?Math.sin((ft-nb)/.16*Math.PI):0,j=talk*Math.max(0,.5+.5*Math.sin(ft*17)*Math.sin(ft*7.3+1)-.12),s=Math.sin(ft*.7)*.06+Math.sin(ft*1.900)*.03;
  const rot=(i,a)=>{if(fb[i])fb[i].quaternion.copy(fq[i]).multiply(q1.setFromAxisAngle(zx,a))};rot(0,j*FACE.jaw);for(const i of [1,2])if(fb[i])fb[i].position.x=lx[i]-k*FACE.lid;for(const i of [3,4])if(fb[i])fb[i].quaternion.setFromAxisAngle(FACE.eye,s).multiply(fq[i])};""",1)
r("const made={};\nconst prep=k=>{if(made[k])return made[k];","""const made={},FACE={jaw:.13,lid:1.15,eye:new T.Vector3(1,0,0)};
// High and Ultra: sharper colour, normal and roughness maps from people-hd.js
let hdS=0;const hd=()=>{if(hdS)return;hdS=1;extra('PEOPLE_HD','people-hd.js').then(()=>{hdS=window.PEOPLE_HD?2:3;if(hdS===2)for(const k in made)sharp(k)})};
const img=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});
// other countries' uniforms: the sharp picture takes the colours of the small one
const recol=async(hi,lv,li)=>{const [a,b,c]=await Promise.all([hi,lv,li].map(img)),W=a.width,rd=i=>cv(W,W,g=>{g.imageSmoothingQuality='high';g.drawImage(i,0,0,W,W)}).getContext('2d').getImageData(0,0,W,W),A=rd(a),B=rd(b).data,C=rd(c).data,D2=A.data;for(let i=0;i<D2.length;i+=4)for(let j=0;j<3;j++)D2[i+j]=Math.min(255,(D2[i+j]+6)*(B[i+j]+6)/(C[i+j]+6)-6);const o=cv(W,W,()=>{});o.getContext('2d').putImageData(A,0,0);return o};
const sharp=k=>{const base=k.split(':')[0],H=window.PEOPLE_HD?.[base],d=D[base],m=made[k];if(!H||!m||m.hd)return;m.hd=1;const uni=D.uni?.[k];
 m.mats.forEach(async(mt,i)=>{const h=H[i];if(!h)return;const mk=(im,srgb)=>{const t=new T.Texture(im);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t},lv=D.uni?.[k+'#'+i]??(uni&&uni[0]===i?uni[1]:null);try{
  const c=mk(lv?await recol(h.c,lv,d.tex[i]):await img(h.c),1),n=h.n&&mk(await img(h.n)),r2=h.r&&mk(await img(h.r)),head=/head/.test(d.mats[i]);
  for(const q of [mt,mt.userData.soft]){if(!q)continue;q.map=q.emissiveMap=c;q.emissiveIntensity=.12;if(n){q.normalMap=n;q.normalScale.set(head?.75:1,head?.75:1)}if(r2){q.roughnessMap=r2;q.roughness=1}q.needsUpdate=true}}catch(e){}})};
// skin: light bleeds warm across the edge of the shadow
const skin=m=>{m.onBeforeCompile=q=>{bendV(q);q.fragmentShader=q.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\\n{float sk=smoothstep(.05,.2,diffuseColor.r-diffuseColor.b)*smoothstep(.12,.3,diffuseColor.r),l=dot(reflectedLight.directDiffuse,vec3(.4))/max(.05,dot(diffuseColor.rgb,vec3(.4)));reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.13,.035,.02)*sk*smoothstep(0.,.12,l+.06)*(1.-smoothstep(.25,.9,l));}')};return m};
const prep=k=>{if(made[k])return made[k];""",1)
r("return bendy(new T.MeshStandardMaterial({emissive:0xffffff,emissiveMap:t,","return skin(new T.MeshStandardMaterial({emissive:0xffffff,emissiveMap:t,",1)
r("return [g,mats[q.m]]});\n return made[k]={d,geos}};","""return [g,mats[q.m]]});
 // soft ends of the hair: a second, see-through pass over the solid strands
 for(const [g,m] of [...geos])if(m.alphaTest){const s=m.clone();s.onBeforeCompile=m.onBeforeCompile;s.transparent=true;s.alphaTest=.04;s.depthWrite=false;m.userData.soft=s;geos.push([g,s])}
 made[k]={d,geos,mats};if(hdS===2)sharp(k);return made[k]};""",1)
r("const s=new T.SkinnedMesh(geo,m);s.castShadow=true;","const s=new T.SkinnedMesh(geo,m);s.castShadow=!m.transparent;if(m.transparent)s.renderOrder=3;",1)
r("const pose=(name,t,w=1,once=0)=>{const a=clip(name);if(w<=0)return;","const pose=(name,t,w=1,once=0)=>{const a=clip(name);if(w<=0)return;if(/talk|angry|excited/.test(name)&&w>.25)talk=Math.max(talk,Math.min(1,w*1.2));",1)
r("prev.r+=d*k;g.rotation.y=prev.r};","prev.r+=d*k;g.rotation.y=prev.r;face(dt)};",1)
r("return {make,anims}})();","return {make,anims,hd,FACE}})();",1)
# the stored bone weights were rounded and did not add up to one, which pulled lips and brows up to a centimetre out of place
r("A('skinWeight',Float32Array.from(un(q.sw,Uint8Array),v=>v/255),4);","{const w=Float32Array.from(un(q.sw,Uint8Array));for(let i=0;i<w.length;i+=4){const s=w[i]+w[i+1]+w[i+2]+w[i+3]||1;for(let j=0;j<4;j++)w[i+j]/=s}A('skinWeight',w,4)}",1)
r("const E={\n","const E={\n'Police car wrecked!':['पुलिस की गाड़ी टूट गई!','পুলিশের গাড়ি ভেঙে গেছে!'],'Another unit is coming':['दूसरी पुलिस गाड़ी आ रही है','আরেকটা পুলিশের গাড়ি আসছে'],'You got away, +150 coins':['आप बच निकले, +150 सिक्के','আপনি পালিয়ে গেছেন, +150 কয়েন'],\n",1)
# ===== END TEAM D1 =====
