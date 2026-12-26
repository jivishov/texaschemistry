# FINAL: Unit 1, Lesson 1.2 deck (Matter and its properties)

## The workshop
- **Branch:** `claude/workshop-unit1-1-2`, made from main `7c0505a`.
  - After the gate it merged main at `233f5ea` (`35fef010`), with decks 8.5, 8.6, 9.1, 11.1, 3.2 and 2.3 and the kit's xcheck change.
  - Before the merge into main it merged main again at `2f70c32d` (`81a3e21d`), with deck 3.3, deck 3.2's slide 17 lines and deck 8.1's title fix.
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session and in lean mode.
  - The orchestrator wrote:
    - the lesson sheet;
    - the plan, with its fidelity review and revisions 2 and 3;
    - briefs 01, 01a, 01b, 02 and 02a;
    - the reviews of the plan, the deck, the two fix rounds, the final step and the crop fix;
    - the gate message, the merges and the merge prep.
  - Implementer agents ran each step:
    - 01: the bench and the deck;
    - 01a and 01b: the review fixes (seven items, then the zoomed banks and rows);
    - 02: the final step;
    - 02a: the zoom part crops.
- **The teacher's word:** the session that started this workshop, `session_01QHCxikrnbo4yQrit3GAVzQ`, relayed two messages, and those counted as the teacher's word:
  - the start message, with its notes and the screen rule;
  - the teacher's reply to the gate.
- **The rejected deck:** the old `unit1/slides-1-2.html` was moved unread to `unit1/old-slides/slides-1-2.html` at setup and never opened. `unit1/slides-1-3.html` to `1-6.html` were left alone.
- **Process slips,** none with any effect beyond what is listed:
  - Bash commands held heredocs against the rule: in steps 01 and 01a (the build agent), and once in 02a (empty, it ran nothing). Later briefs repeated the rule.
  - Review 01 did not look at the zoomed states. Review 01a added a zoom probe, and 01b fixed what it found.
  - Review 01b read the zoom sheets but missed part crops that cut drawings, because the sheets show one state per unit type. Review 02 swept every clipped state, and fix round 02a fixed them.
  - Once, a rebuild check wrote its scratch output into the kit folder because it used a relative path. The output was moved out before any commit.

**Status:** merged into `main` on 2026-12-26 as merge commit **`0fa8047a`**. It was a `--no-ff` merge of branch commit `81a3e21d` on top of main `2f70c32d`, which had not moved since the branch merged it.
- Deck 1.2 md5 `e69b9be6da326c4ef9872b6dcf2404a2`.
- Final suite: 23 of 23 (step 02a), in both themes with the full zoom matrix and the strict flags.
- All 35 registered decks rebuild byte-identical on the merged tree, and the registry has 35 entries, each once.
- After the gate:
  - the deck changed by the CSS comment (step 02) and the zoom part boxes of slides 15, 16 and 19 (step 02a), with no word and no pixel at rest changed;
  - also changed: the blueprint numbers, the Slides links and `unit.json`, the README lines, the handoff and this file (below).

The teacher's reply to the gate, 2026-12-25 23:26 UTC:

> "go. Run the final step. No changes to the deck beyond the stale CSS comment of open item 1 (gate md5 246e4ac5673ff6e13181698c3f071418). I read both light contact sheets and checked the facts [...]. Judgment calls 1 to 9 stand, including the rust box at 2 iron to 4 oxygen (no formula is taught here; say in handoff-1-2.md that the box is not a formula, for the Unit 6 decks) [...]"

The same reply allowed the merge into main after step 02 without a further gate, on two conditions: that the final suite passed and that the orchestrator's review accepted it. Both hold:
- the final suite passes 23 of 23 in both themes, with the full matrix and the strict flags, on the final deck `e69b9be6` (step 02a);
- reviews 02 and 02a accept the steps.

