# Review 02a: three fixes to deck 3.3 (step 02a of workshop 3.3)

Orchestrator, 2026-12-25. Report: `workshop/reports/02a-deck-3-3.md`. Brief: `workshop/briefs/02a-deck-3-3.md`. Commit `085cdfa`.

Verdict: **accepted.** The deck is ready for the teacher's gate.

## Checked by the orchestrator
- **Files.** Commit `085cdfa` touches only files on the brief's list:
  - in `parts/lessons/3-3/`: `facts.js`, `gen_slides.py`, `scratch-check.js`, `sims.html`, `slides.html` and `zoomchecks.js`;
  - `unit3/slides-3-3.html`;
  - the report and `workshop/artifacts/02a/`.

  `budget.json` did not change. The tree was clean, and no suite was running.
- **md5.** The deck is 623eb48a515752c7bf4e7a3bd5ce2151 (327,777 bytes, 2,866 lines), and `build.py 3 3 --out` reproduces it. The report's `build.py --all` list puts the 31 other decks at their setup md5s, and 3.2 at bd5dacca03b256d8fb71ee3c00f0ebbc.
- **Suite** (light, strict flags; `suite.json`): 16 of 17 pass.
  - xcheck fails on the same 12 old blueprint lines as step 02, and on no others.
  - On the scratch blueprint, xcheck passes 105 of 105.
  - Layout: 0 intersections.
  - chem passes 197 of 197.
  - The bench check passes 407 assertions (404 before, plus 3 new). The new stage fact fails, as it should, on all 4 deliberately broken copies.
- **By eye** (my own screenshots, 1920 × 1080; the new zoom sheet):
  - **Slide 9, `enLF`, `enLF2` and `enCI`:** one "shared pair" chip above the gap, with a dashed leader to each atom's pair. It touches no electron, ring, label, chip or arrow, and the electron counts now read as two atoms each sharing a pair.
  - **`enCI`'s scale:** now 1.017 px/pm instead of 1.176, to make room for the chip. Both atoms are still on one scale and the 102 : 139 ratio holds, and the caption ("the outer circle is to scale") stays true. Accepted.
  - **Slide 17, frame 6:** the chip reads "react faster up the group" and sits in its lane.
  - **Slide 18:** step 3 reads "3. Keep the unit, if there is one."
  - **Slide 9's single-atom zooms:** they do not show the chip (it is above the gap), but the whole-drawing zoom does.
- **The agent's open question 2:** slide 18's frame-0 note says "keep the unit (electronegativity values have none)". That is still true and agrees with the card, so no change is needed.

## For the gate message
- **Leader styles differ.** `share`'s leader and halfway line draw solid, because `g.line` resets the dash, while slide 9's new leaders are dashed. It is a one-argument change in `share`, which I left alone; the teacher can ask for it.
- **One more empty heredoc.** The 02a agent ran one more Bash command holding an empty heredoc. It ran nothing and wrote no file.
