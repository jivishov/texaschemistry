# FINAL: Unit 6, Lesson 6.6 deck (Splitting water: gas volumes and percent yield)

Workshop on branch `claude/optimistic-hopper-yd68be`. Base `main` `85b952c`; `main` had not moved by the first merge (checked 2026-12-22). Before the second merge `main` was at `ac18fb2` (lesson UI previews, files under `mockups/` only; none overlaps this branch). Run per `workshop/ORCHESTRATOR.md`, in-session lean mode. Every step ran in this session.

Status: **merged into `main` twice, each on the teacher's word.**
- First merge, 2026-12-22 ("merge when done"): merge commit `736811c`, with the 6.6 Slides link on the Unit 6 page.
- After the post-merge fidelity review ("Critically review your work for fidelity and refine where need."), fix rounds 03 (deck 6.6) and 04 (deck 6.5's zoom crops, which the teacher added: "Fix this and then merge it") ran on the branch. Second merge, 2026-12-23: merge commit `148464c`.

No pull request (the teacher asked for the merges). Neither merge had a conflict.

## What is on the branch

- **The deck, `unit6/slides-6-6.html`.**
  - 26 slides, 176 frames, 53 animation stages in six animations.
  - 11 graded checks on slides 6 to 12 and 15 to 18, answers B, C, A, B, A, C, B, A, C, B, A.
  - 3 Predict-now questions on slide 4 (A, C, B), revisited on slide 24.
  - Period 1 is slides 1 to 13 (46.25 min); period 2 is slides 14 to 26 (46.5 min).
  - Checkpoints on slides 20 to 23, the CER exit ticket on 24, the self-rating on 25.
  - Built by `python3 tools/slides-kit/build.py 6 6`, never hand-edited.
  - **md5 `0b10674de0ee21a70fd5026821398223` (426,446 bytes, 3,521 lines)**, reproduced by the orchestrator's own rebuild.
  - Deck history: step 01 `85216687…`; step 02 `7c1a9eec…` (slide 2's footer "Reading §6.6 opener" on one line; slide 10's answer line with "L/mol" on both values); round 03 `7864a354…` (zoom crops and re-flow, slide 12's answer line "B. 0.1000 mol H₂O₂ → 0.0500 mol O₂ × 24.5 L/mol = 1.22 L.", slide 19's "Slide 12, at 25 °C and 1 atm, gave 1.22 L.", notes quotations); round 04 `0b10674d…` (slide 19's we-do question without "again, now", for the 35-word budget).
  - **Zoom:** every zoomed canvas part holds its own labels whole and stops before its neighbours' text (round 03 scan: 288 sliced labels to 0 at three viewports and in dark); no re-flowed box covers another or runs past its card (12 and 17 to 0). Line pieces of neighbouring drawings (arc ends, a tube's connector) still show at some crop edges where drawings touch: 277 cuts, no text.
- **The lesson parts, `tools/slides-kit/parts/lessons/6-6/`.**
  - `sims.html`, with six animations:
    - `pump`: the hook, party balloons from a hand pump, an everyday model with its limit stated, no chemistry;
    - `hofmann`: the reading's Hofmann apparatus, the two tubes filling 2 : 1, labeled as a simulation with the teacher-demonstration badge;
    - `rxnScenes`: the reading's electrolysis in 3D (bonds break, atoms regroup) and the four molecules of the reading's molecule viewer, with the model caption "not the mechanism";
    - `gasBoxes`: equal-volume boxes for H₂ + Cl₂, the propane stove, Avogadro's molecule count, the three molar volumes with their conditions, and the summary;
    - `stoichMap`: 6.4's and 6.5's conversion map, with the liters paths ("× 24.5 L/mol", "25 °C and 1 atm"; "× 22.71 L/mol", "0 °C and 100 kPa") and the theoretical and percent yield rows;
    - `yieldLab`: the reading's precipitation lab (mix, pour, filter, weigh, bars), the wet solid (115.4%) and the torn filter (80.9%).
  - The deck generator `gen_slides.py` (its output is `slides.html`) and `budget.json`.
  - `chem.js` (218 checks, light and dark), with `facts.js`, an independent recomputation from `unit6/reading-6-6.html`. It also runs the reading's own `U2.chem.mmText`, `U2.rxn.massToMass`, `U2.rxn.percentYield` and `U2.rxn.gasVolume`. It asserts that every molar volume on screen carries its conditions, and that no "STP" or "22.4" alone appears on any slide, feedback line or canvas. The notes are not checked.
  - `zoomchecks.js` and `css.css` (`css-66`).
  - The bench: `gen_scratch.py` (54 scratch slides) and `scratch-check.js` (519 assertions).
- **`unit6/blueprint.html`:** the 6.6 numbers only, nine edits on eight lines.
  - Section `l66`: the Slides cells 6 to 9; 10 to 12; 15 to 18; the deck line "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.".
  - Matrix: "C.9(C) gas volume relationships" "Deck 6.5, slide 18; Deck 6.6, slides 6 to 12"; "C.9(C) percent yield" "Deck 6.6, slides 15 to 18".
  - The two unit-wide sentences, now naming "26 in Lesson 6.6", "slide 4 in deck 6.6" and "slide 24 in deck 6.6".
  - md5 `10f67a996e6a55a5a14fed9a360421a8`, 63,271 bytes, LF.
  - The objectives' wording is unchanged. `xcheck.js` is unchanged: 6.5's several-rows rule already reads the two C.9(C) rows together.
- **`unit6/old-slides/slides-6-6.html`:** the rejected deck, byte for byte (`bddeeaab…`, 938,863 bytes), never read. The README's active-deck line names 6.1 to 6.6.
- **Kit records.**
  - `tools/slides-kit/registry.json`: the 6.6 entry, built (step 01; `blueprint.next` is `"case"`, the case-file section).
  - The README: 6.6 wherever 6.5 is listed, and the 6.6 cross-check dry run.
  - `docs/handoff-6-6.md`, for the Unit 6 case file and Unit 7. It covers:
    - deck facts, timers and the clicker map;
    - the six animations and their stages, motion and reduced motion;
    - the 3D electrolysis and its sizes, the boxes, the map's liters paths and yield row, the yield lab and its runs;
    - safety badges and the color code, with contrast in both themes;
    - answer letters, readability and known limitations;
    - notes for the case file and Unit 7, and the blueprint form.
- **`unit6/index.html`:** the 6.6 row's Slides link is switched on (`slides-6-6.html`), in the same form as 6.1 to 6.5, beside Reading and Missions (one line, CRLF kept).
- **Unchanged throughout.**
  - The eleven other reference decks are byte-identical:
    - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
    - 4.2 `c3fa219a806963f9a66c3baf643153f4`
    - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
    - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
    - 5.3 `44876806ce72dfde1cc9639f00d621d2`
    - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
    - 5.5 `4c00c2f2362c353084281678d3145498`
    - 6.1 `be282a45170bddce53d8933fc9af9d36`
    - 6.2 `d6bab391e43f70dd5f4ff86cb0fa5896`
    - 6.3 `5a2509cce625d89cd171bbe7ccbf23be`
    - 6.4 `6304c51deec914c3d57f4e020f518264`
  - No shared part, audit, `build.py` or `suite.py` changed. No reading changed.
- **Deck 6.5, `unit6/slides-6-5.html` (round 04, the teacher's addition):** md5 `c447f0ac53818b335719ec7ec65df645` (357,421 bytes; was `2b86fe65…`).
  - Only the zoom changed: round 03's method ported to its five animations (`parts/lessons/6-5/sims.html`), three re-flow rules (`css.css`), one unit merged and one added (`zoomchecks.js`), and a paragraph in `docs/handoff-6-5.md`.
  - Scan: 422 sliced labels to 0 at three viewports and in dark; re-flow past-border 32 to 0. Line pieces of neighbouring drawings remain at some crop edges: 210 cuts, no text.
  - The orchestrator's own check: all 168 frames at rest are pixel-identical to before in both themes, and no frame's text changed.
- **Workshop record.**
  - `ASSIGNMENT.md`, `lessons/6-6.md`, `plan/6-6.md` (revision 2).
  - Briefs 01 to 04, with their reports and reviews, and `log.md`.
  - The step artifacts: `artifacts/01` and `/02` (about 20 MB), removed at the first merge prep, in the branch history at `4a89108`; `artifacts/03` and `/04` (zoom evidence, scans, sheets; about 21 MB), removed at the second merge prep, in the branch history at `72da323`. No brief images.

## Suite summary

**The final deck, both themes, with the zoom matrix** (step 02): `suite.py 6 6 --theme both --matrix` gives **23 of 23 PASS** (3,008.3 s).

| Audit | Result |
|---|---|
| walk | 176 states per theme, max empty 26% |
| back | 176 forward and 176 back per theme |
| fonts, keys, readability, print, render3d, extras | pass; keys 48 checks; print 26 slides, 21 pages |
| chem | 218 checks, light in the suite, dark by the direct run (`chem.js dark`) |
| timing | 46.25 and 46.5 min |
| supgap | 112 pairs |
| zoom | 866 states per theme, min fill 63% |
| click | 11 checks, 3 Predict-now questions, 55 assertions |
| layout | **0 intersections in both themes, no baseline**; 0 clipped or ellipsized text (frames at rest; zoomed views are not part of this audit) |
| xcheck | **117 of 117** (6.5 re-run: 131 of 131) |
| contact and zoom sheets | made in both themes |

- **The zoom matrix** (step 02): 12 of 12 viewport and scale combinations per theme, 3,444 zoomed states each, **0 fails**. `zoom.js` checks fill, centring and clipped re-flowed text; it does not check text sliced by a canvas crop, or one re-flowed box covering another. The post-merge review found both (round 03).
- **Round 03** (deck 6.6, `7864a354…`): `suite.py 6 6 --theme both --matrix` **22 of 23**, the one fail readability on slide 19 frame 4 (37 words), fixed in round 04; zoom matrix 12 of 12 per theme; chem 218; xcheck 117 of 117. The crop and re-flow scans as above. The twelve other decks byte-identical.
- **Round 04:** deck 6.6 (`0b10674d…`) `suite.py 6 6 --theme light` **17 of 17**, readability included. Deck 6.5 (`c447f0ac…`) both themes with the matrix: every audit passes (19 of 23 in the first run, the four zoom and zoomsheet fails from a syntax slip in `zoomchecks.js`, a file the deck does not contain; those four rerun on the same deck 4 of 4); the bench 521 assertions; xcheck 131 of 131.
- **The bench** (step 01): 54 scratch slides, `scratch-check.js` 519 assertions in both themes, reduced motion and motion on.
- **Contrast** (`artifacts/02/contrast.txt`, in the branch history):
  - Every DOM and canvas text reads 4.5 : 1 or more in both themes, except the atom symbols on the 3D and disc atoms, which follow the 3 : 1 rule for large bold text: the white O on red reads 4.40 : 1 in both themes (H 15.33, Cl 7.45). Every mark and outline reads 3 : 1 or more.
  - The lowest DOM text reads 5.61 light and 6.96 dark; the lowest canvas text other than the atom symbols 5.12 light and 5.48 dark.
  - Correction (post-merge review): this section, review 02 and the message to the teacher first said that every text reads 4.5 : 1 or more. The O symbol at 4.40 : 1 was left out; `handoff-6-6.md` had it right.
  - Named exceptions: tinted fills and the light-panel H and Cl disc fills, carried by their `--ink` outlines (13.80); options dimmed to 0.4 by the shared style (2.41 light, 3.30 dark).
- **The orchestrator's own checks** (reviews 01 and 02):
  - every deck rebuilt at each review;
  - the blueprint byte-compared with the orchestrator's scratch reference, on which xcheck was run before step 02;
  - every chemistry number in the plan recomputed by hand against the reading, in two independent passes;
  - all contact sheets read in both themes, and full frames where a sheet raised a question;
  - the handoff's facts checked against the deck and the reviews.

## Judgment calls for the teacher

- Plan calls 1 to 26, set in plan revision 2 under the teacher's start message ("critically review it for fidelity, refine where needed and then start implementing the refined plan"). Sent with review 01; the teacher released step 02 ("Run it") and gave the merge word with no remark on them. The three that most shape the deck:
  - **22:** the cover keeps the driving question.
  - **23:** checkpoint 3 tests misconception 5, the theoretical yield taken from the reactant in excess (the 115% yield is already taught four times).
  - **24:** the 3D caption says "not the mechanism", the blueprint's words.
- **Review 01's rulings:** the five answer lines cut for the 35-word frame budget (slides 7, 9, 10, 17, 18; the full reason stays in the click feedback and the notes); `mols` as a fixed view; slide 24 without the repeated questions; 53 stages, not the plan's miscounted 51.
- **Reviews 03 and 04's rulings:** slide 19's "and 1 atm" stays (a molar volume is always stated with its conditions) and its we-do question drops "again, now" to keep frame 4 within 35 words; line pieces of neighbouring drawings at crop edges are left (no text, and removing them moves drawings at rest); slide 12's "the given" keeps its "×" and "the result" its "=" (the same setup line); deck 6.5 changes no text.
- **Step 02's `chem.js` rule** accepts the molar-volume conditions in the comma form ("25 °C, 1 atm") that slide 10's corrected answer line uses; it still requires conditions on every molar volume.

## The teacher's words during the workshop

- "Open jivishov/texaschemistry, read workshop/ORCHESTRATOR.md, and run a workshop. Assignment: unit 6, lesson 6.6. Mode: in-session, lean. Base: main. After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan."
- "Run it".
- "merge when done".
- "Critically review your work for fidelity and refine where need."
- "Fix this and then merge it", quoting the round 03 judgment call that left deck 6.5's zoom edges alone.

## Left for later (not in this branch)

None of these blocks this deck.
- **Kit-round items, for you to order** (carried from 6.5, still open):
  - `suite.py` passes no theme to the lesson `chem` audits, so a `--theme both` run checks chemistry light only. 6.6's dark chem ran by hand (218 of 218). The fix is a shared `suite.py` change.
  - `xcheck.js`'s header says a slide carries an objective by its footer "or" by holding a check for it, but the code reads footers only.
  - The dark-theme CPK carbon edge (6.1 to 6.4; 6.5 and 6.6 draw no carbon in 3D). A fix changes the shared sphere renderer.
  - The bench `extras` run reads the registry's deck ids, which do not exist on the bench, so 6.6's bench extras ran by hand (7 of 7, twice).
  - Options dimmed to 0.4 on answer frames read under 4.5 : 1. Intended de-emphasis, the same in every deck; a change is a shared-style decision.
  - `audits/zoom.js` does not check canvas crops (text sliced at a zoomed part's edge) or re-flow overlaps (one zoomed box covering another). Rounds 03 and 04 checked 6.6 and 6.5 with scratch scans (`artifacts/04/crops/scan.js` in the branch history); a shared check would cover every deck. **Decks 4.1 to 6.4 were not scanned**; they may show the same fragments.
  - Line pieces of neighbouring drawings at some crop edges in 6.5 and 6.6 (no text). Removing them means moving drawings at rest.
  - `docs/handoff-6-5.md` line 9 still gives step 02's matrix count (3,636 zoomed states); round 04's run measured 3,612.
- **Content outside this workshop:**
  - `unit6/reading-6-6.html` prints 0.1000 mol H₂O₂ and 0.05000 mol O₂ for 3.40 g; exactly 0.09997 and 0.04999. The volumes (1.22 L, 1.14 L) do not change. The deck follows the reading.
  - The blueprint's "Teacher deck of 21 slides (26 in Lesson 6.1, … 26 in Lesson 6.6)" keeps its list form (plan call 19). All six Unit 6 decks now have 26 slides; "Teacher deck of 26 slides" would be a wording change, for you to ask for.

## Merges (done)

1. **Merge prep** `99a897d` on the branch: the 6.6 Slides link switched on; `workshop/artifacts/` removed; `build.py --all` re-run, all thirteen md5s as above (6.6 `7c1a9eec…`).
2. **Merge** `736811c`: the branch merged into `main` with `--no-ff` and pushed, on the teacher's word.
3. **Second merge prep** `08ed371` on the branch: `workshop/artifacts/` (03 and 04) removed; all thirteen decks rebuilt byte-identical (6.5 `c447f0ac…`, 6.6 `0b10674d…`).
4. **Second merge** `148464c`: the branch merged into `main` (`ac18fb2`) with `--no-ff` and pushed, on the teacher's word ("Fix this and then merge it"). The decks rebuilt on the merged tree equal the branch's.
