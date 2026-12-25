# FINAL: Unit 9, Lesson 9.1 deck (What makes an acid or a base)

## The workshop
- **Branch:** `claude/workshop-unit9-9-1`. It was made from `blueprint/unit9` (main plus the Unit 9 blueprint) and merged main at setup (0861055, at a2817388), before the gate (d4edd1f at 5e260149; b2faae0 at 1b5fcb4), in step 02 (745ebed2 at d0b82b11) and before the merge (dea4eb51, deck 11.1, at 5e10b2dc).
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session and in lean mode.
  - The orchestrator wrote the lesson sheet, the plan and its fidelity review, briefs 01, 01a, 01b and 02, the reviews, the lesson-page fix, the Slides links and the merge prep.
  - An implementer agent built the bench and the deck, ran fix rounds 01a and 01b and the final step 02.
- **The teacher's word:** the session that started this workshop, `session_01Wzg9agktSKSA8fCFQ3Thgd`, relayed the teacher's start message, the screen rule and the teacher's reply to the gate. Those messages counted as the teacher's word.
- **No rejected deck:** `unit9/slides-9-1.html` did not exist at setup, so nothing went to `unit9/old-slides/`.

**Status:** merged into `main` on 2026-12-25 as merge commit **`95437e16`** (`--no-ff`). The teacher's reply to the gate, 2026-12-25, says:

> "Accept. No changes to the deck (md5 80317d1e0548f3727112bd9c0925118a). Judgment calls 1 to 6 stand, including the Unit 9 color code and the "unit9" cross-check form in its own file."

The same reply allowed the merge into main after the final step, one deck at a time (11.1 went first, at 1c8235de).

## What is on the branch

### The deck, `unit9/slides-9-1.html`
It is new: there was no earlier 9.1 deck. It is the first rebuilt Unit 9 deck and sets the Unit 9 color code.
- **Size:** 26 slides and 197 frames, with 5 animations and 44 stages. Every stage opens at rest and plays on the next press.
- **Checks:** 11 graded checks, on slides 6 to 12 and 15 to 18, with answers C A B A C B A C B A C. Ten come from the lesson page's reading items; slide 10's is a deck item from §9.1.2's last paragraph. There are also 3 Predict-now questions on slide 4 (B, C, A), answered on slide 24.
- **Periods:** slides 1 to 13 and 14 to 26, 46.25 min each (objectives 9.1.1 and 9.1.2, then 9.1.3 and 9.1.4).
- **Closing slides:** the I do / we do / you do on 19, the checkpoint routine and checkpoints on 20 to 23, predictions and the exit ticket on 24, the self-rating on 25, and "Next" on 26.
- **Hook and launch:** the hook is a ball passed between two figures (who gives, who takes). The launch is the white cloud where hydrogen chloride and ammonia meet with no water, with the driving question.
- **Build:** made by `python3 tools/slides-kit/build.py 9 1` and never hand-edited.
- **md5 `80317d1e0548f3727112bd9c0925118a`** (320,663 bytes). The orchestrator's own rebuild reproduces it.
- **Deck history:**

  | Step | md5 | Change |
  |---|---|---|
  | 01 | `f549cd77…` | first build |
  | 01a | `5979f20d…` | Fix round 01a (review 01):<br>R1: slide 15's side-room equation was cut at both edges (a scene layout cached before the web font loaded); the cache key now holds the font's metrics.<br>R2: superscripts and subscripts touched the line above (slides 14, 19) and the H⁺ chip's border (slide 24).<br>R3: 31 one-word last lines, fixed with 8.2's text-wrap rule.<br>R4: slide 7's charge badges now touch their own ions.<br>R5: slide 11's stem kept as "Why is it acid-base?" (35-word budget). |
  | 01b | `80317d1e…` | Fix round 01b (review 01a), R6: spheres covered the water box's border (slides 9, 15, 19); every sphere now stands 8 px or more inside the box. |
  | 02 | `80317d1e…` | unchanged |

### The lesson parts, `tools/slides-kit/parts/lessons/9-1/`
- **`sims.html`:** five animations: `catch`, `cloud`, `tests`, `lamp` and `pass` (the particle scenes: HCl, NaOH, Ba(OH)₂ and NH₃ in water, the gas reaction, HF, water with water, HCO₃⁻ with OH⁻, CH₃NH₂ with water).
- **`css.css`:** the Unit 9 color tokens and the deck's layouts (`css-91`).
- **`gen_slides.py`:** writes `slides.html` and `budget.json`.
- **The checks:**
  - `chem.js`: 160 assertions, with `facts.js` re-deriving every species, role, conjugate and caption from the lesson page; it includes the equation-fit and water-box checks of rounds 01a and 01b;
  - `zoomchecks.js`;
  - the bench (`gen_scratch.py`, `scratch.html`, `scratch-check.js`): 534 assertions on all 44 stages.

