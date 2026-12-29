# Egypt, Japan and France
r("BUILD.newyork=()=>E2.newyork.build();","BUILD.newyork=()=>E2.newyork.build();\n"+open('maps3.js').read(),1)
r("hills.position.set(cam.position.x,0,cam.position.z)","hills.position.set(cam.position.x,0,cam.position.z),(()=>{const f=E3.fuji();if(!f.parent&&hills.parent)hills.parent.add(f);f.position.copy(hills.position);f.visible=opt.loc==='kyoto'&&!opt.wet})()",1)
r('<button data-v="newyork">New York</button></div></div>','<button data-v="newyork">New York</button><button data-v="cairo">Egypt</button><button data-v="kyoto">Japan</button><button data-v="provence">France</button></div></div>',1)
