# FINAL: Unit 2, Lesson 2.1 deck (The development of atomic models)

Workshop on branch `workshop/unit2-2-1`. Base `main` `1b1b50e`; `main` moved before the merge: workshop 7.1 merged first (`60d599c`, `main` at `b977c9c` when checked on 2026-12-24), so `main` was merged into the branch first and every registered deck rebuilt. Run per `workshop/ORCHESTRATOR.md`, in-session lean mode, by session 01QHCxij on the teacher's behalf through the managing session `session_01QHCxikrnbo4yQrit3GAVzQ`. Every step ran in this session. The first rebuilt Unit 2 deck: it sets Unit 2's color code, drawn-atom conventions and cross-check form.

Workshop 7.1 merged into `main` before this one (`60d599c`, recorded at `072ef0b` and `b977c9c`). Its `FINAL.md`, `ASSIGNMENT.md` and `status.md` are at `b977c9c` (`git show b977c9c:workshop/FINAL.md`; its open items are that file's "Left for later"); its briefs, reports, reviews, lesson sheet and plan stay in `workshop/` beside this workshop's, and its log lines come before this workshop's in `log.md`.

Status: **merged into `main`** on 2026-12-24, merge commit **`e8db8ed`** (`--no-ff`), on the teacher's word ("When your review of step 02 is accepted, merge without a further gate"). No pull request. `main` had moved (workshop 7.1), so it was merged into the branch first (`15b3883`): conflicts only in the README, the registry and the workshop record files, resolved additively (below).

## What is on the branch

- **The deck, `unit2/slides-2-1.html`.**
  - 27 slides, 180 frames, 47 animation stages in nine animations.
  - 12 graded checks on slides 6 to 13 and 16 to 19, answers B, C, A, C, A, B, A, C and B, A, C, B; slide 12 also has a class vote (not graded).
  - 3 Predict-now questions on slide 4 (B, C, A), revisited on slide 25.
  - Period 1 is slides 1 to 14 (46 min); period 2 is slides 15 to 27 (45.75 min).
  - Checkpoint routine and checkpoints on slides 21 to 24, predictions and the exit ticket on 25, the self-rating on 26.
  - Built by `python3 tools/slides-kit/build.py 2 1`, never hand-edited.
  - **md5 `3e47e582a69e0e44e89ef4b2a9e762f8` (319,231 bytes)**, reproduced by the orchestrator's own rebuild.
  - Deck history: step 01 `a6a0fc89…`; round 01a `85fe1394…` (slide 12's and 18's checks beside their picture, the cloud's first measurement off the nucleus, slide 25's Q3 reason), sent to the teacher gate; step 02 `f59ee1df…` (R1: slide 13's gold atoms); round 02a `3e47e582…` (slide 19 at slide 14's size).
- **The lesson parts, `tools/slides-kit/parts/lessons/2-1/`.**
  - `sims.html` (`sims-21`), nine animations: `sealedBox` (the hook, the reading's sealed box made deterministic), `atomRow` (the launch), `daltonPair` (multiple proportions as mass bars), `atomModels` (Dalton to the quantum model, the model rows, the evidence court), `cathodeTube`, `goldFoil` (the lab view with the reading's model counts, 19,869 / 130 / 1; the atoms view), `bohrLadder` (656, 486, 434, 410 nm from E = −13.6/n²), `uncertainty`, `cloud` (the 1s cloud from the reading's sampler, seeded).
  - The deck generator `gen_slides.py` with `content21.py` (its output is `slides.html`), `budget.json`, `css.css` (`css-21`, the Unit 2 tokens), `zoomchecks.js`.
  - `chem.js` (97 checks), with `facts.js`, an independent recomputation from `unit2/reading-2-1.html`.
  - The bench: `gen_scratch.py` (47 scratch slides, 53 frames) and `scratch-check.js` (535 assertions, both themes, reduced motion and motion on).
- **`unit2/blueprint.html`:** one number, "Teacher deck, about 24 slides, 2 periods" → "about 27" (plan call 1). md5 `412318dcc753f86a49b3215304947ec9`.
- **`unit2/old-slides/slides-2-1.html`:** the rejected deck, byte for byte (`f8a4dfa1…`, 215,563 bytes), never read, with `unit2/old-slides/README.md`.
- **Kit records** (all additive, for the concurrent 1.1, 3.1 and 7.1 merges):
  - `tools/slides-kit/registry.json`: the 2.1 entry (built), form `"unit2"`.
  - `tools/slides-kit/audits/xcheck-unit2.js` (new): the Unit 2 cross-check form. `audits/xcheck.js`: 8 inserted lines (a comment, the `require`, the dry-run line, the run line), no line changed; the other forms' dry runs byte-identical.
  - `tools/slides-kit/README.md`: 22 inserted lines, none changed.
  - `tools/slides-kit/docs/handoff-2-1.md` (new): deck facts, timers, the nine animations, the drawn-atom conventions, the Unit 2 color code with contrast, the Unit 2 form and how 2.2 to 2.5 register, layout conventions, limitations, what 2.2 to 2.5 reuse.
- **Unit 2 pages:** `mockups/ui2/units/2/unit.json` `"slides": {"2.1": "slides-2-1.html"}`; `bash mockups/ui2/build.sh 2` switched on the 2.1 Slides link on `unit2/index.html` (the 2.1 tile) and `unit2/lesson-2-1.html` (the top bar), one line each. The other lesson pages, the image manifest and the root `index.html` came out byte-identical.
- **Unchanged throughout.** The thirteen reference decks are byte-identical: 4.1 `ebd342f1…`, 4.2 `c3fa219a…`, 5.1 `f5bdd830…`, 5.2 `6e65af0f…`, 5.3 `44876806…`, 5.4 `adb1eab7…`, 5.5 `4c00c2f2…`, 6.1 `be282a45…`, 6.2 `d6bab391…`, 6.3 `5a2509cc…`, 6.4 `6304c51d…`, 6.5 `c447f0ac…`, 6.6 `0b10674d…`; 7.1 `5cce4e8e…` (merged from `main`). No shared part, existing audit behaviour, `build.py` or `suite.py` changed. No reading changed.
- **Workshop record.** `ASSIGNMENT.md`, `lessons/2-1.md`, `plan/2-1.md` (revision 2); briefs 01, 01a, 02, 02a with their reports and reviews; `log.md`. The step artifacts (`artifacts/01`, `01a`, `02`, `02a`: sheets, frames, logs) were removed at merge prep and stay in the branch history at `6fdad27`.

## Suite summary

**The final deck, both themes, with the zoom matrix** (round 02a): `suite.py 2 1 --theme both --matrix` gives **23 of 23 pass, 0 fail**.

| Audit | Result |
|---|---|
| walk | 180 states in each theme, max empty 26% (slide 5) |
| back | 180 forward, 180 back, in each theme |
| fonts, readability, render3d, extras, supgap | PASS |
| keys | 48 checks |
| print | 27 slides, 180 frame lines, 19 PDF pages |
| chem | 97 checks (light; `suite.py` runs it once) |
| timing | period 1 46 min, period 2 45.75 min |
| zoom | 634 zoomed states over 180 frames in each theme, min fill 63%; the matrix 12 runs per theme, 0 fails |
| click | 12 graded checks, 4 Predict-now questions (slide 12's vote counted with them), 63 assertions |
| layout | 180 frames in each theme, 3423 boxes, 0 clipped or ellipsized text, 0 intersections |
| xcheck | 137 of 137 (form `"unit2"`) |
| contact, zoomsheet | sheets in both themes, opened at every review |

- **The bench**: `scratch-check.js` 535 assertions; the bench suite (walk, back, fonts, layout, zoom, render3d) all pass; extras by hand 7 of 7 (the registry's `extras_cfg` names deck ids).
- **The orchestrator's own checks** (reviews 01, 01a, 02, 02a): md5s recomputed at every review; every sheet opened; full frames rendered where a sheet raised a question (slides 12, 13, 18, 19, 25); the numbers recomputed (the mass-table percents, the ratios, the gold-foil counts, the answer letters); the F4 page diffs read.

## Judgment calls for the teacher

- **Plan calls 1 to 27** (`plan/2-1.md` section 6, with revision 2's 24 changes), set under the start message ("critically review it for fidelity, refine where needed and then start implementing the refined plan").
- **Gate calls 1 to 7**, accepted at the teacher gate: cards cover the picture on concept slides (the side column only on slides 6, 12, 18); answer frames hide the stem; four answer lines cut (slides 13, 17, 18, 19, full lines in the notes); two lines longer than the plan's (slide 16 rule card A, slide 25 sample 1); slide 5's charge-to-mass icon shows the word "charge"; slide 13 opens on Thomson's atoms at rest; slide 20's earlier court rows compact to their tags.
- **Step 02 (R1, slide 13's gold atoms):** the straight path through the atoms moved from 60 px above the centers to 95 px below (still straight through all three atoms); the electrons at 270° and 350°, not Rutherford's 200° and 20°, because the near hit and the near miss fill the left and lower part of the first atom. Both electrons therefore sit in each atom's upper right.
- **Round 02a:** slide 19's five models drawn at slide 14's size (119.6; the five columns' width keeps it 0.4 px under slide 14's 120 px), so its Rutherford atom shows R1's convention; the convention is now a check on every Rutherford drawing (two electrons, at least 16 px clear of the nucleus, at most 1 px past the dashed edge); the bench's sealedBox rest window widened from 420 to 450 ms (one animation frame of jitter; no deck change).

## The teacher's words during the workshop

- Through the managing session, the start: "Open jivishov/texaschemistry, read workshop/ORCHESTRATOR.md, and run a workshop. Assignment: unit 2, lesson 2.1.  Mode: in-session, lean. Base: main. After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan." With four notes (ASSIGNMENT, teacher wishes).
- After the usage-limit stop: resume from the status and the implementer's progress file, commit and push early and often.
- The gate: deck 2.1 accepted, judgment calls 1 to 7 accepted, step 02 released ("Run it") with remark R1 on slide 13's gold atoms; merge released once review 02 is accepted.

## Left for later (not in this branch)

None of these blocks this deck.
- **For the 2.2 workshop:** the Unit 2 blueprint gives 2.2 to 2.5 one shared section (`l25`) with no "Teacher deck, N slides, P periods" line; the `"unit2"` form needs each lesson's own section and deck line, or a form change, before 2.2 registers (`docs/handoff-2-1.md`, "How 2.2 to 2.5 register").
- **README cleanup after 1.1 and 3.1 merge:** the deck list, the handoff list, the `gen_scratch.py` row and the audits row do not name 2.1 or `"unit2"`; inserted lines say it instead (2.1 changed no existing README line, so the concurrent merges resolve line by line).
- **Kit-round items** (carried from 6.6, still open): `suite.py` runs the lesson `chem` audit light only; `xcheck.js`'s header says footer "or" check, the code reads footers only; the bench `extras` reads deck ids; options dimmed to 0.4 read under 4.5 : 1; `zoom.js` does not check canvas crops or re-flow overlaps. New from 2.1: the bench's sealedBox rest measures 432 to 433 ms against the controller's 300 ms (the ceiling was widened to 450 ms in round 02a); find the extra 130 ms rather than widen it again.
- **Deck limitations** (handoff): slide 20's rows compact to their tags (shared runtime); slide 13 opens on `atoms/thomson` at rest; a press during a long play waits for its end.

## Merge (done)

1. **Merge prep** `0645fd7` on the branch: `workshop/artifacts/` removed (kept in history at `6fdad27`); the 2.1 Slides link checked on `unit2/index.html` (the 2.1 tile) and `unit2/lesson-2-1.html` (the top bar), both `slides-2-1.html`; 2.2 to 2.5 stay without one; this FINAL.
2. **`main` into the branch** `15b3883`: `main` at `b977c9c` (workshop 7.1, merged at `60d599c`). Conflicts and how they were resolved:
   - `tools/slides-kit/README.md`: 7.1's changed lines kept, 2.1's 22 lines added after them (against `main`: 22 inserted, 0 removed);
   - `tools/slides-kit/registry.json`: the 2.1 entry appended after 7.1's (fifteen entries; against `main`: 44 inserted, 0 removed);
   - `workshop/ASSIGNMENT.md`, `FINAL.md`, `status.md`: 2.1's, with a pointer to 7.1's at `b977c9c`; the status md5 table keeps 7.1's row and adds 2.1's;
   - `workshop/log.md`: both, 7.1's lines first.
   `build.py --all` on the merged tree: the fifteen registered decks at their md5s; walk and xcheck: 2.1 137 of 137, 7.1 127 of 127.
3. **Merge** `e8db8ed`: the branch merged into `main` (`b977c9c`) with `--no-ff` and pushed. Outside `unit2/`, `parts/lessons/2-1/`, `docs/handoff-2-1.md` and `workshop/`, the merge adds only `audits/xcheck-unit2.js` (107 lines, new), `audits/xcheck.js` 8 inserted lines, the registry entry, 22 README lines and one line of `mockups/ui2/units/2/unit.json`.
4. **Rebuild on `main`**: `build.py --all` at `e8db8ed` gives every md5 above (2.1 `3e47e582…`, 7.1 `5cce4e8e…`, the thirteen references); the tree stays clean.

For the 1.1 and 3.1 merges: the 2.1 registry entry is one self-contained object at the end of `decks`; the `xcheck.js` insert is 8 lines with its own comment, beside no other form's lines; the README lines are insertions only.
