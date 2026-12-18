# FINAL: Unit 6, Lesson 6.5 deck (Four balloons: limiting reactants)

Workshop on branch `claude/gifted-clarke-5610fz`. Base `main` `804b004`; `main` has not moved since (checked 2026-12-18). Run per `workshop/ORCHESTRATOR.md`, in-session lean mode. Every step ran in this session.

Status: **ready to merge on the teacher's word of 2026-12-18** ("then merge to main and activate its link."). No pull request.

## What is on the branch

- **The deck, `unit6/slides-6-5.html`.**
  - 26 slides, 168 frames, 57 animation stages in five animations.
  - 11 graded checks on slides 6 to 12 and 15 to 18, answers C, A, B, A, C, B, A, C, B, A, C.
  - 3 Predict-now questions on slide 4 (B, C, A), revisited on slide 24.
  - Period 1 is slides 1 to 13 (44.5 min); period 2 is slides 14 to 26 (45.75 min).
  - Built by `python3 tools/slides-kit/build.py 6 5`, never hand-edited.
  - **md5 `2b86fe65751b120c8b1b521bdfc587e0` (345,601 bytes, 2,988 lines)**, reproduced by the orchestrator's own rebuild.
  - Deck history: step 01 `06595600…`; step 02 `85edcf75…` (slide 8's footer names §6.5.2); fix round 02a `2b86fe65…` (that footer in the comma form "Reading §6.5.1, §6.5.2", on one line). Each later step changed that one line only.
- **The lesson parts, `tools/slides-kit/parts/lessons/6-5/`.**
  - `sims.html`, with five animations:
    - `sandwich`: the hook, an analogy with its limit stated, no chemistry;
    - `flasks`: the reading's four flasks with balloons, ribbons, status chips and volumes, labeled as a simulation;
    - `batches`: the particle model of flask 4 and slide 8's flasks, with the course's model caption;
    - `limitBars`: amount ÷ coefficient, with mass bars for the fuel cell and the trap;
    - `stoichMap`: 6.4's conversion map, grown for the limiting reactant, the wrong start, the excess and the liters station ("× 24.5 L/mol", "25 °C and 1 atm").
  - The deck generator `gen_slides.py` (its output is `slides.html`) and `budget.json`.
  - `chem.js` (235 checks, light and dark), with `facts.js`, an independent recomputation from `unit6/reading-6-5.html`.
  - `zoomchecks.js` and `css.css` (`css-65`).
  - The bench: `gen_scratch.py` (58 scratch slides) and `scratch-check.js` (521 assertions, including the reading's own `U2.chem.mmText` and `U2.rxn.limitingMass`).
- **`unit6/blueprint.html`:** the 6.5 numbers only, ten edits on nine lines.
  - Section `l65`: the Slides cells 6 to 7; 8 to 12; 15 to 18; the deck line "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.".
  - Matrix: "C.9(C) mass relationships" "…; Deck 6.5, slides 15 to 17"; "C.9(C) gas volume relationships" "Deck 6.5, slide 18; …"; "C.9(D)" "Deck 6.5, slides 6 to 12".
  - The two unit-wide sentences, now naming "26 in Lesson 6.5", "slide 4 in deck 6.5" and "slide 24 in deck 6.5".
  - md5 `69458feed2d42f067dd7bf3da0c94138`, 63,217 bytes, LF.
  - The objectives' wording is unchanged. The 6.6 card keeps 6.5's old deck line until the 6.6 deck is rebuilt.
- **`tools/slides-kit/audits/xcheck.js`:** when several matrix rows carry one TEKS code and name the deck (6.5's two C.9(C) rows), their slide lists, first cells and objectives cells are read together. md5 `aec96278efb424d8fa119018060bc84a`.
  - The 5.1 to 6.4 dry runs print the same as before; 6.4's full xcheck log is byte-identical with the old and the new script (123 of 123). No other deck's result changes.
- **`unit6/old-slides/slides-6-5.html`:** the rejected deck, byte for byte (`eb61aa86…`, 938,207 bytes), never read. The README's active-deck line names 6.1 to 6.5.
- **Kit records.**
  - `tools/slides-kit/registry.json`: the 6.5 entry, built (step 01; unchanged in step 02).
  - The README: 6.5 wherever 6.4 is listed, the 6.5 cross-check dry run, and the several-rows sentence.
  - `docs/handoff-6-5.md`, for deck 6.6. It covers:
    - deck facts and timers;
    - the five animations and their stages, motion and reduced motion;
    - the particle model and its sizes, the flasks and the balloon scale, the bars, the map and its four growths;
    - safety badges and the color code, with contrast in both themes;
    - answer letters, readability and known limitations;
    - notes for 6.6 and the blueprint form.
- **`unit6/index.html`:** unchanged. The 6.5 row's Slides link is still "Slides unavailable"; it is switched on at the merge.
- **Unchanged throughout.**
  - The eleven reference decks are byte-identical:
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
  - No shared part, `build.py` or `suite.py` changed. The only shared change is `xcheck.js`, above.
- **Workshop record.**
  - `ASSIGNMENT.md`, `lessons/6-5.md`, `plan/6-5.md` (revision 2).
  - Briefs 01, 02 and 02a, with their reports and reviews, and `log.md`.
  - The step artifacts (`artifacts/01`, `/02` and `/02a`, about 27 MB). Removed at the merge; they stay in the branch history. No brief images.

## Suite summary

**The final deck, both themes, with the zoom matrix** (step 02): `suite.py 6 5 --theme both --matrix` gives **23 of 23 PASS** (2,891.2 s).

| Audit | Result |
|---|---|
| walk | 168 states per theme |
| back | 168 forward and 168 back per theme |
| fonts, keys, readability, print, render3d, extras | pass; keys 48 checks; print 26 slides, 20 pages |
| chem | 235 checks, light in the suite, dark by the direct run (`chem.js dark`) |
| timing | 44.5 and 45.75 min |
| supgap | 73 pairs |
| zoom | 952 states per theme, min fill 63% |
| click | 11 checks, 3 Predict-now questions, 55 assertions |
| layout | **0 intersections in both themes, no baseline**; 0 clipped or ellipsized text |
| xcheck | **131 of 131** |
| contact and zoom sheets | made in both themes |

**Fix round 02a** (deck `2b86fe65…`, one footer string shorter): `suite.py 6 5 --theme both --only walk,back,layout,xcheck,contact` gives **9 of 9 PASS**; layout overlap 0 in both themes; xcheck 131 of 131 (re-run by the orchestrator); 0 of 168 frames wrap a footer line in either theme. The zoom and chem audits were not re-run: the footer is not a zoom unit, and chem asserts no footer of slide 8.

- **The zoom matrix** (step 02): 12 of 12 viewport and scale combinations per theme, 3,636 zoomed states each, **0 fails**.
- **Contrast** (`artifacts/02/contrast.txt`, in the branch history):
  - Every text reads 4.5 : 1 or more in both themes, and every mark and outline 3 : 1 or more.
  - The lowest canvas text reads 5.12 light and 5.48 dark; the lowest DOM text 5.61 light and 6.96 dark.
  - The ribbon on the acid reads 4.03 and 4.52; disc symbols 7.14 or more.
  - Named exceptions:
    - tinted fills (acid, balloon, bread, cheese, bars) and the light-panel disc fills, carried by their outlines;
    - the `--line` separators (1.54 and 1.78), the kit's card-border token;
    - options dimmed to 0.4 by the shared style.
- **The orchestrator's own checks** (reviews 01 and 02):
  - every deck rebuilt at each review;
  - xcheck re-run on the real blueprint (6.4 123 of 123, 6.5 131 of 131);
  - every chemistry number recomputed by hand against the reading;
  - all contact and zoom sheets read in both themes, and full frames where a sheet raised a question;
  - the handoff read in full against the plan and the deck.

## Judgment calls for the teacher

- Plan calls 1 to 25: confirmed ("Confirm revision 2").
- Review 01's decisions (the bank's rounded wrong answers "0.0600 mol" and "612 L", particle sizes Mg 66, Cl 62, H 60 px, checkpoint timing, R1): sent with the deck; step 02 was released with no remarks.
- **Step 02's four calls** (the teacher's answer was the fix round and then the merge word, with no objection to them):
  1. xcheck reads a code's several matrix rows together, instead of a new registry format.
  2. R1 went into step 02; there was no fix round 01a.
  3. The two unit-wide blueprint sentences name 6.5 as they name 6.1 to 6.4.
  4. The 6.6 card keeps 6.5's old deck line until the 6.6 deck is rebuilt.
- **Slide 8's footer:** the teacher asked for it on one line ("Fix slide 8 footer first"). Fix round 02a uses the comma form of 5.3 and 5.5, "Reading §6.5.1, §6.5.2" (488 px in the 512 px it has on the last frame).

## The teacher's words during the workshop

- "Critically review the plan for fidelity and refine where needed." This produced plan revision 2.
- "Confirm revision 2".
- "Report current status".
- "Start step 2".
- "Fix slide 8 footer first".
- "then merge to main and activate its link."

## Left for later (not in this branch)

None of these blocks this deck.
- **Kit-round items, for you to order:**
  - `suite.py` passes no theme to the lesson `chem` audits, so a `--theme both` run checks chemistry light only. 6.3's to 6.5's `chem.js` read the theme; the fix is a shared `suite.py` change.
  - `xcheck.js`'s header says a slide carries an objective by its footer "or" by holding a check for it, but the code reads footers only. Either the comment or the code should change.
  - The dark-theme CPK carbon edge (6.1 to 6.4; 6.5 draws no carbon). A fix changes the shared sphere renderer.
  - The layout audit's motion-on pass samples live stages only. 6.5 has none; its glides are covered on the bench.
- **Content outside this workshop:** the blueprint's 6.6 card still prints 6.5's old deck line (file line 336), and the gas-volume row's 6.6 part is unchanged; both change with the 6.6 deck. The 6.6 deck moves to `unit6/old-slides/` when it is rebuilt.

## Merge

On the teacher's word "then merge to main and activate its link.":
1. **Merge prep** on the branch, one commit:
   - switch on the 6.5 row's Slides link in `unit6/index.html` (`<a aria-disabled="true" title="Slides unavailable">Slides</a>` → `<a href="slides-6-5.html">Slides</a>`, as 6.1 to 6.4; CRLF kept);
   - remove `workshop/artifacts/` (there are no brief images);
   - re-run `build.py --all`: all twelve md5s as above (6.5 `2b86fe65…`).
2. **Merge** the branch into `main` with `--no-ff` and push. `main` is still `804b004`, so no conflicts are expected.
