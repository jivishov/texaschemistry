# FINAL: Unit 8, Lesson 8.1 deck (Water as a solvent)

**The workshop**
- Branch `claude/workshop-unit8-8-1`, based on `main` at `b116e5c`; main `0861055` (decks 7.2, 7.3, 7.4) merged in at `e50877d`, main `b985b35` (deck 2.2, Unit 1 pages) at `d792cdc`.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode. Step 00 (lesson sheet, plan) and step 01's writing ran in the teacher's channel session, which had no browser; the deck was written there unseen and handed over. A cloud session took over as orchestrator: it rendered the deck for the first time, ran four fix rounds, the teacher gate, the final step and the merge.
- Managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf. Its replies were the teacher's word here.

**Status:** merged into `main` on 2026-12-24, merge commit **`4b52202`** (`--no-ff`). It was done on the managing session's word at the deck gate (2026-12-24, `2605375`): step 02 released, "Then merge without a further gate". No pull request. The merge record is at the end.

## What is on the branch

- **The deck, `unit8/slides-8-1.html`.** The first Unit 8 deck; no earlier 8.1 deck existed, so nothing was moved.
  - 26 slides and 181 frames, with 9 animations and 45 stages.
  - 11 graded checks on slides 6 to 12 and 15 to 18, answers B, A, C, B, C, A, C, B, C, A, B.
  - 3 Predict-now questions on slide 4 (C, A, B), revisited on slide 24.
  - Periods: slides 1 to 13 (46.5 min) and slides 14 to 26 (46.25 min).
  - Checkpoint routine on 20, checkpoints on 21 to 23, predictions revisited and the CER exit ticket on 24, the self-rating on 25, and "Next" on 26.
  - Built by `python3 tools/slides-kit/build.py 8 1`, never hand-edited.
  - **md5 `7ccd1888dba3ba83c9701b7324a06627`** (285,507 bytes, 2,503 lines), reproduced by the orchestrator's own rebuild.
  - Deck history:

    | Step | md5 | Change |
    |---|---|---|
    | 01, written unseen | `c10dc0bb…` | first build, never rendered |
    | 01, fix round 1 | `1d2cb1c9…` | slide 8 layout; slide 9 "net pull"; slide 12 shell views, ions at 0.6 of their radii, the limits prompt in the band; a non-breaking space in the hydrogen bonding card |
    | 01, fix round 2 | `d3996ed9…` | slide 7's rows 8 px tighter (the prediction card left its column by 21 px) |
    | 01, fix round 3 | `ec108fe5…` | four short captions given their full sense, so each zooms to 60% (slides 6, 12, 16, 18) |
    | 01, gate | `fd840a53…` | two code comments without an ellipsis |
    | 02 | `7ccd1888…` | code comments point to `parts/lessons/8-1/views/` |
- **The lesson parts, `tools/slides-kit/parts/lessons/8-1/`**, 7.1's files one for one.
  - `sims.html` holds nine animations: `haul`, `mine`, `bench`, `mol`, `hbond`, `crystal`, `shell`, `sugar` and `tubes`. No stage runs live: each is a still picture with one eased tween, so `pbox` is not used. Nothing moved to `parts/shared`.
  - `gen_slides.py` is the generator and writes `slides.html`.
  - `css.css` (`css-81`) declares the Unit 8 tokens in both themes (lines 6 and 7).
  - `chem.js` (252 checks, light and dark) with `facts.js` (20 printed values and 19 lines recomputed from `unit8/lesson-8-1.html`), `zoomchecks.js` (15 checks) and `budget.json`.
  - The bench is `gen_scratch.py` with `scratch-check.js` (241 checks).
  - `views/`: the scripts that searched the fixed 3D views and re-check them (`check-views.py`: every disc of the shells at least 84% visible, the ice 100%). `build.py` does not read them.
