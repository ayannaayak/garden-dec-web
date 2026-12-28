#!/bin/bash
# Films and pictures for the site, from rendered layers. bash renders/photo/assemble.sh LAYERS STILLS PYTHON_WITH_BPY PHOTOS   (run from the site folder)
# Finished masters are kept: delete one to make it again.
set -e; L=$1 T=$2 B=$3 R=renders/photo; mkdir -p static/video "$T/master"
[ -f "$T/master/patio-decorates-itself.mp4" ] || ( cd $R && python3 film.py "$L" "$T/master/patio-decorates-itself.mp4" ) & a=$!
[ -f "$T/master/patio-breeze.mp4" ] || ( cd $R && python3 breeze.py "$L" "$T/master/patio-breeze.mp4" ) & b=$!
( cd $R && "$B" evening.py "$L" "$T/master/evening-lights.mp4" && "$B" evening.py "$L" "$T/evening" 299 ) & c=$!
wait $a; wait $b; wait $c
( cd $R && python3 - "$L" "$T" <<'P'
import sys; L, T = sys.argv[1:3]; sys.argv = ['film', L, '']
import film, numpy as np; from PIL import Image
Image.fromarray(np.clip(film.state[-1]*255+.5, 0, 255).astype('u1')).save(f'{T}/hero.png')
P
); cp "$L/s0.png" "$T/bare.png"; mv "$T/evening299.png" "$T/courtyard.png"
# smaller copies for the page; the masters stay full quality
x() { ffmpeg -y -loglevel error -i "$T/master/$1.mp4" -vf "scale=$2:-2:flags=lanczos" -c:v libx264 -profile:v high -preset slow -crf $3 -pix_fmt yuv420p -movflags +faststart -an "static/video/$1.mp4"; }
x patio-decorates-itself 2560 24 & x patio-breeze 2560 25 & x evening-lights 1600 23 & wait
# the slow walk: WALK holds the output of walk.py
if [ -n "$WALK" ]; then [ -f "$T/master/garden-walk.mp4" ] || python3 $R/walk_film.py "$WALK" "$T/master/garden-walk.mp4"; bash $R/walk_web.sh "$T/master/garden-walk.mp4" static/video; fi
python3 images.py "$T" "$4"; ls -la static/video "$T/master"
