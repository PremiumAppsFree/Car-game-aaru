cd /home/claude/race; cp parts/*.js .; rm -rf dist; mkdir dist
cp index.html CREDITS.dist manifest.json icon-512.png dist/ 2>/dev/null; cp parts/*.js dist/; cp credits.txt dist/CREDITS.txt; rm -f dist/CREDITS.dist
for f in sounds textures trees people photo-tex jungle-kit fish-kit world-kit trees2 real-sounds bike-model bike2-model riders hand-m hand-f walkers peds hd-cop hd-copf hd-man hd-woman voices-in voices-bn voices-uk voices-us; do cp $f.js dist/; done; cp node_modules/three/build/three.min.js dist/
cp earth.js earth-hi.js /home/claude/lm/out/lm-*.js dist/; cp /home/claude/lm/out/lm-*.js earth.js earth-hi.js . 2>/dev/null
python3 mksw.py
