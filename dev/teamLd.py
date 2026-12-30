# quick start: only what the first screen needs is fetched before the game opens; the rest follows while you look around
import json as _j,re as _r2,subprocess as _sp
_S={k:max(1,round(v/1024)) for k,v in _j.load(open('sizes.json')).items()}
_M=_j.load(open('meta.json'))
_CF=["pc-coupe","pc-goblin","pc-hatch","pc-muscle","pc-sedan","pc-saloon","pc-offroad","pc-pickup","real","pc-sedan","v-auto","v-bus","v-truck","pc-mpv","pc-saloon","pc-compact","pc-hatch","bike","bike","s-mid","s-rear","s-muscle","s-volt","s-sport","s-hatch","s-exec","s-limo","s-off","s-lt","s-trk","s-mid2","s-suv5","s-suv7","s-pick","s-retro","s-sev"]
r("const DEF={ver:5,",r"""/* ---------- data files: small ones, fetched when they are needed, tried again when the network drops ---------- */
const MEM=navigator.deviceMemory||4,WEAK=MEM<=3||(navigator.hardwareConcurrency||8)<=4&&matchMedia('(pointer:coarse)').matches;
for(const k of ['VEH','PVT','SCAR','CARM'])window[k]??={};window.PCAR=Object.assign(__META__,window.PCAR||{});
const SIZE=__SIZE__,CARF=__CARF__,okF={},jobF={};
const carFiles=(i,hi)=>{const f=CARF[i]||'real';return f==='real'?hi?['c-lo','c-hi']:['c-lo']:f==='bike'?['bike-model','bike2-model','riders']:f.startsWith('pc-')?hi?['pc-base',f,f+'-hi']:['pc-base',f]:[f]};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),afterF={};
const need=n=>jobF[n]??=(async()=>{if(!window.INLINE)for(let t=0;;t++)try{await lib(n+'.js');break}catch(e){if(t>4){jobF[n]=null;throw e}await wait([600,1500,3000,6000,9000][t])}
 if(n.startsWith('v-'))await Promise.all(Object.entries(window.PVT).map(async([k,d])=>{if(typeof d!=='string')return;const i=new Image();i.src='data:image/webp;base64,'+d;PVT[k]=i;try{await i.decode()}catch(e){delete PVT[k]}}));
 okF[n]=1;try{await afterF[n]?.()}catch(e){console.warn(n,e)}})();
// loads a list and reports how far it is, by size
const needAll=(l,f)=>{const T0=l.reduce((a,n)=>a+(SIZE[n]||50),0);let d=l.reduce((a,n)=>a+(okF[n]?SIZE[n]||50:0),0);f?.(d/T0);return Promise.all(l.map(n=>okF[n]?0:need(n).then(()=>{d+=SIZE[n]||50;f?.(d/T0)})))};
// pictures that arrive later: a plain colour stands in until the real one is there
const late=(keys,o={})=>{for(const [k,c] of Object.entries(keys)){const a=document.createElement('canvas');a.width=a.height=4;const g=a.getContext('2d');if(c){g.fillStyle=c;g.fillRect(0,0,4,4)}a._late=[];o[k]=a}return o};
const arrive=(set,k,img)=>{for(const t of set[k]?._late||[]){t.dispose();t.image=img;t.needsUpdate=true}};
if(!window.TEXI){window.TEXI=late({road:'#77797b',roadn:'#8080ff',grass:'#6d7f45'});window.TREEI=late({leaf:'',ash:'',need:'',frond:'',bark:'#6e5c49',barkn:'#8080ff',crowd:''})}
const pics=async(src,set)=>{for(const [k,u] of Object.entries(src)){const i=new Image();i.src=u;try{await i.decode();arrive(set,k,i)}catch(e){}await wait(0)}};
afterF.textures=()=>pics(window.TEXD,window.TEXI);afterF.trees=()=>pics(window.TREED,window.__TL);window.__TL=window.TREEI;
const DEF={ver:5,""".replace('__META__',_j.dumps(_M['PCAR'],separators=(',',':'))).replace('__SIZE__',_j.dumps(_S,separators=(',',':'))).replace('__CARF__',_j.dumps(_CF,separators=(',',':'))))
r("if(srgb)t.colorSpace=T.SRGBColorSpace;return t};\nconst","if(srgb)t.colorSpace=T.SRGBColorSpace;if(c._late){c._late.push(t);t.clone=function(){const q=T.Texture.prototype.clone.call(this);c._late.push(q);return q}}return t};\nconst")
r("if(!i)return f();const t=tex(i);","if(!i)return f();if(i._late){const q=f();i._late.push(q);return q}const t=tex(i);")
# default car and models
s=s.replace("window.CARM?8:0","8").replace("car:window.CARM?8:o.car||0","car:8")
r("const REAL=(()=>{const M=window.CARM;if(!M)return null;","const REAL=(()=>{const M=window.CARM;")
r("return {kit,wheel:M.wheel}})();","return {kit,get wheel(){return M.wheel}}})();")
r("o.inner=geo(D.sedan[l].inner","o.inner=geo(D.inner[l].inner")
r("if(window.VEH?.[k.pv]){ENG[k.n]=k.eng;KIT.push(k)}","ENG[k.n]=k.eng;KIT.push(k)")
r("KIT.forEach((k,i)=>{if(!k.pv)return;pvKit(k);gearing(k);PLY[i]=k.kitD.X.ply||[[.5,.28],[.72,.35]];BGY[i]=k.kitD.X.bgy||[.95,.7]});",
  "KIT.forEach((k,i)=>{if(!k.pv)return;gearing(k);PLY[i]=[[.5,.28],[.72,.35]];BGY[i]=[.95,.7]});\n// measured from the model, the first time the vehicle is used\nconst pvPrep=i=>{const k=KIT[i];if(!k.pv||k.kitD)return;pvKit(k);PLY[i]=k.kitD.X.ply||[[.5,.28],[.72,.35]];BGY[i]=k.kitD.X.bgy||[.95,.7]};")
