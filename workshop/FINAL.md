# FINAL: Unit 3, Lesson 3.2 deck (Atomic radius and ionization energy)

## The workshop
- **Branch:** `claude/workshop-unit3-3-2`, made from main `745ebed`. It merged main once, after the gate (`1914f85`, decks 9.1 and 11.1, at `199af1b`).
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session and in lean mode.
  - The orchestrator wrote the lesson sheet, the plan with its fidelity review (revisions 2 and 3), briefs 01, 01a and 02, the reviews, the gate message, the merges and the merge prep.
  - An implementer agent built the bench and the deck, ran fix round 01a and the final step 02.
- **The teacher's word:** the session that started this workshop, `session_01QHCxikrnbo4yQrit3GAVzQ`, relayed the teacher's start message (seven notes, among them the screen rule) and the teacher's reply to the gate. Those messages counted as the teacher's word.
- **The rejected deck:** the old `unit3/slides-3-2.html` (md5 `9e32de26f55e9b12d431d0464282f617`, 247,506 bytes) was moved unread to `unit3/old-slides/slides-3-2.html` at setup and never opened. `unit3/slides-3-3.html` and `3-4.html` were left alone.
- **Process slips against the shell rule**, none with any effect beyond what is listed: the build agent once ran `rm -f` on a variable path (it deleted three images it had just made, nothing else); the orchestrator and the step 02 agent each once wrote an empty heredoc in a Bash command (it ran nothing).

**Status:** merged into `main` on 2026-12-25 as merge commit **`18418eb`** (`--no-ff`, of branch commit `93dae2a`, on top of main `1914f85`). Deck md5 `2660c64ddefbbe54c6524b6397f1781d`; final suite 23 of 23; all 32 registered decks rebuild byte-identical on the merged tree. After the gate only step 02's files changed (blueprint numbers, Slides links and `unit.json`, handoff, README lines, this file); the deck did not. The teacher's reply to the gate, 2026-12-25, says:

> "Accept. Go ahead with step 02. No changes to the deck (md5 2660c64ddefbbe54c6524b6397f1781d). [...] Judgment calls 1 to 9 stand, including the cover line, the halo on the highlight ring and the gaps kept as gaps. Open items 3, 4 and 5 stay as they are."

The same reply allowed the merge into main after step 02 without a further gate, if the final suite passed and the orchestrator's review accepted it. Both hold: the final suite passes 23 of 23 and review 02 accepts step 02.

## What is on the branch

### The deck, `unit3/slides-3-2.html`
It replaces the rejected deck. It is the second rebuilt Unit 3 deck; it keeps 3.1's color code and adds the colors of radius and ionization energy and of the atom model.
- **Size:** 25 slides and 169 frames, with 6 animations (`pom`, `trio`, `bond`, `graph`, `ptable`, `atom`) and 42 stages. Every stage opens at rest and plays on the next press.
- **Checks:** 10 graded checks, on slides 6 to 11 and 14 to 17, with answers B C A C B A C A B C: six slide items and four of the reading's bank items. There are also 3 Predict-now questions on slide 4 (A, C, B), answered on slide 23.
- **Periods:** slides 1 to 12, 42.0 min (objectives 3.2.1 and 3.2.2: radius), and 13 to 25, 46.25 min (3.2.3 and 3.2.4: ionization energy, ranking).
- **Closing slides:** the I do / we do / you do on 18, the checkpoint routine and checkpoints on 19 to 22, predictions and the CER exit ticket on 23, the self-rating on 24, and "Next" on 25.
- **Hook and launch:** the hook is two pom-poms on a ruler (no hard edge: measure center to center, take half). The launch is the reading's three atoms (lithium, fluorine, potassium) to scale, with the driving question.
- **Build:** made by `python3 tools/slides-kit/build.py 3 2` and never hand-edited.
- **md5 `2660c64ddefbbe54c6524b6397f1781d`** (301,509 bytes). The orchestrator's own rebuild reproduces it.
- **Deck history:**

  | Step | md5 | Change |
  |---|---|---|
  | 01 | `cbe1ef2a…` | first build |
  | 01a | `2660c64d…` | Fix round 01a (review 01):<br>F1: the cover's prose read at FK 12.3 (the reading's 20-word driving question alone); a line under the question ("Atoms differ in size. They differ in how tightly they hold electrons. We find the pattern, then explain it.") brings it to 6.7, and the card has its `reg` class back; the key strip is slightly tighter to fit.<br>F2: slide 17's three rankings stay on one line, in the frame and zoomed. |
  | 02 | `2660c64d…` | unchanged: no audit failed at laptop or projector size in either theme, so no fix |

