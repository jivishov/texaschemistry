# FINAL: Unit 10, Lesson 10.1 deck (Energy, heat and the four laws)

## The workshop
- **Branch:** `claude/workshop-unit10-10-1`, made from `blueprint/unit10` `d5a6639` (main plus the Unit 10 blueprint).
  - It merged main four times:
    - at setup, `0861055` (`08b066a3`): decks 7.2 to 7.4;
    - early, `745ebed2` (`4a3a3599`), because the audits changed: decks 2.2, 7.5, 7.6, 8.1 to 8.6, the kit's audit gaps;
    - before the gate, `1914f852` (`8c83f4c0`): decks 9.1 and 11.1;
    - after the gate, `233f5eac` (`b0beab92`): decks 2.3 and 3.2.
  - Before the merge into main it merges main again (below, "Merge").
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session and in lean mode.
  - The orchestrator wrote:
    - the blueprint check;
    - the lesson-page fixes;
    - the lesson sheet;
    - the plan, with its fidelity review (revision 2, sixteen changes);
    - briefs 01, 01a, 02 and 02a;
    - the reviews of the deck, the fix round, the final step and the crop fix;
    - the gate message, the merges and the merge prep.
  - Implementer agents ran each step:
    - 01: the bench and the deck;
    - 01a: review 01's eight fixes;
    - 02: the final step;
    - 02a: the zoom part crops and slide 19's gridlines.
  - The 5-hour usage limit stopped the implementer four times (twice in 01, once in 02, once in 02a). Each time its work was committed as found and the same agent resumed.
- **The teacher's word:** the managing session `session_01Wzg9agktSKSA8fCFQ3Thgd` relayed these, and they counted as the teacher's word:
  - the start message, with its notes;
  - the screen rule;
  - the teacher's reply to the gate;
  - two resume notes after usage limits.
- **The rejected deck:** none. No `unit10/slides-10-1.html` existed at setup, so nothing was moved to `unit10/old-slides/`.
- **Process slips,** none with any effect beyond what is listed:
  - Step 02a ran one Bash command with an empty heredoc (it ran nothing), against the rule.
  - Reviews 01 and 01a read the zoom sheets but missed zoom part crops that cut drawings, because the sheets show one state per unit type. The gate deck had them. Review 02 swept every clipped state with deck 1.2's crop probe, and fix round 02a fixed them.
  - `build.py --all` takes no `--out`. The rebuild checks built in place and compared each deck with git's copy.

**Status:** merged into `main` on 2026-12-26 as merge commit **`86cbc056`**. It was a `--no-ff` merge of branch commit `12dbff10` on top of main `c8ce4fc7`, which had not moved since the branch merged it.
- Deck 10.1 md5 `3632f2100a58847d9ae9b90a77b58319`.
- Final suite: 23 of 23 (step 02a), in both themes with the full zoom matrix and the strict flags.
- All 36 registered decks rebuild byte-identical on the merged tree, and the registry has 36 entries, each once.
- After the gate:
  - the deck changed by the engine's waste arrow (step 02);
  - it changed by the zoom part boxes of slides 8, 10, 11, 12, 16 and 19, and slide 19's gridlines (step 02a);
  - no word changed;
  - also changed: the blueprint's 10.1 lines, the Slides links and `unit.json`, the README lines, the handoff and this file (below).

The teacher's reply to the gate, 2026-12-26:

> "accept. No changes to the deck (md5 b058b7a4248400f51cbd54be1e16a9c3). The nine judgment calls stand, including the "unit6" cross-check form, the three-option checks, the 3 : 1 model unit caption, and leaving the 2.1 workshop files removed as main has them. The blueprint sentence and the four lesson-page number fixes (d590986) are accepted. [...] Final step: the blueprint's 10.1 lines, dark theme and the full zoom matrix, final suite with --theme both --matrix --strict-gaps --small-screens-warn. A finding only in a tablet-size cell is listed as "small screen, waived by the teacher's rule". A finding at laptop or projector size is fixed, words unchanged where possible, and recorded in FINAL.md."

The same reply allowed the merge into main after the final step without another gate, on two conditions: that the final suite passed and that the orchestrator's own review accepted the step. Both hold:
- the final suite passes 23 of 23 in both themes, with the full matrix and the strict flags, on the final deck `3632f210` (step 02a);
- reviews 02 and 02a accept the steps.

