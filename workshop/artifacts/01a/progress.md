# Step 01a (deck 8.5, fix): progress

phase: done. Checkpoint bbff02e7 (item 1) pushed; final commit "[implementer] 01a: slide 18 soap sketch, 8.5.4 slides; light suite 16 of 17".
deck: unit8/slides-8-5.html md5 36c7a41d3ee5c90f4285debb7e0d9b4b, 326,919 bytes.
scratch folder: /tmp/claude-0/s/848849661017/scratchpad/impl85/ (scripts copied to scripts/ here).
commands:
- scratch deck: python3 build.py 8 5 --out <scratch>/deck/slides-8-5.html; bench: python3 build.py 8 5 --scratch --out <scratch>/bench/scratch-8-5.html,
  then DECK=<bench> OUT=<dir> node parts/lessons/8-5/scratch-check.js (317 checks).
- deck-wide crop check: DECK=<deck> OUT=<dir> node scripts/declcheck.js light [W H].
- shots at 1920 x 1080 with every zoom unit: DECK=<deck> OUT=<dir> node scripts/s18shots.js light <tag> 18.5 ...
- xcheck on the scratch blueprint: python3 scripts/bp85b.py; MENTIONS85=scripts/mentions-01a.json python3 scripts/xc85b.py dry|run <dir with walk-light.json, absolute>.
open: the registry's 8.5 mentions need "s18:15": "Who takes part?" (report open question 1).
