import re,os,shutil,zipfile
s=open('index.html').read();lib=open('node_modules/three/build/three.min.js').read();assert '</script' not in lib
snd=open('sounds.js').read();car=open('car-model.js').read();pc=open('player-cars.js').read()  # CARM
tx=open('textures.js').read();ppl=open('people.js').read();veh=open('vehicles.js').read();rs=open('real-sounds.js').read();bk=open('bike-model.js').read()+open('bike2-model.js').read()+open('photo-tex.js').read()+open('trees2.js').read()+open('super-cars.js').read()+open('super-cars2.js').read()+open('riders.js').read()+open('peds.js').read();pvt=open('pveh-tex.js').read();wkr=open('walkers.js').read();hd=open('people-hd.js').read();trs=open('trees.js').read();vo={c:open(f'voices-{c}.js').read() for c in ('in','us','uk','bn')}
out='Marine-Circuit';shutil.rmtree(out,ignore_errors=True);os.makedirs(out+'/source')
s2=s.replace("const getLib=async()=>{for","const getLib=async()=>{if(window.THREE){T=window.THREE;return}for");assert s2!=s
s2=re.sub(r'<claude-share.*?</claude-share>','',s2)
i=s2.rindex('<script>')
open(out+'/index.html','w').write(s2[:i]+'<script>'+lib+'</script>\n<script>'+snd+'</script>\n<script>'+car+'</script>\n<script>'+pc+'</script>\n<script>'+tx+'</script>\n'+'<script>'+ppl+'</script>\n<script>'+veh+'</script>\n'+''.join('<script>'+v+'</script>\n' for v in [bk,trs,hd,rs,pvt,wkr,*vo.values()])+s2[i:])
css='\n'.join(m.strip('\n') for m in re.findall(r'<style>(.*?)</style>',s2,re.S))
js=s2[i+8:s2.index('</script>',i)].strip('\n')
h=s2[:i]+'<script src="three.min.js"></script>\n<script src="sounds.js"></script>\n<script src="car-model.js"></script>\n<script src="player-cars.js"></script>\n<script src="textures.js"></script>\n<script src="trees.js"></script>\n<script src="people.js"></script>\n<script src="vehicles.js"></script>\n<script src="bike-model.js"></script>\n<script src="pveh-tex.js"></script>\n<script src="walkers.js"></script>\n<script src="real-sounds.js"></script>\n<script src="voices-in.js"></script>\n<script src="voices-us.js"></script>\n<script src="voices-uk.js"></script>\n<script src="voices-bn.js"></script>\n<script src="game.js"></script>\n'+s2[s2.index('</script>',i)+9:].lstrip('\n')
h=re.sub(r'<style>.*?</style>\n?','',h,flags=re.S).replace('</head>','<link rel="stylesheet" href="style.css">\n</head>')
for n,c in [('index.html',h),('style.css',css),('game.js',js),('three.min.js',lib),('sounds.js',snd),('car-model.js',car),('player-cars.js',pc),('textures.js',tx),('trees.js',trs),('people.js',ppl),('vehicles.js',veh),('bike-model.js',bk),('real-sounds.js',rs),('pveh-tex.js',pvt),('walkers.js',wkr),('people-hd.js',hd)]+[(f'voices-{c}.js',v) for c,v in vo.items()]: open(f'{out}/source/{n}','w').write(c)
open(out+'/CREDITS.txt','w').write(open('credits.txt').read())
shutil.copy('node_modules/three/LICENSE',out+'/source/three-LICENSE.txt')
shutil.copy('manifest.json',out+'/source/manifest.json');shutil.copy('icon-512.png',out+'/source/icon-512.png')
open(out+'/README.txt','w').write('''MARINE CIRCUIT

PLAY
  index.html          The whole game in one file. Works offline.
                      Computer: double-click it.
                      Phone: unzip, then open index.html with Chrome.

EDIT
  source/index.html   The page: menus, buttons and screens
  source/style.css    Colours, sizes and layout
  source/game.js      All game code (cars, tracks, traffic, damage, sound)
  source/sounds.js    Recorded horns, sirens and engines (see CREDITS.txt)
  source/car-model.js Aurora One, the detailed car (see CREDITS.txt)
  source/textures.js  Road and grass surfaces
  source/people.js    The police officer and the driver (see CREDITS.txt)
  source/bike-model.js The motorcycle and its rider (see CREDITS.txt)
  source/vehicles.js The traffic and police vehicles (see CREDITS.txt)
  source/walkers.js  Walking street people (see CREDITS.txt)
  source/pveh-tex.js Sharper textures for the auto, bus, truck and everyday cars
  source/player-cars.js The other player cars (see CREDITS.txt)
  source/trees.js      Leaf, bark and crowd pictures (see CREDITS.txt)
  source/real-sounds.js Engine loops and effects (see CREDITS.txt)\n  source/voices-*.js    Spoken lines: Hindi, Bengali, American and British English
  source/three.min.js The 3D library (three.js, MIT licence, see three-LICENSE.txt)
  Open source/index.html to run this version.

WHERE THINGS ARE IN game.js (search for these words)
  KIT        the cars: shape, power, grip, nitro
  FX         HDR picture, bloom, colours, photo mode
  GAR        the showroom garage
  gov        keeps the frame rate steady
  DMG        damage, broken parts and the damage report
  HW         highway mode: traffic, cockpit, locations
  POLICE     look for COPS, police and cop: the chase
  AR         stunt arena: ramps, cones, containers
  SFX        horns, traffic engines and the siren
  drive      circuit driving physics
  PR, UPN    upgrade prices and names

TILT STEERING
  Phones only give a page the motion sensor over https. To use tilt from
  these files, upload index.html to an https web host such as GitHub Pages
  or Netlify, and open that address on the phone.

KEYBOARD
  Arrows or WASD drive, Shift nitro, Space drift, X wheelie,
  H horn, L headlights, C camera, R reset, Esc pause
''')
z=zipfile.ZipFile('Marine-Circuit.zip','w',zipfile.ZIP_DEFLATED)
for r,_,f in os.walk(out):
  for n in sorted(f): z.write(os.path.join(r,n))
z.close();print([(i.filename,i.file_size) for i in zipfile.ZipFile('Marine-Circuit.zip').infolist()],os.path.getsize('Marine-Circuit.zip'))