r("Object.assign(k,{pc:i,AX:c.AX,","Object.assign(k,{L:l[2][1]-l[2][0],W:l[0][1]*2,H:l[1][1],no:0,sp:5,back:-9,pc:i,AX:c.AX,")
r("const makeCar=(ki,col,no,lo)=>{","const makeCar=(ki,col,no,lo)=>{pvPrep(ki);")
r("const bakeKind=(ki,car)=>{const v=car?makePC(ki,'#d9dcdc',1,false)","const bakeKind=(ki,car)=>{pvPrep(ki);const v=car?makePC(ki,'#d9dcdc',1,!opt.q||!PCM.D[PC[ki].m].hi)")
# traffic: the plain stand-ins are only built when a real one is missing
r("kinds=[fromKit(5),fromKit(2),fromKit(6),fromKit(REAL?8:4),truck(),bus(),auto3()];","kinds=[];trafficKinds(kinds);")
r("VNAMES.forEach((n,i)=>{const k=vehKind(n);if(k)kinds[i]=k});trafficKinds(kinds);","VNAMES.forEach((n,i)=>{if(!kinds[i])kinds[i]=vehKind(n)||[()=>fromKit(5),()=>fromKit(2),()=>fromKit(6),()=>fromKit(4),truck,bus,auto3][i]()});")
# the five rivals are only built for a circuit race
r("const m=i?makeCar([5,1,3,6,4,REAL?8:7][i],['','#1b7f8c','#e8e4da','#6b1f2a','#e07b1a','#3a4046'][i],[7,12,23,46,58,81][i],1):","const m=i?{stub:1,g:new T.Group(),k:KIT[RIV[i]],ext:[],wh:[]}:")
r("const cars=NAMES.map(","const RIV=[5,1,3,6,4,8],rivals=()=>{for(let i=1;i<6;i++){const c=cars[i];if(!c.m.stub)continue;const m=makeCar(RIV[i],['','#1b7f8c','#e8e4da','#6b1f2a','#e07b1a','#3a4046'][i],[7,12,23,46,58,81][i],1);c.m=m;c.k=m.k;stickOn(m,[0,4,1,2,3,5][i])}};\nconst cars=NAMES.map(")
r("const place=(c,al,dt)=>{","const place=(c,al,dt)=>{if(c.m.stub)return;")
r("stickOn();cars.forEach((c,i)=>{if(i)stickOn(c.m,[0,4,1,2,3,5][i])});","stickOn();")
r("const fix=c=>{","const fix=c=>{if(c.m.stub)return;")
r("[31,8,64,19][i]);m.g.position","[31,8,64,19][i],1);m.g.position")
# people
i=s.index('const PPL=(()=>');p=i
while 1:
    p=s.index('})();',p+1);open('/tmp/x.js','w').write(s[i:p+5])
    if _sp.run(['node','--check','/tmp/x.js'],capture_output=True).returncode==0:break
