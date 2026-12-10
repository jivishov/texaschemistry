# FINAL: Unit 6, Lesson 6.2 deck (Types of reactions and the activity series)

Workshop on branch `workshop/unit6-6-2` over `main` (`6990424`), in-session lean mode, run per `workshop/ORCHESTRATOR.md`. Steps 01 to 01b ran in a session of another account and are on the same branch (`status.md` handoff). No pull request yet (ASSIGNMENT judgment call 2). Status: **waiting for the teacher's "merge"**.

## What is on the branch
- **The deck, `unit6/slides-6-2.html`.**
  - 26 slides and 194 frames.
  - 11 graded checks (slides 6 to 12 and 15 to 18; answers B, A, C, A, B, C, A, B, C, A, B) and 3 Predict-now questions on slide 4 (B, C, A), revisited on slide 24.
  - Period 1 is slides 1 to 13 (45.5 min); period 2 is slides 14 to 26 (45.75 min).
  - No mole, molar mass, mass, gram or "Unit 5" on any slide or in any note (your standing word from 6.1).
  - Built by `python3 tools/slides-kit/build.py 6 2`, never hand-edited.
  - **md5 `59b0fc7137194a6bd1c377c33cd8e496` (350,319 bytes, 3,117 lines)**, reproduced by the orchestrator's own rebuild. That is the deck you were sent (`4e7ad758…`) with one dark-theme fix on slide 3 (call 12): the label "mold" moved off the steel rail. No slide text changed.
- **The lesson parts, `tools/slides-kit/parts/lessons/6-2/`.**
  - Six animations with 81 stages in `sims.html`: `partners`, `railWeld`, `rxnTypes`, `sortFlow`, `balBench` and `metalSwap`.
  - The deck generator `gen_slides.py` and `budget.json`.
  - `chem.js` (301 checks), with its independent recomputation `facts.js`.
  - `zoomchecks.js` and `css.css` (`css-62`).
  - The bench: `gen_scratch.py` (83 scratch slides) and `scratch-check.js` (755 assertions).
- **`unit6/blueprint.html`:** the 6.2 numbers only, in seven lines.
  - Section `l62`:
    - the three Slides cells: 6 to 12; 15, 16; 17, 18;
    - the deck line: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
  - The C.9(A) "the five types" matrix cell: "Deck 6.2, slides 6 to 12, 15 to 18".
  - Two unit-wide sentences:
    - "Teacher deck of 21 slides (26 in Lesson 6.1, 26 in Lesson 6.2, 22 in Lesson 6.3).";
    - "The three predictions from slide 3 (slide 4 in deck 6.1, slide 4 in deck 6.2) are revisited on slide 19 (slide 24 in deck 6.1, slide 24 in deck 6.2, slide 20 in deck 6.3)".

  md5 `e69164dd83dd08e3280c3bd0331f4919`. The objectives' wording is unchanged. The 6.3 to 6.6 cards keep their old "Deck: 21 slides" lines until their own decks are rebuilt.
- **`unit6/old-slides/slides-6-2.html`:** the rejected deck, byte for byte (`47ce0368…`, 914,489 bytes), never read. The README's active-deck line names 6.1 and 6.2.
- **Kit records.**
  - `tools/slides-kit/registry.json`: the 6.2 entry (built).
  - The README: 6.2 wherever 6.1 is listed, and the 6.2 cross-check dry run.
  - `docs/handoff-6-2.md`, for decks 6.3 to 6.6. It covers:
    - deck facts and timers;
    - the six animations and the motion rules;
    - the scenes and their scales;
    - the safety badges;
    - the activity series;
    - the color code in both themes;
    - no moles;
    - the answer letters;
    - limitations;
    - what 6.3 picks up;
    - the blueprint form.
- **Unchanged throughout.**
  - The eight reference decks are byte-identical: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`, 5.3 `44876806ce72dfde1cc9639f00d621d2`, 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`, 5.5 `4c00c2f2362c353084281678d3145498`, 6.1 `be282a45170bddce53d8933fc9af9d36`.
  - No shared part, audit, `build.py` or `suite.py` changed. The `unit6` cross-check form read section `l62` with no change.
- **Workshop record.**
  - `ASSIGNMENT.md`, `lessons/6-2.md`, `plan/6-2.md` (revision 4).
  - Briefs 01, 01a, 01b and 02, with their reports and reviews, and `log.md`.
  - The step artifacts (`artifacts/01` to `/02`, with the final sheets in both themes in `artifacts/02/sheets/`). They are removed at the merge and stay in the branch history.

