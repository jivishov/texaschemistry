# Step 01 progress (implementer, brief 01, deck 8.4)

Phase: P2 in progress (hourly checkpoint: parts written, deck built to scratch only; `unit8/slides-8-4.html` not yet built)
Last passing check: P1.2, the bench (scratch-check PASS 696, `scratch-check-p1.txt`). In P2, a scratch build of the deck
(`build.py 8 4 --out <scratch>/deck84.html`) ran walk, layout, readability and timing: timing PASS (period 1 44.25 min, period 2
46.75 min); the first walk failed on emptiness (slides 5, 11, 15), one overflow (slide 23) and readability (slides 6, 9 rule cards,
slide 25's 40 words). Fixed since in the parts (not yet re-run with the suite): the legend takes no room until its frame; the cube's
whole and cut-line stages spread their numbers over the room it explodes into; the tea glasses stand wider apart; slide 23's write card
is tighter; the rule cards and slide 25's targets are shortened (cuts listed below).
Files so far: `tools/slides-kit/parts/lessons/8-4/` sims.html, css.css (8.4 slide rules), facts.js (NUM still empty), gen_scratch.py
(cube order now ends sum, sum/blank, as the deck), scratch.html, scratch-check.js, gen_slides.py (26 slides, 190 frames), slides.html,
budget.json; the registry's 8.4 entry still `"built": false`.
Next step: rerun the bench (gen_scratch order and the cube layout changed) and scratch-check; rerun walk and layout on the deck;
then chem.js (facts.js NUM lines), zoomchecks.js, contrast.txt; registry `--replace` (built true, checks 11, keys_cfg card s19-i,
extras_cfg block s06-check, mentions from `MENTIONS=<scratch>/mentions84.json python3 gen_slides.py`); `build.py 8 4`; commit P2.
Cuts so far (wording shorter than the plan): slide 6 rule "Water strikes the particles of the solid." (plan: "Water molecules strike
..."; register grade 10.4 to 8.0); slide 9 rule "More surface open to water: faster." (plan: "... faster dissolving."; 8.4 to 6.9);
slide 25 targets 8.4.2 "find the surface area of a cut cube." and 8.4.3 "tell how fast apart from how much." (40 words to 34);
slide 5 legend "new faces" (was "new faces from cutting"), "each glass or jar: its own color", "solid: stirred", "dashed: not stirred".
Deviations so far: slide 19 takes 7.5 min (plan 7; period 2 is 46.75); the registry will carry `"checks": 11` (slides with a check;
slide 16 has two; the plan counts 12 checks), because xcheck counts slides.
Open doubts: plan section 9 lists "README lines", but the brief forbids touching the README: none written (open question for the
report). The jar traces use one lump (n = 1), as the lesson sheet's tEnds do (the page's jar widget uses 1,000 grains). On slide 19
the jar icon and the reference labels stand in the column right of the chart (the example's column is 803 px wide), not at its left.
The cube's pieces move apart 0.5 cm sideways and 0.9 cm up, so in the isometric view no piece hides another.