s=s[:i]+'let PPL=null;const mkPPL='+s[i+len('const PPL='):p]+'});'+s[p+5:]
r("window.game={wind,windK,FX,","const people0=()=>{if(!PPL&&window.PEOPLE){PPL=mkPPL();if(me.m.k.bar)HW.seatDriver(me.m)}};afterF.people=people0;if(window.PEOPLE)people0();\nwindow.game={wind,windK,FX,")
r("vehicle,PPL,cam","vehicle,get PPL(){return PPL},cam")
# photographs and leaf-card trees are unpacked by the first map that uses them
r("let left_=0;for(const k in window.PHT||{}){","let left_=0,ph0=0;const phInit=()=>{if(ph0||!window.PHT)return;ph0=1;for(const k in window.PHT){")
r("im.src=PHT[k]}\n const loaded","im.src=PHT[k]}};\n const loaded")
r("const photo=(k,rx=1,ry=rx)=>{const t=new T.Texture(IM[k]);","const photo=(k,rx=1,ry=rx)=>{phInit();const t=new T.Texture(IM[k]);")
r("const TI={};for(const a in window.TR2||{})for(const b in TR2[a]){const im=new Image();im.src=TR2[a][b].tex;TI[a+b]=im}","const TI={},tiInit=()=>{for(const a in window.TR2||{})for(const b in TR2[a]){const im=new Image();im.src=TR2[a][b].tex;TI[a+b]=im}};")
r("const trees2=()=>{if(TR)return TR;","const trees2=()=>{if(TR)return TR;tiInit();")
# what a drive needs before it can start
r("const begin=()=>{",r"""const driveFiles=()=>{const hi=opt.q>0,m=opt.mode;if(m===4)return ['pc-base',...new Set([5,2,6,4].map(i=>CARF[i]))];if(m<2)return ['pc-base',...new Set([1,3,6,4].map(i=>CARF[i])),'c-lo'];const t=['pc-mpv','pc-saloon','pc-compact','pc-hatch'];return ['pc-base',...t,...(hi?t.map(n=>n+'-hi'):[]),'v-bus','v-truck','v-auto',['in',undefined].includes(opt.country)?'v-police':'v-foreign','photo-tex','trees2']};
let waiting=0;const gate=()=>{const L=driveFiles().filter(n=>!okF[n]);if(!L.length)return false;if(waiting)return true;waiting=1;audio();const b=$('start');b.disabled=true;needAll(L,f=>{b.textContent=I18N.tr('Loading')+'  '+Math.round(f*100)+' %'}).then(()=>{waiting=0;b.disabled=false;APPLY.mode();begin()},()=>{waiting=0;b.disabled=false;b.textContent=I18N.tr('No connection. Tap to try again')});return true};
const begin=()=>{if(gate())return;if(opt.mode<2)rivals();""")
# per-car files, the neighbours in the background, and old ones let go again on small phones
a=s.index("const needs=i=>KIT[i].bike?");b=s.index("let wantCar=null;",a)
s=s[:a]+"const needs=i=>carFiles(i,opt.q>0).filter(n=>!okF[n]);const seen=[];const keepCar=i=>{const k=KIT[i];if(!k.sc)return;const n=k.sc;seen.splice(0,seen.length,...seen.filter(q=>q!==n),n);while(seen.length>(WEAK?2:6)){const o=seen.shift(),G=SCG[o];delete SCG[o];delete window.SCAR[o];delete okF['s-'+o];delete jobF['s-'+o];if(G)for(const q of Object.values(G))for(const e of [q].flat())e?.dispose?.()}};"+s[b:]
a=s.index("const later=()=>{(async()=>{");b=s.index("const setCar=n=>{",a)
s=s[:a]+"""const later=()=>{(async()=>{const go=async l=>{for(const n of l)if(!okF[n])try{for(let i=0;i<3&&state!=='menu'&&!paused&&gov.avg>1/28;i++)await wait(1200);await need(n)}catch(e){}};
 await go(driveFiles());await go(['sounds','textures','trees','people','real-sounds']);if(!WEAK)await go(['bike-model','bike2-model','riders'])})()};
"""+s[b:]
r("L=needs(i).filter(a=>!window[a[0]]);wantCar=i;","L=needs(i);wantCar=i;")
r("Promise.all(L.map(a=>extra(...a))).then(()=>{if(wantCar===i&&L.every(a=>window[a[0]]))setCar(i);else if(wantCar===i)toast('Could not load. Check the connection')})","needAll(L).then(()=>{if(wantCar===i)setCar(i)},()=>{if(wantCar===i)toast('Could not load. Check the connection')})")
r("card();GAR.adopt()};","card();GAR.adopt();keepCar(opt.car)};")
r("window.RIDER&&window.BIKE&&window.BIKE2)||KIT[c].sc&&!window.SCAR?.[KIT[c].sc]?8:c","window.RIDER&&window.BIKE&&window.BIKE2)||KIT[c].sc&&!window.SCAR?.[KIT[c].sc]?8:c")
r("setTimeout(()=>loadW().catch(()=>{ld=null}),2500);","setTimeout(()=>MEM>2&&loadW().catch(()=>{ld=null}),12000);")
r("st=1;extra('PEDS','peds.js')","st=1;(MEM>2?wait(6000).then(()=>extra('PEDS','peds.js')):new Promise(()=>{}))")
r("hdS=1;extra('PEOPLE_HD'","hdS=1;if(MEM<4)return;extra('PEOPLE_HD'")
# the loader itself
a=s.index("const lib=u=>new Promise(");b=s.index("const extra=(k,u)",a)
s=s[:a]+"const lib=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.async=true;e.onload=ok;e.onerror=()=>{e.remove();no(Error(u))};document.head.append(e)});\n"+s[b:]
a=s.index("const getTex=async()=>{");b=s.index("const getLib=async()=>{",a);s=s[:a]+s[b:]
r("const getLib=async()=>{for(","const getLib=async()=>{if(window.THREE){T=window.THREE;return}for(")
a=s.index("$('start').textContent='Downloading");b=s.index("setTimeout(()=>{try{boot()}",a)
s=s[:a]+r"""{const o=(()=>{try{return JSON.parse(localStorage.getItem('marine-circuit')||'{}')||{}}catch(e){return {}}})();const hi=(o.q??(WEAK?0:1))>0,L=carFiles(CARF[o.car|0]&&o.car!=null?o.car|0:8,hi),f0=Promise.race([document.fonts.load('italic 800 40px Saira'),wait(900)]).catch(()=>{});
 const show=f=>{$('start').textContent='Loading  '+Math.round(f*100)+' %';$('start').style.setProperty('--lp',f)};show(.04);let a=0;const lp=getLib().then(()=>{a=.25;show(.3)});
 Promise.all([lp,needAll(L,f=>show(.05+a+f*.65)),f0]).catch(()=>{throw 0}).then(()=>{show(1);"""+s[b:]
b=s.index("},60)});",s.index("setTimeout(()=>{try{boot()}"))+len("},60)});")
s=s[:b]+"})}".replace("})}","")+s[b:]
r(".slice(0,60)+'.')}},60)});",".slice(0,60)+'.')}},30)},()=>fail('No connection.'))}")
r("setTimeout(later,600);","setTimeout(later,300);")
r("<head>","<head>\n<link rel=\"preload\" href=\"three.min.js\" as=\"script\">") if s.count("<head>")==1 else None
