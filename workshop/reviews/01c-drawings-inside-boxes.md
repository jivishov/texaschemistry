# Review 01c: Drawings sit inside the borders of their boxes

Step: 01c · Report: `reports/01c-drawings-inside-boxes.md` (in-session agent run of brief 01c; stopped once at the usage limit and resumed; the orchestrator's checkpoints cee4624 and f68de76 hold mid-step states) · Verdict: **accepted, with one more small round (brief 01d)**. The teacher's remark is met on slides 2 to 19: stations, cards, chips, tables and drawings now sit inside their boxes and the panel, and a check proves it. Brief 01d covers three things:
- slide 12's new layout raises three samples off the bench line (F2);
- one older fault the sweep surfaced on slide 2 (F3);
- slide 10's dashed outlines (F4).

## Verified by the orchestrator (not from the report)
1. `git diff 56ff9f3 --stat` (accepted 01b to now): `chem.js`, `facts.js`, `scratch-check.js`, `sims.html` under `parts/lessons/5-2/` and `unit5/slides-5-2.html` only. `workshop/artifacts/01c/` holds 11 MB: JPEG, logs and the agent's measuring scripts, no PNG or PDF. No shared part, audit, `build.py`, `suite.py`, `registry.json`, `gen_slides.py`, `css.css` or blueprint change. No process is left running.
2. `build.py --out` run here for all four decks. 5.2 is `13078baafcb45b9b406203d366d275e8` (264,404 B, 2,508 lines), as reported. 4.1 `ebd342f1…`, 4.2 `c3fa219a…` and 5.1 `f5bdd830…` are byte-identical.
3. chem (310 checks) and readability re-run here: PASS. The suite log reads 16 of 17 PASS; xcheck fails on the same 14 old-blueprint lines.
4. `before.log` read. The check was run on the 01b drawing code plus the check's records only (120 canvases pixel-identical to the 01b deck): 89 FAIL lines. After the fixes: 0. So the check catches the fault the teacher showed.
5. Crops opened: slides 9, 11, 12, 17 and 19, and item 5's slides 2 and 10. Findings by slide:
   - **Slide 17:** each station's icon and word share one line inside its box. The stations are 17 px from the panel with even gaps; the arcs start and stop at the box edges.
   - **Slide 9:** the rings sit inside the glucose card.
   - **Slide 11:** a single frame, with the pair centered.
   - **Slide 19:** the stations hold in the narrow panel.
   - **Slide 10:** the table and arrows sit inside the panel.

## Findings
- **F1 (fixed).** The remark on slides 9, 11, 17, 18 and 19, and the item 5 sweep, as above.
- **F2 (fidelity; brief 01d).** Deviation 1, slide 12: to fit, the ruler now lies on the bench line. Copper, aluminum and sodium chloride stand on it, 52 px higher than sucrose and water. The sizes are still to scale, but the samples no longer share one base line, so the eye compares tops that are offset. Example: the 3 cm sodium chloride cube's top looks closer to the 6 cm sucrose cube's top than it is. For a bench "drawn at true relative size", all five must stand on one line. Fix: one bench line for all five samples with the names under it. The 20 cm ruler under the bench becomes a 10 cm scale bar with 1 cm marks, drawn in the free space above the copper and aluminum samples, at the same scale, with "drawn at true relative size" beside it. This fits the panel by the report's own numbers: chips 116, sucrose 234.6, names 36, margins 32 and gaps come to under 445.
- **F3 (alignment; brief 01d).** Open question 4, slide 2 `one` stage (frame 4, present since step 01). The dashed line from the lifted orange runs through the top orange of its pile. The grape's dashed line ends in empty space beside the lifted grape. Fix: a short dashed line from the top of each pile to its lifted fruit that crosses no fruit and no text; if that cannot be clean, no lines.
- **F4 (alignment; brief 01d).** Open question 3, slide 10: the dashed group outlines sit 8.5 px from their spheres. The padding rule P 10 applies to them too.
- **F5 (accepted).** Deviations 2 to 5:
  - chips 2 px taller;
  - station chips with 12 px side padding;
  - the reduced-motion walk run from a copy of `walk.js`, kept in the artifacts, with the audit itself unchanged;
  - the check covers arcs, paths and icon rows;
  - the carbon-13 label moved 4.5 px.
- **F6 (accepted, no change).** Open question 2: slide 11's atom frames keep the pair where the hop needs it, so nothing slides during the hop.

## Next
Brief 01d (fix, effort high): F2 to F4 in the 5.2 lesson parts, keeping the inside-the-borders check passing. After review 01d, the slides changed in 01c and 01d go to the teacher with fresh sheets.