### The lesson parts, `tools/slides-kit/parts/lessons/3-2/`
- **`sims.html`:** the six animations and their 42 stages.
- **`css.css`:** 3.2's color tokens (`--rad`, `--ien`, `--pom1`, `--pom2`, both themes) and layouts.
- **`gen_slides.py`:** writes `slides.html` and `budget.json`.
- **The checks:** `chem.js` (183 assertions, with `facts.js` re-deriving every value from the reading's data), `zoomchecks.js`, and the bench (`gen_scratch.py`, `scratch.html`, `scratch-check.js`: 426 assertions on all 42 stages, with geometry assertions for the hook and the to-scale models).

### Other files
- **The registry:** one new entry, 3.2 (form `unit5`, `checks` 10).
- **The blueprint, `unit3/blueprint.html`:** numbers only, nine numbers on seven lines: section `l32`'s four Slides cells (6 to 8, 9 to 11, 14 to 16, 17), its deck line ("CER exit ticket 23, self-rating 24") and the two C.5(C) matrix rows ("Deck 3.2, slides 6 to 11, 17"; "Deck 3.2, slides 14 to 17; Deck 3.3, slides 9 to 13").
- **`unit3/old-slides/README.md`:** its active-deck line names 3.1 and 3.2.
- **`tools/slides-kit/README.md`:** additions only (3.2's lines beside 3.1's, and "and 3.2" in the `gen_scratch.py` row).
- **`tools/slides-kit/docs/handoff-3-2.md`:** new. It records 3.2's color additions with contrast in both themes, the atom model's geometry, the to-scale rules, the gaps-not-zeros rule, the cover line, the layout lessons and what 3.3 and 3.4 reuse.
- **The Slides links are on:** the Unit 3 page's 3.2 tile; the lesson page's top-bar button; `"3.2": "slides-3-2.html"` in `mockups/ui2/units/3/unit.json`.
- **`workshop/`:** this workshop's ASSIGNMENT, status, log, lesson sheet, plan, briefs, reports and reviews. Its `artifacts/` folder is removed in the merge prep. Its files stay in history at `ebb50a1`: the bench, contact and zoom sheets of steps 01, 01a and 02, the md5 tables, the contrast table and the suite logs.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 3 2 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23** (2,358 s) on deck `2660c64d`.
  - The walk shoots 169 of 169 frames at rest in both themes, none at the ceiling; back 169 of 169 in both themes.
  - Zoom: 692 states in each theme, minimum fill 61%, 0 bare-text lines out in 1,922 re-flowed states. The matrix's 12 cells per theme (tablet 1024 × 768; laptop 1366 × 768 and 1536 × 864; projector 1920 × 1080; each at ×1, ×1.25, ×1.5) have 202 states each, with 0 fails and 0 gap warnings in both themes.
  - Layout finds 0 overlaps and 0 clipped in both themes. chem passes 183 in both themes. supgap checks 14 pairs. Bench 426 of 426.
  - Timing is 42.0 and 46.25 min. Click: 10 checks, 3 Predict-now questions, 52 assertions.
  - xcheck passes **102 of 102** on the repo blueprint (one assertion per slide the `l32` cells and the two C.5(C) rows name).
- **Contrast:** the lowest slide text pair is 5.61 (light) and 6.96 (dark); every ramped symbol is at least 4.77 to 1 on its fill; the highlight ring on its halo 7.85 or more.
- **Small screens:** no finding to list as "small screen, waived by the teacher's rule".
- **Other decks:** all 32 registered decks rebuild byte-identical after the merge of main (9.1 `80317d1e…`, 11.1 `1b309975…`).

## Open items (left, as the teacher's reply says)
- The cover leaves 10 px between the key strip and the bottom of the slide body; a much wider fallback font than DM Sans or Arial would push the strip under the footer.
- In some zoomed atom views (e.g. 18.0) a few pixels of the leader line to the radius chip show at the crop's edge; the atom itself is never cut.
- On 14.3 the superscript minus in "e⁻ removed" renders thin at full size; readable.
- New, seen in step 02 and left because the reply allows no deck change: 17.9's answer line reads "C. In period 3, ionization energy rises left to right: 1251, 1012, 496 kJ/mol." The values are right and in the ranking's order (Cl, P, Na), but after "left to right" a reader may expect table order. A candidate, if the teacher wants it: "C. Cl 1251, P 1012, Na 496 kJ/mol. In period 3, ionization energy rises left to right."
- `unit3/slides-3-3.html` and `slides-3-4.html` are still the pre-rebuild decks; the blueprint's C.5(C) ionization energy row still names "Deck 3.3, slides 9 to 13" from the old 3.3 deck.

## Merge
Before merging, fetch main and merge it into the branch:
- keep every registry entry exactly once;
- keep every README, blueprint and log line;
- keep every workshop's files under `workshop/` and every `unit.json` entry.

Then rebuild every registered deck and confirm each md5. Merge with `--no-ff`, push, and record the merge commit at the top of `workshop/status.md` and here. If main moved meanwhile, repeat from the fetch.
