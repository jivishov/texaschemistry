# FINAL: Unit 6, Lesson 6.3 deck (Acid-base, precipitation and redox reactions)

Workshop on branch `claude/blissful-feynman-5frtxo` over `main` (`f006f54`), in-session lean mode, run per `workshop/ORCHESTRATOR.md`.
- Step 01 ran in this session.
- Fix rounds 01a and 02a and the final step 02 each ran in their own cloud session, at the teacher's request.

Status: **merged into `main` on the teacher's word of 2026-12-16** ("Merge into main and switch on the slides link."), merge commit `6ff12f8`, with the 6.3 Slides link on the Unit 6 page. No pull request (the teacher asked for the merge).

`main` has moved since the base. It is now at `ddb112b`, after 6.2's fix round 02d (slide 18's weld pour, deck `d6bab391`, 201 frames). See "Merge instruction".

## What is on the branch
- **The deck, `unit6/slides-6-3.html`.**
  - 26 slides and 186 frames, 85 animation stages in five animations.
  - 11 graded checks (slides 6 to 12 and 15 to 18; answers C, A, B, A, C, B, A, C, B, A, B) and 3 Predict-now questions on slide 4 (A, C, B), revisited on slide 24.
  - Period 1 is slides 1 to 13 (45 min); period 2 is slides 14 to 26 (46 min).
  - No mole, molar, mass, gram or "Unit 5" on any slide or in any note (your standing word from 6.1).
  - Built by `python3 tools/slides-kit/build.py 6 3`, never hand-edited.
  - **md5 `5a2509cce625d89cd171bbe7ccbf23be` (382,980 bytes, 3,328 lines)**, reproduced by the orchestrator's own rebuild.
  - Deck history: step 01 `ace61a76…`, 01a `cc3e05c2…`, 02 `19097b01…`, 02a `5a2509cc…`.
- **The lesson parts, `tools/slides-kit/parts/lessons/6-3/`.**
  - Five animations with 85 stages in `sims.html`: `movers` (the hook, no chemistry), `beakers`, `rxnScenes` (silver, vinegar, copper, halogen, mgo), `oxNum` and `sortKinds`.
  - The deck generator `gen_slides.py` (its output `slides.html`) and `budget.json`.
  - `chem.js` (300 checks), with its independent recomputation `facts.js`, which reads `unit6/reading-6-3.html` with its own parser.
  - `zoomchecks.js` and `css.css` (`css-63`).
  - The bench: `gen_scratch.py` (85 scratch slides, 91 frames, `scratch.html`) and `scratch-check.js` (769 assertions).
- **`unit6/blueprint.html`:** the 6.3 numbers only, in seven lines.
  - Section `l63`:
    - the three Slides cells: 6 to 9; 10 to 12; 15 to 18;
    - the deck line: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
  - The C.9(B) matrix cell: "Deck 6.3, slides 6 to 12, 15 to 18".
  - Two unit-wide sentences:
    - "(26 in Lesson 6.1, 26 in Lesson 6.2, 26 in Lesson 6.3)";
    - "(slide 4 in deck 6.1, slide 4 in deck 6.2, slide 4 in deck 6.3) are revisited on slide 19 (slide 24 in deck 6.1, slide 24 in deck 6.2, slide 24 in deck 6.3)".

  md5 `5079a9992d036bee097bf0ca6a7e5645`, LF. The objectives' wording is unchanged. The 6.4 to 6.6 cards keep their old deck lines until their own decks are rebuilt.
- **`unit6/old-slides/slides-6-3.html`:** the rejected deck, byte for byte (`4da46846…`, 924,578 bytes), never read. The README's active-deck line names 6.1, 6.2 and 6.3.
- **Kit records.**
  - `tools/slides-kit/registry.json`: the 6.3 entry (built).
  - The README: 6.3 wherever 6.2 is listed, and the 6.3 cross-check dry run.
  - `docs/handoff-6-3.md`, for decks 6.4 to 6.6. It covers:
    - deck facts and timers;
    - the five animations;
    - the scenes, their scales and re-placed particles;
    - the band room;
    - the safety badges;
    - the color code in both themes, including the beaker marks;
    - no moles;
    - the answer letters;
    - known limitations;
    - the blueprint form.
