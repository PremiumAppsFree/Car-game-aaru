# traffic built from the same vehicles you can drive (the old low-detail traffic models stay as a fallback)
r("kinds.forEach(k=>{k.bl=[1,-1]","trafficKinds(kinds);kinds.forEach(k=>{k.bl=[1,-1]",1)
r("M(k.paint,k.mat||(t===6?mAuto:mPaint[(i*5+t)%8]));M(k.rest,mRest);","M(k.paint,k.mats?k.mats[(i*5+t)%k.mats.length]:k.mat||(t===6?mAuto:mPaint[(i*5+t)%8]));M(k.rest,mRest);const more=(k.more||[]).map(a=>M(a[0],a[1],!a[1].transparent));",1)
r("const body=[g.children[0],g.children[1]],head=g.children[3];","const body=[g.children[0],g.children[1],...more],head=g.getObjectByProperty('geometry',k.head);",1)
r("const makeFleet=()=>{kinds=","""// bake a drivable vehicle into as few meshes as possible
const mTG=mat({color:0x0b1317,roughness:.05,metalness:.65,envMapIntensity:1.35,side:T.DoubleSide});
const bakeKind=(ki,car)=>{const v=car?makePC(ki,'#d9dcdc',1,false):makePV(ki,COLS[0]);scene.remove(v.g);v.g.position.set(0,0,0);v.g.rotation.set(0,0,0);v.g.updateMatrixWorld(true);
 const G=new Map(),put=(key,geo,mx,tint)=>{const q=geo.index?geo.toNonIndexed():geo.clone();q.applyMatrix4(mx);let L=G.get(key);if(!L)G.set(key,L=[]);L.push([q,tint])},box3=new T.Box3();
 v.g.traverse(o=>{if(!o.isMesh||!o.visible||o===v.hood||o===v.fl||o.material===mBlob||!o.geometry.attributes.position?.count)return;if(car&&(o.userData.pilot||o.material===pM.inner))return;const m=Array.isArray(o.material)?o.material[0]:o.material;box3.expandByObject(o);
  const e=m.emissive,lit=e&&m.emissiveIntensity>.3&&e.r>.05,key=o.material===v.paint?'paint':lit?(e.g<e.r*.45?'tail':'head'):m.transparent&&m.opacity<.8&&!m.map?'glass':m.map||m.transparent||m.userData.own||o.material===pM.wheel?m:'rest';put(key,o.geometry,o.matrixWorld,key==='rest'?m:null)});
 const merge=(L,bake)=>{const out=new T.BufferGeometry();if(!L)return out;const n=L.reduce((a,[q])=>a+q.attributes.position.count,0),has=a=>L.some(([q])=>q.attributes[a]);
  for(const [a,size,def] of [['position',3,0],['normal',3,0],['uv',2,0],['color',3,1]]){if(a==='color'&&!bake&&!has(a))continue;if(a==='uv'&&!has(a))continue;const A=new Float32Array(n*size).fill(def);let at=0;
   for(const [q,m] of L){const s=q.attributes[a],c=q.attributes.position.count;for(let i=0;i<c;i++){if(s){A[at]=s.getX(i);A[at+1]=s.getY(i);if(size>2)A[at+2]=s.getZ(i)}if(a==='color'&&bake){const u=m.vertexColors&&s;A[at]=(u?A[at]:1)*m.color.r;A[at+1]=(u?A[at+1]:1)*m.color.g;A[at+2]=(u?A[at+2]:1)*m.color.b}at+=size}}
   out.setAttribute(a,new T.BufferAttribute(A,size))}return out};
 const paint=merge(G.get('paint')),rest=merge(G.get('rest'),true),head=merge(G.get('head')),tail=merge(G.get('tail')),more=[];
 for(const [key,L] of G)if(key==='glass')more.push([merge(L),mTG]);else if(typeof key!=='string')more.push([merge(L),key]);
 const S3=box3.getSize(new T.Vector3()),k={paint,rest,head,tail,more,L:S3.z,W:Math.min(S3.x,car?2.2:2.7),H:box3.max.y,bz:[box3.min.z+.12,box3.max.z-.2],by:.72,bx:car?.8:S3.x*.38};
 if(car){const map=v.paint.map;k.mats=['#d9dcdc','#23282b','#8d2020','#23507f','#b7bcbf','#c98a1c','#3d5a47','#eceae2'].map(c=>{const m=paintMat(c,map);m.side=T.DoubleSide;return m})}else k.mat=v.paint;return k};
const trafficKinds=list=>{[[14,1],[15,1],[13,1],[16,1],[12,0],[11,0],[10,0]].forEach(([ki,car],t)=>{const k=KIT[ki];if(!k||(car?!(PCM&&k.pc!=null):!k.pv))return;try{list[t]=bakeKind(ki,car)}catch(e){console.warn('traffic',ki,e)}})};
const makeFleet=()=>{kinds=""",1)
# parked cars in the snow map need their windows and lamps too
r("g.add(inst(k0.rest,mRest,pc.map(({c,...a})=>a)));","g.add(inst(k0.rest,mRest,pc.map(({c,...a})=>a)));for(const [ge,m] of (k0.more||[]).concat([[k0.head,mHd],[k0.tail,mT0]]))g.add(inst(ge,m,pc.map(({c,...a})=>a),0));",1)