## Changed after the gate
1. **The stale CSS comment** (open item 1, allowed by the reply): `parts/lessons/1-2/css.css`, two comment lines. The md5 changed (246e4ac5 → 7a25f0d1), but no pixel did.
2. **Zoom part crops** (step 02a). The reply says "a finding at laptop or projector size is fixed, words unchanged where possible, and recorded in FINAL.md". The start message asked to check by eye for zoom crops that cut a drawing short.
   - **Problem:** in 19 zoomed states on slides 15, 16 and 19, a drawing's part was clipped through an object:
     - leader lines without their labels (15.0 to 15.3);
     - a sliver of the tilted pouring beaker (15.5 to 15.9);
     - the dish cut under its tags (16.2 to 16.4);
     - the tripod's foot and gauze, and the second flask cut in half (16.5 to 16.7);
     - arrow stubs and the magnet's top (19.6).
   - The zoom is the same at every screen size, so this was a laptop and projector finding. The gate deck already had it.
   - Neither the audits nor the zoom sheets check crops. Review 02 found the cuts with a crop probe over all 813 zoomed states.
   - **Fix:** only the zoom unit boxes in `sims.html` changed. Each part's box now holds every object whole or keeps it wholly outside. Only the bench line, the plan's ground line and a joining tube may cross an edge.
   - No drawing, word, unit or order changed, and the 193 frames at rest are pixel-identical.
   - Both distillation parts (16.5 to 16.7) now hold the whole apparatus. The label "water out" starts left of the gauze's right end, so no rectangle splits the apparatus without cutting the gauze, a label or the condenser.
   - 30 bench assertions hold the boxes, and the crop probe is now in the lesson parts.
   - md5 7a25f0d1 → **e69b9be6**.
3. **Records and pages** (the final step):
   - the blueprint's 1.2 numbers;
   - the Slides links and `unit.json`;
   - the README lines;
   - `docs/handoff-1-2.md`, including the rust note and the kit-owner section;
   - this file.

## What is on the branch

### The deck, `unit1/slides-1-2.html`
It replaces the rejected deck. It is the second rebuilt Unit 1 deck, in 1.1's shape and color code.
- **Size:** 26 slides and 193 frames.
- **Animations:** six, with 49 stages:
  - `snack`: the hook, a chocolate bar in a hot car and a marshmallow over a campfire;
  - `dishes`: dish A of seawater and dish B with an iron nail, over eight days, with particle boxes;
  - `boxes`: 3D particle boxes of copper, water, salt, salt water, sand and a mixture, then the model's limits;
  - `look`: two clear liquids;
  - `separate`: magnet, filtration, evaporation and distillation;
  - `plan`: slide 19's I do, we do, you do.
- **Checks:** 11 graded checks on slides 6 to 12 and 15 to 18, answered B, C, A, C, B, A, C and A, B, C, A. There are also 3 Predict-now questions on slide 4, revisited on slide 24.
- **Periods:** two.
  - Period 1 is slides 1 to 13, 46.5 min.
  - Period 2 is slides 14 to 26, 46 min: the warm-up, separation, models, the I do / we do / you do, three checkpoints (1.2.1, 1.2.2, 1.2.4), the exit ticket and the self-rating.
- **The teacher's facts check:**
  - 50.0 g of seawater at 3.5% leaves about 1.8 g of salt;
  - iron melts at 1538 °C and salt boils at 1465 °C;
  - a drop of water holds more than a billion trillion particles.
  - The particle boxes and the apparatus drawings make physical sense, with geometry assertions on the bench. Cold water goes in at the condenser's lower end.
- **The rust box is not a formula:** 2 iron to 4 oxygen, judgment call 3, noted in the handoff for the Unit 6 decks.
- **Build:** made by `python3 tools/slides-kit/build.py 1 2` and never hand-edited.
- **md5 `e69b9be6da326c4ef9872b6dcf2404a2`** (341,623 bytes, 2,941 lines). The orchestrator's own rebuild reproduces it.
- **Deck history:**

  | Step | md5 | Change |
  |---|---|---|
  | 01 | `dcbf2aec…` | first build (bench first, then the deck) |
  | 01a | `e9ac2d99…` | review 01's seven fixes |
  | 01b | `246e4ac5…` | the zoomed word banks and rows (the gate deck) |
  | 02 | `7a25f0d1…` | the stale CSS comment; no pixel |
  | 02a | `e69b9be6…` | zoom part boxes on slides 15, 16, 19; at rest identical |

