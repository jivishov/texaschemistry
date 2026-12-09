# Review 01d: Review 01c's three findings

Step: 01d · Report: `reports/01d-fixes-6-1.md` (in-session agent run of brief 01d, high effort, the same agent as 01c) · Verdict: **accepted**. Step 01 (the 6.1 deck) is accepted; step 02 (the final step) waits for the teacher's go.

All four items of brief 01d are met:
- **F1, slide 8's rule card,** reads "A coefficient counts how many particles there are. It multiplies each atom in its formula." The readability audit grades it 7 and passes.
- **F2, the "slide 9" mention,** is one new entry in the 6.1 registry `mentions`. xcheck passes it.
- **F3, slide 8 frame 4,** now draws the molecules its reading line names: two H₂, one O₂ and two H₂O in 3D, each group under its own term. Frame 5, beside the rule card, keeps its two text lines.
- **The record** lists the 4 changed texts.

## Verified by the orchestrator (not from the report)
1. **No stray processes** of the agent's.
2. **Working tree.** `git status --short` matched the report:
   - five lesson parts, `registry.json` and `unit6/slides-6-1.html` changed;
   - new: the report and `workshop/artifacts/01d/`.

   Every file is inside the brief's allowed list.
3. **The registry diff** is one line: `"s11:9": "Where did the mass go?"` added to the 6.1 `mentions`. Nothing else in the registry changed.
4. **Rebuild and md5s.** `build.py U L --out` for all eight decks:
   - 6.1 rebuilds to `ee49970fe1a6bdb39a3589aaa9f53b6e`, the committed file's md5;
   - the seven others keep theirs (4.1 `ebd342f1…`, 4.2 `c3fa219a…`, 5.1 `f5bdd830…`, 5.2 `6e65af0f…`, 5.3 `44876806…`, 5.4 `adb1eab7…`, 5.5 `4c00c2f2…`).
5. **Text.** The lesson-part diffs change exactly the brief's wording:
   - the rule card;
   - frame 5's note;
   - the aria label, which the deck carries twice (host and canvas).

   `text-record.txt` lists the same 4 changes. No canvas text changed.
6. **Still no mole.** My search of the built file for `\bmol\b`, `moles?`, `molar`, `g/mol`, `Avogadro` and `6.022` finds one hit, the Spanish "molécula", as in 01c.
7. **The code** (`sims.html`, `facts.js`, `zoomchecks.js` diffs read):
   - the models are drawn only in the wide room;
   - H₂ and O₂ gain `STILL` entries at the reading's own view, and the waters keep `count/2H2O`'s turn;
   - each group is centred under its term's centre on the reading line;
   - the `count/molecules` row asserts one model per particle from the coefficients, `molCheck` on each (85% of every disc, every symbol whole, the waters' mirror rule), the one scale and the placement under the terms. In the side column it asserts no model;
   - the zoom unit "the molecules" is required on frame 4 and refused on frame 5.
8. **Audits re-run here** (light theme, full suite, matrix off, 813 s), the same as the report:

   | Audit | Result |
   |---|---|
   | walk | 188 states, max empty 24% (s13f8; the report 25%, the layout audit 25%) |
   | back | 188 forward, 188 back |
   | fonts, keys (48), print, render3d, extras, supgap (186) | PASS |
   | readability | PASS (slide 8's rule card: grade 7) |
   | chem | PASS, 306 checks |
   | timing | 44.5 / 45.0 min |
   | zoom | 775 states over 188 frames, min fill 62% |
   | click | 11 checks, 3 Predict-now questions, 55 assertions |
   | layout | 0 overlaps, 0 clipped, 28 option lists (22 stacked, 6 in one row); 49 sphere scenes with live moments (44 in 01c; slide 8 frame 4 adds five models) |
   | xcheck | 65 of 82. The 17 failures are 01c's 18 minus `6.1 s11 mentions slide 9`, which now passes: the old-blueprint rows step 02 writes |

   16 of 17 pass.
9. **Frames and sheets opened:**
   - slide 8 frame 4: the equation, the reading line in the particles color (`--e`), and under it two upright H₂, one upright O₂ and two waters with the O on top;
   - slide 8 frame 5: the two text lines beside the new rule card, which wraps to four lines with nothing clipped;
   - the bench sheet: `count/molecules` in the wide and the narrow room.

## Findings
None.

## Deviations
1. **`molFacts` reports `turn: null`** for a molecule with no turn (H₂, O₂). Accepted: these models are not turned, and the waters still report theirs.
2. **The equation stays at 52 px.** Accepted: the brief allowed up to 56 px only if needed to fill the panel, and the models fill it.

## Also seen, for the teacher
- **Slide 8 frame 4's two H₂ molecules** stand upright side by side. The atoms of each molecule touch; about 25 px of space separates the two molecules. At a glance the four H atoms can read as one block of four. The reading line above says "2 H₂ molecules", and the teacher can point at the two molecules.
- **Unchanged from review 01c:**
  - the longer regroup motion (slide 6's move 2.85 s, a double tap about 4.2 s to settle);
  - the legend's fifth entry on a second line.

## Next
1. Commit the implementer's 01d files and this record; push.
2. Send the teacher:
   - the deck;
   - the frames of slides 5, 8, 11, 12, 13 and 21;
   - the motion strips;
   - this review.
3. Step 02 (the final step) follows the teacher's go. It covers:
   - the blueprint numbers, which clear xcheck's 17 old rows;
   - the dark theme and the zoom matrix;
   - the kit README;
   - `FINAL.md`.
