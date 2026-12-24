# FINAL: Unit 1, Lesson 1.1 deck (Scientific investigations)

**The workshop**
- Branch `claude/workshop-unit1-1-1`, based on `main` at `1b1b50e`.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode; every step ran in this session.
- Managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf. Its replies were the teacher's word here.
- Parallel workshops for 2.1, 3.1 and 7.1 ran on their own branches. 7.1 merged into `main` first (`60d599c`).

**Status:** merged into `main` on 2026-12-24, merge commit **`4b353a4`** (`--no-ff`). It was done on the managing session's word at the deck gate (2026-12-24): "When your review of step 02 is accepted, merge without a further gate". No pull request. The merge record is at the end of this file.

## What is on the branch

- **The deck, `unit1/slides-1-1.html`.** It is the first rebuilt deck of Unit 1.
  - 26 slides and 173 frames, with nine animations and 36 stages.
  - 11 graded checks on slides 6 to 12 and 15 to 18, answers B, C, A, B, A, C, B, C, A, B, C.
  - 3 Predict-now questions on slide 4 (B, A, C), revisited with their stems on slide 24.
  - Periods: slides 1 to 13 (45.5 min) and slides 14 to 26 (46.5 min).
  - Checkpoints on 20 to 23, the CER exit ticket on 24, the self-rating on 25, and "Next" on 26.
  - Built by `python3 tools/slides-kit/build.py 1 1`, never hand-edited.
  - **md5 `d14ff7e50b65f6c48fafa9e6b369e2a5`** (330,160 bytes, 2,824 lines), reproduced by the orchestrator's own rebuild.
  - Deck history:

    | Step | md5 | Change |
    |---|---|---|
    | 01 | `eb3c85f1…` | first build |
    | 01a | `a9933b96…` | slide 2's footer on one line; slide 13's five step cards from frame 0; slide 9's three lanes from `desc`; slide 15's prediction beside the closed boxes |
    | 02 part A | `63e574ef…` | the teacher's remarks: slide 5 frame 1 without empty rows; dimmed option text on the side-column answer frames, four answer lines shortened; slide 24's stems; slide 13's headings level |
    | 02 | `d14ff7e5…` | the four answer frames' notes describe the new layout |
- **The rejected pre-rebuild deck** (md5 `a23bf02bf6ebb2e3951f01b75a00d7d9`, 958,277 bytes) was moved unread to `unit1/old-slides/slides-1-1.html`, with `unit1/old-slides/README.md`. Nothing from it is used.
- **The lesson parts, `tools/slides-kit/parts/lessons/1-1/`.**
  - `sims.html` holds nine animations: `phone`, `aquarium`, `studies`, `jarTest`, `lawTheory`, `safetyLab`, `sds`, `ghs` and `plan`.
  - `gen_slides.py` is the generator, and writes `slides.html`.
  - `css.css` (`css-11`) holds the Unit 1 color tokens `--iv` and `--dv`, the dark `--e`, the lesson tints and the fixed real-world colors.
  - `chem.js` (224 checks, light and dark) with `facts.js` (recomputed from `unit1/reading-1-1.html`), `zoomchecks.js` and `budget.json`.
  - The bench is `gen_scratch.py` with `scratch-check.js` (354 assertions).
- **`unit1/blueprint.html`:** the 1.1 numbers only, eleven edits on eleven lines, md5 `d1bd3c1449a6ec64a8fe4f83df0d68c5` (65,188 bytes, LF).
  - The objectives' Slides cells: 6 to 8; 9 to 11; 12, 15; 16 to 18.
  - The deck line: "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
  - The matrix rows C.1(A), C.1(B), C.1(C) and C.1(H). C.4(C) "Deck 1.1 notes" is unchanged.
  - The "Teach" line "(26 in Lesson 1.1)" and the checkpoint paragraph "(slide 4 in deck 1.1)".
- **Kit records.**
  - `tools/slides-kit/registry.json` has the 1.1 entry, built, with `blueprint.form` `"unit6"`. The teacher's R1: the Unit 1 blueprint reads with the existing form, and there is no `"unit1"` form.
  - `tools/slides-kit/audits/xcheck.js` is byte-identical to base (md5 `aec96278efb424d8fa119018060bc84a`).
  - `tools/slides-kit/README.md` lists 1.1 in unit order: the deck list, the handoff sentence, the `gen_scratch.py` row, the docs row, the build example, the markers, and the xcheck dry run.
  - `tools/slides-kit/docs/handoff-1-1.md` is for Lesson 1.2 and the rest of Unit 1. It holds the Unit 1 color code in full, with its roles reserved for 1.2 to 1.6, and the kit notes of open item 5.