### The lesson parts, `tools/slides-kit/parts/lessons/1-2/`
- **`sims.html`:** the six animations, with each drawing's zoom parts and their `crop` facts.
- **`css.css`:** 1.2's layouts and colors (1.1's color code kept whole).
- **`gen_slides.py`:** writes `slides.html` and `budget.json`.
- **The checks:**
  - `chem.js` has 236 assertions, with `facts.js` re-deriving every value from the reading's data;
  - `zoomchecks.js`;
  - the bench (`gen_scratch.py`, `scratch.html`, `scratch-check.js`) has 506 assertions on all 49 stages.
- **The probes:**
  - `zoomprobe.js` checks zoomed word banks and one-word lines;
  - `cropprobe.js` with `cropprobe.py` checks ink at a zoomed part's clip edge.
  - `build.py` reads neither.

### Other files
- **The registry:** one new entry, 1.2: form `unit6`, section `l12`, next `l13`, `checks` 11, periods 1 to 13 and 14 to 26. Its `teks_rows` are C.1(F) → 1.2.1, C.1(G) → 1.2.2 and 1.2.3, and C.2(A) → 1.2.4.
- **The blueprint, `unit1/blueprint.html`,** numbers only, ten lines:
  - the deck line, 19 → 26 slides;
  - the objective cells and matrix cells;
  - checkpoint, exit-ticket and self-rating slides;
  - "Lessons 1.1 and 1.2" and "decks 1.1 and 1.2" (judgment call 9).
- **`unit1/old-slides/README.md`:** the line for the moved deck.
- **`tools/slides-kit/README.md`:** 1.2's lines beside 1.1's.
- **`tools/slides-kit/docs/handoff-1-2.md`:** new. It covers:
  - the deck facts, the animations and stages, the colors with contrast in both themes, and the geometry;
  - the rust note, the zoom parts and their clip rule, the probes, and the known limitations;
  - "For the kit's owner" (below).
- **The Slides links are on:**
  - the Unit 1 page's 1.2 tile;
  - the lesson page's top-bar button;
  - `"1.2": "slides-1-2.html"` in `mockups/ui2/units/1/unit.json`.
- **`workshop/`:** this workshop's ASSIGNMENT, status, log, lesson sheet, plan, briefs, reports and reviews.
  - Its `artifacts/` folder is removed in the merge prep.
  - Its files stay in history at `da3e482c`: the bench, contact and zoom sheets of every step, the crop and zoom probe lists, the md5 tables and the suite logs.

