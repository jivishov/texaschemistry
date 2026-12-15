# FINAL: Unit 6, Lesson 6.2 deck (Types of reactions and the activity series)

Workshop on branch `workshop/unit6-6-2` over `main` (`6990424`), in-session lean mode, run per `workshop/ORCHESTRATOR.md`. Steps 01 to 01b ran in a session of another account and are on the same branch (`status.md` handoff). Status: **merged into `main` on the teacher's word of 2026-12-14** ("push it to the main, and update the slides on lesson 6.2 next to the reading material, and make the link active"), after fix rounds 02a (the teacher's six remarks) and 02b (a second fidelity review). No pull request (the teacher asked for the push). **Fix rounds 02c and 02d** (2026-12-15, the teacher's remarks on slides 6 and 18) merged the same way.

## What is on the branch
- **The deck, `unit6/slides-6-2.html`.**
  - 26 slides and 201 frames, 88 animation stages.
  - 11 graded checks (slides 6 to 12 and 15 to 18; answers B, A, C, A, B, C, A, B, C, A, B) and 3 Predict-now questions on slide 4 (B, C, A), revisited on slide 24.
  - Period 1 is slides 1 to 13 (45.75 min); period 2 is slides 14 to 26 (45.75 min).
  - No mole, molar mass, mass, gram or "Unit 5" on any slide or in any note (your standing word from 6.1).
  - Built by `python3 tools/slides-kit/build.py 6 2`, never hand-edited.
  - **md5 `d6bab391e43f70dd5f4ff86cb0fa5896` (375,330 bytes, 3,280 lines)**, reproduced by the orchestrator's own rebuild. Step 02's deck (`59b0fc71…`) plus the teacher's six remarks (02a, `895b03af…`), the fidelity fixes (02b, `33926c8e…`), slide 6's start-on-press frames (02c, `d3ae7f9e…`) and slide 18's (02d).
- **The lesson parts, `tools/slides-kit/parts/lessons/6-2/`.**
  - Six animations with 88 stages in `sims.html`: `partners`, `railWeld`, `rxnTypes`, `sortFlow`, `balBench` and `metalSwap`.
  - The deck generator `gen_slides.py` and `budget.json`.
  - `chem.js` (327 checks), with its independent recomputation `facts.js`.
  - `zoomchecks.js` and `css.css` (`css-62`).
  - The bench: `gen_scratch.py` (91 scratch slides) and `scratch-check.js` (820 assertions).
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
- **`unit6/index.html`:** the 6.2 row's Slides link is switched on (`slides-6-2.html`), in the same form as 6.1's, beside Reading and Missions.
- **Unchanged throughout.**
  - The eight reference decks are byte-identical: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`, 5.3 `44876806ce72dfde1cc9639f00d621d2`, 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`, 5.5 `4c00c2f2362c353084281678d3145498`, 6.1 `be282a45170bddce53d8933fc9af9d36`.
  - No shared part, audit, `build.py` or `suite.py` changed. The `unit6` cross-check form read section `l62` with no change.
- **Workshop record.**
  - `ASSIGNMENT.md`, `lessons/6-2.md`, `plan/6-2.md` (revision 4).
  - Briefs 01, 01a, 01b, 02, 02a, 02b, 02c and 02d, with their reports and reviews, and `log.md`.
  - The step artifacts (`artifacts/01` to `/02d`) and the teacher's screenshots in `briefs/02a/`. They are removed at the merge and stay in the branch history.

## Suite summary
**The final deck `d6bab391…`, both themes, with the zoom matrix** (review 02d): `suite.py 6 2 --theme both --matrix` on `d93c0e74…` (the same deck but one teacher note) gives 22 of 23 PASS (3022.9 s), the one fail being xcheck's unlisted "slide 3" in that note; after the note was corrected, every audit that reads notes, cues or frame text was re-run on `d6bab391…`: **all PASS, xcheck 103 of 103**.
- walk: 201 states per theme, max empty 15%;
- back: 201 forward and 201 back per theme;
- fonts, keys (48), readability, print (26 slides, 17 pages), render3d, extras;
- chem: 327 checks;
- timing: 45.75 and 45.75 min;
- supgap: 186 pairs;
- zoom: 819 zoomed states per theme;
- click: 11 checks, 3 Predict-now questions, 55 assertions;
- layout: **0 intersections in both themes, no baseline**, 0 clipped or ellipsized text;
- xcheck: **103 of 103**;
- contact and zoom sheets in both themes.

**The zoom matrix:** 12 of 12 viewport and scale combinations per theme, 279 zoomed states each, **0 fails**.

**Contrast** (step 02, `artifacts/02/contrast.txt`, in the branch history): every text, chip and badge reads 4.5 : 1 or more in both themes; every sphere symbol 3 : 1 or more; the dark-theme sphere limitations are call 11.

**The orchestrator's own checks (reviews 02b to 02d):**
- rebuilt all nine decks (the eight reference md5s unchanged, 6.2 equal to the repo deck);
- read the suite and matrix records line by line;
- read the frame-text, cue and notes diffs in full (02b against 02a: only the seven items; 02c against 02b: only slide 6);
- read the slide 6 press filmstrip and start frames (02c), and captured slide 18's start frame and pour filmstrip (02d);
- ran the 02d suite, bench and reruns itself (the implementer's run stopped before them) and corrected one slide 18 note (review 02d);
- read the slide 7 press shots (badge on f7 and f8), slide 24 f7 and slide 5 f2;
- re-ran the ellipsis and mole/mass searches (0 hits).

## Judgment calls for the teacher (all made; say the word to change any)
Calls 1 to 10 went to you with the deck on 2026-12-10 (reviews 01, 01a and 01b), and you raised none. You confirmed call 8.
1. A reaction's safety badge is not repeated on its own check and answer frames (slides 10, 11, 18). A reaction first seen on a check frame keeps its badge there.
2. The checks on slides 10 and 18 show the equations, not the scenes. Slide 11 keeps its picture of the products.
3. Three bank items are cut to fit 35 words a frame (r5 on slide 10, r7 on slide 11, r11 on slide 18).
4. Two 3-to-4-word step captions are not zoom units; the picture above them is.
5. The activity series card zooms as one unit.
6. ~~The methane start view shows two H atoms at 78% and 80% of their discs.~~ Replaced by call 13 (02a).
7. "No class activity makes CO." is drawn in the CO answer picture, not as a separate badge.
8. On slide 18 the two Al atoms and the two Fe atoms are spread apart, so each charge badge sits beside its own ion (you confirmed this).
9. Those atoms sit at the lower sides of the oxide unit at scale 0.47. The alternative is a slightly smaller scene (0.4545) with them fully below.
10. ~~On slides 9 and 10, some charge badges sit on a line between two other spheres.~~ Replaced by call 14 (02a).
11. **New in step 02.** In the dark theme, bromine (everywhere) and potassium and nitrogen (behind the front plane) read under 3 : 1 on the panel, like CPK carbon in 6.1. Their lit sides and symbols read clearly. They keep the reading's colors; a brighter outline is a shared renderer change for a later kit round.
12. **New in step 02.** Slide 3's "mold" label now sits under the mold, on the panel; on the rail it could not be read in either theme.
13. **New in 02a.** Slide 11: methane is drawn in a symmetric view; no H sits over the C. The two back H show 77% of their discs, under the 85% rule, because no turn gives both.
14. **New in 02a.** Slides 9 and 10: each compound's charge badges sit on top of its ions, level, so each compound reads as one unit.
15. **New in 02b.** Slide 24's sample: "For example, C, H and O fuels burn completely to CO₂ and H₂O." (the brief's wording counted 15 words by the audit).
16. **New in 02b.** Slide 7's rule frame keeps the burning magnesium picture; the card compacts to its tag with the safety badge under it, and the magnesium nitride card compacts to its tag (its text was on the frame before).
17. **New in 02c.** Slide 6's play frames carry one neutral label, "the move", so each start frame's cue reads "Next ▶ the move"; each pattern frame's 0.25 min is split 0.125 and 0.125.
18. **New in 02d.** Slide 18's weld opens on the `clamp` stage (slide 3's picture before the pour) with the band row showing and its caption hidden, so the drawing does not shift at the press; the caption arrives with the pour. 0.5 min split 0.25 and 0.25.

