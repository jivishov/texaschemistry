#!/bin/bash
set -x
cd /home/user/texaschemistry/tools/slides-kit
python3 build.py 5 2 --scratch --out /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/scratch-5-2.html > /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/build-scratch.txt 2>&1
md5sum parts/lessons/5-2/scratch.html parts/lessons/5-2/slides.html >> /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/build-scratch.txt
mkdir -p /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/sc
DECK=/tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/scratch-5-2.html OUT=/tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/sc node parts/lessons/5-2/scratch-check.js > /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/scratch-check.log 2>&1
echo "scratch-check exit $?" >> /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/scratch-check.log
python3 suite.py 5 2 --deck /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/scratch-5-2.html --only walk,fonts,layout --theme dark --out /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/suite > /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/suite-bench.log 2>&1
echo "suite exit $?" >> /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/bench/suite-bench.log
echo BENCH DONE