## Suite summary
**The final deck `59b0fc71…`, both themes, with the zoom matrix:** `suite.py 6 2 --theme both --matrix` gives **23 of 23 PASS** (2720.2 s).
- walk: 194 states per theme, max empty 15%;
- back: 194 forward and 194 back per theme;
- fonts, keys (48), readability, print (26 slides, 16 pages), render3d, extras;
- chem: 301 checks;
- timing: 45.5 and 45.75 min;
- supgap: 186 pairs;
- zoom: 784 zoomed states per theme, min fill 61%;
- click: 11 checks, 3 Predict-now questions, 55 assertions;
- layout: **0 intersections in both themes, no baseline**: 5472 boxes per theme, 0 clipped or ellipsized text;
- xcheck: **103 of 103**;
- contact and zoom sheets in both themes.

**The zoom matrix:** 12 of 12 viewport and scale combinations per theme, 279 zoomed states each, **0 fails**.

**Contrast** (`artifacts/02/contrast.txt`):
- every text, chip and badge reads 4.5 : 1 or more in both themes;
- every sphere symbol reads 3 : 1 or more;
- the dark-theme sphere limitations are listed below (call 11).

**The orchestrator's own checks:**
- rebuilt all nine decks (same md5s);
- checked that the blueprint equals the scratch copy on which xcheck gave 103 of 103 before the step;
- read the deck's diff (only the slide 3 label);
- re-ran the ellipsis and mole/mass searches (0 hits);
- checked the matrix count against 6.1;
- read the dark contact sheets and frames, the README diff and the handoff.

## Judgment calls for the teacher (all made; say the word to change any)
Calls 1 to 10 went to you with the deck on 2026-12-10 (reviews 01, 01a and 01b), and you raised none. You confirmed call 8.
1. A reaction's safety badge is not repeated on its own check and answer frames (slides 10, 11, 18). A reaction first seen on a check frame keeps its badge there.
2. The checks on slides 10 and 18 show the equations, not the scenes. Slide 11 keeps its picture of the products.
3. Three bank items are cut to fit 35 words a frame (r5 on slide 10, r7 on slide 11, r11 on slide 18).
4. Two 3-to-4-word step captions are not zoom units; the picture above them is.
5. The activity series card zooms as one unit.
6. The methane start view shows two H atoms at 78% and 80% of their discs, under the 85% rule.
7. "No class activity makes CO." is drawn in the CO answer picture, not as a separate badge.
8. On slide 18 the two Al atoms and the two Fe atoms are spread apart, so each charge badge sits beside its own ion (you confirmed this).
9. Those atoms sit at the lower sides of the oxide unit at scale 0.47. The alternative is a slightly smaller scene (0.4545) with them fully below.
10. On slides 9 and 10, some charge badges sit on a line between two other spheres. Each touches its own ion.
11. **New in step 02.** In the dark theme, bromine (everywhere) and potassium and nitrogen (behind the front plane) read under 3 : 1 on the panel, like CPK carbon in 6.1. Their lit sides and symbols read clearly. They keep the reading's colors; a brighter outline is a shared renderer change for a later kit round.
12. **New in step 02.** Slide 3's "mold" label now sits under the mold, on the panel; on the rail it could not be read in either theme.

The plan's judgment calls 1 to 16 were confirmed with the plan in revision 3: "No repeat. Simulation only. Confirmed, go ahead with brief 01."

## The teacher's changes during the workshop
- **The plan:** "No repeat." Slide 16 asks the reading's Al + CuO instead of 6.1's Al + O₂, and the we do goes back to potassium chlorate. "Simulation only." confirmed the badge on scenes the reading gives no safety line for.
- **Call 8:** confirmed (slide 18's thermite atoms spread apart).
- **"go. I'll check later."**: no remarks on the deck.

The fix rounds 01a and 01b came from the orchestrator's reviews:
- 01a: the readability gate, slide 17's beakers, slide 18's badges and one "mass";
- 01b: slide 18's charge badges.

## Left for later (not in this branch)
None of these blocks this deck.
- **Kit-round items, for you to order:**
  - The dark-theme sphere outlines: CPK carbon (6.1), and now bromine, potassium and nitrogen (call 11). A fix changes the shared sphere renderer.
  - The shared done-card style draws a faint dashed outline (1.53 : 1 light, 1.90 : 1 dark) when a status badge becomes an earlier block of a side column (slide 9 from frame 7). Its text reads 6.94 and 8.75.
  - The 6.1 kit items still stand: the walk audit's mid-regroup shots, slide-row zoom units, and the picked-option style in the shared head.
- **Content outside this workshop:** the blueprint cards of 6.3 to 6.6 still carry the old deck line; each changes with its own deck.

## Merge instruction
1. You say **"merge"**, or ask for changes first. A change reopens a fix brief.
2. On "merge", one short merge-preparation brief (high effort). Its last commit on `workshop/unit6-6-2` does only this:
   - switches on the 6.2 Slides link in `unit6/index.html`, in the same form as 6.1's;
   - removes `workshop/artifacts/`. This workshop has no brief images.

   The orchestrator checks that `main` has not moved (today it is still `6990424`), or merges it and re-runs the rebuild check, then pushes.
3. You merge the branch into `main` through a pull request. The orchestrator opens it only on your word. Nobody but you merges or pushes to `main`.
