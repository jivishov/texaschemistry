# Step 01 (deck 8.5): progress

phase: P3 done (suite, nowrap, handoff, report), committed as "[implementer] 01: deck 8.5 built, light suite 16 of 17"
deck: unit8/slides-8-5.html md5 f0db8d2517bb67c5355f49a521d01c97, 324,211 bytes (P2 was a663e3df263baedc34f2b474bfbc1bcf)
P3 change to the parts: sims.html soapIon, the head's "−" moved from 54 px out and 36 px up to 47 px out and 44 px up, so that
  slide 18's "soap pair 3" zoom crop no longer stops above the neighbours' marks (it showed two Na⁺ and half heads, no tails).
last passing checks, all on the final deck:
- full light suite, matrix off (scratchpad full2): 16 of 17; xcheck fails only for the repo blueprint's missing 8.5 lines
- xcheck on a scratch blueprint (scratchpad bp/, bp2/, xc85.py): C.9(C) "17, 19" (plan) 112 of 113; "17, 18" 113 of 113; dry runs find every item
- bench: scratch-check.js PASS 287; bench suite walk, layout, contact 3 of 3
- chem.js light and dark: 359 each; build.py --all: 26 of 26 reference decks byte-identical, plus 8.5
- nowrap scan by hand at the 2.2 zoom (scratchpad nowrap.js, nw4/): 845 states, 0 flags; see nowrap.txt
P1 (6bb20991) and P2 (da39e151) are pushed.
step 01 is complete once the P3 commit is pushed; if resuming, check `git log origin/claude/workshop-unit8-8-5 -1` and push if needed.
how the sims are made: sims.html is edited directly (impl85/part85.js and impl85/assemble.py in the scratchpad are stale).
gen_slides.py writes slides.html and budget.json.
scratch build: `python3 build.py 8 5 --out /tmp/claude-0/s/848849661017/scratchpad/impl85/deck/slides-8-5.html`;
bench: `python3 build.py 8 5 --scratch --out /tmp/claude-0/s/848849661017/scratchpad/impl85/bench/scratch-8-5.html`, then
`DECK=<that file> OUT=<folder> node parts/lessons/8-5/scratch-check.js`.
the report: workshop/reports/01-deck-8-5.md; the handoff: tools/slides-kit/docs/handoff-8-5.md.
scratch folder: /tmp/claude-0/s/848849661017/scratchpad/impl85/
