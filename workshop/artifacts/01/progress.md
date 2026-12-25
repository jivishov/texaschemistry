# Step 01 progress (implementer, brief 01, deck 8.4)

Phase: P1 done (checkpoint P1 committed); P2 next (the deck)
Last passing check: P1.2, the bench. `build.py 8 4 --scratch --out <scratch>/scratch84.html` (md5 c0e59e66be5af3da467d764e0cbc14f7);
`scratch-check.js` PASS 696 checks (`scratch-check-p1.txt`); bench suite `suite.py 8 4 --deck <bench> --only walk,layout,contact
--theme light` 3 of 3 (`bench-suite-p1.txt`, `bench-suite-p1.json`, `bench-overlap-p1.txt`); bench sheets `bench/bench-01.jpg` to
`bench-21.jpg` (two stages each, at the slide's size) and `bench/contact-light-1.jpg`. P1.0: the 24 registered decks rebuild
byte-identical (`refcheck-p1.txt`).
Files so far: `tools/slides-kit/parts/lessons/8-4/` sims.html, css.css (P1 version: 8.3's rules with the 8.4 tokens; slide rules
still 8.3's, to be adapted in P2), facts.js (NUM empty until P2), gen_scratch.py, scratch.html, scratch-check.js; the registry's 8.4
entry appended with `"built": false` (flip to true in P2).
Next step: P2. gen_slides.py from plan section 5 (base: 8.3's gen_slides.py, read with `git show origin/claude/workshop-unit8-8-3:`),
css.css slide rules, budget.json, chem.js (facts.js NUM), zoomchecks.js, contrast.txt; registry built true; `build.py 8 4`.
Rooms the bench gives (the deck must give the same): towel hook; tea launch; surface, pieces, fair b11; cube b10 (slides 11, 12),
the summary column (13); trace b12 (15, 16), the example's left column with two model-caption lines (19).
Open doubts: plan section 9 lists "README lines", but the brief forbids touching the README: none written (open question for the
report). The jar traces use one lump (n = 1), as the lesson sheet's tEnds do (the page's jar widget uses 1,000 grains). On slide 19
the jar icon and the reference labels stand in the column right of the chart (the example's column is 803 px wide), not at its left.
The cube's pieces move apart 0.5 cm sideways and 0.9 cm up, so in the isometric view no piece hides another.
