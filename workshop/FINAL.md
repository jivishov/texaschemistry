# FINAL: Unit 7, Lesson 7.1 deck (The kinetic molecular theory)

**The workshop**
- Branch `claude/workshop-unit7-7-1`, based on `main` at `1b1b50e`.
- Run per `workshop/ORCHESTRATOR.md`, in-session lean mode; every step ran in this session.
- Managing session `session_01QHCxikrnbo4yQrit3GAVzQ` ran it on the teacher's behalf. Its replies were the teacher's word here.
- Parallel workshops for 1.1, 2.1 and 3.1 ran on their own branches.

**Status:** merged into `main` on 2026-12-24, merge commit **`60d599c`** (`--no-ff`). It was done on the managing session's word at gate 1, given 2026-12-23: "When your review of step 02 is accepted, merge without a further gate". No pull request.

## What is on the branch

- **The deck, `unit7/slides-7-1.html`.** It is the first rebuilt deck of Unit 7.
  - 26 slides and 179 frames, with ten animations and 45 stages on one particle engine.
  - 11 graded checks on slides 6 to 12 and 15 to 18, answers C, A, B, C, B, A, C, B, A, C, B.
  - 3 Predict-now questions on slide 4 (B, C, A), revisited on slide 24.
  - Periods: slides 1 to 13 (46.5 min) and slides 14 to 26 (46.5 min).
  - Checkpoints on 20 to 23, the CER exit ticket on 24, the self-rating on 25, and "Next" on 26.
  - Built by `python3 tools/slides-kit/build.py 7 1`, never hand-edited.
  - **md5 `5cce4e8e802a15ef79aaeb615c79b0d4`** (338,936 bytes, 2,921 lines), reproduced by the orchestrator's own rebuild.
  - Deck history:

    | Step | md5 | Change |
    |---|---|---|
    | 01 | `ba5748d3…` | first build |
    | 01a | `591199d5…` | 6 px wall-hit marks; slide 17's counter shows a 1 s mean; slide 3's word bank; slide 22's cue |
    | 02 | `5cce4e8e…` | slide 5's pressure swatch and slide 7's postulate-3 icon draw the same 6 px arc |
- **The rejected pre-rebuild deck** (md5 `3e2a6b4a338170bb75c054a549a7ca7d`) was moved unread to `unit7/old-slides/slides-7-1.html`, with `unit7/old-slides/README.md`. Nothing from it is used.
- **The lesson parts, `tools/slides-kit/parts/lessons/7-1/`.**
  - `sims.html` holds the particle engine `pbox` and its controller, the kinetic theory module `kt`, and ten animations.
    - `pbox` is event-driven and seeded with bit-portable arithmetic. It uses elastic contacts with a moving wall, √T heating and a Berendsen thermostat per species, and opens from rest with a 0.8 s ease-in.
    - The ten animations:
      - `hockey`, the hook;
      - `room`, the launch and the air currents;
      - `gasBox`, wall hits, warming, two gases and the summary;
      - `syringes`;
      - `spacing`, to scale;
      - `speedChart`, Maxwell–Boltzmann at 25 °C;
      - `path`, the collision count;
      - `diffuse`, scent in still air and with no air;
      - `realGas`, the squeeze, cold, and attractions with the touching chip;
      - `rootChart`, √(6Dt).
  - `gen_slides.py` (its output is `slides.html`), `budget.json` and `css.css` (`css-71`, which holds the `--temp` and `--water` tokens).
  - `chem.js`: 219 checks in light and in dark.
    - It checks against `facts.js`, an independent recomputation from `unit7/reading-7-1.html`, its `SP` table, the item bank and CODATA.
    - It runs the reading's own `U2.gas` functions; all twelve cases agree.
    - It asserts that no "STP", "effusion", "Graham" or ellipsis appears.
  - `zoomchecks.js`, with 17 explicit zoom checks.
  - The bench: `gen_scratch.py` (46 scratch slides, 47 frames) and `scratch-check.js` (501 assertions, with the test clock paused between runs).
