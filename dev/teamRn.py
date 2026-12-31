# rain everywhere, puddles, spray, water beads on the paint
r("const AR0=(()=>{",open('rainX.js').read()+"\nconst AR0=(()=>{")
r("rain.visible=!!w;","rain.visible=false;")
r("on=!!opt.wet;o.visible=on;if(!o.parent)S.add(o);","on=!!opt.wet;o.visible=false;if(!o.parent)S.add(o);")
r("const spray=(x,z,v,dir)=>{if(v<9)return;","const spray=(x,z,v,dir)=>{return;")
r("if(opt.wet)for(const q of cars)if(q.v>14&&rnd()<.4","if(0)for(const q of cars)if(q.v>14&&rnd()<.4")
r("const frame=dt=>{if(state==='menu'&&GAR.on){","const frame=dt=>{frame0(dt);WX.step(paused?0:dt)};\nconst frame0=dt=>{if(state==='menu'&&GAR.on){")
r("world(sc,cm,rt);\n","world(sc,cm,rt);WX.copy(rt,s,w,h,cm,quad);\n")
r("wet:()=>{weather();best()},night:()=>weather(),","wet:()=>{weather();JG.sky();best()},night:()=>{weather();JG.sky()},")
# beads of water that stand on the paint and creep back with the wind of driving
r("'#include <lights_physical_fragment>\\nmaterial.clearcoat*=mix(.15,1.,pk);'","'#include <lights_physical_fragment>\\nmaterial.clearcoat*=mix(.15,1.,pk);if(wB>.02&&vViewPosition.z<13.){vec3 an=abs(vOn);vec2 bq=an.y>max(an.x,an.z)?vOb.xz:an.x>an.z?vOb.zy:vOb.xy;bq*=36.;vec2 sl=an.y>max(an.x,an.z)?vec2(0.,wS):an.x>an.z?vec2(wS,wS*.35):vec2(0.,wS*.3);vec2 bn=vec2(0.);float bm=0.;for(int i=0;i<2;i++){vec2 q=bq*(1.+float(i)*.9)+sl*(18.+float(i)*22.);vec2 c=floor(q);vec3 h=fk(vec3(c,float(i)+2.));if(h.z<.42){vec2 d=q-c-.5-(h.xy-.5)*.45;float R=.13+.3*h.z,l=length(d)/R;if(l<1.){bn+=d/R*(1.-smoothstep(.75,1.,l)*.5);bm=max(bm,smoothstep(1.,.8,l));}}}float bf=smoothstep(13.,5.,vViewPosition.z)*wB;material.clearcoatRoughness=mix(material.clearcoatRoughness,.02,bm*bf);clearcoatNormal=normalize(clearcoatNormal+(an.y>max(an.x,an.z)?mat3(viewMatrix)*vec3(bn.x,0.,bn.y):vec3(bn.x,bn.y,0.))*.85*bf);}'")
r("Object.assign(q.uniforms,sU);q.vertexShader='varying vec3 vOb;","Object.assign(q.uniforms,sU,{wB:WX.su.wW,wS:WX.wS});q.vertexShader='varying vec3 vOb;")
r("q.fragmentShader='varying vec3 vOb;varying vec3 vOn;uniform sampler2D stk;","q.fragmentShader='uniform float wB,wS;varying vec3 vOb;varying vec3 vOn;uniform sampler2D stk;")

# real fuel (off at first): the gauge stands in the corner text of the open world
r("txt(lapEl[2],I18N.tr('Countries')+' '+(q.seen||1)+' / '+JG.W.names.length)","txt(lapEl[2],opt.rfu?I18N.tr('Fuel')+' '+Math.round((opt.fu??1)*100)+'%':I18N.tr('Countries')+' '+(q.seen||1)+' / '+JG.W.names.length)")
i=s.index('data-s="assist" hidden>');j=s.index('<div class="row">',i)
s=s[:j]+'<div class="row"><span>Real fuel</span><div class="seg" data-k="rfu"><button type="button" data-v="1">On</button><button type="button" data-v="0">Off</button></div></div>'+s[j:]
r("const DEF={ver:5,","const DEF={rfu:0,ver:5,")
