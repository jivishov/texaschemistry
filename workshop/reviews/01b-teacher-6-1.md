# Review 01b: The teacher's six remarks on deck 6.1

Step: 01b · Report: `reports/01b-teacher-6-1.md` (in-session agent run of brief 01b, high effort, about 64 min) · Verdict: **fix round 01c** (two small items, below), together with whatever the teacher says about this deck and the mole question.

Five of the six remarks are met in full. The sixth (item 5) is met everywhere except one sphere:
- the picked option is now obvious;
- the water molecules are symmetric;
- the Unit 5 card is gone;
- the bag's arrows are inside the bag;
- regrouping is slow and smooth.

Item 5's exception: acetic acid's acidic H at the vinegar start key shows 0.788 of its disc, under the brief's 85%. The overlap is inside the molecule: the best of every rigid turn and view is 0.836. The symbol is whole, and the frame reads cleanly (`frames/frame-s11f1.jpg`). The 42% / 28% methyl H the teacher pointed at is gone. **Decided here: a named floor for that one sphere at that one key, 0.78 of its disc with its whole symbol.** Every other sphere keeps 85%. The 85% figure was the orchestrator's, not the teacher's, and lowering it for this one intramolecular case costs nothing a student can see. The gate still fails by design until 01c writes that floor.

## Verified by the orchestrator (not from the report)
1. **No stray processes** of the agent's.
2. **Working tree.** `git status --short` matched the report:
   - eight lesson parts changed, plus `unit6/slides-6-1.html`;
   - new: the report and `workshop/artifacts/01b/` (9.9 MB, no JPEG over 800 KB).
   - Every file is inside the brief's allowed list. No shared part, audit, `registry.json`, reading or other deck changed.
3. **Rebuild and md5s.** `build.py U L --out` for all eight decks:
   - 6.1 rebuilds to `199baa7542e4704ce7e051f497189360`;
   - the seven others keep their md5s (4.1 `ebd342f1…`, 4.2 `c3fa219a…`, 5.1 `f5bdd830…`, 5.2 `6e65af0f…`, 5.3 `44876806…`, 5.4 `adb1eab7…`, 5.5 `4c00c2f2…`).
4. **Text diff against 01a.** My own dump compared every frame's visible text, canvas texts and notes (01a 189 frames, 01b 188). The only differences are on slide 8:
   - the Unit 5 card and its frame are gone;
   - the f4 cue reads "rule";
   - the later frames are renumbered.
   The agent's `text-record.txt` adds the two notes (slide 5, slide 8). No "Unit 5" is left in the built file.
5. **Audits re-run here** (light theme, 11 audits, 723 s), identical to the report:

   | Audit | Result |
   |---|---|
   | walk | 188 states, max empty 25% (s13f8) |
   | fonts | PASS |
   | keys | 48 checks |
   | readability | PASS |
   | chem | FAIL (4) of 307: all four the vinegar start sphere (F1) |
   | timing | 44.5 / 45.0 min |
   | supgap | 184 pairs (the card's ×10²³ gone) |
   | zoom | 773 states over 188 frames, min fill 62%, with the corrected `zoomchecks.js` |
   | click | 11 checks, 3 Predict-now questions, 55 assertions |
   | layout | 0 overlaps, 0 clipped, 28 option lists (20 stacked, 8 in one row), none 2 + 1 |
   | xcheck | 64 of 81. The same 17 rows as 01a (diff empty) |
6. **Frames and sheets opened:**
   - slide 4 picked, light and dark: solid fill, inverted badge, the others faded, nothing moved;
   - slide 8 f1 and f5: O-on-top waters; the rule card opens the side column;
   - slide 10 f4: three ink arrows inside the bag, clear of the bubbles;
   - slide 11 f1 and f4: every symbol readable, the acidic H tucked behind its O but whole;
   - slide 12 f1 and f2;
   - slides 6 f4 and 17 f6: scene waters mirror-symmetric;
   - the four motion strips;
   - the bench sheet;
   - contact sheet 1.

## Findings
- **F1 (decided above): the vinegar start floor.** 01c writes the named floor into `facts.js`, `scratch-check.js` and `chem.js`. The gate then passes with no deck change.
- **F2: a press during a regroup.** It still runs the runtime's 1.0 s cubic from where the atoms are. On the bench that peaks near 2500 px/s, six times item 6's cap (the agent's open question 2). A teacher who double-taps the clicker sees the fast jump remark 6 asked to remove. 01c: the catch-up follows item 6's rule, eased per segment from the drawn position at 400 px/s or less, with Back and reduced motion unchanged.

## Deviations
1. Item 5 not met at vinegar start: resolved by F1.
2. Model views: water and H₂O₂ still view [28°, 0°], turned −90° about z, rocking ±28°: accepted. Pitch 0 is what item 2's symmetry needs with the O on top, and `molCheck` now asserts the turn, pitch, still yaw and rock in place of the reading's view.
3. The vinegar view is back to the reading's [−10, 14]: accepted.
4. The scene-to-caption gap is 8 px (was 12): accepted. Layout finds 0 overlaps, and the panel margin holds 12 px or more.
5. Sampling every 16 ms under the test clock: accepted.
6. The 380 px/s design target: accepted.
7. The second `zoomchecks.js` fix and the zoom-only rerun: accepted, re-run here in the full set.

## Open questions, decided
1. Vinegar start: F1.
2. A press during a regroup: F2.
3. The walk audit's 1100 ms wait photographs s6f3, s11f3, s17f7 and s18f4 mid-regroup: no change. Walk checks the DOM, not the atoms, and the settled states are in `frames/`. Lengthening a shared audit's wait would be a kit change for every deck, which is the teacher's call, and not worth one here.

## Also seen, for the teacher
- **Slide 6's move.** With the slower motion, the H atoms can be seen passing through one another for about half a second (`motion/strip-s06-move.jpg`, 657 to 986 ms). The paths are the reading's straight lines between keys, unchanged since step 01. Bending them is possible, but it is a new remark, so it is the teacher's choice.
- **Water in the scenes** stays sideways (the bisector horizontal, as the reading places it), now mirror-symmetric. Only the models stand O on top.

## Next
1. Send the deck, the slide 4 / 8 / 10 / 11 / 12 frames, the motion strips and this review to the teacher.
2. Wait for:
   - the teacher's remarks on deck 01b;
   - the answer on the Unit 5 prerequisites (moles and molar mass on slides 5, 8, 11 and 12);
   - an answer on slide 6's crossing paths.
3. Brief 01c folds F1, F2 and any of those answers into one round.
4. Step 02 (the final step) follows the teacher's go after 01c.
