# FINAL: Unit 8, Lesson 8.5 deck (Solubility rules and precipitates)

## The workshop
- **Branch:** `claude/workshop-unit8-8-5`, based on `main` at `d4edd1f`.
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session, lean mode.
  - The orchestrator wrote the lesson sheet, the plan and its fidelity review, the briefs, the reviews and the merge prep.
  - Implementer agents built the bench and the deck, ran fix round 01a, and ran the final step 02.
- **The teacher's word:** the managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran the workshop on the teacher's behalf, and its replies counted as the teacher's word.
- **No repeats:** the plans and sheets of 8.1 to 8.4 and 8.6 were read once. The hook (a water slide's height sign: a rule with one exception), the examples and the checks repeat none of theirs.
- **No rejected deck:** `unit8/slides-8-5.html` did not exist at setup.

**Status:** merged into `main` on 2026-12-25 as merge commit **`67957a78`** (`--no-ff`). The managing session accepted the deck at the gate on 2026-12-25: "Gate for deck 8.5: ACCEPTED (md5 36c7a41d3ee5c90f4285debb7e0d9b4b)… Run the final step and merge without a further gate."

## What is on the branch

### The deck, `unit8/slides-8-5.html`
It is new: there was no earlier 8.5 deck.
- **Size:** 26 slides and 182 frames, with 8 animations and 28 stages. Every play lasts 1,000 ms or less.
- **Checks:** 11 graded checks, one on each of slides 6 to 12 and 15 to 18 (answers 6 C, 7 B, 8 A, 9 C, 10 A, 11 C, 12 B, 15 B, 16 C, 17 A, 18 B). There are also 3 Predict-now questions on slide 4 (B, C, A), revisited on slide 24.
- **Periods:** slides 1 to 13 run 46.5 min, and slides 14 to 26 run 46.75 min.
- **Closing slides:** checkpoints on 20 to 23, the predictions revisited and the CER exit ticket on 24, the self-rating on 25, and "Next" on 26.
- **Hook and launch:**
  - The hook is a water slide's sign, "Everyone may ride. Except: riders under 48 in.", and three riders at 52, 44 and 50 in. It has no chemistry; it models a rule with an exception.
  - The launch is soap scum in a tub and scale in a water heater, with San Antonio's 198 to 316 mg/L of hardness (SAWS 2012 report).
- **Build:** made by `python3 tools/slides-kit/build.py 8 5` and never hand-edited.
- **md5 `9c9c536eaa1347d2f108b9e314f86b27`** (327,661 bytes). The orchestrator's own rebuild reproduces it.
- **Deck history:**

  | Step | md5 | Change |
  |---|---|---|
  | 01 | `f0db8d25…` | first build |
  | 01a | `36c7a41d…` | review 01's fix round: slide 18's soap sketch (water fill, the charge on each head, Na⁺ spread in the water, whole soap pairs in each zoom crop) and 8.5.4's slides as "17 to 19". A declared-box crop check was added to the bench. Accepted at the gate. |
  | 02 | `9c9c536e…` | Slide 2's footer shortened to one line while zoomed; the height-post zoom ends above the sign; the "25 °C" chip (slide 6) and the soap charges (slide 18) raised to 4.5 : 1. Frame text changes only in slide 2's footer. |

### The lesson parts, `tools/slides-kit/parts/lessons/8-5/`
- **`sims.html`:** eight animations: `ride`, `home`, `tubes`, `mix`, `plate`, `lattice`, `mass` and `hard`.
- **`gen_slides.py`:** writes `slides.html`; Table 4.1 is HTML, each row a zoom unit.
- **The checks:** `chem.js` (359 checks), `facts.js` (the lesson's data, recomputed), `zoomchecks.js`, and the bench (`gen_scratch.py`, `scratch-check.js`, 317 checks, with geometry assertions and every play at 1,000 ms or less), plus the declared-box crop check.
- **Nothing else changed:** not `parts/shared`, not any other lesson's parts, not the audits.

### Other files
- **The registry:** one new entry, 8.5 (`"form": "unit6"`, `"checks": 11`), between 8.4's and 8.6's.
- **The blueprint, `unit8/blueprint.html`:**
  - `l85`'s Slides column, its four cells (6 to 9; 10 to 12; 15, 16; 17 to 19) and its deck line in the Models card;
  - the C.11(D) row's Slides cell "Deck 8.5, slides 6 to 12, 15 to 19" and the C.9(C) mass relationships row's "Deck 8.5, slides 17 to 19";
  - 8.5 added to the Teach line and to the note under the matrix, which now name 8.1, 8.2, 8.3, 8.4, 8.5 and 8.6.
- **`tools/slides-kit/README.md`:** additions only, between 8.4's and 8.6's lines.
- **`tools/slides-kit/docs/handoff-8-5.md`:** new. It has the section "For the kit's owner: zoom crops cut short".
- **The Slides links are on:**
  - the Unit 8 page's 8.5 tile;
  - the lesson page's top-bar button;
  - the `"8.5"` entry in `mockups/ui2/units/8/unit.json`.
  - Both links open `slides-8-5.html` (26 slides) in Chromium.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 8 5 --theme both --matrix --strict-gaps --small-screens-warn` passes 23 of 23 (exit 0, 2,380 s), on deck `9c9c536e`.
  - The zoom matrix measures 212 states in each of 12 cells per theme: 0 fails and 0 gap warnings in every cell, light and dark.
  - The walk shoots 182 of 182 frames at rest in both themes. Back: 182 forward, 182 back. Zoom: 663 states, bare text measured in 2,239 re-flowed states per theme, 0 out.
  - Layout finds 0 overlaps and 0 clipped on 3,728 boxes in both themes. chem 359 in both themes. Timing 46.5 and 46.75 min.
  - xcheck passes 117 of 117 on the repo blueprint. On the same blueprint, 8.1 still passes 107 of 107, 8.2 111 of 111, and 8.3 106 of 106.
- **Small screen, waived by the teacher's rule:** none. No cell reported a finding.
- **The teacher's gate:** accepted, and judgment calls 1 to 9 stand.

## Record
- **Lesson sheet and plan:** `workshop/lessons/8-5.md` and `workshop/plan/8-5.md` (revision 2, with its fidelity review).
- **Briefs:** `workshop/briefs/01-deck-8-5.md`, `01a-fix-8-5.md` and `02-final-8-5.md`.
- **Reports:** `workshop/reports/01-deck-8-5.md`, `01a-fix-8-5.md` and `02-final-8-5.md`.
- **Reviews:** `workshop/reviews/01-deck-8-5.md` (fix round 01a), `01a-fix-8-5.md` (accepted) and `02-final-8-5.md` (accepted).
- **Artifacts:** `workshop/artifacts/00`, `01`, `01a` and `02` held the setup md5s, the contact and zoom sheets, the bench sheets, the logs, the run sheets and the step 02 scripts. Merge prep removed them; they are kept in history at `c8cdb04e`.

## Open items
- **For the kit's owner (the zoom audit):** `fitCrops` can cut a crop short so that it leaves out a neighbour's label, and the zoom audit does not see a crop that holds less than its unit. 8.5's declared-box crop check (in the bench) found 9 such crops before fix round 01a and finds 0 now; it protects this deck only. The handoff proposes that the zoom audit compare each crop with the box the painter declared. No audit was changed in this workshop.
- **Ion discs inside the gray solid:** the discs in the AgCl block (slides 10, 13, 15) and in the soap clumps (slide 18) are below 3 : 1 against the gray (1.27 to 1.96 light, 1.63 to 2.75 dark). The colour-difference rule passes (ΔE00 18.3 and 16.2), each disc's label is 6.97 to 7.71 : 1, and the gate accepted these pictures. Left as it is; a 2 px ink outline would lift them to 3.2 : 1 or more if wanted.
- **Dimmed answer options:** at the kit's 0.4 opacity they fall to 2.27 to 2.47 : 1. This is kit-wide, for the kit's owner.

## Merge record
1. **Main merged into the branch first, twice.**
   - `db0edc0c`: main at `b2faae0e`, with the kit's audit change (walk waits for rest, zoom measures bare text). The log kept both sides.
   - `c8cdb04e`: main at `b94da3e2`, with decks 8.4 and 8.6. The registry has 29 entries, each once (8.4, 8.5, 8.6). The README keeps every lesson's lines in lesson order. The blueprint keeps every matrix cell (8.4's C.11(C) rate, 8.5's C.11(D) and C.9(C), 8.6's C.11(E) and C.11(F)), and its Teach line and note name 8.1 to 8.6. The log keeps main's lines, then ours. ASSIGNMENT and status are ours.
2. **Merge prep on the branch:** step 02 (`34c8820c` to `4773c81d`), review 02, and the commit carrying this file, the Slides links, the `"8.5"` entry and the removal of `workshop/artifacts`.
3. **Checks on the branch after `c8cdb04e`:** `build.py --all` exits 0 with the tree clean; the 28 decks other than 8.5 are byte-identical to main, and 8.5 is `9c9c536e`. `xcheck --dry` finds every item for 8.1 to 8.6 on the merged blueprint, with all 9 matrix rows equal to the union of their objectives' slides. A walk and xcheck of 8.5 on the merged blueprint (light, `--strict-gaps`): walk 182 of 182 at rest, xcheck 117 of 117.
4. **Merge:** `67957a78`, from `git merge --no-ff claude/workshop-unit8-8-5` onto `main` at `b94da3e2` (fetched again just before; it had not moved since `c8cdb04e`). Pushed.
5. **Rebuild on the merged `main`:** `build.py --all` exits 0, and the tree stays clean. The 29 md5s:

| Deck | File | md5 |
|---|---|---|
| 1.1 | `unit1/slides-1-1.html` | `d14ff7e50b65f6c48fafa9e6b369e2a5` |
| 2.1 | `unit2/slides-2-1.html` | `3e47e582a69e0e44e89ef4b2a9e762f8` |
| 4.1 | `unit4/slides-4-1.html` | `ebd342f1ee0e11c47157141cf3b2a59b` |
| 4.2 | `unit4/slides-4-2.html` | `c3fa219a806963f9a66c3baf643153f4` |
| 5.1 | `unit5/slides-5-1.html` | `f5bdd830591d8d23583af5409ad4dc98` |
| 5.2 | `unit5/slides-5-2.html` | `6e65af0fa5ac3dd4cd087b23cb0120f8` |
| 5.3 | `unit5/slides-5-3.html` | `44876806ce72dfde1cc9639f00d621d2` |
| 5.4 | `unit5/slides-5-4.html` | `adb1eab7fade3e6f2f0b30fe42d89e43` |
| 5.5 | `unit5/slides-5-5.html` | `4c00c2f2362c353084281678d3145498` |
| 6.1 | `unit6/slides-6-1.html` | `be282a45170bddce53d8933fc9af9d36` |
| 6.2 | `unit6/slides-6-2.html` | `d6bab391e43f70dd5f4ff86cb0fa5896` |
| 6.3 | `unit6/slides-6-3.html` | `5a2509cce625d89cd171bbe7ccbf23be` |
| 6.4 | `unit6/slides-6-4.html` | `6304c51deec914c3d57f4e020f518264` |
| 6.5 | `unit6/slides-6-5.html` | `c447f0ac53818b335719ec7ec65df645` |
| 6.6 | `unit6/slides-6-6.html` | `0b10674de0ee21a70fd5026821398223` |
| 7.1 | `unit7/slides-7-1.html` | `5cce4e8e802a15ef79aaeb615c79b0d4` |
| 3.1 | `unit3/slides-3-1.html` | `fc71d7c28273a4482df585531946a64c` |
| 2.2 | `unit2/slides-2-2.html` | `aecc460e5d5383ed31a5e8ee85fe8108` |
| 7.3 | `unit7/slides-7-3.html` | `dc327a29a4d8611327a7ff659e15eb22` |
| 7.2 | `unit7/slides-7-2.html` | `150d619dead870595509d0059b792b80` |
| 7.4 | `unit7/slides-7-4.html` | `9acd0f50167c1a662c060628022ab23a` |
| 8.1 | `unit8/slides-8-1.html` | `7ccd1888dba3ba83c9701b7324a06627` |
| 7.5 | `unit7/slides-7-5.html` | `e9fea0b8700cb8a59d2344d22d318b84` |
| 7.6 | `unit7/slides-7-6.html` | `c0ae62169b880bb80a89c7ba9aa79f77` |
| 8.3 | `unit8/slides-8-3.html` | `27d7f5a58bda9ee656e469aee07c72a5` |
| 8.2 | `unit8/slides-8-2.html` | `7e523e22767aa6b6101fd5a4452e458a` |
| 8.4 | `unit8/slides-8-4.html` | `87f9c922c64fdba694476e9df2d37bc7` |
| 8.5 | `unit8/slides-8-5.html` | `9c9c536eaa1347d2f108b9e314f86b27` |
| 8.6 | `unit8/slides-8-6.html` | `dd1ab0b77da20ba9c7857fd53d55bc41` |
