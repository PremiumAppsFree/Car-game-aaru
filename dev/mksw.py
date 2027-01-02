# writes dist/sw.js: the list of every file with a fingerprint, so an update downloads only what changed
import os,hashlib,json,sys
D=sys.argv[1] if len(sys.argv)>1 else 'dist'
F={n:hashlib.sha1(open(D+'/'+n,'rb').read()).hexdigest()[:10] for n in sorted(os.listdir(D)) if n!='sw.js' and os.path.isfile(D+'/'+n)}
sw="""/* Aaru Cargame offline copy */
const F=__F__,C='aaru-files';
const key=n=>new URL(n+'?v='+F[n],registration.scope).href;
const keep=async n=>{const c=await caches.open(C);let r=await c.match(key(n));if(r)return r;r=await fetch(new Request(key(n),{cache:'no-cache'}));if(r.ok)await c.put(key(n),r.clone());return r};
self.addEventListener('install',e=>e.waitUntil((async()=>{for(const n of ['index.html','game.js','style.css','three.min.js','manifest.json','icon-512.png'])if(F[n])await keep(n);await skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C),want=new Set(Object.keys(F).map(key));for(const q of await c.keys())if(!want.has(q.url))await c.delete(q);await clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='all')e.waitUntil((async()=>{let n=0;const l=Object.keys(F).sort((a,b)=>/^(lm-|earth-hi)/.test(a)-/^(lm-|earth-hi)/.test(b));for(const f of l){try{await keep(f);n++}catch(x){}}if(n===l.length)for(const w of await clients.matchAll())w.postMessage('offline-ready')})())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(registration.scope))return;let n=u.pathname.slice(new URL(registration.scope).pathname.length)||'index.html';if(!F[n])return;e.respondWith(keep(n).catch(async()=>(await (await caches.open(C)).match(key(n),{ignoreSearch:true}))||Response.error()))});
""".replace('__F__',json.dumps(F,separators=(',',':')))
open(D+'/sw.js','w').write(sw);print(len(F),'files')
