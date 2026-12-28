# Team Z: our own decorated truck
r("const makePV=(ki,col)=>{const k=KIT[ki],","const makePV=(ki,col)=>{if(/decorated-truck/.test(KIT[ki].pv))return makeOwn(ki,col);const k=KIT[ki],",1)
r("// crisp parts and hand-drawn panels laid over the models",open('truck.js').read()+open('bus.js').read()+"// crisp parts and hand-drawn panels laid over the models",1)
r("const credit=k=>k.pv?","const credit=k=>/decorated-truck/.test(k.pv)?k.n+' was built for this game':k.pv?",1)
r("ply:[[.98,.86],[1.05,.8]]","ply:[[.69,.65],[.8,.76]]",1)
# the bus kept its rear wheels hidden under the body: set them out to the arches
r("h.position.set(s.x,y,z);h.userData.dy","h.position.set(k.pv==='indian-state-transport-bus'&&!fr?side*.98:s.x,y,z);h.userData.dy",1)
