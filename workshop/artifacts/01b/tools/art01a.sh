#!/bin/bash
# 01a artifacts: deck suite outputs (JSON, logs, txt, pdf; no PNG), contact sheets of slides 9-11, 17-19, 22-24 and the named full frames as JPEG,
# the bench and scratch-check outputs, the beaker box, the readability table
set -e
S=/tmp/claude-0/s/109628809460/scratchpad/impl01; K=$S/kit-out-62a/6-2; B=$S/kit-out-bench01a/6-2; A=/home/user/texaschemistry/workshop/artifacts/01a
mkdir -p $A/deck/logs $A/bench/logs $A/frames $A/sheets $A/scratch-check
for f in $K/*.json $K/*.txt $K/*.pdf; do [ -e "$f" ] && cp "$f" $A/deck/; done
cp $K/logs/*.log $A/deck/logs/; cp $S/suite62a.txt $A/deck/suite-62a.txt
for f in $B/*.json $B/*.txt; do [ -e "$f" ] && cp "$f" $A/bench/; done
cp $B/logs/*.log $A/bench/logs/ 2>/dev/null || true
cp $S/kit-out-bench01a/suite-bench.txt $A/bench/suite-bench.txt; cp $S/kit-out-bench01a/extras.txt $A/bench/extras-direct.txt; cp $B/extras/extras.json $A/bench/extras-direct.json
cp $S/sc01a/scratch-check.txt $A/scratch-check/scratch-check-01a.txt; cp $S/sc01a/*.json $A/scratch-check/ 2>/dev/null || true
cp $S/sc01a-neg/scratch-check-step01.txt $A/scratch-check/negative-test-step01-build.txt
# full frames (deck suite shots, light theme) as JPEG
for sf in s10f6 s10f7 s11f7 s11f8 s17f3 s18f0 s18f1 s18f6 s18f7; do p=$(ls $K/shots-light/*-$sf.png); python3 -c "
from PIL import Image;import sys;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],quality=85,optimize=True)" $p $A/frames/$sf.jpg; done
# contact sheets per slide group, every frame
for grp in "9 10 11" "17 18 19" "22 23 24"; do fs=""; for s in $grp; do fs="$fs $(ls $K/shots-light/*-s${s}f*.png)"; done
  n=$(echo $grp | tr ' ' '-'); python3 $S/tools/sheet.py $S/sheet-$n.png 4 2400 $fs >/dev/null; python3 $S/tools/tojpg.py $S/sheet-$n.png $A/sheets/contact-s$n; rm $S/sheet-$n.png; done
ls -laR $A | grep -v "^total" | head -120
