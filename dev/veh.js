/* ---------- photo-textured road vehicles (mint.gg, CC0) ---------- */
// real width, height, length in metres; flip turns the model to face forward
const VSPEC={'green-sedan-car':[1.92,1.46,4.6],'beige-hatchback-car':[1.86,1.45,4.0],'black-suv':[2.02,1.92,4.7],'white-electric-car':[1.98,1.42,4.7],'indian-decorated-truck':[2.5,3.45,7.8],'indian-state-transport-bus':[2.6,3.2,9.6],'auto-rickshaw':[1.38,1.95,2.8],'indian-police-car':[2.02,1.8,4.7]},VFLIP={};
const vehMade={};
const vehicle=n=>{if(vehMade[n])return vehMade[n];const d=window.VEH?.[n];if(!d)return null;
 const un=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
 const P=Float32Array.from(un(d.p,Int16Array),v=>v*d.sc),Nn=Float32Array.from(un(d.n,Int8Array),v=>v/127),g=new T.BufferGeometry();
 const bb=[[9,-9],[9,-9],[9,-9]];for(let i=0;i<P.length;i++){const b=bb[i%3];b[0]=Math.min(b[0],P[i]);b[1]=Math.max(b[1],P[i])}
 const [W,H,L]=VSPEC[n],kx=W/(bb[0][1]-bb[0][0]),ky=H/(bb[1][1]-bb[1][0]),ml=bb[2][1]-bb[2][0],f=VFLIP[n]?-1:1;
 // long vehicles grow between the axles, so their wheels stay round
 const kz=Math.min(L/ml,Math.max(kx,ky)*1.04),extra=Math.max(0,L-ml*kz),mid=ml*.13;
 for(let i=0;i<P.length;i+=3){const z=P[i+2];P[i]*=kx*f;P[i+1]=(P[i+1]-bb[1][0])*ky;P[i+2]=(z*kz+extra/2*clamp(z/mid,-1,1))*f;const x=Nn[i]*f/kx,y=Nn[i+1]/ky,w=Nn[i+2]*f/kz,l=Math.hypot(x,y,w)||1;Nn[i]=x/l;Nn[i+1]=y/l;Nn[i+2]=w/l}
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Nn,3));g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(un(d.u,Int16Array),v=>v/8192),2));g.setIndex(new T.BufferAttribute(un(d.i,Uint16Array),1));g.computeBoundingSphere();
 const tex=(s,srgb)=>{const t=new T.TextureLoader().load('data:image/webp;base64,'+s);t.flipY=false;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
 const mr=tex(d.mr),m=bendy(new T.MeshStandardMaterial({map:tex(d.map,true),roughnessMap:mr,metalnessMap:mr,metalness:.55,roughness:1,normalMap:tex(d.nrm),envMapIntensity:1.15}));
 return vehMade[n]={g,m,W,H,L:extra||kz*ml>=L?L:kz*ml}};

// lamps sit on the surface of the model, found by looking at it
const vehLamps=(v,lamp)=>{const probe=new T.Mesh(v.g,new T.MeshBasicMaterial({side:T.DoubleSide})),ray=new T.Raycaster(),o=new T.Vector3(),d=new T.Vector3(),by=Math.min(.95,v.H*.45),bx=v.W*.34;
 const at=s=>{for(const y of [by,by-.12,by+.14,by-.25]){o.set(bx,y,s*20);d.set(0,0,-s);ray.set(o,d);const h=ray.intersectObject(probe)[0];if(h&&Math.abs(h.point.z)>v.L*.3)return [y,h.point.z+s*.015]}return [by,s*v.L/2]};
 const f=at(1),r=at(-1);let top=0,zt=0;for(let z=-v.L*.3;z<=v.L*.2;z+=.1){o.set(0,9,z);d.set(0,-1,0);ray.set(o,d);const h=ray.intersectObject(probe)[0];if(h&&h.point.y>top){top=h.point.y;zt=z}}
 return {head:join([1,-1].map(s=>[box(.2,.07,.02),'#fff',s*bx,f[0],f[1]])),tail:join([1,-1].map(s=>[box(.2,.07,.02),'#fff',s*bx,r[0],r[1]])),bz:[r[1],f[1]],by:r[0],bx,top,zt}};
const vehKind=n=>{const v=vehicle(n);if(!v)return null;const l=vehLamps(v),rest=join([[box(.02,.02,.02),'#000',0,v.H*.4,0]]);return {paint:v.g,mat:v.m,rest,tail:l.tail,head:l.head,L:v.L,W:v.W,H:v.H,bz:l.bz,by:l.by,bx:l.bx,top:l.top,zt:l.zt}};