- **`unit6/index.html`:** the 6.3 row's Slides link is switched on (`slides-6-3.html`), in the same form as 6.1's and 6.2's, beside Reading and Missions (one line, CRLF kept).
- **Unchanged throughout.**
  - The nine reference decks are byte-identical: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`, 5.3 `44876806ce72dfde1cc9639f00d621d2`, 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`, 5.5 `4c00c2f2362c353084281678d3145498`, 6.1 `be282a45170bddce53d8933fc9af9d36`, 6.2 `d3ae7f9edff1f52db00c43714aad4fa1` (6.2 as of the base; on `main` it is now `d6bab391`, see the merge).
  - No shared part, audit, `build.py` or `suite.py` changed.
- **Workshop record.**
  - `ASSIGNMENT.md`, `lessons/6-3.md`, `plan/6-3.md` (revision 2).
  - Briefs 01, 01a, 02 and 02a, with their reports and reviews, and `log.md`.
  - The step artifacts (`artifacts/01` to `/02a`, 38 MB). Removed at the merge; they stay in the branch history at `7bb9395`. No brief images.

## Suite summary
**The final deck `5a2509cc…`, both themes** (02a, the implementer's run): `suite.py 6 3 --theme both` gives **23 of 23 PASS** (1480.0 s).
- walk: 186 states per theme, max empty 32% (s12 f4);
- back: 186 forward and 186 back per theme;
- fonts, keys (48), readability, print (26 slides, 16 pages), render3d, extras;
- chem: 300 checks, light through the suite, and dark by the direct run (`node chem.js dark`; the suite passes `chem` no theme, see "Left for later");
- timing: 45 and 46 min;
- supgap: 145 pairs;
- zoom: 729 zoomed states per theme;
- click: 11 checks, 3 Predict-now questions, 55 assertions;
- layout: **0 intersections in both themes, no baseline**, 0 clipped or ellipsized text;
- xcheck: **111 of 111**;
- contact and zoom sheets in both themes.

**The zoom matrix** (step 02, deck `19097b01`, with the same layout): 12 of 12 viewport and scale combinations per theme, 271 zoomed states each, **0 fails**. 02a changed only the colors of the beaker marks in the dark theme, so the matrix was not re-run (brief 02a).

**The bench:** `scratch-check.js` 769 assertions PASS. The bench suite (walk, back, fonts, render3d, layout, zoom) gives 6 of 6.

**Contrast** (step 02 `artifacts/02/contrast.txt`, 02a `artifacts/02a/contrast.txt`, in the branch history):
- The canvas texts, chips and marks read 5.21 : 1 or more light and 5.48 dark.
- The charge badges read 5.47 or more, and the oxidation-number chips 13.46 or more.
- After a Predict-now pick, the unpicked options are dimmed to 2.28 light and 3.42 dark (ruled, as in 6.1 and 6.2).
- Every sphere symbol reads 3.19 : 1 or more.
- Every beaker mark inside a liquid reads 4.79 : 1 or more light and 3.62 : 1 or more dark, measured from the drawn pixels by `chem.js`.
- In the dark theme, the CPK edges of C, Br, K and N read under 3 : 1 on the panel (named limitation, as in 6.1 and 6.2).

**The orchestrator's own checks (reviews 01 to 02a):**
- Rebuilt every deck at each review: the nine reference md5s unchanged, 6.3 equal to the repo deck.
- Read every contact, zoom and bench sheet, and full frames and 2× crops of every fixed place.
- Read every student line against plan revision 2 and the reading.
- Re-ran parts of the suite at each review. At 02a:
  - light pixel identity on slides 3 and 6, 18 of 18;
  - `chem.js` dark, 300 PASS;
  - `suite.py 6 3 --theme both --only walk,layout,chem,xcheck,timing`, 7 of 7.
- Ran a trial merge with today's `main` (below).
- Re-ran the ellipsis and mole/mass searches (0 hits).

## Judgment calls for the teacher (all made; say the word to change any)
The plan's judgment calls 1 to 16 were confirmed with revision 2: "Confirm". The reviews added six:
1. Slide 8's check stem is "Which is the acid?". The equation stands on the canvas beside it, because the full stem put the frame at 50 words.
2. Slide 6's answer line is "C. New substances.". The drawing beside it labels "gray crystals: silver" and "blue: Cu²⁺ ions", and the C feedback gives the full sentence.
3. Slide 9's equation shows on frames 5 and 6, beside the rule card, not under the full-width scene.
4. Slides 15 and 17: the numbers frame shows the equation once, in the oxidation-number picture, with the tally beside it.
5. On slide 15 frame 6 and slide 17 frame 5 the tally keeps its height, so only the equation leaves. You approved it with "implement your recommendations".
6. In both themes, every mark inside a beaker's liquid on slides 3 and 6 is outlined in a fixed dark ink (the light theme's ink). The light theme is unchanged to the pixel, and the dark theme reads 3.62 : 1 or more.

