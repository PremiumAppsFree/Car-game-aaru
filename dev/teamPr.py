# smooth menus, high refresh by default, offline copy on an ordinary web host
# while a list is being scrolled the 3D picture waits, so the finger is followed at once
r("const loop=t=>{if(!run){HOLD.live=0;return}requestAnimationFrame(loop);HOLD.live=1;if(HOLD.on){last=t;return}",
"""let busyT=0;{const busy=e=>{if(state==='menu'&&e.target!==R.domElement)busyT=performance.now()+240};for(const n of ['scroll','touchmove','wheel'])addEventListener(n,busy,{capture:true,passive:true})}
const loop=t=>{if(!run){HOLD.live=0;return}requestAnimationFrame(loop);HOLD.live=1;if(HOLD.on||state==='menu'&&performance.now()<busyT){last=t;return}""")
r("for(let i=0;i<3&&state!=='menu'&&!paused&&gov.avg>1/28;i++)await wait(1200);","for(let i=0;i<3&&state!=='menu'&&!paused&&gov.avg>1/28;i++)await wait(1200);while(performance.now()<busyT+1500)await wait(400);")
r("opt.bsn??=4;","opt.bsn??=4;if(!opt.v42){opt.v42=1;if((navigator.deviceMemory||4)>=4)opt.fps=1;save()}")
s=s.replace("</style>","*{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.sheet{will-change:scroll-position;-webkit-overflow-scrolling:touch}#maps img{content-visibility:auto}\n</style>",1)
# offline: only on a normal https host (the service worker file is not there anywhere else)
r("window.game={","if('serviceWorker' in navigator&&location.protocol==='https:'&&/\\.github\\.io$/.test(location.hostname))setTimeout(()=>{navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(g=>setTimeout(()=>g.active?.postMessage('all'),6000)).catch(()=>{});navigator.storage?.persist?.();navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='offline-ready')try{if(!localStorage.aaruOff){localStorage.aaruOff=1;toast('Saved: the game now works without internet')}}catch(x){}})},1500);\nwindow.game={")
