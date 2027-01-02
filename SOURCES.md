# Every outside source and link used by Aaru Cargame

Licences and authors are in CREDITS.txt on the main branch. Each work stays under its own licence; keeping a copy here does not change who owns it.

- http://www.freesound.org/people/ReadeOnly/sounds/186935/
- http://www.freesound.org/people/ReadeOnly/sounds/186940/
- http://www.freesound.org/people/ReadeOnly/sounds/186962/
- http://www.freesound.org/people/fastson/sounds/243783/
- http://www.freesound.org/people/genel/sounds/178402/
- http://www.freesound.org/people/guitarguy1985/sounds/54086/
- http://www.freesound.org/people/guitarguy1985/sounds/70936/
- http://www.freesound.org/people/guitarguy1985/sounds/70939/
- http://www.freesound.org/people/krissyeliot/sounds/125520/
- http://www.freesound.org/people/lmbubec/sounds/119455/
- http://www.freesound.org/people/toiletrolltube/sounds/175855/
- http://www.freesound.org/people/toiletrolltube/sounds/179863/
- http://www.freesound.org/people/toiletrolltube/sounds/179865/
- http://www.freesound.org/people/toiletrolltube/sounds/179868/
- https://creativecommons.org/licenses/by/4.0/
- https://github.com/JackHanUTSA/lamina
- https://github.com/KhronosGroup/glTF-Sample-Assets
- https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept
- https://github.com/dgreenheck/ez-tree
- https://github.com/microsoft/Microsoft-Rocketbox
- https://github.com/stuntrally/stuntrally3
- https://github.com/timo-hoen-ias/sls-racing
- https://huggingface.co/hexgrad/Kokoro-82M
- https://mint.gg/free-realistic-3d-car-models
- https://polyhaven.com
- https://sketchfab.com/3d-models/fictional-supercar-v12-goblin-0a20e49ad5774d778567cb5c3f345786
- https://sketchfab.com/3d-models/generic-passenger-car-pack-20f9af9b8a404d5cb022ac6fe87f21f5
- https://sketchfab.com/3d-models/generic-sedan-car-58c33766470d46e7b2aed542650494e5
- https://sketchfab.com/3d-models/generic-sport-coupe-car-820a13c4831c41959ce75e6c2014e882
- https://upscalerjs.com
- https://vinish.dev/free-3d-models/
- https://www.naturalearthdata.com

Not copied: original mint.gg vehicle files (site cannot be reached from the build machine; converted meshes are in vehicles/).

## World map, globe and famous places (6.0)
- Globe pictures: NASA Blue Marble, night lights, clouds (public domain), via franky-adl/threejs-earth (MIT) and three-globe (MIT). Built by `dev/mkearth.py` into `earth.js` and `earth-hi.js`.
- Borders and states: Natural Earth (public domain), including the India point of view file. Built by `dev/mkearth.py` and `dev/mkworld.py`.
- Famous places: list in `dev/places.json`, one line about each in `dev/lmn.py`. The buildings are made by code in `dev/landmarks/` and stored as `lm-*.js`.
- Streets of the Indian regions: `dev/rgX.js`. Shop names are invented.
