# FINAL: Unit 6, Lesson 6.1 deck (Baking soda on a balance)

Workshop on branch `claude/intelligent-hypatia-vu8agw` over `main` (`416ce40`), in-session lean mode, run per `workshop/ORCHESTRATOR.md`. Steps 00 to 01b ran on `claude/funny-wozniak-cgvedj`, which carries the same history (ASSIGNMENT judgment call 7). Pull request: https://github.com/jivishov/texaschemistry/pull/7, merged into `main` on the teacher's word ("merge"). Status: **done**.

**Done 2026-12-09.** The teacher said "merge". Brief 02c switched on the 6.1 Slides link on the Unit 6 page and removed `workshop/artifacts/` and the brief images (review 02c). `main` had not moved since the branch started (`416ce40`), so no reconciliation was needed. Pull request 7 was opened and merged on the teacher's word, as in 5.5 (pull request 6).

## What is on the branch
- **The deck, `unit6/slides-6-1.html`.**
  - 26 slides and 188 frames.
  - 11 graded checks (slides 6 to 12 and 15 to 18) and 3 Predict-now questions (slide 4).
  - Period 1 is slides 1 to 13 (44.5 min); period 2 is slides 14 to 26 (45.0 min).
  - No mole, molar mass or molar-mass sum on any slide or in any note (the teacher's word).
  - Built by `python3 tools/slides-kit/build.py 6 1`, never hand-edited.
  - **md5 `be282a45170bddce53d8933fc9af9d36` (330,837 bytes, 2,996 lines)**, reproduced by the orchestrator's own rebuild. That is step 02's deck (`ee49970f…`) with the two fix rounds on your remarks (02a, slide 11; 02b, slides 17 and 18). They changed scene code only; no slide text changed.
- **The lesson parts, `tools/slides-kit/parts/lessons/6-1/`.**
  - Five animations with 69 stages in `sims.html`: `brickToys`, `rxnAtoms`, `balanceCups`, `balBench` and `wordsToEq`.
  - The deck generator `gen_slides.py` and `budget.json`.
  - `chem.js` (312 checks), with its independent recomputation `facts.js`.
  - `zoomchecks.js`.
  - `css.css` (`css-61`).
  - The bench: `gen_scratch.py` and `scratch-check.js` (568 assertions).
- **`unit6/blueprint.html`:** the 6.1 numbers only, in eight lines.
  - Section `l61`:
    - the four Slides cells: 6 to 8; 9 to 11; 12, 15, 16; 17, 18;
    - the deck line: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
  - The C.9(A) matrix cell: "Deck 6.1, slides 6 to 12, 15 to 18".
  - Two unit-wide sentences:
    - "Teacher deck of 21 slides (26 in Lesson 6.1, 22 in Lesson 6.3).";
    - "The three predictions from slide 3 (slide 4 in deck 6.1) are revisited on slide 19 (slide 24 in deck 6.1, slide 20 in deck 6.3)".

  md5 `d811fe56328dbed29b2b789fd99a10c6`. The objectives' wording is unchanged.
- **`unit6/index.html`:** the 6.1 Slides link switched on, in 5.5's form (step 02c). The 6.2 to 6.6 links stay disabled.
- **`unit6/old-slides/slides-6-1.html`:** the rejected deck, byte for byte (`3fbca194…`, 927,453 bytes). A new `unit6/old-slides/README.md` names it. It was never read.
- **Kit records.**
  - `tools/slides-kit/registry.json`: the 6.1 entry (built).
  - The README: 6.1 wherever 5.5 is listed, the `unit6` cross-check form and its dry run, and the three lines that now name all three forms (review 02 F1, done in fix round 02a).
  - `docs/handoff-6-1.md`, for decks 6.2 to 6.6. It covers:
    - deck facts and timers;
    - the animations and the motion rules;
    - the molecules, scenes and balances;
    - the Unit 6 color code in both themes;
    - no moles in 6.1;
    - the answer letters;
    - limitations;
    - the blueprint form.
- **One audit change:** `tools/slides-kit/audits/xcheck.js` gains the `unit6` form (step 01): the Unit 5 form with the Unit 6 deck line's singular "Checkpoint". The 4.1 to 5.5 parser dry runs are byte-identical.
- **Unchanged throughout.**
  - The seven reference decks are byte-identical: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`, 5.3 `44876806ce72dfde1cc9639f00d621d2`, 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`, 5.5 `4c00c2f2362c353084281678d3145498`.
  - No shared part, `build.py` or `suite.py` changed.
- **Workshop record.**
  - `ASSIGNMENT.md`, `lessons/6-1.md`, `plan/6-1.md` (revision 7).
  - Briefs 01 to 02c, with their reports and reviews, and `log.md`. The images of briefs 01b, 02a and 02b were removed before the merge.
  - The step artifacts (`artifacts/01` to `/02b`, with the final sheets in both themes in `artifacts/02a/sheets/`) and the brief images were removed in step 02c. They stay in the branch history at `752d75b`.

## Suite summary
**The final deck `be282a45…`, both themes:** `suite.py 6 1 --theme both` gives **23 of 23 PASS** (1476.6 s; fonts dark in its own run, PASS).
- walk: 188 states per theme, max empty 25%;
- back: 188 forward and 188 back per theme;
- fonts (both themes), keys (48), readability, print (26 slides, 15 pages), render3d, extras;
- chem: 312 checks (306 at step 02, plus slide 11's gap row and five rows on entering a scene);
- timing: 44.5 and 45.0 min;
- supgap: 186 pairs;
- zoom: 775 zoomed states per theme, min fill 62%;
- click: 11 checks, 3 Predict-now questions, 55 assertions;
- layout: **0 intersections in both themes, no baseline**: 4985 boxes per theme, 49 sphere scenes, and the live moments of slide 12;
- xcheck: **84 of 84**;
- contact and zoom sheets in both themes.

**The zoom matrix** ran once, in step 02 on `ee49970f…`: **12 of 12 viewport and scale combinations per theme, 3048 zoomed states each, 0 fails**. Fix rounds 02a and 02b changed only atom positions inside the scene's unchanged box and the way a scene is entered, so the matrix was not run again (brief 02a); the default zoom audit ran in both themes.

**The dark theme** passed every audit before any change, so no lesson part changed for it. Contrast on the final deck (`artifacts/02/contrast.txt`):
- every text, chip and badge reads 4.5 : 1 or more in both themes;
- every sphere symbol as drawn reads 3 : 1 or more.

**The orchestrator's own checks:**
- rebuilt all eight decks (same md5s);
- read the blueprint diff line by line;
- re-ran xcheck on the real blueprint (84 of 84) and the 6.1 parser dry run;
- read the contrast table, the dark contact sheets, the README diff and the handoff.

In 01d it also re-ran the full light suite (16 of 17; the one failure was xcheck's old blueprint rows, which step 02 cleared).

For 02a and 02b it:
- rebuilt all eight decks again;
- checked that the deck's diff is exactly the scene code's;
- measured slide 11's gap with its own script: 61.6 px at start and break, 19.3 px before;
- replayed Next into slides 17 and 18 in a browser on both decks;
- ran the chem audit on the final deck (312 PASS) and on step 02's deck (14 failures: the new rows catch both remarks).

## Judgment calls for the teacher (all made; say the word to change any)
1. **The matrix cell lists "slides 6 to 12, 15 to 18",** the union of the four objective cells. The plan said "6 to 19", which xcheck's union rule refuses. Slides 13, 14 and 19 still review and practice C.9(A).
2. **The two unit-wide blueprint sentences** carry 6.1's numbers in their parenthesis form. Say "leave them" and they go back to the old wording.
3. **26 slides, not the blueprint's old 21.** RULES 6's lesson shape and four objectives give 26. The blueprint's numbers now point at this deck.
4. **No moles in 6.1** (your word: "Remove the Unit 5 issue."). The deck is done, but two sources still teach moles in 6.1, and both are outside this workshop:
   - the blueprint's wording of objectives 6.1.1 ("particles or of moles") and 6.1.3 ("by adding molar masses"), which stays because the blueprint changes in numbers only;
   - the reading's molar-mass sums and its "Change a subscript" bench.

   The handoff tells 6.2 to 6.6 that 6.1 taught no moles.
5. **The Unit 6 color code.** The legend on slide 5 prints the five entries 6.1 uses. `--accent` stays reserved for moles. Coefficients and tallies are the particles violet, subscripts stay ink, and masses are amber.
6. **Answer letters vary** (your answer "Vary letters"): checks A 3 times, B 4 times and C 4 times; Predict now B, C, A.
7. **The picked-option style** (your first 01b remark) lives in 6.1's own CSS. Making it the default for every deck is a later kit change for you to order.
8. **Slide 6's caption** reads "Their bonds break apart." (the reading: "Their bonds break."). Three words could not fill 60% of the slide when zoomed.
9. **Lomonosov (slide 10)** follows the blueprint: "It was not published at the time." The reading says "was never published".
10. **The vinegar start** is the one named exception to the 85% sphere rule. Acetic acid's acidic H shows 0.788 of its disc with its whole symbol; the best possible is 0.836.
11. **Slide 11's acetic acid moved 35 pm left and 30 pm up** (your remark 02a), not 50 pm left alone. The small rise reaches the 60 px gap (61.6 px) with the scene's box unchanged, so nothing else on slide 11 moves. Straight left would widen the scene by 10 px.
12. **Entering a scene is a cut** (your remark 02b). On slides 17 and 18 the separate atoms, the equation and the tally appear at once, where the whole picture used to fade in over 0.9 s. The caption below still fades in as on every frame.

## The teacher's changes during the workshop
- **Review 01's question:** vary the answer letters (fix round 01a).
- **Six remarks on the deck (fix round 01b):**
  - the picked option made obvious;
  - symmetric water;
  - no Unit 5 card;
  - the bag's arrows inside the bag;
  - no overlapping atoms on any slide;
  - slower, smooth regrouping.
- **Answers to review 01b (fix rounds 01c and 01d):**
  - no moles or molar mass anywhere;
  - curved atom paths on slide 6 and the other regroups.
- **"Go with step 02."**
- **Two remarks on the accepted deck:**
  - more space between acetic acid and the baking soda on slide 11 (fix round 02a);
  - the proper order on slide 18: separate atoms first, then MgO on your click; slide 17 had the same fault (fix round 02b).

## Left for later (not in this branch)
None of these blocks this deck.
- **Kit-round items, for you to order:**
  - CPK carbon reads 2.24 : 1 on the dark panel. Its lit side and white symbol carry it, as in 5.5. A fix changes the shared sphere renderer.
  - White H spheres use the renderer's own stroke; a `--line` outline would be a shared change.
  - Slide 13's summary table zooms by column, not by row; this is a runtime limit.
  - The walk audit's 1100 ms wait photographs four regroup frames mid-motion; their settled states are checked by other audits.
  - The picked-option style could move into the shared head.
- **Content outside this workshop:**
  - the moles wording in the blueprint's 6.1 objectives and the reading (call 4);
  - the reading's Lomonosov sentence (call 9).
- **Seen in review, no change:**
  - a double tap on slide 6 takes about 4 s to settle;
  - the legend's fifth entry wraps to a second line;
  - slide 8 frame 4's two H₂ molecules stand about 25 px apart;
  - at slide 11's start, the reactants sit a little left of centre, so the scene keeps one box for all four keys.

## Merge instruction
1. You say **"merge"**, or ask for changes first. A change reopens a fix brief.
2. On "merge", one short merge-preparation brief (high effort). Its last commit on `claude/intelligent-hypatia-vu8agw` does only this:
   - switch on the 6.1 Slides link in `unit6/index.html`, in the same form as 5.5's on the Unit 5 page (`<a href="slides-6-1.html">Slides</a>`);
   - remove `workshop/artifacts/` and the images in `workshop/briefs/01b/` (six), `02a/` (one) and `02b/` (three).

   The orchestrator checks that `main` has not moved (or merges it and re-runs the rebuild check), then pushes.
3. You merge the branch into `main` through a pull request, which the orchestrator opens only on your word. Nobody but you merges or pushes to `main`.
