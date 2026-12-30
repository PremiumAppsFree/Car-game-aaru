# fast start: the slow searches over the car bodies, and waiting for the graphics driver
r("// finds the flattest spot on a body and hangs a flat sign on it\nconst hang=(","""// rays along one axis against many triangles: collect only the triangles inside the searched window once, then test those
const triWin=(root,meshes,ax,lo,hi)=>{const out=[],inv=new T.Matrix4(),M=new T.Matrix4(),v=[0,0,0,0,0,0,0,0,0],A=ax==='z'?[0,1,2]:[2,1,0];root.updateWorldMatrix(true,true);inv.copy(root.matrixWorld).invert();
 for(const o of meshes){const p=o.geometry.attributes.position,ix=o.geometry.index,m=Array.isArray(o.material)?o.material[0]:o.material,db=m.side===T.DoubleSide?0:m.side===T.BackSide?-1:1,n=ix?ix.count:p.count,e=M.multiplyMatrices(inv,o.matrixWorld).elements,pa=p.array,plain=!p.isInterleavedBufferAttribute&&!p.normalized;
  for(let i=0;i<n;i+=3){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let k=0;k<3;k++){const j=ix?ix.array[i+k]:i+k,a=plain?pa[j*3]:p.getX(j),b=plain?pa[j*3+1]:p.getY(j),c=plain?pa[j*3+2]:p.getZ(j);const w0=e[0]*a+e[4]*b+e[8]*c+e[12],w1=e[1]*a+e[5]*b+e[9]*c+e[13],w2=e[2]*a+e[6]*b+e[10]*c+e[14];const u=ax==='z'?w0:w2,d=ax==='z'?w2:w0;v[k*3]=u;v[k*3+1]=w1;v[k*3+2]=d;if(u<x0)x0=u;if(u>x1)x1=u;if(w1<y0)y0=w1;if(w1>y1)y1=w1}
   if(x1<lo[0]||x0>hi[0]||y1<lo[1]||y0>hi[1])continue;out.push(x0,x1,y0,y1,v[0],v[1],v[2],v[3],v[4],v[5],v[6],v[7],v[8],db)}}
 return new Float64Array(out)};
// nearest hit seen from far away on side s: depth along the axis and the direction the face looks
const triHit=(L,x,y,s,flip,ids)=>{let best=-1e9,bi=-1;const N=ids?ids.length:L.length/14;for(let q=0;q<N;q++){const i=(ids?ids[q]:q)*14;if(x<L[i]||x>L[i+1]||y<L[i+2]||y>L[i+3])continue;const ax=L[i+4]-x,ay=L[i+5]-y,bx=L[i+7]-x,by=L[i+8]-y,cx=L[i+10]-x,cy=L[i+11]-y,a=bx*cy-by*cx,b=cx*ay-cy*ax,c=ax*by-ay*bx,D=a+b+c;if(!D||!(a>=0&&b>=0&&c>=0||a<=0&&b<=0&&c<=0))continue;const db=L[i+13];if(db&&(D*flip*s*db<0))continue;const z=(a*L[i+6]+b*L[i+9]+c*L[i+12])/D*s;if(z>best){best=z;bi=i}}
 return bi<0?null:[best*s,bi]};
// finds the flattest spot on a body and hangs a flat sign on it
const hang=(""")
a=s.index("const root=par,ray=new T.Raycaster()");b=s.index(" const q=new T.Mesh(new T.PlaneGeometry(w,h),ma);q.rotation.order='YXZ';q.position.set(x,best.y,",a)
s=s[:a]+"""let best=null;const L=triWin(par,meshes,'z',[x-w*.5,y1-h*.5],[x+w*.5,y0+h*.5]),cast=(a,b)=>{const q=triHit(L,a,b,s,1);if(!q)return null;const i=q[1],ux=L[i+7]-L[i+4],uy=L[i+8]-L[i+5],uz=L[i+9]-L[i+6],vx=L[i+10]-L[i+4],vy=L[i+11]-L[i+5],vz=L[i+12]-L[i+6],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz)||1;return {z:q[0],n:Math.abs(nz/l),ny:ny/l}};
 for(let y=y0;y>=y1;y-=.025){const c=[[0,0],[.42,0],[-.42,0],[0,.42],[0,-.42]].map(([a,b])=>cast(x+a*w,y+b*h));if(c.some(q=>!q))continue;const zs=c.map(q=>q.z*s),sp=Math.max(...zs)-Math.min(...zs),sc=c[0].n-sp*4;if(!best||sc>best.sc+.02)best={sc,y,z:Math.max(...zs),t:Math.atan2(c[3].z*s-c[4].z*s,h*.84)}}if(!best||best.sc<min)return null;// push it out until nothing pokes through
 const tl=clamp(best.t,-.5,.5);let out=-9;for(const b of [-.48,-.3,-.1,.1,.3,.48])for(const a of [-.45,0,.45]){const q=cast(x+a*w,best.y+b*h*Math.cos(tl));if(q)out=Math.max(out,q.z*s-Math.sin(tl)*b*h)}
 if(out<best.z-.02||out>best.z+.09)out=best.z;
"""+s[b:]
a=s.index("const pvRay=v=>{");b=s.index("\n",a)
s=s[:a]+"""const pvRay=v=>{const m=new T.Mesh(v.g,new T.MeshBasicMaterial({side:T.DoubleSide})),G={},C=.08;const grid=ax=>G[ax]??=(()=>{const L=triWin(m,[m],ax,[-1e9,-1e9],[1e9,1e9]),D=new Map();for(let i=0,k=0;i<L.length;i+=14,k++)for(let a=Math.floor(L[i]/C);a<=Math.floor(L[i+1]/C);a++)for(let b=Math.floor(L[i+2]/C);b<=Math.floor(L[i+3]/C);b++){const q=a*4096+b;let l=D.get(q);if(!l)D.set(q,l=[]);l.push(k)}return {L,D}})();
 const hit=(ax,u,y,s)=>{const g=grid(ax),l=g.D.get(Math.floor(u/C)*4096+Math.floor(y/C));return l&&triHit(g.L,u,y,s,1,l)};return {side:(s,y,z)=>{const h=hit('x',z,y,s);return h?Math.abs(h[0]):0},end:(s,x,y)=>{const h=hit('z',x,y,s);return h?h[0]*s:0}}};"""+s[b:]
# phones may take seconds to read back the shader log; it is only of use to a programmer
r("catch(e){fail('3D is not available in this browser.');return}","catch(e){fail('3D is not available in this browser.');return}\nR.debug.checkShaderErrors=!!window.DEBUGSH;")
