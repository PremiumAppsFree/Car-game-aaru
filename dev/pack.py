import re,os,shutil,zipfile,glob
# the whole game in one offline file, and the same game as separate small files (used on the web)
s=open('index.html').read();out='Aaru-Cargame';shutil.rmtree(out,ignore_errors=True);os.makedirs(out+'/source')
s2=re.sub(r'<claude-share.*?</claude-share>','',s)
data=sorted(f for f in glob.glob('dist/*.js') if not f.endswith('sw.js'));i=s2.rindex('<script>')
rd=lambda f:open(f).read().replace('</script','<\\/script')
one=s2.replace('<link rel="preload" href="three.min.js" as="script">','')
i1=one.rindex('<script>')
open(out+'/index.html','w').write(one[:i1]+'<script>window.INLINE=1;window.LMP=\'source/\'</script>\n'+''.join('<script>'+rd(f)+'</script>\n' for f in ['dist/three.min.js']+[f for f in data if 'three.min' not in f and '/lm-' not in f and 'earth-hi' not in f])+one[i1:])
css='\n'.join(m.strip('\n') for m in re.findall(r'<style>(.*?)</style>',s2,re.S))
js=s2[i+8:s2.index('</script>',i)].strip('\n')
h=s2[:i]+'<script src="game.js"></script>'+s2[s2.index('</script>',i)+9:]
h=re.sub(r'<style>.*?</style>\n?','',h,flags=re.S).replace('</head>','<link rel="stylesheet" href="style.css">\n<link rel="preload" href="game.js" as="script">\n</head>')
for n,c in [('index.html',h),('style.css',css),('game.js',js)]: open(out+'/source/'+n,'w').write(c)
for f in data: shutil.copy(f,out+'/source/')
open(out+'/CREDITS.txt','w').write(open('credits.txt').read())
shutil.copy('node_modules/three/LICENSE',out+'/source/three-LICENSE.txt')
shutil.copy('manifest.json',out+'/source/manifest.json');shutil.copy('icon-512.png',out+'/source/icon-512.png')
open(out+'/README.txt','w').write('''AARU CARGAME

PLAY
  index.html          The whole game. Works offline. Keep the folder
                      "source" next to it: famous buildings are read from there.
                      Computer: double-click it.
                      Phone: unzip, then open index.html with Chrome.

EDIT
  source/index.html   The page: menus, buttons and screens
  source/style.css    Colours, sizes and layout
  source/game.js      All game code (cars, tracks, traffic, damage, sound)
  source/pc-*.js      Player cars, one file each (-hi is the detailed one)
  source/s-*.js       Supercars, one file each
  source/c-lo.js c-hi.js   Aurora One, light and detailed
  source/v-*.js       Bus, truck, auto rickshaw and police vehicles
  source/bike*.js riders.js   Motorcycles and riders
  source/people*.js peds.js walkers.js   Police, driver and people on the street
  source/textures.js trees*.js photo-tex.js   Road, grass, leaves, walls
  source/earth*.js world-kit.js   The round Earth and every town on it
  source/lm-*.js      Famous buildings, one file each
  source/sounds.js real-sounds.js voices-*.js  Horns, engines and spoken lines
  All of them are listed with their authors in CREDITS.txt. The game fetches each file only when it needs it.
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
os.system('python3 mksw.py '+out+'/source')
z=zipfile.ZipFile('Aaru-Cargame.zip','w',zipfile.ZIP_DEFLATED)
for r,_,f in os.walk(out):
  for n in sorted(f): z.write(os.path.join(r,n))
z.close();print([(i.filename,i.file_size) for i in zipfile.ZipFile('Aaru-Cargame.zip').infolist()],os.path.getsize('Aaru-Cargame.zip'))