The plan's judgment calls 1 to 16 were confirmed with the plan in revision 3: "No repeat. Simulation only. Confirmed, go ahead with brief 01."

## The teacher's changes during the workshop
- **The plan:** "No repeat." Slide 16 asks the reading's Al + CuO instead of 6.1's Al + O₂, and the we do goes back to potassium chlorate. "Simulation only." confirmed the badge on scenes the reading gives no safety line for.
- **Call 8:** confirmed (slide 18's thermite atoms spread apart).
- **"go. I'll check later."**: no remarks on the deck at step 02.
- **Six remarks on 2026-12-11 (fix round 02a):** a more realistic weld drawing on slides 3 and 18; the Mg and O atoms on slide 7's burning magnesium frames; each ionic compound as one unit on slides 9 and 10 (badges level on top); every equation on one line or broken only after its arrow; methane's H atoms on slide 11; a dot after each item number from slide 12.
- **Slide 6 on 2026-12-15 (fix round 02c):** "The animated actions in "Five patterns" load too fast on the slide load and viewer misses the initial state of the squares. Make them start on click." Asked, the teacher chose the next clicker press: each of the five patterns opens with its tiles at rest, and the next press plays the move (195 to 200 frames; slide 6 stays 4.25 min).
- **Slide 18 on 2026-12-15 (fix round 02d):** "Do the same for the slide 18 weld pour": the weld opens at rest (mold and crucible, the safety badge) and the next press plays the pour (200 to 201 frames; slide 18 stays 5.0 min).
- **A second fidelity review on 2026-12-14 (fix round 02b):** the burning magnesium safety badge on every frame that shows it (slide 7 f5 to f8); a shorter `mgo` caption; five footer cues that named the answer of the next frame ("cut in", "no", "yes", "C", "Al") made neutral; slide 24's sample and answer-1 reason made exact; slide 5's displacement meaning in one sentence; notes (scales, "O=O", the dark-theme particle color, "Count the atoms aloud").

The fix rounds 01a and 01b came from the orchestrator's reviews:
- 01a: the readability gate, slide 17's beakers, slide 18's badges and one "mass";
- 01b: slide 18's charge badges.

## Left for later (not in this branch)
None of these blocks this deck.
- **Kit-round items, for you to order:**
  - The dark-theme sphere outlines: CPK carbon (6.1), and now bromine, potassium and nitrogen (call 11). A fix changes the shared sphere renderer.
  - The shared done-card style draws a faint dashed outline (1.53 : 1 light, 1.90 : 1 dark) when a status badge becomes an earlier block of a side column (slide 9 from frame 7). Its text reads 6.94 and 8.75.
  - The 6.1 kit items still stand: the walk audit's mid-regroup shots, slide-row zoom units, and the picked-option style in the shared head.
  - **The runtime measures a column during the entrance animation** (report 02b, open question 1). On a forward press, `fitLayout` counts `fadeUp`'s 18 px start offset as overflow and compacts an earlier card that a jump keeps whole: 10 frames per theme in 6.2 (s7f7, s8f6, s9f6, s11f6, s16f6, s17f7, s17f8, s18f5, s19f7, s24f8). No safety badge is hidden (6.2's slide 7 is handled in its lesson CSS). The jump-based audits do not see it; a press-based layout check would. The fix is in `02-runtime.html` and changes every deck's bytes. On s24f8 the note's "the whole sample is on screen" is true by a jump, not after a press.
  - 6.1's footer cues may name the next frame's answer, the pattern fixed in 6.2 by 02b item 3 (6.1 not changed here).
- **Content outside this workshop:**
  - the blueprint cards of 6.3 to 6.6 still carry the old deck line; each changes with its own deck;
  - `unit6/missions-6-2.html` "Balance them" says "One equation of each kind" with 4 single-replacement and 2 combustion items, while the blueprint says "one skeleton of each type". The deck does not touch the missions page.

## Merge instruction (done 2026-12-14; again for 02c and 02d on 2026-12-15)
The teacher's word of 2026-12-14 replaced the "merge" and pull-request steps: push to `main`, with the 6.2 Slides link active beside Reading.
1. The merge-preparation commit on `workshop/unit6-6-2`:
   - switches on the 6.2 Slides link in `unit6/index.html`, in the same form as 6.1's (`<a href="slides-6-2.html">Slides</a>`, CRLF kept);
   - removes `workshop/artifacts/` and the screenshots in `workshop/briefs/02a/`. Both stay in the branch history.
2. `main` had not moved (`6990424`, the merge base). The branch is merged with `--no-ff` and `main` is pushed. The rebuild check is re-run on the merge commit.
