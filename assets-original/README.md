# Original asset files

Copies of the original files the game was built from, kept here so the project never depends on another website.
The game itself does not load these files: it uses the converted versions in the main folder
(car-model.js, vehicles.js, people.js, sounds.js, real-sounds.js). Licences and authors are in ../CREDITS.txt.

| Folder | What | Source | Licence |
|---|---|---|---|
| cars/car-concept.glb | Aurora One body ("Car Concept" by Eric Chadwick, Darmstadt Graphics Group) | KhronosGroup glTF-Sample-Assets | CC BY 4.0 |
| vehicles/*.json | Traffic and police vehicles, converted meshes | mint.gg free 3D car models | CC0 |
| people/avatars | Police_Male_01, Business_Female_01, Male_Adult_17, Female_Adult_03 (FBX + colour textures as PNG) | Microsoft Rocketbox | MIT |
| people/animations | Motion capture clips used in the arrest scene | Microsoft Rocketbox | MIT |
| sounds/engine-and-crash | Engine loops, gear shift, crash hits and scrape | Stunt Rally 3 (CryHam, Halleck, sagetyrtle) | CC BY 4.0 / CC0 |
| sounds/effects | Gunshots, footsteps, metal and impact sounds | game-sound-effects package (OpenGameArt, Kenney) | CC0 |
| fonts | Saira font | Omnibus-Type / Fontsource | SIL Open Font License |

| voice-models | Kokoro-82M and the Coqui Bengali VITS model that made the spoken lines (split into parts, see its README) | hexgrad / mobassir94 | Apache 2.0 |

The scripts that use these files are in ../dev/tools.
