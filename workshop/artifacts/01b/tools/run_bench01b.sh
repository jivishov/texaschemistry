#!/bin/bash
# 01b bench: scratch-check on the new scratch, then the bench suite (6 audits)
S=/tmp/claude-0/s/109628809460/scratchpad/impl01; K=/home/user/texaschemistry/tools/slides-kit; export NODE_PATH=/opt/node22/lib/node_modules
cd /home/user/texaschemistry
echo "start $(date -u +%H:%M:%S) deck $(md5sum $S/scratch62b.html)"
mkdir -p $S/sc01b $S/kit-out-bench01b
DECK=$S/scratch62b.html OUT=$S/sc01b timeout 1200 node $K/parts/lessons/6-2/scratch-check.js > $S/sc01b/scratch-check.txt 2>&1; echo "scratch-check rc $? $(tail -1 $S/sc01b/scratch-check.txt) $(date -u +%H:%M:%S)"
timeout 2400 python3 $K/suite.py 6 2 --deck $S/scratch62b.html --only walk,back,fonts,render3d,layout,zoom --theme light --out $S/kit-out-bench01b > $S/kit-out-bench01b/suite-bench.txt 2>&1; echo "bench suite rc $?"; tail -9 $S/kit-out-bench01b/suite-bench.txt
echo "end $(date -u +%H:%M:%S)"