- **`unit7/blueprint.html`: numbers only**, seven edits on seven lines, LF kept, md5 `cdeef20a09b450bef586e13902ead22a`.
  - The `package` "Teach" line: "Teacher deck of 21 slides (26 in Lesson 7.1)."
  - Section `l71`:
    - the deck line "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.";
    - the Slides cells "6 to 9", "10 to 12, 15, 16", "17, 18".
  - The matrix row "C.10(A) the postulates": "Deck 7.1, slides 6 to 12, 15 to 18".
  - The unit-wide predictions sentence in Unit 6's list form: "(slide 4 in deck 7.1) … (slide 24 in deck 7.1)".
  - The objectives' wording is unchanged.
- **`tools/slides-kit/registry.json`:** the 7.1 entry, appended. Form `unit6`, so no change to `xcheck.js`.
- **`tools/slides-kit/README.md`:** 7.1 added wherever 6.6 is listed, as additions only.
- **`tools/slides-kit/docs/handoff-7-1.md`:** the file the 7.2 workshop must read. It has:
  - the `pbox` engine's contract;
  - the Unit 7 color code in both themes, with contrast ratios;
  - sizes and slowdowns;
  - the bench and its clock;
  - what to copy and what is 7.1's own;
  - the limitations;
  - the blueprint form.
- **`unit7/index.html` and `unit7/lesson-7-1.html`:** the 7.1 Slides links switched on, the tile and the lesson's top-bar button (merge prep).
- **Workshop records:** `workshop/` (`ASSIGNMENT.md`, `lessons/7-1.md`, `plan/7-1.md` revision 2, briefs, reports and reviews 01, 01a, 02, 02a). `workshop/artifacts/` was removed at merge prep; the sheets stay in the history at `a721539`.

## The Unit 7 color code (set by this deck)

| Quantity | Token and look |
|---|---|
| Pressure | `--an` (`#2b55b8` light, `#8fb3ff` dark): a 6 px arc just outside the wall where a particle hit |
| Temperature | `--temp` (`#b05500` light, `#ff9a52` dark). No thermometer beside helium. |
| Particles: number, speed, energy | `--e` |
| Volume | `--ink`, with its unit and an outlined box |
| Gas species | the reading's `SP` colors, each with a 3 px `--ink` outline: N₂ `#3050f8`, He `#e8912d`, ethanol `#2e9e5b`. Ethanol also has an inner ring. |
| Water | `--water`, a neutral |

Slide 5's legend has four entries. Moles and grams keep Unit 6's colors and join the legend in 7.4 to 7.6.

## Suite summary

`suite.py 7 1 --theme both --matrix` on md5 `5cce4e8e…` (step 02): **23 of 23 pass**, exit 0, 2,600 s.
- In each theme:
  - walk: 179 states;
  - back: 179 forward and 179 back;
  - zoom: 610 states;
  - zoom matrix: 12 combinations × 242 states = 2,904, 0 fails;
  - layout: overlap 0, no baseline;
  - contact and zoom sheets.
- Once for both themes:
  - fonts;
  - keys: 48 checks;
  - readability;
  - print;
  - render3d;
  - extras;
  - chem: 219 checks, and 219 when run alone in dark;
  - timing: 46.5 + 46.5 min;
  - supgap: 24 pairs;
  - click: 55 assertions;
  - **xcheck: 127 of 127**, re-run after fix round 02a.
- Contrast: no text under 4.5 : 1 in either theme, and every stroke and mark at 3 : 1 or more.
- `build.py` reproduces the 13 earlier decks byte-identical at every step. Their md5s are in `status.md`.

## Judgment calls for the teacher

