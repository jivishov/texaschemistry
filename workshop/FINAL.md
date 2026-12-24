# FINAL: Unit 7, Lesson 7.3 deck (Pressure and volume: Boyle's law)

**The workshop**
- Branch `claude/workshop-unit7-7-3`, based on `main` at `4063183`.
  - `main` at `b116e5c` (workshops 1.1 and 3.1) was merged in before step 02, at `5aa47a6`.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode, by session 01QHCxiiv. Every step ran in this session, the build with one in-session agent.
- Managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf. Its replies were the teacher's word here.
- Parallel workshops for 7.2 and 7.4 ran on their own branches.

**Status:** merged into `main` on the managing session's word at gate 1: "Step 02 is released … Then merge without a further gate". No pull request. The merge commit is recorded under "Merge" below.

## What is on the branch

- **The deck, `unit7/slides-7-3.html`.** It is rebuilt after 7.1, on 7.1's engine and color code.
  - 23 slides and 166 frames, with nine animations and 37 stages.
  - 8 graded checks on slides 6 to 13, answers B, C, A, C, B, A, C, B.
  - 3 Predict-now questions on slide 4 (B, A, C), revisited on slide 21.
  - Periods: slides 1 to 14 (46.25 min) and slides 15 to 23 (28 min); the missions fill the rest of period 2.
  - Warm-up on 15, I do, we do, you do on 16, checkpoints on 17 to 20, the predictions and CER exit ticket on 21, the self-rating on 22, and "Next" on 23.
  - Built by `python3 tools/slides-kit/build.py 7 3`, never hand-edited.
  - **md5 `dc327a29a4d8611327a7ff659e15eb22`** (332,686 bytes, 2,900 lines), reproduced by the orchestrator's own rebuild.
  - Deck history:

    | Step | md5 | Change |
    |---|---|---|
    | 01 | `24c56704…` | first build |
    | 01a | `abe4d15d…` | slide 14's thread frame keeps the running piston; slide 13's Houston skyline filled; slide 2's label clears the barrel; "J-tube" never breaks at its hyphen; captions break at sentence ends |
    | 02 | `dc327a29…` | in dark, the bag's inside arrows use the gold film's ink (1.57 to 7.52 : 1) |
