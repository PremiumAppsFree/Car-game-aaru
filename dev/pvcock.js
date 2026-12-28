// cockpits of the big and the small: a wide cab with a big flat wheel, and an open cab with a handlebar
const PVC=(()=>{const base=new Map();let own=null,was=null;const isM=o=>o.isGroup&&o.children.some(q=>q.material===cl.mm),clu=()=>cock.children.find(q=>q.material?.map===cl.tx);
const build=k=>{const g=new T.Group(),E=cl.E,P=[],bus=k.pv==='indian-state-transport-bus',c=Math.abs(k.eye[0]);
 if(k.bar){P.push(...[1,-1].flatMap(s=>[[box(.05,.95,.05),'#e0ac10',s*.6,.02,.72,-.28,0,s*.05]]),[box(1.24,.05,.06),'#e0ac10',0,.36,.6],[box(1.2,.05,.07),'#e0ac10',0,-.34,.83],[box(1.22,.55,.04),'#12813a',0,-.62,.8],[box(1.1,.03,.16),'#15181a',0,-.34,.74],[box(1.3,.035,1.3),'#17191c',0,.43,-.05],
   [cyl(.005,.005,.34,6),'#101214',.12,-.12,.8,-.25,0,.7],[cyl(.028,.034,.5,12),'#2a2e31',0,-.62,.5,-.3],[box(.1,.09,.05),'#e8e4da',.3,-.27,.74,0,0,0],[box(.075,.035,.004),'#c8281c',.3,-.25,.713],...[[-.05,'#ff7a1a'],[0,'#ffd84a'],[.05,'#ff7a1a'],[.1,'#ffd84a'],[-.1,'#ffd84a']].map(([x,q])=>[new T.SphereGeometry(.022,10,8),q,x,.31-Math.abs(x)*.12,.57]))}
 else{const w=k.W/2-.06,red=bus?'#7d1620':'#8c2a14';
  P.push([box(w*2,.4,.36),'#24282b',c,-.74,.78],[box(w*2,.035,.4),'#2f3438',c,-.535,.76],[box(w*2,.02,.012),red,c,-.56,.558],...[1,-1].map(s=>[box(.09,1.3,.12),red,c+s*w,-.05,.98,-.06,0,0]),[box(.045,1.05,.05),'#15181a',c,.0,1.02,-.06],[box(w*2+.1,.17,.2),red,c,.5,.92],[box(w*2,.05,1.6),'#cfd0c8',c,.6,.1],[box(w*2,.05,.08),'#15181a',c,-.5,1.02],
   [box(.06,.62,1.7),red,c-w,-.72,.1],[box(.07,.04,1.7),'#15181a',c-w,-.4,.1],[box(.05,.8,.06),red,c-w,.12,-.35],[box(.5,.13,.02),'#15181a',.05,.375,.86,.2],[box(.36,.03,.36),'#1b1e20',c,-.5,.62],[cyl(.014,.018,.5,10),'#15181a',.36,-.62,.36,-.35],[new T.SphereGeometry(.035,14,10),red,.36,-.38,.27],
   ...[0,1,2,3,4,5].map(i=>[box(.03,.05,.012),i===2?'#c8281c':'#d9dde0',.32+i*.055,-.62,.594]),...[1,-1].map(s=>[cyl(.007,.007,.62,6),'#101214',c+s*.5,-.2,1.04,-.06,0,s*.6]));
  if(!bus){// tassels and marigolds along the windscreen
   for(let i=0;i<23;i++){const x=c+(i/22*2-1)*(w-.1);P.push([new T.SphereGeometry(.03,10,8),['#ff7a1a','#ffd84a','#e0245e'][i%3],x,.385,.85],[new T.ConeGeometry(.018,.09,6),['#ffd84a','#e0245e','#1f9a4a'][i%3],x,.325,.85])}}
  else P.push([box(.5,.09,.05),'#0b0d0e',c,.42,.86])}
 const o=new T.Mesh(join(P),mat({vertexColors:true,roughness:.62,envMapIntensity:.6,side:T.DoubleSide}));o.userData.pvc=1;g.add(o);g.position.x=E;return g};
const bar=w=>{for(const o of [...w.children]){o.removeFromParent();o.geometry?.dispose()}const A=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);w.add(o)};
 A(cyl(.0125,.0125,.5,12),swM.a,0,0,0,0,0,Math.PI/2);A(box(.13,.07,.05),swM.d,0,.01,-.01);for(const s of [1,-1]){A(cyl(.019,.019,.13,14),swM.l,s*.285,0,0,0,0,Math.PI/2);A(cyl(.024,.024,.012,14),swM.d,s*.218,0,0,0,0,Math.PI/2);A(cyl(.0055,.0055,.15,8),swM.a,s*.27,.042,.004,0,0,Math.PI/2+s*.14);A(box(.05,.035,.04),swM.d,s*.2,.012,.006)}A(cyl(.03,.03,.02,20),swM.a,0,.0,.02,Math.PI/2)};
return k=>{if(was===k.n)return;was=k.n;if(!base.size)for(const o of cock.children)base.set(o,{v:o.visible,p:o.position.clone(),r:o.rotation.clone(),s:o.scale.clone()});if(own){own.removeFromParent();own.children[0].geometry.dispose();own=null}
 for(const [o,b] of base){o.visible=true;o.position.copy(b.p);o.rotation.copy(b.r);o.scale.copy(b.s)}cl.w.scale.setScalar(1);if(!k.eye)return;
 own=build(k);cock.add(own);const E=cl.E,col=cl.w.parent,D=clu(),c=Math.abs(k.eye[0]);let m=0;
 for(const o of base.keys()){if(o===col){if(k.bar){o.position.set(E,-.272,.56);o.rotation.x=.9;o.children[0].visible=false}else{o.position.set(E,-.40,.47);o.rotation.x=.9;o.children[0].visible=true}continue}if(o===D){if(k.bar){o.position.set(E,-.215,.74);o.scale.setScalar(.62)}else o.position.y=-.315,o.position.z=.66;continue}
  if(isM(o)){const b=base.get(o),s=Math.sign(b.p.x)||1;if(Math.abs(b.p.x)<.5){if(k.bar)o.position.set(E+.0,.25,.56);else o.visible=false;continue}o.position.set(E+(k.bar?s*.8:s>0?2*c+.62:-.62),k.bar?-.02:-.02,k.bar?.8:1.0);if(!k.bar)o.scale.set(1.15,2.2,1);continue}
  o.visible=false}
 if(!col.children[0].visible)base.forEach((b,o)=>{});if(k.bar)bar(cl.w)}})();
