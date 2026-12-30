# the game's name. The storage key keeps its old name, so nobody loses coins, cars or settings
s=s.replace('Marine Circuit','Aaru Cargame').replace('MARINE CIRCUIT','AARU CARGAME').replace("fn='marine-circuit-'","fn='aaru-cargame-'")
s=s.replace('Marine City','Aaru City')
import re as _re2
s=_re2.sub(r"MARINE (BAY|CAFE|CITY|ROADWAYS)",r"AARU \1",s)
assert not _re2.search(r'Marine|MARINE',s),_re2.findall(r'.{20}(?:Marine|MARINE).{20}',s)

# ---------- police never jump: every shove is spread over time, and they back up properly ----------
# touching the player
r("if(dz>0){c.s=q.z-L-.05;if(c.v>q.v)c.v=Math.max(0,q.v-.5)}else{q.z=c.s-L-.05;q.v=Math.min(q.v,c.v-.5)}",
  "if(dz>0){c.s=q.pol?Math.max(q.z-L-.05,c.s-5*dt):q.z-L-.05;if(c.v>q.v)c.v=Math.max(0,q.v-.5)}else{const to=c.s-L-.05;q.z=q.pol?Math.max(to,q.z-9*dt):to;q.v=Math.min(q.v,c.v-.5)}")
# a police car half beside the player eases out sideways, it is not thrown back a car length
r("const side=ox<.75&&ox<(L-Math.abs(dz)),sg=Math.sign(du)||1;\n","const side=ox<.75&&ox<(L-Math.abs(dz)),sg=Math.sign(du)||1;if(q.pol&&!side&&!q.block&&!q.wreck&&Math.abs(dz)<L*.8){q.u+=sg*Math.min(ox,3.5*dt);q.lu*=.8;continue}\n")
# against traffic and each other
r("nu=c.u-Math.sign(du||1)*(px+.05);if(px<pz&&Math.abs(nu)<EDGE-1)c.u=nu;else{c.z-=Math.sign(dz||1)*(pz+.05);",
  "nu=c.u-Math.sign(du||1)*Math.min(px+.05,5*dt);if(px<pz&&Math.abs(nu)<EDGE-1)c.u=nu;else{c.z-=Math.sign(dz||1)*Math.min(pz+.05,9*dt);")
r("if(px<pz&&Math.abs(nu)<EDGE-1)m.u=nu;else m.z+=Math.sign(m.z-o.z||-1)*(pz+.04);",
  "if(px<pz&&Math.abs(nu)<EDGE-1)m.u=m.pol&&!m.block?m.u+su*Math.min(px+.04,.09):nu;else m.z+=Math.sign(m.z-o.z||-1)*Math.min(pz+.04,m.pol&&!m.block?.15:99);")
# the player slows or backs up: they do not swap places at once, and they reverse with real backward speed
r("const slow=run.dead||me.v<Math.min(9,topV()*.35)","const slow=c.sw=run.dead||me.v<Math.min(c.sw?12:9,topV()*.35)")
r("let tv=clamp(me.v+clamp(e*.3,-6,13),0,Math.min(62+H2*3,topV()*(1+.03*H2)));","const back=me.v<-.6&&gap>-4&&gap<30;let tv=back?clamp(me.v+clamp(e*.3,-3,3),-7,0):clamp(me.v+clamp(e*.3,-6,13),0,Math.min(62+H2*3,topV()*(1+.03*H2)));")
r("c.brk=a<-2?.3:Math.max(0,c.brk-dt);c.v=Math.max(0,c.v+a*dt);c.z+=c.v*dt;","c.brk=a<-2?.3:Math.max(0,c.brk-dt);c.v=Math.max(back||c.v<-.05?-7:0,c.v+a*dt);c.z+=c.v*dt;")

# ---------- a motorcycle has its own, calmer steering ----------
r("const lockA=()=>mix(160,45,(opt.sens-1)/9);","const sensOf=()=>me.m?.k.bike?opt.bsn??4:opt.sens,lockA=()=>mix(160,45,(sensOf()-1)/9);")
r("lock=mix(44,12,(opt.sens-1)/9)","lock=mix(44,12,(sensOf()-1)/9)")
r("mix(150,42,(opt.sens-1)/9)","mix(150,42,(sensOf()-1)/9)")
r("const rate=u.an?14:(.55+opt.sens*.09)*","const rate=u.an?c.k.bike?6:14:(.55+(c.k.bike?opt.bsn??4:opt.sens)*.09)*")
r("c.steer+=clamp(inp.s-c.steer,-(inp.an?14:4.500)*dt,(inp.an?14:4.500)*dt)","{const rt=k.bike?inp.an?6:3:inp.an?14:4.500;c.steer+=clamp(inp.s-c.steer,-rt*dt,rt*dt)}")
r("(me.m.k.bar?3:1)","(me.m.k.bar?1.15:1)")
r("if(!opt.v39){opt.v39=1;","opt.bsn??=4;if(!opt.v39){opt.v39=1;")
