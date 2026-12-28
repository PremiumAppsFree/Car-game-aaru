/* ---------- Team A: city facades. Four building types in one atlas: glass curtain wall, concrete offices,
   brick flats, dark glass tower. Windows are laid out in each building's own space, so they keep
   their size on every building, glass reflects the sky, and at night only some offices are lit. ---------- */
const CITYA=(()=>{const TW=256,TH=512,C=8,F=16,cw=TW/C,fh=TH/F;
 const P=[{wall:'#a9b4bd',glass:['#4d6c84','#b3c8d6'],frame:'#c9d1d6',glassW:.92,glassH:.78,slab:'#55606a'},
  {wall:'#c9bea9',glass:['#24303a','#71899a'],frame:'#9d9586',glassW:.56,glassH:.56,slab:'#b3a892'},
  {wall:'#8a5a46',glass:['#1f2a33','#5e7584'],frame:'#e0d8cc',glassW:.42,glassH:.52,slab:'#74493a',balc:1},
  {wall:'#3c434a',glass:['#26343e','#6f8a9a'],frame:'#4a525a',glassW:.96,glassH:.86,slab:'#22272c'}];
 let R0=1;const r=()=>{R0=(R0*16807)%2147483647;return R0/2147483647};
 const atlas=f=>{const c=document.createElement('canvas');c.width=TW*4;c.height=TH;const g=c.getContext('2d');P.forEach((p,i)=>{g.save();g.translate(i*TW,0);f(g,p,i);g.restore()});return c};
 const win=(p,x,y)=>{const w=cw*p.glassW,h=fh*p.glassH;return [x*cw+(cw-w)/2,y*fh+(fh-h)*.42,w,h]};
 const col=atlas((g,p)=>{g.fillStyle=p.wall;g.fillRect(0,0,TW,TH);
  for(let y=0;y<F;y++){g.fillStyle=p.slab;g.fillRect(0,y*fh+fh-3,TW,3);
   for(let x=0;x<C;x++){const [a,b,w,h]=win(p,x,y),l=g.createLinearGradient(0,b,0,b+h),k=.85+r()*.3;l.addColorStop(0,p.glass[1]);l.addColorStop(.55,p.glass[0]);l.addColorStop(1,p.glass[0]);
    g.fillStyle=p.frame;g.fillRect(a-1.5,b-1.5,w+3,h+3);g.fillStyle=l;g.globalAlpha=k;g.fillRect(a,b,w,h);g.globalAlpha=1;
    if(r()<.3){g.fillStyle='rgba(230,226,214,.55)';g.fillRect(a,b,w,h*(.2+r()*.5))}   // blinds
    g.fillStyle=p.frame;g.fillRect(a+w/2-.75,b,1.5,h);
    if(p.balc&&y%2==0){g.fillStyle='#d8d2c6';g.fillRect(a-3,b+h-2,w+6,3);g.fillStyle='rgba(30,30,30,.35)';for(let q=0;q<5;q++)g.fillRect(a-2+q*(w+4)/4,b+h*.62,1,h*.38)}}}
  g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<60;i++)g.fillRect(r()*TW,r()*TH,1+r()*2,4+r()*14)});
 const rm=atlas((g,p)=>{g.fillStyle='rgb(0,220,0)';g.fillRect(0,0,TW,TH);for(let y=0;y<F;y++)for(let x=0;x<C;x++){const [a,b,w,h]=win(p,x,y);g.fillStyle='rgb(0,22,170)';g.fillRect(a,b,w,h)}});
 const em=atlas((g,p,i)=>{g.fillStyle='#000';g.fillRect(0,0,TW,TH);
  for(let y=0;y<F;y++){const busy=r()<.45;for(let x=0;x<C;x++){if(r()>(busy?.42:.07))continue;const [a,b,w,h]=win(p,x,y),warm=r(),c=warm<.6?[255,196,120]:warm<.88?[255,232,190]:[190,220,255],l=g.createRadialGradient(a+w/2,b+h*.4,1,a+w/2,b+h*.4,w*.8),k=.45+r()*.55;
   l.addColorStop(0,`rgba(${c},${k})`);l.addColorStop(1,`rgba(${c},${k*.35})`);g.fillStyle=l;g.fillRect(a,b,w,h)}}});
 const T3=(c,srgb)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
 const m=new T.MeshStandardMaterial({color:0xffffff,map:T3(col,1),roughnessMap:T3(rm),metalnessMap:T3(rm),roughness:1,metalness:.55,emissive:0xffffff,emissiveMap:T3(em,1),emissiveIntensity:0,envMapIntensity:1.15});
 m.onBeforeCompile=q=>{bendV(q);
  q.vertexShader='varying vec2 vF;varying float vP,vR;\n'+q.vertexShader.replace('#include <fog_vertex>',`#include <fog_vertex>
  {vec4 lp=instanceMatrix*vec4(position,1.);vec3 ln=normalize(mat3(instanceMatrix)*normal);vec3 ip=instanceMatrix[3].xyz;float hs=fract(sin(dot(ip.xz,vec2(12.9898,78.233)))*43758.5453);
   vP=floor(hs*3.999);vR=step(.5,ln.y);float u=abs(ln.x)>.5?lp.z:lp.x;vF=vec2(u/24.+floor(hs*97.)*.125,(lp.y-ip.y)/56.+floor(hs*31.)*.0625);}`);
  q.fragmentShader='varying vec2 vF;varying float vP,vR;\n'+q.fragmentShader.replace('void main() {','void main() {\n vec2 fuv=vec2((clamp(fract(vF.x),.002,.998)+vP)*.25,clamp(fract(vF.y),.002,.998)),gx=dFdx(vF)*vec2(.25,1.),gy=dFdy(vF)*vec2(.25,1.);')
   .replace('#include <map_fragment>','diffuseColor*=textureGrad(map,fuv,gx,gy);if(vR>.5)diffuseColor.rgb=vec3(.16,.165,.17);')
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness*mix(textureGrad(roughnessMap,fuv,gx,gy).g,.92,vR);')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=metalness*mix(textureGrad(metalnessMap,fuv,gx,gy).b,0.,vR);')
   .replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=textureGrad(emissiveMap,fuv,gx,gy).rgb*(1.-vR);')};
 // plant rooms, water tanks and aerials on the roofs
 const roof=list=>{const l=[];for(const a of list){const n=1+(r()*3|0);for(let i=0;i<n;i++)l.push({x:a.x+(r()-.5)*a.sx*.55,y:a.sy,z:a.z+(r()-.5)*a.sz*.55,sx:2+r()*4,sy:1.2+r()*2.6,sz:2+r()*4})}return l};
 const roofM=new T.MeshStandardMaterial({color:0x6f747a,roughness:.85});roofM.onBeforeCompile=q=>bendV(q);
 return {m,roof,roofM,night(v){m.emissiveIntensity=v?.8:0}}})();
