/* ---------- birds over the road ---------- */
const BIRDS=(()=>{const n=27,g=new T.BufferGeometry(),P=[];
 // a body and two swept wings
 for(const s of [1,-1])P.push(0,0,.34, s*.85,0,0, 0,0,-.12,  s*.85,0,0, s*1.5,0,-.34, 0,0,-.12);
 P.push(0,.02,.5, .09,0,-.1, -.09,0,-.1, 0,0,-.1, .14,0,-.5, -.14,0,-.5);g.setAttribute('position',new T.Float32BufferAttribute(P,3));
 const u={value:0},m=new T.MeshBasicMaterial({color:0x1d2126,side:T.DoubleSide});m.onBeforeCompile=q=>{q.uniforms.bt=u;q.vertexShader='uniform float bt;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat ph=float(gl_InstanceID)*1.7,fl=sin(bt*(7.+mod(ph,2.))+ph),ax=abs(position.x);transformed.y+=ax*fl*.45+max(0.,ax-.85)*sin(bt*7.+ph-1.)*.3;')};
 const M=new T.InstancedMesh(g,m,n);M.frustumCulled=false;const o=new T.Object3D(),seed=[...Array(n)].map((_,i)=>[Math.sin(i*91.7)*.5+.5,Math.sin(i*47.3)*.5+.5,Math.sin(i*13.1)*.5+.5]);let t=0,az=null;
 return {M,step(d,scn,show){if(M.parent!==scn)scn.add(M);M.visible=show;if(!show)return;t+=d;u.value=t;
  // the flocks keep to the part of the sky ahead of the view
  cam.getWorldDirection(o.position);const a=Math.atan2(o.position.x,o.position.z);if(az===null)az=a;let da=a-az;da=Math.atan2(Math.sin(da),Math.cos(da));az+=da*Math.min(1,d*.6);
  for(let i=0;i<n;i++){const f=i%3,k=Math.floor(i/3),s=seed[i],ph=(t*(.022+f*.006)+f*.37)%1,off=(ph-.5)*1.7+[-.28,.12,.4][f],R0=150+f*55,row=Math.ceil(k/2),side=k%2?1:-1;
   const x=cam.position.x+Math.sin(az+off)*(R0+row*3.2)+side*row*2.4+s[0]*2,z=cam.position.z+Math.cos(az+off)*(R0+row*3.2)+side*row*1.2+s[1]*2,y=22+f*9+Math.sin(t*.5+f*2+k*.4)*2.5+s[2]*1.5;
   o.position.set(x,y,z);o.rotation.set(0,az+off+Math.PI/2,Math.sin(t*.4+f)*.12);o.scale.setScalar(1.25+s[0]*.35);o.updateMatrix();M.setMatrixAt(i,o.matrix)}M.instanceMatrix.needsUpdate=true}}})();
/* ---------- trees with real branching: trunk, limbs, twigs and many small leaf clumps ---------- */
const growTree=(o)=>{const V=(x,y,z)=>new T.Vector3(x,y,z),wood=[],leaves=[];let R0=o.seed;const rr=()=>(R0=(R0*16807)%2147483647)/2147483647;
 const limb=(a,b,r0,r1,seg)=>{const d=b.clone().sub(a),L=d.length(),g=new T.CylinderGeometry(r1,r0,L,seg,1,true);g.translate(0,L/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));g.translate(a.x,a.y,a.z);wood.push([g,'#6b5640'])};
 const clump=(c,n,rad,size)=>{for(let i=0;i<n;i++){const u=rr()*2-1,a=rr()*6.283,s=Math.sqrt(1-u*u),q=Math.cbrt(rr())*rad;leaves.push({p:V(c.x+Math.cos(a)*s*q,c.y+u*q*.7,c.z+Math.sin(a)*s*q),w:size*(.75+rr()*.5),sh:rr()})}};
 const top=V((rr()-.5)*.25,o.trunk,(rr()-.5)*.25);limb(V(0,-.2,0),top,o.r*1.25,o.r*.7,7);
 const grow=(from,dir,len,r,depth)=>{const mid=from.clone().addScaledVector(dir,len*.55).add(V((rr()-.5)*len*.18,(rr()-.3)*len*.16,(rr()-.5)*len*.18)),end=mid.clone().addScaledVector(dir,len*.45).add(V(0,len*o.lift,0));
  limb(from,mid,r,r*.72,depth?5:4);limb(mid,end,r*.72,r*.4,depth?5:4);
  if(depth>0){for(let i=0;i<o.kids;i++){const a=rr()*6.283,d2=dir.clone().add(V(Math.cos(a)*o.spread,(rr()-.25)*o.spread,Math.sin(a)*o.spread)).normalize();grow(i?mid.clone().lerp(end,rr()):end,d2,len*(.58+rr()*.14),r*.45,depth-1)}}
  else clump(end,o.per,o.cr,o.size)};
 for(let i=0;i<o.limbs;i++){const a=i*2.39996+rr()*.6,up=o.up0+(i/o.limbs)*o.up1,d=V(Math.cos(a)*(1-up*.6),up,Math.sin(a)*(1-up*.6)).normalize();grow(top.clone().multiplyScalar(1-rr()*.18),d,o.len*(.8+rr()*.35),o.r*.55,1)}
 grow(top,V(0,1,0),o.len*.9,o.r*.6,1);
 // leaf cards, shaded darker inside and below, lit as one rounded crown
 let cy=0;for(const l of leaves)cy+=l.p.y;cy/=leaves.length;const RX=Math.max(...leaves.map(l=>Math.hypot(l.p.x,l.p.z))),RY=Math.max(...leaves.map(l=>Math.abs(l.p.y-cy)));
 const card=leaves.map(l=>{const nx=l.p.x/RX,ny=(l.p.y-cy)/RY,nz=l.p.z/RX,outw=Math.min(1,Math.hypot(nx,ny,nz)),sh=mix(.5,1.15,sm(-1,.8,ny))*(.62+.38*outw)*(.84+l.sh*.32);return {x:l.p.x,y:l.p.y,z:l.p.z,w:l.w,h:l.w,nx:nx*1.1,ny:ny*.8+.35,nz:nz*1.1,a:(l.sh-.5)*1.7,b:l.sh*37%6.283,g:l.sh*91%6.283,c:o.col.map(c=>c*sh)}});
 return [join(wood.map(([g,c])=>[g,c,0,0,0])),cards(card)]};