## Changed after the gate
1. **The engine's "friction and waste" arrow** (step 02). This was a laptop and projector finding, from the dark-theme check by eye.
   - **Problem:** on slide 16, frame 4 ("better"), the arrow thinned to a 3 px line at 35% opacity: 1.74 : 1 on the panel in light and 1.98 : 1 in dark, below 3 : 1.
   - **Fix:** the end opacity is now 75%, giving 3.55 : 1 light and 4.63 : 1 dark (sampled 3.52 and 4.57). One number in `sims.html` changed, plus its comment. The frame's other pixels and all its words are unchanged.
   - md5 b058b7a4 → 0e04cb75.
2. **Zoom part crops** (step 02a), a laptop and projector finding: the zoom is the same at every screen size, and the gate deck already had the crops.
   - **Problem:** review 02's crop probe (582 zoomed states, 157 clipped) found 91 states with ink at a clip edge. By eye, the cuts were:
     - the fuel box and flame, and the heat arrow's tip (16.2, 16.4);
     - the cup's leader line without its label (8.4 to 8.6);
     - a sliver of block B under the thermometer (10.4 to 10.6, 10.10);
     - the Sankey bands crossing two edges (11, 12);
     - "the work" without its arrow (16).
   - **Fix:** only the zoom unit boxes in `sims.html` changed. A part planned with `FIX` is its clip exactly, without `enclose` and `fitCrops`, because `fitCrops` keeps labels whole but not shapes.
     - Every object is now whole in its part or wholly outside it.
     - Only joining objects cross an edge, and only the edge they travel through. The joining objects are: the house's heat arrows, the cup's leader line, the account's bands and arrows, and the ladder's leader lines.
     - Ground lines may cross: the floor on slide 6, and the block's top edge that the thermometer stands on.
     - The crop probe now flags 82 states in each theme. Each is one of these crossings, or one of two 2 px gaps where the object is whole: the heat arrow's tip at 16.2 and 16.4, and the axis end at 19.7.
   - Unit count, order and names are unchanged on all 171 frames (582 units).
   - The bench gained 44 clip assertions (349 in all). The crop probe is now in the lesson parts.
3. **Slide 19's gridlines** (step 02a), a laptop and projector finding.
   - **Problem:** the caption says "Each gridline is one tenth of the one above", but the gridlines were `--line` at 1.54 : 1 light and 1.78 : 1 dark.
   - **Fix:** the gridlines are now `--line` mixed 45% toward `--ink`, still 2 px: 3.63 : 1 light and 5.36 : 1 dark (sampled at least 3.22 and 4.70). They stay lighter than the axis and rungs.
   - Every frame at rest is pixel-identical to step 02's except these lines (5 of 171 shots in each theme, every differing pixel on a gridline).
   - md5 0e04cb75 → **3632f210**.
4. **Records and pages** (the final step):
   - the blueprint's 10.1 lines;
   - the Slides links and `unit.json`;
   - the README lines;
   - `docs/handoff-10-1.md`, with the Unit 10 color code and the kit-owner section;
   - this file.

## What is on the branch

### The deck, `unit10/slides-10-1.html`
It is the first rebuilt Unit 10 deck and sets the Unit 10 color code. The quality bar was the Unit 7 decks 7.1 to 7.4.
- **Size:** 26 slides and 171 frames.
- **Animations:** nine, with 49 stages on 15 hosts:
  - `counter`: a hot pan and iced tea;
  - `house`: the cool house on a 100 °F day, the air conditioner's account at 3 : 1 : 4, "A model unit, not a rating", and the I do / we do / you do;
  - `tubmug`: a mug and a bathtub;
  - `blocks`: two iron blocks reaching 50 °C, the thermometer, and "A lost 1,347 J", "B gained 1,347 J";
  - `cup`: the system boundary around dissolving salt;
  - `wrapper`: Calories to joules;
  - `account`: the car's 500 kJ and the hand warmer's 6.0 kJ;
  - `engine`: heat in, work, the heat that must leave, the losses of about 68 to 72%;
  - `ladder`: the kelvin log scale down to 38 pK, with 0 K infinitely far down.
- **Checks:** 11 graded checks on slides 6 to 12, 15, 16, 17 and 19, answered B, C, A, C, A, B, C, A, B, A, C. There are also 3 Predict-now questions on slide 4 (B, C, A), revisited on slide 24.
- **Periods:** two.
  - Period 1 is slides 1 to 13, 42.0 min.
  - Period 2 is slides 14 to 26, 42.25 min: the warm-up, the second law, engines, the air conditioner's account and its I do / we do / you do, the third law, three checkpoints, the exit ticket and the self-rating.