Two review rulings kept 6.1's and 6.2's practice:
- The Predict-now picked style dims the other options to 0.4.
- The dark-theme CPK edges are unchanged.

## The teacher's words during the workshop
- "Critically review your plan for fidelity and refine where needed." This produced plan revision 2:
  - the reading's own plain sentences;
  - the checks as the bank writes them;
  - the copper scene's geometry;
  - the oxidation-number engine;
  - the vinegar charges;
  - the safety badges;
  - the reading's "Two questions" box on slide 18;
  - the you-do rows taken off the missions.
- "Confirm": plan revision 2 and calls 1 to 16.
- "Start fix round 01a in a new thread/session."
- "Release step 02 and implement your recommendations in a new thread/session." This adopted call 5.
- "Start fix round 02a in a new session."
- No remarks on the deck itself so far.

The fix rounds came from the orchestrator's reviews:
- **01a:**
  - slide 19's you-do rows touched across lines;
  - slides 15 and 17 drew their equation twice;
  - slide 9's notes.
- **02a:**
  - the dark-theme beaker marks;
  - `chem.js` ran light only.

## Left for later (not in this branch)
None of these blocks this deck.
- **Kit-round items, for you to order:**
  - **`suite.py` passes no theme to the lesson `chem` audits** (report 02a, open question 1). A `--theme dark` or `--theme both` run checks the chemistry in the light theme only. 6.3's `chem.js` reads the theme; the others do not yet. The fix is a one-line change to the shared `suite.py`, plus re-running every suite.
  - The dark-theme CPK edges: carbon (6.1), and bromine, potassium and nitrogen (6.2, 6.3). A fix changes the shared sphere renderer.
  - The layout audit's motion-on pass samples live stages only. On 6.3, as on 6.1 and 6.2, it measures 0 frames; the glides are covered by `scratch-check.js` on the bench.
  - The walk audit's shots catch the regroups in motion, with their badges faded out (a 6.1 kit item). The settled keys are checked by layout, chem, zoom and the bench.
  - 6.2's FINAL kit items still stand: the done-card dashed outline, `fitLayout` measuring a column during the entrance animation, slide-row zoom units, the picked-option style, and 6.1's footer cues.
- **Content outside this workshop:** the blueprint cards of 6.4 to 6.6 still carry the old deck line; each changes with its own deck.

## Merge instruction (done 2026-12-16)
The teacher's word of 2026-12-16: "Merge into main and switch on the slides link."

`main` had moved from the base `f006f54` to `ddb112b` (6.2's 02d), so the merge went in three commits:
1. **`97bfe82`:** `origin/main` merged into this branch.
   - The code and the decks merged cleanly.
   - The workshop record's conflicts were resolved this way:
     - `status.md` and `FINAL.md`: this branch's;
     - `log.md`: both sides' lines, `main`'s 6.2 02d lines first (all 2026-12-15), then 6.3's;
     - `plan/6-2.md` and 6.2's 02d brief and review: removed, as this workshop's setup removed 6.2's record. They stay in `main`'s history.
2. **`1907d52`, the merge preparation:**
   - the 6.3 Slides link switched on in `unit6/index.html`;
   - `workshop/artifacts/` removed (it stays in the history at `7bb9395`).
3. **`6ff12f8`:** the branch merged into `main` with `--no-ff`, and `main` pushed.

Checks on the merge commit:
- All ten decks rebuild to their md5s: 6.2 `d6bab391e43f70dd5f4ff86cb0fa5896`, 6.3 `5a2509cce625d89cd171bbe7ccbf23be`, and the eight others as above.
- The blueprint is `5079a999`.
- The Unit 6 page's Slides links read 6.1, 6.2 and 6.3, with 6.4 to 6.6 still disabled. Clicking the 6.3 link opens the deck (26 slides).
- Before the merge, on the same tree, the 6.1 and 6.2 cross-checks passed (84 of 84 and 103 of 103).