- **Unit 1 pages:** the 1.1 Slides links are switched on, on `unit1/index.html` and on `unit1/lesson-1-1.html`. They take the forms of 6.6 and 7.1: one line each, LF kept.
- **Unchanged:** the shared parts, every audit, `build.py` and `suite.py`; the readings, missions and other Unit 1 decks. The 13 reference decks are byte-identical:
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
  - 6.5 `c447f0ac53818b335719ec7ec65df645`
  - 6.6 `0b10674de0ee21a70fd5026821398223`

## Suites (final deck)

- `suite.py 1 1 --theme both --matrix`: 23 of 23 pass (3,116.5 s).
  - Zoom matrix: 12 cells and 4,320 states per theme, 0 fails in each.
  - Layout: 0 overlaps and 0 clipped text in both themes.
  - xcheck: 120 of 120.
  - chem: 224 checks in each theme.
- Readability: every frame at 35 words or fewer, FK 8 or lower.
- Contrast (`reports/02-final-1-1.md`): no gated pair fails in either theme.

## The teacher's decisions (through the managing session)

- **Deck gate:** deck accepted. Judgment calls 1 (the Unit 1 color code), 3 (the readability cuts) and 4 (fix round 01a) accepted. Call 2 overruled (R1: form `"unit6"`).
- **R2:** slide 5 frame 1 draws no empty rows.
- **R3:** side-column answer frames keep the wrong options' text, dimmed, as decks 6.5 and 6.6 do.
- Slide 24 shows the stems. Slide 25 keeps the short forms. Slide 13's headings are level. Slide 15's caption stays.
- Kit notes go into the handoff, with no kit change.
- Merge into `main` after review 02, with no further gate.

## Records

- `workshop/ASSIGNMENT.md`, `lessons/1-1.md` and `plan/1-1.md` (revision 2).
- Briefs 01, 01a and 02; reports 01, 01a and 02; reviews 01, 01a and 02; `status.md` and `log.md`.
- The artifacts (sheets, frames, logs) were removed in the merge-prep commit. They stay in the branch history at `0647e6b`.

## Merge record

- **Merge prep** (`32e2ee1`):
  - the 1.1 Slides links switched on, in `unit1/index.html` and `unit1/lesson-1-1.html`;
  - `workshop/artifacts/` removed (history at `0647e6b`);
  - this file written.
- **Main merged into the branch** (`bfaa176`). `main` was at `4063183`, with workshops 7.1 (`60d599c`) and 2.1 (`e8db8ed`) already merged.
  - Conflicts were resolved as the managing session directed:
    - `registry.json` keeps every entry, in unit then lesson order: 1.1, 2.1, 4.1 to 6.6, 7.1. Each entry's text is byte for byte its side's, and the parsed JSON equals the union of both sides.
    - The README keeps 7.1's and 2.1's lines and adds 1.1's.
    - `ASSIGNMENT.md`, `FINAL.md` and `status.md` are ours.
    - `log.md` keeps every line: 7.1's, then 2.1's, then 1.1's, in merge order.
  - `audits/xcheck.js` is main's (md5 `9a3506203d1c21e642b31dbcb747258e`, with 2.1's form lines). This branch left it at base, so it merged cleanly.
  - Outside `workshop/`, the merged tree differs from `main` only in 1.1's 20 files. No other workshop's unit files, parts or records changed.
- **On the merged branch:**
  - `build.py --all` gives 16 decks, each byte-identical:
    - 1.1 `d14ff7e5…`, 2.1 `3e47e582…`, 7.1 `5cce4e8e…` (both as `main` records them);
    - the 13 references as listed above.
  - 1.1's walk and xcheck with `main`'s `xcheck.js`: 120 of 120.
- **Merge into `main`:** `git merge --no-ff claude/workshop-unit1-1-1` gave **`4b353a4`** on top of `4063183`. Its tree equals the branch's.
  - It was pushed (`4063183..4b353a4`) and the push was not rejected.
  - On `main` after the merge, `build.py --all` gives all 16 md5s unchanged and the tree is clean.
  - The rejected deck `unit1/old-slides/slides-1-1.html` is still `a23bf02b…`.

## Open after the merge

- None blocking.
- The kit notes stay in `tools/slides-kit/docs/handoff-1-1.md` ("Kit notes, no kit change"):
  - the shared zoom runtime re-flows a card that shows only its heading to the heading's width;
  - the registry's `extras_cfg` names deck ids, so the bench's extras audit runs by hand.
- The 1.2 workshop reads the Unit 1 color code in `tools/slides-kit/docs/handoff-1-1.md` ("The Unit 1 color code"). The plan's section 3 (`workshop/plan/1-1.md`) holds the same code with its reasoning.