- **The Unit 10 color code:**
  - heat (q): red-orange `--heat` arrows only;
  - temperature: the teal `--temp` thermometer and chips;
  - thermal energy: purple `--e` bars and particle dots;
  - electrical energy: brown `--elec`;
  - chemical energy: green `--chem`;
  - motion and work: `--ink` arrows, and the system boundary is dashed `--ink`;
  - objects are never tinted hot or cold.
  - Every text pair is 4.5 : 1 or better in both themes (lowest 4.64 light, 6.77 dark).
- **Build:** made by `python3 tools/slides-kit/build.py 10 1` and never hand-edited.
- **md5 `3632f2100a58847d9ae9b90a77b58319`** (327,382 bytes, 2,800 lines). The orchestrator's own rebuild reproduces it.
- **Deck history:**

  | Step | md5 | Change |
  |---|---|---|
  | 01 | `dedd3c06…` | first build (bench first, then the deck) |
  | 01a | `b058b7a4…` | review 01's eight fixes (the gate deck) |
  | 02 | `0e04cb75…` | the engine's waste arrow at 75% opacity |
  | 02a | `3632f210…` | zoom part boxes on slides 8, 10, 11, 12, 16, 19; slide 19's gridlines |

### The lesson parts, `tools/slides-kit/parts/lessons/10-1/`
- **`sims.html`:** the nine animations, with each drawing's zoom parts (`zparts`, fixed clips).
- **`css.css`:** 10.1's layouts and the Unit 10 color tokens.
- **`gen_slides.py`:** writes `slides.html` and `budget.json`.
- **The checks:**
  - `chem.js` has 218 assertions, with `facts.js` re-deriving every value from the lesson page's data;
  - `zoomchecks.js`;
  - the bench (`gen_scratch.py`, `scratch.html`, `scratch-check.js`) has 349 assertions on all 49 stages, the zoom clips among them.
