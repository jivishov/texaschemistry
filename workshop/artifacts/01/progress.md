# Step 01 progress (implementer, brief 01, deck 8.4)

Phase: P3 (suite, fixes, handoff). P1 (0780fcf4) and P2 (e1ceab43) committed and pushed; the hourly checkpoint after P2 holds the
first round of suite fixes.
Last passing checks: full light suite on `unit8/slides-8-4.html` (md5 03b3742e5e1fb4aeea5199bd2e22904e): 16 of 17, the one fail xcheck on
the repo's blueprint (its 8.4 lines come in the last step, brief: allowed). xcheck on a scratch copy of the blueprint with the plan's
section 9 lines: dry run exit 0, every item found; with the deck 117 of 117. contrast.txt PASS.
Fixes of the first suite round: slide 5's legend room above its first row (the raised ² of "cm²" left it by 15 px); slide 9's predict
caption "Neither is stirred. Which is gone first?" (the plan's "Which is gone first?" alone zoomed to 53%); slide 17's controlled
variables cell breaks after "the grain size," (the re-flowed row was wider than the 60 px margins at x1); slide 19's two model caption
lines zoom as one unit (`.capgrp`; "Time is in model units." alone zoomed to 46%).
Next step: the text scans found one-word last lines and slide 19's two equations on two lines at full size: add 8.2's
`text-wrap-style` rules, end the equations at their result ("= 200 g", then "per 100 g"), join the residual tails; rerun the full light
suite; the nowrap scan at the 2.2 zoom (scratch nowrap.js); rebuild the bench and rerun the bench suite, scratch-check and the sheets;
`build.py --all` refcheck; docs/handoff-8-4.md; the report; commit P3.
Cuts so far (wording shorter than the plan): slide 6 rule "Water strikes the particles of the solid." (plan: "Water molecules strike
..."; register grade 10.4 to 8.0); slide 9 rule "More surface open to water: faster." (plan: "... faster dissolving."; 8.4 to 6.9);
slide 25 targets 8.4.2 "find the surface area of a cut cube." and 8.4.3 "tell how fast apart from how much." (40 words to 34);
slide 5 legend "new faces" (plan "new faces from cutting"), "each glass or jar: its own color" (plan "... has its own color and its
name"), "solid: stirred", "dashed: not stirred" (plan "solid line: ...", "dashed line: ...").
Deviations so far: slide 19 takes 7.5 min (plan 7; period 2 is 46.75); the registry carries `"checks": 11` (slides with a check;
slide 16 has two; the plan counts 12 checks), because xcheck counts slides; slide 11's whole cube keeps its three numbers while the cut
lines are drawn, spread over the room; slide 11's last caption is labeled "pieces apart" (the cue did not name the answer); slide 9's
predict caption above.
Open doubts: plan section 9 lists "README lines", but the brief forbids touching the README: none written. The jar traces use one lump
(n = 1), as the lesson sheet's tEnds do. On slide 19 the jar icon and the reference labels stand in the column right of the chart.
The cube's pieces move apart 0.5 cm sideways and 0.9 cm up. `--towel` with `--ink` is 3.80 in the dark theme: no text is drawn on a
towel (the towels are named beside them), so contrast.txt lists it as a fill without text.
Process note for the report: two empty heredoc no-op commands were run in Bash against the shell rule (no file written, no effect).
