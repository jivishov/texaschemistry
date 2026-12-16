#!/bin/bash
# Renders every image the lesson 7.5 mock uses. Run from this folder: ./render_all.sh
# Needs: python -m pip install bpy pillow numpy   (Blender as a Python module; CPU rendering is enough)
set -e
PY=${PY:-python3}; OUT=../img; TMP=$(mktemp -d); mkdir -p "$OUT"
b(){ $PY bscene.py "$1" "$2" "$TMP/$3.exr" "$4" "$5" "$6" $7 >/dev/null; $PY tone.py "$TMP/$3.exr" "$OUT/$3.webp" 0.85 76 >/dev/null; echo "$3"; }
c(){ $PY cscene.py "$1" "$TMP/$1.exr" "$2" "$3" 128 >/dev/null; $PY tone.py "$TMP/$1.exr" "$OUT/c_$1.webp" 0.9 "${4:-76}" >/dev/null; echo "c_$1"; }
# balloon model: one frame per height at its true size (b*), and at launch size for the locked model (l*)
for k in "0 1.5" "5 1.777" "10 2.154" "15 2.769" "20 3.596" "25 4.69" "30 6.078" "35 7.876"; do set -- $k; b "$1" "$2" "b$1" 1520 760 80; done
for k in 5 10 15 20 25 30 35; do b "$k" 1.5 "l$k" 1520 760 80; done
b 0 1.5 hero 1680 720 128 hero
# case file: boat deck and underwater stills
c hero 1440 800 78
for s in cf1 cf2 cf3 cf4 cf5 cf6; do c "$s" 720 480; done
rm -rf "$TMP"