### Other files
- **The cross-check form "unit9":** `tools/slides-kit/audits/xcheck-unit9.js` (new file) asserts what the Unit 9 blueprint prints for 9.1 (it has no deck lines). The registry entry chooses it with `"script": "audits/xcheck-unit9.js"`, and two lines in `tools/slides-kit/suite.py` run it. `audits/xcheck.js` and every other audit are unchanged. 127 of 127 on the repo blueprint.
- **The registry:** one new entry, 9.1 (`"form": "unit9"`, `"checks": 11`), the last in the list.
- **The blueprint, `unit9/blueprint.html`:** carried by the merge as it came from `blueprint/unit9`, unedited. Its `l91` section was checked against `unit9/lesson-9-1.html` at setup and matched. By the teacher's word it stays without deck lines, and its periods cell stays "Not stated".
- **The lesson page fix (teacher note 2, commit 4ba678e):** `unit9/lesson-9-4.html` case m-3 feedback reads "Both are 0.050 M." (was "0.010 M."). No isotope name in the Unit 9 notes was written two ways; nothing under "Open questions" was changed.
- **`tools/slides-kit/README.md`:** additions only (9.1's lines, between the 8.x and 11.1 lines).
- **`tools/slides-kit/docs/handoff-9-1.md`:** new. It records:
  - the Unit 9 color code (acid and H₃O⁺ `--cat` red, base and OH⁻ `--an` blue, the moving H⁺ `--e` violet, element-colored atoms with the caption "A model of single particles. Atom colors show the element, not acid or base.", ink pair brackets with role-colored ends, `--water`, `--metal`) with contrast in both themes, and entries for 9.2 to 9.5;
  - the cross-check form "unit9";
  - the layout lessons of rounds 01a and 01b;
  - the teacher's screen rule, word for word.
- **The Slides links are on:**
  - the Unit 9 page's 9.1 tile;
  - the lesson page's top-bar button;
  - `"9.1": "slides-9-1.html"` in `mockups/ui2/units/9/unit.json`.
- **`workshop/`:** this workshop's ASSIGNMENT, status, log, blueprint notes, lesson sheet, plan, briefs, reports and reviews. Its `artifacts/` folder is removed in the merge prep. Its files stay in history at `5e10b2dc`: the bench, contact and zoom sheets of steps 01, 01a, 01b and 02, the review frames, and the suite logs.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 9 1 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23** (2,578 s) on deck `80317d1e`.
  - The walk shoots 197 of 197 frames at rest in both themes, none at the ceiling.
  - Zoom: 780 states in each theme, 0 bare-text lines out in 2,200 re-flowed states. The matrix's 12 cells have 214 states each, with 0 fails and 0 warnings in both themes.
  - Layout finds 0 overlaps and 0 clipped in both themes. chem passes 160 in both themes. supgap checks 343 pairs.
  - Timing is 46.25 and 46.25 min. Click: 11 checks, 3 Predict-now questions.
  - xcheck passes **127 of 127** on the repo blueprint.
- **Small screens:** no finding to list as "small screen, waived by the teacher's rule".
- **Other decks:** all 31 registered decks rebuild byte-identical after the last merge of main (11.1 `1b309975…`).

## Open items (left, as the teacher's reply says)
- `origin/staging/unit-9` (the source of `mockups/ui2/build.sh 9`) still reads "Both are 0.010 M." for lesson 9.4 case m-3. It was not pushed, by the teacher's word; rebuilding the Unit 9 pages from it would undo the fix. Noted in the handoff.
- The Unit 9 blueprint has no deck lines; decks 9.2 to 9.5 use form "unit9" unless the teacher adds them.
- The 9.2 to 9.5 color entries in the handoff are planned, not yet tested.
- The contradictions and open questions in `workshop/blueprint-9-notes.md` are left as they are.

## Merge
Before merging, fetch main and merge it into the branch:
- keep every registry entry exactly once;
- keep every README, blueprint and log line;
- keep every workshop's files under `workshop/` and every `unit.json` entry.

Then rebuild every registered deck and confirm each md5. Merge with `--no-ff`, push, and record the merge commit under "GATE MESSAGE" in `workshop/status.md`. If main moved meanwhile, repeat from the fetch.
