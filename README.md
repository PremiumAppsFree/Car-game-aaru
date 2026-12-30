# Aaru Cargame

A 3D car racing and police chase game that runs in the browser (phone and PC). Built with Three.js.

**Play:** https://premiumappsfree.github.io/car-game-aaru/ (after GitHub Pages is turned on)

Version: 5.1

5.1: the whole Earth as one open map (241 countries and territories, 1708 real cities, roads and rivers from Natural Earth), a world map with details and travel, border gates, schools, traffic; forest with ruts, torn grass and trees that can be knocked over; real fish; the car's video always stays behind the hands. An Android app project is in `android/`, built by GitHub Actions.

3.6: opens with about 1 MB instead of 25 MB and fetches cars and maps when they are needed; far fewer triangles per frame; settings that follow the phone; leaves in the wind; rolling, blurring wheels; speed breakers and jumps; weaving police; video and YouTube on the car screen; lit clouds.

New in 2.6: a motorcycle with rider (Falak R4) and three new maps (Egypt, Japan, France).

2.5: HUD editor moves, resizes and fades every control on its own; optional manual gearbox with gear buttons.

2.4: traffic lights change colour as you approach; fewer plants when graphics are set to Fast.

2.3: traffic uses the same detailed vehicles you drive; crops and rough grass in the fields; shop fronts and varied heights in the city.

2.2: the decorated truck has a new body built for the game.

2.1: lights under the four corners (with RGB), car stereo (your own songs and three tunes made for the game), birds, livelier water, fuller trees and palms, ribbed cactus.

2.0: Workshop with parts bought one by one, wheel designs, separate part colours, spoilers, neon and your name on the car (in-game coins only).

1.9: properly built wheels, better bodies for the SUV, sedan, hatchback and electric car, rebuilt HUD editor.

## Features
- Circuit race, highway, police chase, night, rain, cockpit view, garage with 17 vehicles
- Touch steering wheel, tilt steering, nitro, crash damage report
- Police chase: tyre shooting, escape, more units, roadblock, arrest cutscene
- Police and voices for India (Hindi), USA, UK, UAE; male and female officers and drivers
- Recorded engine loops, crash, door and gunshot sounds
- Player profile on the home screen: name, male/female, country (India, Bangladesh, USA, UK, UAE), language (English, Hindi, Bengali)
- Edge-to-edge full screen, and a HUD editor to move, resize and fade every button
- Five country maps: Mumbai, Dhaka, Dubai, London, New York, with their own streets, signs and traffic; monsoon rain with road reflections, sunset sky
- Ten player cars with their own steering wheel, gears, redline, number plate and stickers
- Maps tab with a picture of all 12 places: Coast, Village, City, Desert, Snow, Mumbai, Dhaka, Dubai, London, New York, Circuit, Arena
- People who walk along the footpaths in all five cities, from recorded human walks
- Drivable everyday and heavy vehicles: auto rickshaw, bus, decorated truck, SUV, sedan, hatchback and electric car, with their own speeds, gears and cockpits
- Highway drifting and U-turns, wheels that spin on every vehicle, crash damage to traffic and police cars
- Photo-based trees, crowd and sharper buildings
- Graphics quality Low / High / Ultra: bloom, colour grade, depth of field, water waves and reflections, wet roads
- Rebuilt snow, lake village and coast houses, conifers, mountains, tyre and engine smoke

## Nothing is loaded from other websites
Everything the game needs is in this repository: three.js, models, textures, sounds, voices and the font.
Full copies of all original sources (3D models, Rocketbox characters and motion capture, sound libraries,
voice models, npm packages) are kept on the [`originals`](../../tree/originals) branch.

## Run locally
Open `index.html` in a browser, or serve the folder with any static web server.

## Files
| File | What it is |
|---|---|
| index.html, style.css, game.js | The game |
| three.min.js | Three.js r160 (MIT, see three-LICENSE.txt) |
| car-model.js, vehicles.js, textures.js | 3D models and textures |
| people.js | Characters and motion capture (Microsoft Rocketbox, MIT) |
| sounds.js, real-sounds.js, voices-*.js | Sounds and spoken lines |
| player-cars.js | Nine player cars (CC BY 4.0, see CREDITS.txt) |
| trees.js, people-hd.js | Leaf, bark and crowd pictures; sharper character textures |
| voices-bn.js | Bengali spoken lines |
| fonts-Saira-OFL.txt | Licence of the Saira font (embedded in index.html) |
| CREDITS.txt | Licences and credits for all assets |
| dev/ | Build scripts (`python3 up13.py` builds the page, `python3 pack.py` makes the ZIP), source modules, tests and asset tools |
