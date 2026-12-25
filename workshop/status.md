turn: orchestrator (finishing step 02 itself: the implementer agent was stopped on a permission prompt at 02:45 UTC and cannot be resumed)
step: 02 (final step), brief workshop/briefs/02-final-8-3.md. Done: blueprint a to f and xcheck (7cc8de04), README (b63fcc6f), dark suite 16 of 17 (xcheck needs the light walk), dark sheets by eye, contrast.txt, 23 of 23 rebuilds, handoff (7027ed61). Running: suite.py 8 3 --theme both --matrix into <scratchpad>/final02.
waiting_for: the final suite; then report 02, review 02, merge prep, merge.
teacher's word (2026-12-25, in this session): "Deck accepted, go on with step 02; leave 8.1 as is". Managing session, 01:40 and 02:41 UTC: gate confirmed; R1 (slide 19: 22.9 g and about 11.5 g) checked, correct as built; add "8.3" to the slides map of mockups/ui2/units/8/unit.json; after step 02, merge without a further gate (merge main in first, rebuild every deck, Unit 8 xchecks, --no-ff, push; GATE MESSAGE with the merge record).
resume: read workshop/ASSIGNMENT.md (notes 1 to 7), the brief 02, this header, then the newest commit. No heredocs in Bash, one script run per command, no rm with globs or variables.

## GATE MESSAGE

Deck 8.3, Saturation and solubility curves, is ready for the teacher's look. Nothing is merged, and nothing is pushed to main.

- **Branch:** `claude/workshop-unit8-8-3`.
  - Deck commit 6dcb65fb ("[implementer] 01a: slide 15 crystals label; light suite 16 of 17").
  - This message is in the commit after it, "[orchestrator] 01: review 01a accepted; GATE MESSAGE".
- **Deck:** `unit8/slides-8-3.html`, md5 27d7f5a58bda9ee656e469aee07c72a5, 308,260 bytes. It is built only by `build.py 8 3`.
  - 26 slides and 174 frames.
  - 11 checks, each with three options and feedback per option. The letters are B, C, A, C, B, A, C on slides 6 to 12 and B, A, C, B on slides 15 to 18. Predict now is B, C, A.
  - 7 animations with 46 stages, each play 1,000 ms or less. There is no 3D.
  - Period 1 is slides 1 to 13 (46 min). Period 2 is slides 14 to 26 (46.5 min).
- **Light suite, matrix off: 16 of 17.**
  - **Passing:** walk (174 presses, 0 overflow, 0 errors, max empty 33%), back, fonts (min 34 px text, 36 px canvas labels), keys, readability, print, render3d, extras, chem (386 checks), timing, supgap, zoom (645 states, min fill 61%), click (55 assertions), layout (0 overlaps on 3,825 boxes, 0 clipped, no 2 + 1 option lists), contact, zoomsheet.
  - **xcheck:** it fails only because `unit8/blueprint.html` has no 8.3 lines yet. Those go in at step 02. On a scratch copy with the planned lines it passes 106 of 106 (`workshop/artifacts/01/deck-xcheck-scratch-blueprint.txt`).
- **The 22 reference decks** are byte-identical. I rebuilt all 23 decks myself after each round.
- **Bench:** 460 checks; every curve point equals the lesson sheet's table, and every chip equals its curve within 0.05 g.
- **Sheets:**
  - contact sheets of the final deck: `workshop/artifacts/01a/deck-contact-light-1.jpg` and `-2.jpg`;
  - zoom sheets (made before 01a; only slide 15's crops moved since): `workshop/artifacts/01/deck-zoomsheet-light-1.jpg` and `-2.jpg`;
  - run sheet: `workshop/artifacts/01/deck-runsheet.pdf`;
  - slide 15 before and after: `workshop/artifacts/01a/s15f2-cool-before.png` and `-after.png`.
- **Reviews:** `workshop/reviews/01-deck-8-3.md` and `01a-fix-8-3.md`. I walked the deck myself at 1920 × 1080, read 48 frames at half size and recomputed every number.
  - The one fix: on slide 15, "crystals" sat directly under "100 g of water" and read as "100 g of water crystals". It now stands beside the crystals with a leader.
- **Small screen, waived by the teacher's rule (note 7):** none so far. The zoom matrix runs at step 02, where any phone-only or tablet-only fail will be listed, not fixed.
- **Sibling 8.2:** I read its plan once (branch `claude/workshop-unit8-8-2`). Its hook is a hair dryer's tag by a sink, and its examples are conductivity and dissociation. Nothing repeats 8.3's hook, examples or checks.

### Judgment calls for the teacher
These are plan section 6 and the reviews' choices; the main ones follow.
1. **The hook is a full bus:** two riders get off and two get on, and the count stays 8. It is an everyday model of a dynamic balance, with no chemistry. Its summing line waits for slide 6, so Predict now Q1 stays open.
2. **The launch is a Central Texas stock pond** whose fish gulp at the surface, with TPWD's line that low dissolved oxygen is the most common cause of fish kills. The cover shows only "Why are pond fish in the most danger around dawn?". The full driving question first appears on slide 3, after the prediction there.
3. **Colors:**
   - oxygen in mg/L uses the concentration color `--e`, ahead of 8.6;
   - `--temp` (orange) is declared in Unit 8 for the first time;
   - seven curve tints are new, each 3 : 1 or better in both themes and at least 15° of hue from every code color;
   - crystals are `--solute` squares.
4. **The pond's oxygen bar** has no numbers. It is captioned "A sketch of the daily pattern. It is not measured data."
5. **The Texas criteria** (TCEQ high use: a 24-hour mean of 5.0 mg/L, a minimum of 3.0 mg/L) are a benchmark. The reading does not say which use fits a stock pond. Checkpoint 3 turns on "one reading cannot test a 24-hour mean".
6. **Sodium sulfate** is drawn as the reading's two curves meeting at its peak, about 50 g at 32.4 °C. Cerium(III) sulfate stops at 65 °C, the end of its 1904 data.
7. **Wording:** checks were cut to the 35-word limit (slides 6, 7, 12, 16, 17, 18 and 24), and five texts were reworded for the grade-8 reading check (slides 5, 6, 8, 15, 22). Every change, with the plan's text and the deck's, is in report 01's table.
   - Slide 19's you-do row 2 is 2 words longer, to split a sentence of more than 14 words.
8. **Implementer commits:** the implementer committed and pushed its own checkpoints, because of the 5-hour limit (ASSIGNMENT judgment call 2).

### Open items
1. **The teacher's call: 8.1's zoom-crop code.** 8.3 copied it. It counts a chip's box as a shape, so a zoom crop can cut a thin sliver of a chip's border. 8.3 fixed its own copy with five lines, which moved only where its crops fall, not the slides. 8.1 may have the same slivers; it was not checked or changed. Fixing 8.1 changes another lesson's parts and the 8.1 deck's md5, which note 1 reserves. Should 8.1 take the same fix, as its own small step?
2. **Step 02, on the teacher's word:**
   - the blueprint lines (the l83 Slides column, the deck line, three matrix cells, the Teach line and the note under the matrix);
   - the dark theme and the full zoom matrix;
   - the README lines and `workshop/FINAL.md`;
   - removing `workshop/artifacts/` before any merge.
3. **At the merge (only when told):** 8.2's registry entry and 8.3's both follow 8.1's, so both are kept, as are every workshop's README, blueprint and log lines. Then every deck is rebuilt against the md5s, and the merge is `--no-ff`.
