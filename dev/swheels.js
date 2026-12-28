// steering wheels: round sport, flat-bottomed, thin classic, big off-road, yoke; each with the maker's own emblem
const SW={'Kestrel GT':{t:'round',r:.182,rim:.0165,c:'#7a1410'},'Zephyr X':{t:'flat',r:.17,rim:.018,c:'#1f7f98',mark:1},'Ridge RS':{t:'round',r:.175,rim:.0185,c:'#1f6b38',mark:1,dish:.03},'Bison V8':{t:'classic',r:.195,rim:.013,c:'#8a5a2b',wood:1},'Ion E':{t:'yoke',r:.18,rim:.0175,c:'#1fb5a8'},'Monarch S':{t:'four',r:.19,rim:.0165,c:'#6a4b8a'},'Yak 4x4':{t:'big',r:.212,rim:.019,c:'#b98a2a'},'Comet 68':{t:'classic',r:.17,rim:.015,c:'#15181a',holes:1,dish:.04},'Aurora One':{t:'flat',r:.178,rim:.017,c:'#6b1a15',mark:1},'Varuna S6':{t:'flat',r:.184,rim:.0175,c:'#1c6f92'}};
let swK=null;const swM={},emT={};
const cockWheel=k=>{if(swK===k.n)return;swK=k.n;const q=SW[k.n]||SW['Kestrel GT'],w=cl.w;for(const o of [...w.children]){o.removeFromParent();o.geometry?.dispose()}
 swM.l??=mat({color:0x1b1e21,roughness:.6,envMapIntensity:.6});swM.d??=mat({color:0x15181b,roughness:.7,envMapIntensity:.5});swM.a??=mat({color:0xaab1b6,roughness:.28,metalness:.85});swM.w??=mat({color:0x6d3a18,roughness:.32,envMapIntensity:.9});const ac=swM[q.c]??=mat({color:new T.Color(q.c),roughness:.5});
 const A=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);w.add(o);return o},R0=q.r,d=-(q.dish||.012);
 // the rim as a tube along its own outline
 const P=[],n=72;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;let x=Math.sin(a)*R0,y=Math.cos(a)*R0;if(q.t==='flat'&&y<-R0*.74)y=-R0*.74-(-R0*.74-y)*.12;if(q.t==='yoke'){x=Math.sign(x)*R0*Math.min(1,Math.abs(Math.sin(a))*1.35);y=clamp(y,-R0*.62,R0*.5)}P.push(new T.Vector3(x,y,0))}
 if(q.t==='yoke'){for(const s of [1,-1]){const c=new T.CatmullRomCurve3([[s*.05,-R0*.6,0],[s*R0*.72,-R0*.62,0],[s*R0*.98,-R0*.4,0],[s*R0*1.0,0,0],[s*R0*.94,R0*.46,0],[s*R0*.8,R0*.55,0]].map(p=>new T.Vector3(...p)));A(new T.TubeGeometry(c,40,q.rim,12),swM.l);A(new T.SphereGeometry(q.rim*1.02,12,8),swM.l,s*R0*.8,R0*.55,0)}A(box(.12,q.rim*1.8,q.rim*1.6),swM.l,0,-R0*.6,0)}
 else A(new T.TubeGeometry(new T.CatmullRomCurve3(P,true),110,q.rim,12,true),q.wood?swM.w:swM.l);
 if(q.mark)A(box(.022,q.rim*2.15,q.rim*2.15),ac,0,R0,0);
 const sp=(a,wd,m,len=R0-.02)=>{const o=A(box(wd,len-.03,.011),m,Math.sin(a)*(len/2+.012),Math.cos(a)*(len/2+.012),d*.45,0,0,-a);return o};const D2=Math.PI/180;
 if(q.t==='classic'){for(const a of [90,-90,180]){sp(a*D2,.03,swM.a);for(let i=0;i<3;i++){const t=.07+i*.034;A(cyl(.0085,.0085,.0125,14),swM.d,Math.sin(a*D2)*t,Math.cos(a*D2)*t,d*.45,Math.PI/2)}}}
 else if(q.t==='four')for(const a of [80,-80,150,-150])sp(a*D2,a>-100&&a<100?.045:.028,swM.d);
 else if(q.t==='big'){for(const a of [82,-82])sp(a*D2,.055,swM.d);for(const a of [160,-160])sp(a*D2,.024,swM.a)}
 else if(q.t==='yoke')for(const s of [1,-1])A(box(R0-.05,.05,.014),swM.d,s*(R0/2+.01),-.012,d*.4);
 else{for(const a of [88,-88])sp(a*D2,.038,swM.d);if(q.t==='round')sp(Math.PI,.034,swM.a);else for(const s of [1,-1])A(box(.012,R0*.62,.01),swM.a,s*.022,-R0*.42,d*.4,0,0,s*.05)}
 // hub, airbag cover, buttons, paddles
 const hr=q.t==='classic'?.036:q.t==='big'?.068:.056,hub=new T.SphereGeometry(hr,28,14);hub.scale(q.t==='classic'?1:1.18,q.t==='flat'?.92:1,.42);A(hub,swM.d,0,0,d*.3);
 const e=emT[k.n]??=new T.CanvasTexture(cv(128,128,g=>emblem(g,k.n,64,64,62)));e.colorSpace=T.SRGBColorSpace;const em=swM['e'+k.n]??=mat({map:e,transparent:true,roughness:.3,metalness:.3});A(new T.PlaneGeometry(.042,.042),em,0,0,d*.3+hr*.42+.0012);
 if(q.t!=='classic')for(const s of [1,-1])for(let i=0;i<4;i++)A(cyl(.005,.005,.006,10),i===1?ac:swM.a,s*(hr*1.18+.016+(i%2)*.014),.008-(i>1?.017:0),d*.45+.0075,Math.PI/2);
 if(k.ng>5&&!k.ev)for(const s of [1,-1])A(box(.02,.085,.006),swM.a,s*(R0-.045),.05,-.03,0,0,s*-.16)};