- **`unit8/blueprint.html`:** 8.1's lines, 13 lines changed, LF kept.
  - The `l81` objectives table: a Slides column, cells 6, 7; 8 to 10; 11, 12, 15; 16 to 18.
  - The `l81` deck line: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
  - The matrix: a Slides column; the three C.11(A) rows "Deck 8.1, slides 6, 7", "Deck 8.1, slides 8 to 10", "Deck 8.1, slides 11, 12, 15 to 18".
  - Three sentences brought to the state with one deck: the package paragraph ("Lesson 8.1's first"), the Teach line ("Teacher deck of 26 slides in Lesson 8.1; the other lessons' decks come later.") and the note under the matrix ("(Lesson 8.1 so far)").
- **Kit records.**
  - `tools/slides-kit/registry.json` has the 8.1 entry, built, with `blueprint.form` `"unit6"`.
  - `tools/slides-kit/audits/xcheck.js` is unchanged.
  - `tools/slides-kit/README.md` lists 8.1 as additions only: the Unit 8 sentence, the docs row, the `gen_scratch.py` row, the build example, the markers (with the `views/` folder), and the xcheck dry run.
  - `tools/slides-kit/docs/handoff-8-1.md` is for Lessons 8.2 to 8.6: the stages, the Unit 8 color code with its contrast, what to copy, the blueprint lines each lesson adds, and the layout lessons of the first render.
- **Unit 8 pages:** the 8.1 Slides links are switched on, on `unit8/index.html` (the tile) and on `unit8/lesson-8-1.html` (the top bar), in 7.4's forms, one line each. A click on each opens `unit8/slides-8-1.html`, 26 slides.
- **Unchanged:** the shared parts, every other lesson's parts, every audit, `build.py` and `suite.py`; the readings, missions and other decks. The 20 reference decks are byte-identical.

## Suites (final deck)

- `suite.py 8 1 --theme both --matrix`: 23 of 23 pass (2,503.6 s).
  - Walk: 181 states in each theme, max empty 32% (gate 33%), no overflow.
  - Zoom: 625 zoomed states over 181 frames, min fill 65%, 16 Back tests, the 17 explicit checks; the matrix 12 cells and 2,808 states per theme, 0 fails in each.
  - Layout: 0 overlaps and 0 clipped text in both themes, no baseline; 28 option lists (23 stacked, 5 in a row, no 2 + 1); 15 of 15 canvas animations instrumented.
  - xcheck: 107 of 107 on the repo's blueprint.
  - chem: 252 checks; also run on its own in the dark theme, 252.
  - click 55 assertions; keys 48; back 181 forward, 181 back; print 18 pages; readability, fonts, render3d, extras, supgap (33 pairs), timing (46.5 and 46.25 min).

- Contrast, recomputed from the tokens: text on the slide at 4.50 or more in light (`--dplus`, used only on badges and the legend) and 7.68 or more in dark; `--ink` on the solvent, solute and nonpolar fills 8.23 or more in both themes.
- The bench: `scratch-check.js` 241 checks; through walk, layout and contact, 45 stages and 0 overlaps.

## The teacher's decisions (through the managing session)

- **Writing without a browser** (24 December): the deck was written in the channel session and tested in a cloud session.
- **Deck gate** (`2605375`, md5 `fd840a53…`): accepted with no remarks, every number recomputed. The six judgment calls stand, among them the ions drawn at 0.6 of their radii with the true radii on the chips, the "net pull" label, and the four lengthened captions.
- **3.3 hydrogen bonds:** the deck keeps the page's text value; the page's script constant 3.4 is an open item.
- Step 02 released, then the merge into `main` with no further gate.

## Open items

- `unit8/lesson-8-1.html` says about 3.3 hydrogen bonds per molecule in liquid water in its text, and its script constant `WATER.hbonds` is 3.4. The deck says 3.3. The page is not changed here.
- Slide 12's title, "Water around a chloride ion", stays over the Na⁺ shell on frame 5; its caption row names Na⁺. Noticed after the gate, in the deck the teacher accepted; left as it stands.
- Seen and left, minor: the crystal sketch is dense at its corners with faint dashes (slides 11, 12); the mine drawing's salt body is wide rather than tall (slide 3); on the Cl⁻ shell one H covers half of its O's letter.
- Decks 8.2 to 8.6 each add their own blueprint lines (handoff, "Blueprint form"); their matrix cells sit on adjacent lines and will meet as merge conflicts to be joined.