## Verification (before the merge)
- **Final suite:** `suite.py 1 2 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23** (2,659.9 s) on deck `e69b9be6` (step 02a). Step 02's run on `7a25f0d1` passed the same.
  - **Walk:** 193 of 193 frames at rest in both themes, 0 at the ceiling. Back passes 193 of 193 in both.
  - **Zoom:** 813 states in each theme, with a minimum fill of 63% and 24 Back tests. 0 bare-text lines are out in 1,887 re-flowed states.
  - **Matrix:** 12 cells per theme, 3,000 states, 1,452 re-flowed, with 0 fails and 0 warnings in both themes. The orchestrator checked this in the raw JSON.
    - The cells: tablet 1024 × 768, laptop 1366 × 768 and 1536 × 864, projector 1920 × 1080, each at ×1, ×1.25 and ×1.5.
  - **Layout:** 0 intersections and 0 clipped text over 4,777 boxes in both themes.
  - **Other audits:**
    - chem passes 236 in both themes;
    - timing gives 46.5 and 46 min;
    - keys 48, click 54;
    - fonts, readability, print (18 PDF pages), render3d, extras and supgap pass;
    - xcheck 100 of 100.
- **The orchestrator's own checks** (review 02a):
  - the bench, 506 of 506;
  - the crop probe in light: 813 states, 278 clipped, 35 with ink at an edge, each the bench line or the plan's ground line;
  - the zoom probe: 813 states, 2 findings in each theme (the cover key row);
  - all 193 frames at rest reshot and compared with step 02's: unchanged;
  - all 34 registered decks rebuilt byte-identical.
- **xcheck on the repository blueprint:** 1.2 100 of 100, 1.1 120 of 120.
- **Small screens:** no finding to list as "small screen, waived by the teacher's rule".
- **By eye:**
  - every contact and zoom sheet in both themes;
  - full-size zoom shots of the fixed parts;
  - the crop montages.
  - There are no stacked lines and no crop that cuts a drawing short, and every drawing makes physical sense.

## Open items
- **For the kit's owner** (`docs/handoff-1-2.md`, "For the kit's owner"). Nothing changed in the kit, `parts/shared` or deck 1.1, as the reply says. The items:
  - the zoomed cover controls in every deck ("one step / back", "full / screen"), markup each lesson copies;
  - the zoomed Think/Talk/Write rail ("Self- / check"), the same in 1.1;
  - deck 1.1's 56 zoom findings (lone chips, one-word lines), from the zoom probe, with how to run it;
  - the lone-card rule (48 px), which 1.2 overrides back to 40 px for a check alone in a side column;
  - the zoom audit and the zoom sheet miss crops that cut a drawing. The crop probe finds them on any deck. Deck 1.1, in light, has 1139 zoomed states, 619 clipped and 219 with ink at an edge, not triaged.
- **Distillation zoom, 16.5 to 16.7:** both parts hold the whole apparatus, so Blank (`.`) shows nearly the same view twice. Both views are whole and fill the stage. If the teacher wants two separate views, moving the label "water out" about 5 px right lets the parts split, but that changes the slide at rest.
- **Sub-pixel specks:** where `fitCrops` sets a clip edge exactly on a neighbour's box, a faint speck of that neighbour of 1 to 3 screen px can show. This happens at:
  - the mixture beaker's lip at 19.6 step 1;
  - the magnet's top under 19.6's zoomed mixture name;
  - the plan's arrow ends at column edges;
  - the leader ends left of 15.0 to 15.3's zoomed labels.
  - Every object's box is wholly inside or outside its clip. They were left as they are.
- **Decks not yet rebuilt:** `unit1/slides-1-3.html` to `slides-1-6.html` are still the pre-rebuild decks.

## Merge
Before merging, fetch main and merge it into the branch:
- keep every registry entry exactly once;
- keep every README, blueprint and log line;
- keep every workshop's files under `workshop/` and every `unit.json` entry.

Then rebuild every registered deck and confirm each md5. Merge with `--no-ff`, push, and record the merge commit at the top of `workshop/status.md` and here. If main moved meanwhile, repeat from the fetch.

**Done, 2026-12-26:**
1. **Merge prep** `44fd2f75`: this file, and `workshop/artifacts` removed (kept in history at `da3e482c`).
2. **Main merged into the branch** at `2f70c32d` (`81a3e21d`). Conflicts and how they were resolved:
   - the registry: 3.3 and 1.2 were each appended, so both are kept, 35 entries, each once;
   - the kit README's `gen_scratch` line: main's line with 1.2 added after 1.1;
   - `workshop/log.md`: both sides' lines;
   - `ASSIGNMENT.md`, `status.md` and this file: the branch's.
   - Every line of both sides' README and log is in the result, and every `unit.json` entry is kept.
3. **Rebuild:** all 35 registered decks rebuild byte-identical (`build.py <U> <L> --out` against each repository file), and the tree stays clean.
4. **Merge into main:** main had not moved. `git merge --no-ff` gave **`0fa8047a`**, pushed. Its tree equals the branch's.
