#!/bin/bash
# 01b artifacts: deck suite outputs (JSON, txt, logs; no PNG), bench outputs, scratch-check (new build + the run on the 01a build),
# thermite badge table and moved-particle list, s18 f0-f5 full frames as JPEG, a contact sheet of slide 18 (JPEG <= 800 KB)
set -e
S=/tmp/claude-0/s/109628809460/scratchpad/impl01; K=$S/kit-out-62b/6-2; B=$S/kit-out-bench01b/6-2; A=/home/user/texaschemistry/workshop/artifacts/01b
mkdir -p $A/deck/logs $A/bench/logs $A/frames $A/sheets $A/scratch-check $A/thermite
for f in $K/*.json $K/*.txt; do [ -e "$f" ] && cp "$f" $A/deck/; done
cp $K/logs/*.log $A/deck/logs/; cp $S/suite62b.txt $A/deck/suite-62b.txt
for f in $B/*.json $B/*.txt; do [ -e "$f" ] && cp "$f" $A/bench/; done
cp $B/logs/*.log $A/bench/logs/ 2>/dev/null || true
cp $S/kit-out-bench01b/suite-bench.txt $A/bench/suite-bench.txt
cp $S/sc01b/scratch-check.txt $A/scratch-check/scratch-check-01b.txt; cp $S/sc01b/scratch-check-62.json $A/scratch-check/scratch-check-01b.json
cp $S/sc01b-neg/scratch-check-on-01a.txt $A/scratch-check/negative-run-on-01a-build.txt; cp $S/sc01b-neg/scratch-check-62.json $A/scratch-check/negative-run-on-01a-build.json
cp $S/tp01a/thermprobe.txt $A/thermite/thermprobe-01a-build.txt; cp $S/tp01a/thermprobe.json $A/thermite/thermprobe-01a-build.json
cp $S/tpb/thermprobe.txt $A/thermite/thermprobe-01b-build.txt; cp $S/tpb/thermprobe.json $A/thermite/thermprobe-01b-build.json
for f in 0 1 2 3 4 5; do p=$(ls $K/shots-light/*-s18f$f.png); python3 -c "
from PIL import Image;import sys;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],quality=85,optimize=True)" $p $A/frames/s18f$f.jpg; done
fs=$(ls $K/shots-light/*-s18f*.png | sort -V); python3 $S/tools/sheet.py $S/sheet-s18.png 4 2400 $fs >/dev/null; python3 $S/tools/tojpg.py $S/sheet-s18.png $A/sheets/contact-s18; rm $S/sheet-s18.png
find $A -name '*.png' | wc -l; ls -la $A/frames $A/sheets
