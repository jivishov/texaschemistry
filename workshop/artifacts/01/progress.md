# Step 01 (deck 8.5): progress

phase: P1 done (bench), P2 next (deck)
last passing check: P1, the bench (2026-12-25)
- scratch-check.js: PASS, 287 checks (p1-scratch-check.log); facts.js PASS (p1-facts.log); views/check-views.py PASS (p1-check-views.log)
- bench suite `suite.py 8 5 --deck <scratch> --only walk,layout,contact --theme light`: 3 of 3 (p1-bench-suite.log, bench-contact-light.jpg)
- full-size stills of every apparatus stage looked at in both themes; light stills here (still-light-*.jpg)
- P1.0: the 26 registered decks rebuilt with --out into the scratchpad: 26 of 26 byte-identical to workshop/artifacts/00/md5-setup.txt
next step: P2. Write parts/lessons/8-5/gen_slides.py from plan section 5 (26 slides), then slides.html, budget.json, chem.js,
zoomchecks.js; NUM in facts.js; the registry's 8.5 entry (keys_cfg, extras_cfg, mentions are placeholders now; "built": false) to its
real values and "built": true; `python3 build.py 8 5`; commit "[implementer] 01 checkpoint P2: deck built".
how the sims are made: sims.html is assembled by the scratchpad's impl85/assemble.py from impl85/part85.js (the 8.5 code) and 8.3's
helpers. If the scratchpad is gone, edit sims.html directly: the 8.5 code is the part after the copied 8.3 helpers.
scratch build: `python3 build.py 8 5 --scratch --out /tmp/claude-0/s/848849661017/scratchpad/impl85/bench/scratch-8-5.html`, then
`DECK=<that file> OUT=<folder> node parts/lessons/8-5/scratch-check.js`.
open doubts (for the report):
- the plan says "30 stages"; its section 4 lists 3+2+3+6+3+1+5+5 = 28. Built 28; the P1 commit says 28.
- the registry entry is committed with P1 (with "built": false) so the bench can be rebuilt from the checkpoint.
- the mix pour and mix none are crossfades (straight paths between beakers cross each other); the solid's movers placed by a search.
- the road runs down, not across, in slide 19's 808 px column.
- the soap tail is shortened (12 zigzag segments, not 17 bonds); Na+ beside each head.
- views/shells.py copied from 8.1 as the brief asks, though the lattice uses views/lattice.py only.
scratch folder: /tmp/claude-0/s/848849661017/scratchpad/impl85/