- **The probe:** `cropprobe.js` with `cropprobe.py` (deck 1.2's) checks ink at a zoomed part's clip edge. `build.py` does not read it.

### Other files
- **The registry:** one new entry, 10.1: form `unit6`, section `l101`, next `l102`, `checks` 11, periods 1 to 13 and 14 to 26. Its `teks_rows` map C.13(A) → 10.1.1 to 10.1.4.
- **The blueprint, `unit10/blueprint.html`:**
  - one sentence corrected at setup (`29f65f4`): the air conditioner's account "answers the driving question"; it does not close the lesson, because the third law follows it;
  - the 10.1 lines in step 02, 32 lines changed: the class-periods pill, the teach line, the map's Periods cell and note, the objectives' Slides column, the deck line, and the matrix's Slides column and note.
- **The lesson pages,** in their own commit `d590986`: the four "Wrong numbers" of `workshop/blueprint-10-notes.md`:
  - 10.4's heating curve;
  - 10.2's case hu-4;
  - 10.2's worked example we3;
  - 10.3's we1 check.
  - No Unit 10 page names an isotope, so nothing changed for isotope names. Nothing under "Open questions" changed.
- **`tools/slides-kit/README.md`:** 10.1's lines beside 11.1's.
- **`tools/slides-kit/docs/handoff-10-1.md`:** new. It covers:
  - the deck facts, the animations and stages, and the Unit 10 color code with contrast in both themes;
  - the data and its sources, the bench, the zoom clip rule, the blueprint lines and what later lessons add;
  - the layout lessons and the teacher's screen rule, word for word;
  - the final suites;
  - "For the kit's owner" (below).
- **The Slides links are on:**
  - the Unit 10 page's 10.1 tile;
  - the lesson page's top-bar button;
  - `"10.1": "slides-10-1.html"` in `mockups/ui2/units/10/unit.json`.
- **`workshop/`:** this workshop's ASSIGNMENT, status, log, lesson sheet, plan, briefs, reports and reviews.
  - Its `artifacts/` folder is removed in the merge prep.
  - Its files stay in history (below, "Merge"): the bench, contact and zoom sheets of every step, the crop probe lists and montages, the before and after zoom shots, the md5 tables and the suite logs.

## Verification (before the merge)
- **Final suite:** `suite.py 10 1 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23** (2,439.2 s) on deck `3632f210` (step 02a). Step 02's run on `0e04cb75` passed the same.
  - **Walk:** 171 of 171 frames at rest in both themes, 0 at the 6,000 ms ceiling. Back passes 171 of 171 in both.
  - **Zoom:** 582 states in each theme, with a minimum fill of 66% and 19 Back tests. 0 bare-text lines are out in 1,888 re-flowed states.
  - **Matrix:** 12 cells per theme, 2,952 states, with 0 fails and 0 warnings in both themes.
    - The cells: tablet 1024 × 768, laptop 1366 × 768 and 1536 × 864, projector 1920 × 1080, each at ×1, ×1.25 and ×1.5.
  - **Layout:** 0 intersections and 0 clipped text over 3,446 boxes in both themes.
  - **Other audits:**
    - chem passes 218;
    - timing gives 42 and 42.25 min;
    - keys 48, click 55;
    - fonts, readability, print (21 PDF pages), render3d, extras and supgap pass;
    - xcheck 113 of 113.
- **The orchestrator's own checks** (reviews 02 and 02a):
  - the `sims.html` diffs, read line by line;
  - the bench, 349 of 349;
  - chem, 218 in both themes;
  - the crop probe, before and after;
  - all 171 frames at rest compared with step 02's in both themes: only slide 19's gridlines differ;
  - the rebuild: every other registered deck byte-identical.
- **Small screens:** no finding to list as "small screen, waived by the teacher's rule".
- **By eye:**
  - every contact and zoom sheet in both themes;
  - full-size zoom shots of the fixed parts, before and after;
  - the crop montages.
  - There are no stacked lines and no crop that cuts a drawing short, and every drawing makes physical sense.

## Open items
- **For the kit's owner** (`docs/handoff-10-1.md`, "For the kit's owner"). Nothing changed in the kit, `parts/shared`, any audit or test file, or any other lesson's parts, as the reply says. The items:
  - xcheck's rate-slide pattern expects one-digit unit numbers (`(?= \d\.\d|\s*$)`), so for Unit 10 and above it checks only the last review line. The lesson's `chem.js` checks all four. The fix is one character (`\d+\.\d`).
  - xcheck crashes (`xcheck.js:32`, `range`) on a blueprint without the deck's matrix cells, instead of failing the lines. 11.1 saw the same.
  - the zoom audit and the zoom sheet miss crops that cut a drawing, and `fitCrops` keeps labels whole but not shapes. The crop probe finds such crops on any deck.
- **Two 2 px gaps** stay in the crop probe's list: the heat arrow's tip at 16.2 and 16.4 u2, and the axis end at 19.7 u2. The objects are whole; moving the edge would cut the engine or the 0 K arrow.
- **19.7's caption** "approached, never reached" is only in the ladder's own zoom unit, in no sub-part, because a new unit would change the unit count.
- **Faint dissolving grains** (slide 8) stay faint (2.2 : 1 light, 3.1 : 1 dark). The fading shows the dissolving, and no text depends on them.
- **Decks not yet rebuilt:** `unit10/slides-10-2.html` to `slides-10-5.html` do not exist yet. The handoff gives the color code and the blueprint lines each later lesson adds.

## Merge
Before merging, fetch main and merge it into the branch:
- keep every registry entry exactly once;
- keep every README, blueprint and log line;
- keep every workshop's files under `workshop/` and every `unit.json` entry.

Then rebuild every registered deck and confirm each md5. Merge with `--no-ff`, push, and record the merge commit at the top of `workshop/status.md` and here. If main moved meanwhile, repeat from the fetch.

**Done, 2026-12-26:**
1. **Merge prep:** the Slides links and `unit.json` (`e999bf47`); this file; `workshop/artifacts` removed (kept in history at `ee5a2d3f`).
2. **Main merged into the branch** at `c8ce4fc7` (`ee5a2d3f`). Conflicts and how they were resolved:
   - the registry: 3.3, 1.2 and 10.1 were each appended, so all are kept, 36 entries, each once (main's in order, 10.1 last);
   - the kit README's `gen_scratch` line: main's line with 10.1 added after 3.3;
   - `workshop/log.md`: both sides' lines;
   - `ASSIGNMENT.md`, `status.md` and this file: the branch's.
   - Every line of both sides' README and log is in the result, every workshop's files are kept, and every `unit.json` entry is kept. Main changed no audit, `suite.py`, `build.py`, shared part or Unit 10 file since the final suite's base.
3. **Rebuild:** `build.py --all` builds all 36 registered decks. The 35 others are byte-identical to main (deck 8.1 at main's new md5 with its slide 12 title fix), 10.1 is `3632f210`, and the tree stays clean.
4. **Merge into main:** main had not moved from `c8ce4fc7`. `git merge --no-ff` gave **`86cbc056`**, pushed. Its tree equals the branch's (`12dbff10`).
