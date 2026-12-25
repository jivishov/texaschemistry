# Step 01 progress (implementer, brief 01, deck 8.4)

Phase: P2 done (checkpoint P2 committed: parts, registry entry with `"built": true`, `unit8/slides-8-4.html`); P3 next (full light suite)
Last passing checks: `build.py 8 4` (unit8/slides-8-4.html, 26 slides, 190 frames); chem.js PASS 382 checks (suite `--only chem`);
timing PASS (period 1 44.25 min, period 2 46.75 min); readability and layout PASS and walk with one overflow (the legend's superscript,
fixed since) on a scratch build; the bench rebuilt (cube order sum, sum/blank) and scratch-check PASS 696; contrast table
`contrast.txt` PASS (measured on the built deck).
Files: `tools/slides-kit/parts/lessons/8-4/` sims.html, css.css, facts.js (NUM: 91 lines; O2 and MISSIONS for slides 16 and 26),
gen_scratch.py, scratch.html, scratch-check.js, gen_slides.py, slides.html, budget.json, chem.js, zoomchecks.js; the registry's 8.4
entry (built true, checks 11, keys_cfg card s19-i, extras_cfg block s06-check, 75 mentions).
Next step: P3. `suite.py 8 4 --theme light --out <scratch>` (matrix off), fix the deck; xcheck on a scratch copy of the blueprint with
the plan's section 9 lines (XCHECK_DRY=1 first); the hand checks at the 2.2 zoom; docs/handoff-8-4.md; refcheck (24 md5s); sheets;
the report; commit P3.
Cuts so far (wording shorter than the plan): slide 6 rule "Water strikes the particles of the solid." (plan: "Water molecules strike
..."; register grade 10.4 to 8.0); slide 9 rule "More surface open to water: faster." (plan: "... faster dissolving."; 8.4 to 6.9);
slide 25 targets 8.4.2 "find the surface area of a cut cube." and 8.4.3 "tell how fast apart from how much." (40 words to 34);
slide 5 legend "new faces" (was "new faces from cutting"), "each glass or jar: its own color", "solid: stirred", "dashed: not stirred".
Deviations so far: slide 19 takes 7.5 min (plan 7; period 2 is 46.75); the registry carries `"checks": 11` (slides with a check;
slide 16 has two; the plan counts 12 checks), because xcheck counts slides; slide 11's whole cube keeps its three numbers while the cut
lines are drawn, spread over the room ("edge 1 cm" left with a leader, "each face 1 cm²" top right with a leader, "area 6 cm²" bottom
right), so the frame is not more than a third empty; slide 11's last caption is labeled "pieces apart" (the cue did not name the answer).
Open doubts: plan section 9 lists "README lines", but the brief forbids touching the README: none written (open question for the
report). The jar traces use one lump (n = 1), as the lesson sheet's tEnds do (the page's jar widget uses 1,000 grains). On slide 19
the jar icon and the reference labels stand in the column right of the chart (the example's column is 803 px wide), not at its left.
The cube's pieces move apart 0.5 cm sideways and 0.9 cm up, so in the isometric view no piece hides another.