All five were accepted at gate 1:
1. The Unit 7 color code above.
2. The particle boxes are flat 2D, drawn larger than real and slowed 100 to 320 billion times. Each caption says so.
3. Checks stand alone with the picture hidden, and the answer picture follows on the next frame. Slide 8's syringes are the exception.
4. Slide 11 shows 8 He + 8 N₂ at 3.5×, with no thermometer beside helium.
5. Slide 10's "Watch" card covers the × 2 bars, so the trap answer "doubles" is not shown beside it.

Calls made after gate 1, in reviews 02 and 02a, with no deck change:
- The blueprint's "Teach" line gained "(26 in Lesson 7.1)" (F6). Brief 02's six edits had left it out.
- At merge prep, both 7.1 Slides links were switched on: the Unit 7 page's tile, as asked, and the lesson page's top-bar button, as in Unit 6.

## The teacher's words during the workshop

- **The start, through the managing session:**
  - "After the plan is ready critically review it for fidelity, refine where needed and then start implementing the refined plan."
  - Never open the rejected deck.
  - This deck sets Unit 7's color code and cross-check form.
  - Commit and push after every accepted step.
  - No merge until told.
- **2026-12-23, after the usage-limit stop:** "Resume the workshop … commit and push the workshop record and accepted work early and often."
- **Gate 1:** "Verdict: accepted, no remarks beyond your F1 to F4. The five judgment calls are accepted." On the mean free path, "65 nm … stays with the reading's printed 65 nm; I report it to the teacher." Then "When your review of step 02 is accepted, merge without a further gate".

## Left for later (not in this branch)

1. **The reading's mean free path.** Its text prints 65 nm, but its own `U2.gas.meanFreePath` gives 69.0 nm. The deck prints 65 nm on the teacher's word. The managing session reports the mismatch to the teacher.
2. **Slide 17's wall.** Pressing `stick` within 2 s of `cold` leaves the piston partway out. There is no jump (ratio 1.36 against the limit of 2). The handoff records it, with the rule that a 7.x moving wall should finish its move inside the stage that moves it.
3. **The dimmed options.** The shared answer-frame style (0.4 opacity) reads 1.85 : 1 light and 2.44 : 1 dark at its lowest. It is shared by every deck (6.6: 2.41 / 3.30), so it is outside this workshop.
4. **The `pbox` engine** lives in `parts/lessons/7-1/sims.html`. 7.2 to 7.6 copy it. Moving it to `parts/shared` is a later kit step, and only with the managing session's word, because shared parts were frozen during the parallel workshops.
5. **A dark-only suite run stops at xcheck,** because `suite.py` always hands xcheck `walk-light.json`. Run `--theme light` or `both` instead. This is a kit wiring point and was not changed here.
6. **The 7.2 to 7.6 decks** in `unit7/` are still the earlier versions. Each moves to `unit7/old-slides/` when it is rebuilt. Each rebuild adds its own entry to the blueprint's two list-form sentences.

## Merge (done)

- **Merge prep** at `04f4cc2`:
  - `workshop/artifacts/` removed, including `01/wip`;
  - both 7.1 Slides links switched on, each checked in Chromium to open `slides-7-1.html`;
  - this file written.
- **Main had not moved.** `origin/main` was at the base `1b1b50e` both before merging main into the branch ("Already up to date") and again just before the merge. No other workshop had merged, so there were no conflicts.
- **On the branch before the merge:** `build.py --all` gave all 14 md5s unchanged; walk plus xcheck gave 127 of 127.
- **`git merge --no-ff claude/workshop-unit7-7-1` into `main`:** merge commit `60d599c`, pushed (`1b1b50e..60d599c`). Outside `unit7/`, `workshop/` and `parts/lessons/7-1/`, the merge changes only:
  - `tools/slides-kit/README.md`;
  - `tools/slides-kit/registry.json`;
  - the new `tools/slides-kit/docs/handoff-7-1.md`.
- **On merged `main`:** `build.py --all` gave all 14 md5s unchanged (7.1 `5cce4e8e802a15ef79aaeb615c79b0d4`), and the tree is clean.