## Records

- `workshop/ASSIGNMENT.md`, `lessons/8-1.md` and `plan/8-1.md` (revision 2, with its fidelity review in section 6).
- Brief 01; the writer's hand-over (`status.md` at `26fd06e`); review 01; `status.md` and `log.md`.
- The artifacts (browser sheets, bench sheet, logs, the writer's stand-in record) were removed in the merge-prep commit. They stay in the branch history at `ad496e6`.

## Merge record

1. Merge prep on the branch (`e17a200`): `workshop/artifacts` removed (kept in history at `ad496e6`); the 8.1 Slides links were switched on earlier (`626a823`).
2. `main` fetched at `b985b35` (deck 2.2 merged at `ffa35c02`, then Unit 1 page work) and merged into the branch (`d792cdc`).
   - Conflicts: `workshop/ASSIGNMENT.md`, `FINAL.md` and `status.md` kept the branch's; `workshop/log.md` kept every line, interleaved in time order.
   - `registry.json` and `README.md` merged without conflict: 22 entries, each once; every line of both sides kept.
   - `main` had removed thirteen 2.1 process records (its plan, briefs, reports and reviews; 2.2's setup commit `645d91b`, deliberate, `lessons/2-1.md` kept). The merge follows `main` and does not restore them.
   - `build.py --all` on the merged branch: all 22 decks rebuild to the bytes committed, 2.2 at `aecc460e…` as its FINAL records, 8.1 at `7ccd1888…`. 8.1's walk and xcheck again: 181 states, 107 of 107.
3. `git merge --no-ff claude/workshop-unit8-8-1` into `main` at `b985b35`: merge commit `4b52202`, pushed (`b985b35..4b52202`).
4. `build.py --all` on `main` after the merge: the same 22 md5s, git clean.

| deck | md5 |
|---|---|
| 1.1 | d14ff7e50b65f6c48fafa9e6b369e2a5 |
| 2.1 | 3e47e582a69e0e44e89ef4b2a9e762f8 |
| 2.2 | aecc460e5d5383ed31a5e8ee85fe8108 |
| 3.1 | fc71d7c28273a4482df585531946a64c |
| 4.1 | ebd342f1ee0e11c47157141cf3b2a59b |
| 4.2 | c3fa219a806963f9a66c3baf643153f4 |
| 5.1 | f5bdd830591d8d23583af5409ad4dc98 |
| 5.2 | 6e65af0fa5ac3dd4cd087b23cb0120f8 |
| 5.3 | 44876806ce72dfde1cc9639f00d621d2 |
| 5.4 | adb1eab7fade3e6f2f0b30fe42d89e43 |
| 5.5 | 4c00c2f2362c353084281678d3145498 |
| 6.1 | be282a45170bddce53d8933fc9af9d36 |
| 6.2 | d6bab391e43f70dd5f4ff86cb0fa5896 |
| 6.3 | 5a2509cce625d89cd171bbe7ccbf23be |
| 6.4 | 6304c51deec914c3d57f4e020f518264 |
| 6.5 | c447f0ac53818b335719ec7ec65df645 |
| 6.6 | 0b10674de0ee21a70fd5026821398223 |
| 7.1 | 5cce4e8e802a15ef79aaeb615c79b0d4 |
| 7.2 | 150d619dead870595509d0059b792b80 |
| 7.3 | dc327a29a4d8611327a7ff659e15eb22 |
| 7.4 | 9acd0f50167c1a662c060628022ab23a |
| 8.1 | 7ccd1888dba3ba83c9701b7324a06627 |
