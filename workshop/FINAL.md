# FINAL: Unit 11, Lesson 11.1 deck (The nucleus and its stability)

## The workshop
- **Branch:** `claude/workshop-unit11-11-1`. It was made from `blueprint/unit11` (c9ca304: main at b116e5c plus the Unit 11 blueprint) and merged main before the gate (b2faae0) and again in step 02 (745ebed).
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session and in lean mode.
  - The orchestrator wrote the lesson sheet, the plan and its fidelity review, brief 01, the reviews, step 02 and the merge prep.
  - An implementer agent built the bench and the deck and ran fix round 01a.
- **The teacher's word:** the session that started this workshop, `session_01Wzg9agktSKSA8fCFQ3Thgd`, relayed the teacher's start message and the teacher's reply to the gate. Those messages counted as the teacher's word.
- **No rejected deck:** `unit11/slides-11-1.html` did not exist at setup.

**Status:** merged into `main` on 2026-12-25 as merge commit **`1c8235de`** (`--no-ff`). The teacher's reply to the gate, 2026-12-25, says:

> "Accept. No changes to the deck (md5 1b309975632f690c2756662783817784). Judgment calls 10 to 16 stand."

The same reply allowed the merge into main after the final step, one deck at a time.

## What is on the branch

### The deck, `unit11/slides-11-1.html`
It is new: there was no earlier 11.1 deck. It is the first rebuilt Unit 11 deck and sets the Unit 11 color code.
- **Size:** 26 slides and 168 frames, with 8 animations and 40 stages. Every stage opens at rest and plays on the next press.
- **Checks:** 9 graded checks, on slides 6, 7, 9, 10, 11, 14, 16, 17 and 18, with answers B C A C B A C B A. There are also 3 Predict-now questions on slide 4 (B, A, B), revisited on slide 24 under their statements.
- **Periods:**
  - Period 1 is slides 1 to 12, 40 min, objectives 11.1.1 and 11.1.2.
  - Period 2 is slides 13 to 26, 46 min, objectives 11.1.3 and 11.1.4.
- **Closing slides:** checkpoints on 20 to 23, the predictions revisited and the CER exit ticket on 24, the self-rating on 25, and "Next" on 26.
- **Hook and launch:** the hook is two eggs that look alike, one hard-boiled and one raw: the same outside, different inside. The launch is iodine-127 in iodized salt against iodine-131 in a treatment capsule, with the driving question.
- **Data:** the nuclide chart is the lesson page's own `U2.NUCDATA.CHART` (IAEA, 2023), copied byte for byte. It has 3,215 nuclides, 244 stable, 140 even-even and 4 odd-odd.
- **Build:** made by `python3 tools/slides-kit/build.py 11 1` and never hand-edited.
- **md5 `1b309975632f690c2756662783817784`** (331,465 bytes). The orchestrator's own rebuild reproduces it.
- **Deck history:**

  | Step | md5 | Change |
  |---|---|---|
  | 01 | `288525a4…` | first build |
  | 01a | `1b309975…` | Fix round 01a:<br>F1: slide 24 shows each prediction statement (7.1's form).<br>F2: "N = A − Z" never wraps.<br>F3: slide 19's data line sits on one line under both columns.<br>F4: slide 5's legend fits when zoomed at 1920 × 1080; main's strict zoom audit found this one.<br>Accepted at the gate. |
  | 02 | `1b309975…` | unchanged |

### The lesson parts, `tools/slides-kit/parts/lessons/11-1/`
- **`sims.html`:** eight animations: `eggs`, `iodine`, `change`, `nucleus`, `tug`, `pairs`, `chart` and `evens`.
- **`css.css`:** the Unit 11 color tokens (`css-111`).
- **`gen_slides.py`:** writes `slides.html`, `budget.json` and `mentions.json`.
- **The checks:**
  - `chem.js`: 190 assertions, with `facts.js` recomputing the lesson's numbers;
  - `zoomchecks.js`;
  - the bench (`gen_scratch.py`, `scratch-check.js`): 395 assertions.
- **Nothing else changed:** not `parts/shared`, not any other lesson's parts, not the audits (`xcheck.js` included).

### Other files
- **The registry:** one new entry, 11.1 (`"form": "unit6"`, `"checks": 9`), the last in the list.
- **The blueprint, `unit11/blueprint.html`, numbers and status lines only:**
  - `l111`'s Slides column with its four cells: 6 to 8; 9 to 11; 14 to 16; 17, 18;
  - the deck line in the Models card;
  - the matrix's Slides column: "Deck 11.1, slides …" in the four 11.1 rows and "No deck yet" elsewhere;
  - Periods "2" in the lesson map;
  - the Teach line, the meta pill, the periods note and the matrix note.

  The `l111` section was checked against `unit11/lesson-11-1.html` at setup and needed no correction.
- **The lesson pages (teacher note 2, commit 649aba8):**
  - `lesson-11-2.html` mission c-1 reads protactinium-234m;
  - `lesson-11-4.html` mission k-3 reads technetium-99m.
- **`tools/slides-kit/README.md`:** additions only, after the 8.6 lines.
- **`tools/slides-kit/docs/handoff-11-1.md`:** new. It records the Unit 11 color code and the teacher's screen rule for every Unit 11 deck. It says what the next Unit 11 deck adds to the blueprint, and it notes the xcheck crash for the kit's owner.
- **The Slides links are on:**
  - the Unit 11 page's 11.1 tile;
  - the lesson page's top-bar button;
  - `"11.1": "slides-11-1.html"` in `mockups/ui2/units/11/unit.json`.

  Both links open the deck in Chromium.
- **`workshop/`:** this workshop's ASSIGNMENT, status, log, lesson sheet, plan, brief, report and reviews. Its `artifacts/` folder is removed in the merge prep. Its files stay in history at `9e4c3600`: the bench, contact and zoom sheets of steps 01 and 02, and the logs.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 11 1 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23** (2,361 s) on deck `1b309975`.
  - The walk shoots 168 of 168 frames at rest in both themes, none at the ceiling.
  - Zoom: 550 states in each theme, with 0 bare-text lines out in 2,159 re-flowed states. The matrix's 12 cells have 235 states each, with 0 fails and 0 warnings in both themes.
  - Layout finds 0 overlaps and 0 clipped among 14,673 boxes. chem passes 190 in both themes.
  - Timing is 40 and 46 min. Click: 9 checks, 3 Predict-now questions.
  - xcheck passes **111 of 111** on the repo blueprint.
- **Small screens:** no finding to list as "small screen, waived by the teacher's rule".
- **Other decks:** all 30 registered decks rebuild byte-identical.

## Open items (left, as the teacher's reply says)
- Rebuilding the Unit 11 pages with `mockups/ui2/build.sh` from `staging/unit-11` would undo the two lesson-page fixes. The staging source is unchanged.
- Carbon-14's 5,730 years under an IAEA label (contradiction 1 in `workshop/blueprint-11-notes.md`) is left as it is.
- `audits/xcheck.js` crashes with a TypeError, instead of printing FAIL lines, when a unit6 objective cell has no slide numbers. This is noted in the handoff for the kit's owner.

## Merge
Before merging, fetch main and merge it into the branch:
- keep every registry entry exactly once;
- keep every README, blueprint and log line;
- keep every workshop's files under `workshop/` and every `unit.json` entry.

Then rebuild every registered deck and confirm each md5. Merge with `--no-ff` once the managing session gives the go-ahead (one deck at a time; 9.1 is the other deck), push, and record the merge commit under "GATE MESSAGE" in `workshop/status.md`.
