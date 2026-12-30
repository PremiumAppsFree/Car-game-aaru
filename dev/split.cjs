// cuts the big data files into small ones, so a phone only fetches the car and the map it needs
const fs=require('fs'),vm=require('vm');const load=(...f)=>{const w={};w.window=w;w.Image=function(){};const c=vm.createContext(w);for(const x of f){try{vm.runInContext(fs.readFileSync(x,'utf8'),c)}catch(e){console.log('note',x,String(e.message).slice(0,80))}}return w};
fs.rmSync('parts',{recursive:true,force:true});fs.mkdirSync('parts');const S={};const J=JSON.stringify;
const put=(n,o)=>{const h='/* game data, see CREDITS.txt */\n';let t=h;for(const [g,v] of Object.entries(o))t+=`Object.assign(window.${g}||(window.${g}={}),${J(v)});\n`;fs.writeFileSync('parts/'+n+'.js',t);S[n]=require('zlib').gzipSync(t).length};
let w=load('player-cars.js');const P=w.PCAR,meta={PCAR:{},SCM:{}};const base=['wheels','optics'];
put('pc-base',{PCAR:{wheels:P.wheels,optics:P.optics,inner:{hi:{inner:P.sedan.hi.inner},lo:{inner:P.sedan.lo.inner}}}});
const deep=(n,g,k,v)=>{const t=`/* game data, see CREDITS.txt */\n{const g=window.${g}||(window.${g}={});g.${k}=Object.assign(g.${k}||{},${J(v)})}\n`;fs.writeFileSync('parts/'+n+'.js',t);S[n]=require('zlib').gzipSync(t).length};
for(const k in P)if(!base.includes(k)){const {hi,...r}=P[k];meta.PCAR[k]={box:P[k].box};deep('pc-'+k,'PCAR',k,r);deep('pc-'+k+'-hi','PCAR',k,{hi})}
w=load('vehicles.js');const V=w.VEH,T=load('pveh-tex.js').PVT;const pv=(n,...k)=>{const a={},b={};for(const x of k){a[x]=V[x];if(T[x]&&n!=='v-foreign')b[x]=T[x]}put(n,Object.keys(b).length?{VEH:a,PVT:b}:{VEH:a})};
pv('v-bus','indian-state-transport-bus');pv('v-truck','indian-decorated-truck');pv('v-auto','auto-rickshaw');pv('v-police','indian-police-car');pv('v-foreign','white-electric-car','liveries');
w=load('super-cars.js','super-cars2.js');for(const k in w.SCAR){const d=w.SCAR[k];meta.SCM[k]={w:d.w,b:d.b};put('s-'+k,{SCAR:{[k]:d}})}
w=load('car-model.js');const C=w.CARM;const lo={},hi={};for(const k in C)(k==='hi'?hi:lo)[k]=C[k];put('c-lo',{CARM:lo});put('c-hi',{CARM:hi});
fs.writeFileSync('meta.json',J(meta));
const cp=['three.min.js','sounds.js','textures.js','trees.js','people.js','photo-tex.js','trees2.js','real-sounds.js','bike-model.js','bike2-model.js','riders.js','walkers.js','peds.js','people-hd.js','voices-in.js','voices-bn.js','voices-uk.js','voices-us.js'];
for(const f of cp)if(fs.existsSync(f))S[f.replace('.js','')]=require('zlib').gzipSync(fs.readFileSync(f)).length;
fs.writeFileSync('sizes.json',J(S));console.log(Object.entries(S).map(([k,v])=>k+':'+Math.round(v/1024)).join(' '));console.log('CARM keys',Object.keys(C).join(),'meta',J(meta).length);
