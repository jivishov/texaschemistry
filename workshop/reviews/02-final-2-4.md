# Review 02: final step, deck 2.4

Orchestrator, 2027-01-02. Step 02 ran from brief `briefs/02-final-2-4.md` on the teacher's reply to the gate (01:52 UTC). The implementer's
commits are 1786ff93, e6b48116, 642299ba, 8358a495, 1e2330f9, a68157c5 and ad8667c6 (report `reports/02-final-2-4.md`). Round 02a
(the handoff's two contrast figures, below) is d8fc1ad0. Deck md5 `14287729dc7c2e90bd70fa172a34b346` (349,083 bytes, 2,970 lines).

**Verdict: accepted.** The final suite passes 23 of 23 on this deck, and nothing found here needs another deck round. The merge into
main may go ahead, as the teacher's reply allows.

## What I checked myself
- **Branch and scope:** HEAD equals `origin/claude/workshop-unit2-2-4` (ad8667c6) and `git status --short` is empty. Outside
  `workshop/artifacts/02/`, the step changed only files the brief allows:
  - the 2.4 parts `sims.html`, `facts.js`, `chem.js`, `scratch-check.js` and `zoomchecks.js`;
  - the deck;
  - `unit.json`, `unit2/index.html` and `unit2/lesson-2-4.html`, one line each;
  - the README, 8 lines added and none changed;
  - the new handoff and the report.
  Nothing changed in parts/shared, the audits, build.py, suite.py, the registry, the blueprint or other lessons.
- **Rebuild:** `build.py 2 4` gives 14287729, the committed file, and the tree stays clean. `build.py --all` gives 37 decks, and the
  36 others are byte-identical to `origin/main` f919d9a9. Main has not moved since the branch merged it at 362c9c2c.
- **Final suite log** (`artifacts/02/final-suite.txt`, with the logs under `final-logs/`), from
  `suite.py 2 4 --theme both --matrix --strict-gaps --small-screens-warn` on 14287729: 23 of 23 in 2,675.4 s.
  - Walk 139 of 139 at rest in each theme, 0 at the ceiling. Back passes 139 of 139 in each theme.
  - Zoom 662 states in each theme (663 at the gate, less the band part), lowest fill 62%, 0 bare text out in 1,757 re-flowed states.
  - Matrix: 12 cells in each theme, 281 states each (3,372 a theme: tablet 843, laptop 1,686, projector 843), 0 fails and 0 gap
    warnings in both. I checked the 12 matrix lines in each of `zoom-light.log` and `zoom-dark.log`.
  - Layout 0 overlaps and 0 clipped in both themes. chem 94. xcheck 107 of 107. click: 13 checks, 3 Predict-now, 64 assertions.
    Timing 36.75 and 43.75 min. print 18 pages.
  - Small screen, waived by the teacher's rule: none.
- **At rest, my pixel comparison** (`rev/pixcmp2.py`, the final suite's walk shots against round 01b's):
  - dark: 139 of 139 identical;
  - light: 138 of 139. The one is 063-s13f1, the same one-level row (100,709 to 255,710) seen at 01b.
  So the band part's removal and the pot's clear path changed no pixel at rest. The dark s3f2 difference the implementer saw once
  after item 1 (6 px at the live countdown's end) is not in the final run.
- **Item 1, slide 6 f2:**
  - the zoom sheet `zoom-s6f2-after.jpg` cycles 10 units, with no band part;
  - the `zoomchecks.js` row now also requires the band part on s6f0, on slide 8 (f0 to f10) and on slide 12 (f0 and f1);
  - the deck change is one condition (`Lo.o.nr>1`), guarded by a facts.js row on the bench and in chem.
- **Item 6, the crop probe:** deck 1.2's probe, in history at ee5a2d3f, run in light at 1920 × 1080.
  - It found 2 real cuts, s2f0u2 and s2f1u2, where "the pot" stopped above the grate and cut the pot across its body. I looked at the
    before and after shots at full size: the pot is now whole, rim to bottom and handle to handle.
  - The fix is one clear-filled path (it draws nothing) that `fitCrops` counts as the part's own. `potPartsGeo` guards it on every
    stove stage in the bench (1103 of 1103) and in chem.
  - I looked at the three after-montages and the triage (`crop/triage.txt`). The other 63 edge states are whole objects with lines
    crossing the edge by design: ladder levels, the bar's outline, the wave trains, the bench line, leader lines, tight keylines. At
    full size, the mercury and sodium parts on s18f2 are whole; the red in the montages is the probe's own edge marking.
- **Links:** `unit.json` parses, and its slides map holds 2.1 to 2.4. `unit2/index.html` changes only the 2.4 tile's slides anchor
  (`aria-disabled` to `href="slides-2-4.html"`). `lesson-2-4.html` changes only its top-bar Slides anchor. This is the same form as
  2.3's 1d849a5e.
- **Blueprint:** `unit2/blueprint.html` is unchanged. Line 266 says "Deck: 25 slides", which is right, and line 281 says 23 for 2.5,
  as the handoff states.
- **Dark sheets:** `contact-dark-1.jpg` to `-3.jpg` read cleanly. Dark at rest is identical to 01b, whose dark frames I reviewed.
- **Handoff:** its ten sections hold "For the kit's owner" with items (a) to (d). I recomputed the contrast figures.
  - 2.44, 2.47 and 3.41, and 4.40 for the "O": right.
  - `#d42f27` with white gives 4.96: right.
  - Item (a)'s claim was wrong: "an opacity of about 0.6 would keep them legible at 4.5 : 1 in both themes". At 0.60 the six pairs
    give 2.66 to 5.96. 4.5 : 1 for all six takes about 0.86, set by the --muted option text in light.
  - Item (b)'s "a dark ink is no help" holds only for the kit's ink #10201c (3.83). Black gives 4.77.
  - Both went back to the implementer as round 02a, docs only. The deck was not touched.

## Judgments
1. **The pot's clear path:** accepted. It is lesson-only, changes no pixel, is asserted, and the handoff records it for the kit's
   owner as item (d).
2. **Slide 11's dye card** (the implementer's open question): accepted as by design. Each lamp row's part holds its lamp, its photons,
   its own patch and its "no change" or "faded" whole. The card's frame opens where the two rows meet, as the bar's parts open the
   bar's outline. Splitting the card would change the slide at rest.
3. **Slivers of a neighbour at a part's edge:** seen and not fixed.
   - s11f5u4: the card's bottom edge, a 2 to 3 px line above the chip's top right. At rest the card sits about 3 px above the chip.
   - s11f5u3: the chip's top outline at the row's bottom.
   - s2f0u2 and s2f1u2: the "salty pasta water" leader's shaft at the pot part's left edge, its arrowhead whole, as on s2f2u2 at the
     gate.
   These are cosmetic and no object is cut short, so they are listed in FINAL.md's open items, not sent back.
4. **`zoomchecks.js` changed** (the implementer's deviation 1): accepted. It is a 2.4 lesson part, and the teacher's call needed its
   row changed.
5. **The s13f1 row reads 242 or 243 from run to run,** not only from build to build, as the 01b report said. This is corrected in the
   handoff's item (c). It is invisible, and the frame is DOM only.

## Process
The implementer reports no rule slip in step 02: no heredoc, no rm with globs or variables, no send_message, and nothing on main.
