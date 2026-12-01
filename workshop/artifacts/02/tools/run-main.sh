#!/bin/bash
cd /home/user/texaschemistry
date > /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/main-times.txt
python3 tools/slides-kit/suite.py 5 1 --only walk,xcheck --theme light --out /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/x51 > /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/x51.log 2>&1; echo "x51 exit $?" >> /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/x51.log
date >> /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/main-times.txt
python3 tools/slides-kit/suite.py 5 2 --theme both --matrix --out /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/final > /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/final-suite.log 2>&1; echo "final exit $?" >> /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/final-suite.log
date >> /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/main-times.txt
python3 tools/slides-kit/suite.py 5 2 --only fonts --theme dark --out /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/fontsdark > /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/fontsdark.log 2>&1; echo "fontsdark exit $?" >> /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/fontsdark.log
date >> /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/main-times.txt
echo MAIN DONE >> /tmp/claude-0/-home-user-texaschemistry/567ce909-b42a-5bb6-a73e-744069d39bc4/scratchpad/02/main-times.txt
