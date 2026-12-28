# ---- Team C: driving feel and sound. Run from up13.py with exec(open('teamC.py').read()) before the last write.
import re as _re
# 1) every car had ~1000 hp per tonne and the same 0-100 / top speed; give each class real numbers
#    (P power per kg, D drag, tr launch grip, bk brake strength). Fitted so 0-100 km/h and top speed match the class.
_CARS={'Kestrel GT':(147,.000248,.70,1.0),'Zephyr X':(253,.000277,.86,1.08),'Ridge RS':(93,.000304,.62,.93),'Bison V8':(138,.000275,.64,.9),
 'Ion E':(144,.000388,.84,.95),'Monarch S':(122,.000176,.74,.98),'Yak 4x4':(65,.000335,.56,.8),'Comet 68':(100,.000253,.80,.86),'Aurora One':(195,.000251,.86,1.05)}
for _n,(_P,_D,_tr,_bk) in _CARS.items():
    _pat=_re.compile(r"(\{n:'"+_re.escape(_n)+r"',[^\n]*?)P:\d+,D:[.\d]+,(mu:[.\d]+),tr:[.\d]+")
    s,_k=_pat.subn(lambda m:m.group(1)+f"P:{_P},D:{_D},{m.group(2)},tr:{_tr},bk:{_bk}",s,count=1)
    assert _k==1,_n
r("a-=c.v>.4?1.35*G*.85*k.br:4.500;","a-=c.v>.4?1.35*G*.85*k.br*(k.bk||1):4.500;",1)
r("ax+=vf>.6?-u.b*mu*G*.88*(c.k.br||1):","ax+=vf>.6?-u.b*mu*G*.88*(c.k.br||1)*(c.k.bk||1):",1)
# 2) highway steering slid the car sideways at up to 8 m/s with 3 g spikes at any speed.
#    Now the tyres limit sideways acceleration (about 1 g, less on snow or while braking) and build up force with a short lag,
#    so the car leans into a lane change instead of snapping across.
r("const lt=(c.steer+(c.dm.right-c.dm.left)*.0012)*Math.min(c.v*.3,8.200)*k.mu*(opt.loc==='snow'?.8:1),p=c.lv;c.lv+=(lt-c.lv)*Math.min(1,5*dt);c.ay=mix(c.ay,clamp((c.lv-p)/dt,-9,9)*-1,.1);c.u+=(c.lv-cur*c.v*c.v*.2)*dt;c.slip=c.brk&&c.v>12?2.2:Math.abs(lt-p)*.35;",
  "const sn=opt.loc==='snow',lt=(c.steer+(c.dm.right-c.dm.left)*.0012)*Math.min(c.v*.3,8.200)*(sn?.8:1),am=G*1.02*k.mu*(sn?.55:1)*(b&&c.v>3?.72:1)*(c.dm.front>70?.88:1),dem=(lt-c.lv)*4.4,la=clamp(dem,-am,am);c.la=(c.la||0)+(la-(c.la||0))*Math.min(1,dt/.12);c.lv+=c.la*dt;c.ay=-c.la;c.u+=(c.lv-cur*c.v*c.v*.2)*dt;c.slip=c.brk&&c.v>12?2.2:c.v>8?clamp((Math.abs(dem)-am*.78)/am,0,1.4)*4.2:0;",1)
# 3) tyre noise and skid level were never updated on the highway, so hard braking or swerving there was silent
r("sound(d);SFX.near(d,fleet.","tyre=mix(tyre,me.off||run.dead&&!run.flat?0:clamp(me.slip/5+(me.brk&&me.v>12?.32:0),0,1.2),1-Math.exp(-12*d));sound(d);SFX.near(d,fleet.",1)
# 4) body roll a little stronger so cornering load shows (about 3-4 degrees at 1 g)
r("m.rv+=((-c.ay*.0042-m.roll)*170-m.rv*15)*e;","m.rv+=((-c.ay*.0062-m.roll)*150-m.rv*14)*e;",1)
# 5) tyre squeal: still synthesised (no freely licensed recording could be fetched here), but now two narrow tonal bands
#    with a slow wobble, pitched by how hard the tyre slides, instead of one plain band of hiss
r("S.sq=nz('bandpass',1050,7);","S.sq=nz('bandpass',1050,12);S.sq2=nz('bandpass',1700,14);",1)
r("set(S.sq.g.gain,on&&!c.off?clamp((tyre-.25)*1.2,0,1)*(opt.wet?.12:.5):0);set(S.sq.l.frequency,900+c.v*7);",
  "{const q=on&&!c.off?clamp((tyre-.25)*1.2,0,1)*(opt.wet?.12:.5):0,wb=1+.045*Math.sin(clock*11.3)+.025*Math.sin(clock*29.1+1.3),f=(980+Math.min(c.v,60)*5)*(.92+.16*Math.min(1,tyre))*wb;set(S.sq.g.gain,q);set(S.sq2.g.gain,q*.5);set(S.sq.l.frequency,f);set(S.sq2.l.frequency,f*1.63)}",1)
# 6) slower cars now have real top speeds, so police top speed follows the car you drive (a little faster as heat rises)
r("tv=clamp(me.v+clamp(e*.42,-11,24),0,62+H2*4.500)","tv=clamp(me.v+clamp(e*.42,-11,24),0,Math.min(62+H2*4.500,Math.cbrt(me.k.P/me.k.D)*(1+.04*H2)))",1)