- **The rejected pre-rebuild deck** (md5 `1b57fc375b01b3e5d18cfc03f59b60dc`) was moved unread to `unit7/old-slides/slides-7-3.html`, with one line in `unit7/old-slides/README.md`. Nothing from it is used.
- **The lesson parts, `tools/slides-kit/parts/lessons/7-3/`.**
  - `sims.html`:
    - 7.1's `pbox` engine, byte for byte, with 7.1's drawing helpers and `chainRun`;
    - the piston model `PS`/`PSM`, a moving wall eased to half volume under a thermostat at 300 K;
    - the lesson modules `boyle()`, `LAB`, `JT`, `PUMP`, `BAG` and `atm(z)`;
    - nine animations:
      - `seal`, the hook;
      - `trip`, the launch;
      - `piston`, slides 6 and 14;
      - `lab`, the syringe and pressure sensor on slides 7, 9 and 16;
      - `plot`, P against V and 1/V;
      - `jtube`;
      - `boyle`;
      - `pump`, gauge and absolute;
      - `bag`, free or taut.
  - `gen_slides.py` (its output is `slides.html`), `budget.json`, `mentions.json` and `css.css` (`css-73`, with 6.6's "Simulation only." badge).
  - `chem.js`: 205 checks, in light and in dark.
    - It checks against `facts.js`, an independent recomputation of 45 values from `unit7/reading-7-3.html`.
    - It runs the reading's own `U2.syringeSim.READ`, `U2.U7.atm` and `U2.gas.solve`; every case agrees.
  - `zoomchecks.js`.
  - The bench: `gen_scratch.py` (37 scratch slides, one per stage) and `scratch-check.js` (367 assertions).
- **`unit7/blueprint.html`: numbers only**, six edits on six lines, LF kept, md5 `6013229bd76fc7beddf3df49e3642d74` before the merge with main.
  - Section `l73`:
    - the deck line "Deck: 23 slides. Checkpoint 17 to 20, predictions revisited 21, CER exit ticket 21, self-rating 22.";
    - the objective cells 7.3.1 "6" and 7.3.3 "11 to 13" (7.3.2 stays "7 to 10").
  - The matrix rows "C.10(A) pressure from collisions" ("Deck 7.3, slide 6") and "C.10(B) pressure and volume" ("Deck 7.3, slides 6 to 13").
  - The unit-wide predictions sentence, in list form: "(slide 4 in decks 7.1 and 7.3) … (slide 24 in deck 7.1, slide 21 in deck 7.3)".
  - The objectives' wording is unchanged.
- **`tools/slides-kit/registry.json`:** the 7.3 entry, appended. Form `unit6`, so no change to `xcheck.js`.
- **`tools/slides-kit/README.md`:** 7.3 added after 7.1 in seven places, as additions only.
- **`tools/slides-kit/docs/handoff-7-3.md`:** deck facts and timers; the piston on 7.1's `pbox` (whose contract is cited from `handoff-7-1.md`); the lesson modules and the numbers; the color code with contrast ratios in both themes; motion and the bench; readability; limitations; what 7.4 can reuse; the blueprint form.
- **`unit7/index.html` and `unit7/lesson-7-3.html`:** the 7.3 Slides links switched on (the tile and the lesson's top-bar button), checked in Chromium to open the new deck.
- **Workshop records:** `workshop/`:
  - `ASSIGNMENT.md`;
  - `lessons/7-3.md`;
  - `plan/7-3.md`, revision 2;
  - briefs, reports and reviews 01, 01a, 02, with 02a recorded in review 02.

  `workshop/artifacts/` was removed at merge prep; the sheets stay in the history at `e163565`.

## Suite summary

`suite.py 7 3 --theme both --matrix` on md5 `dc327a29…` (step 02): **23 of 23 pass**.
- **In each theme:**
  - walk: 166 states, max empty 31%;
  - back: 166 forward and 166 back;
  - zoom: 589 states;
  - zoom matrix: 12 combinations, 2,664 states, 0 fails;
  - layout: overlap 0 with live moments, no baseline;
  - contact and zoom sheets.
- **Once for both themes:**
  - fonts;
  - keys: 48 checks;
  - readability: at most 35 prose words a frame;
  - print;
  - render3d;
  - extras;
  - chem: 205 checks, and 205 when run alone in dark;
  - timing: 46.25 + 28 min;
  - supgap;
  - click: 43 assertions;
  - **xcheck: 104 of 104**.
- **Contrast:** no text is under 4.5 : 1 in either theme. Every shape under 3 : 1 against its background has an outline or fill that reaches 3 : 1 (`handoff-7-3.md`).
- **Rebuilds:** `build.py` reproduces every other registered deck byte-identical at every step.

## Judgment calls for the teacher

All six were accepted at gate 1:
1. Slide 14's last frame keeps the running piston; the review rows step back so "Less room, more hits." fills their column.
2. The P-against-1/V graph's pressure axis is 453 px, not 700. The 8 kPa intercept is shown by an arrowhead and a label.
3. The particle model is slowed about 120 billion times, not 110 billion, to keep the on-screen speed cap at half volume.
4. Slide 5 shows "ley de Boyle", as the plan prints it. Slide 10's closing card gives Boyle–Mariotte.
5. Slide 17's prompt and Compare row are each one word shorter than 7.1's, so the frame stays within 35 words.
6. Period 2 runs about 28 minutes.

**Calls made after gate 1:**
- **The blueprint's unit-wide sentence** gained 7.3's slides, so it stays true. It is outside section `l73`, but it holds 7.3's numbers.
- **Step 02's dark fix:** the bag's inside arrows, the one canvas pair under 3 : 1 with nothing to carry it.

## The teacher's words during the workshop

- **The start, through the managing session:**
  - "After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan."
  - Never open the rejected deck.
  - Copy `pbox` into the lesson's parts.
  - Keep `xcheck.js` unchanged.
  - Commit and push after every accepted step.
  - No merge until told.
- **Gate 1:** "deck 7.3 … ACCEPTED, no remarks." "Your six judgment calls stand." "Step 02 is released: 'Run it' … Then merge without a further gate".

## Left for later (not in this branch)

1. **No audit compares canvas colors with what they are drawn on.** Step 02 found the dark bag arrows (1.57 : 1) only by hand measurement. A kit check would need the managing session's word.
2. **The plot's P axis** (453 px) is set by the body's height under its band.
3. **Slide 7's table columns are not zoom units.** The shared runtime zooms a table by rows.
4. **The piston model and `pbox`** live in `parts/lessons/7-3/sims.html` (and 7.1's). Moving either to `parts/shared` is a later kit step, with the managing session's word.
5. **A dark-only suite run stops at xcheck**, as 7.1 recorded. Run `--theme light` or `both`.
6. **The remaining Unit 7 decks.** Those not yet rebuilt stay in `unit7/` as the earlier versions. Each rebuild adds its own entry to the blueprint's list-form predictions sentence.

## Merge

- **2026-12-24:** `main` was at `b116e5c` (workshops 1.1 and 3.1), the same commit merged into the branch at `5aa47a6`, so no second merge of `main` was needed.
- **Checks on the branch before the merge:**
  - all eighteen registered decks rebuilt byte-identical;
  - `suite.py 7 3 --only walk,xcheck --theme light`: walk 166 states PASS, xcheck 104 of 104.
- **The merge:** commit `f7d81b9` (`--no-ff`, the branch into `main` at `b116e5c`), pushed.
- **Checks on `main` after the merge:** `build.py --all` writes all eighteen registered decks at their md5s and leaves the tree clean. 7.3 is `dc327a29a4d8611327a7ff659e15eb22`; the blueprint is `6013229bd76fc7beddf3df49e3642d74`.
