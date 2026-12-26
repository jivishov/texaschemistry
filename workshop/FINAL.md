# FINAL: Unit 3, Lesson 3.3 deck (Electronegativity and reactivity)

## The workshop
- **Branch:** `claude/workshop-unit3-3-3`, made from main `e92ceec`.
  - After the gate it merged main once: `233f5ea`, with deck 2.3, at `12ceb4f`. 
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session and in lean mode.
  - The orchestrator wrote:
    - the lesson sheet;
    - the plan, with its fidelity review and revision 2 (24 calls);
    - briefs 01, 02, 02a, 03a, 03 and 03b;
    - the reviews;
    - the gate message, the merges and the merge prep.
  - Implementer agents ran each step:
    - 01: the teacher's first fix to 3.2;
    - 02: the bench and the deck;
    - 02a: the review fixes;
    - 03a: the teacher's second fix to 3.2;
    - 03: the final step;
    - 03b: one layout fix from review 03.
- **The teacher's word:** the session that started this workshop, `session_01QHCxikrnbo4yQrit3GAVzQ`, relayed two messages, and those counted as the teacher's word:
  - the start message, with its notes and the screen rule;
  - the teacher's reply to the gate.
- **The rejected deck:** the old `unit3/slides-3-3.html` was moved unread to `unit3/old-slides/slides-3-3.html` at setup and never opened. `unit3/slides-3-4.html` was left alone.
- **Process slips,** none with any effect beyond what is listed:
  - Before the gate, Bash commands held an empty heredoc five times: twice the orchestrator's, twice the build agent's, once the fix agent's. None ran anything. They were disclosed in the gate message, and the teacher's reply restated the rule.
  - In step 03, `mockups/ui2/build.sh 3` also rewrote `unit3/lesson-3-1.html`. The brief said to stop and report; the agent restored the file and went on. The result is what the brief allowed (see Open items).

**Status:** merged into `main` on 2026-12-26 as merge commit **`6ea00ba9`**. It was a `--no-ff` merge of branch commit `65218349` on top of main `233f5eac`, which had not moved since the branch merged it at `12ceb4f`.
- Deck 3.3 md5 `64841afce448bf52a89e70287960ae89`; deck 3.2 md5 `3261d87c9b5ed29af976cc8ff689c1e9`.
- Final suites: 3.3 23 of 23 (step 03b), 3.2 23 of 23 (step 03a), each in both themes with the full zoom matrix and the strict flags.
- All 34 registered decks rebuild byte-identical on the merged tree, and the registry has 34 entries, each once.
- After the gate:
  - 3.3 changed by the dashed lines (step 03) and one chip placement (step 03b), with no word changed;
  - 3.2 changed by one feedback line (step 03a);
  - also changed: the blueprint numbers, the Slides links and `unit.json`, the README lines, both handoffs and this file (below).

The teacher's reply to the gate, 2026-12-25 23:27 UTC (relayed by the managing session):

> "accept. Run the final step (your step 03)." The data and the arithmetic checked; judgment calls 1 to 11 stand; the 3.2 fix (bd5dacca) accepted.

The reply asked for three changes in the final step:
1. 3.2's option C feedback gets the labels "Cl 1251, P 1012, Na 496 kJ/mol".
2. Slide 6's "shared pair" leader and halfway line are dashed like slide 9's.
3. The zoom audit's painted-pixel gap goes in the handoff for the kit's owner.

Open items 4, 5 and 6 stay as they are. The same reply allowed the merge into main after step 03 without a further gate, on two conditions: that both final suites passed and that the orchestrator's review accepted the step. Both hold. The final suites pass 23 of 23 (3.3 on `64841afc`, 3.2 on `3261d87c`), and reviews 03, 03a and 03b accept the steps.

## Changed after the gate
1. **Deck 3.2, slide 17, option C's feedback** (the teacher's change 1, step 03a, `1efac26`).
   - It now reads "Right. In period 3, ionization energy rises left to right: Cl 1251, P 1012, Na 496 kJ/mol."
   - The line fits at laptop and projector size, so it was not shortened. In a zoomed card it breaks after "left to right:".
   - md5 bd5dacca → **3261d87c9b5ed29af976cc8ff689c1e9**.
   - The suite passed 23 of 23 in both themes with the matrix (12 of 12 cells each, 0 fails, 0 warns). Nothing else in 3.2 changed.
2. **Slides 6 and 18, `share`'s dashed lines** (the teacher's change 2, step 03, `1669280e`).
   - The halfway guide and the "shared pair" leader pass the dash to the kit's line call, as slide 9's leaders do.
   - Five bench assertions hold it.
3. **Slide 15 frame 5, the "level 2: close in" chip** (step 03b, `24e93089`).
   - **Problem:** the `--accent` ring around sodium's level 2 electron crossed 3.3 px into the chip's left edge. The text was clear, but the ring cut the chip's border on the projected slide at every size. The gate deck had this defect, and review 02 missed it. The layout audit tests labels against shapes, not chip boxes.
   - **Fix:** the chip moved 13 px right, into the gap between the two atoms' outer rings. It is now 9.68 px clear of the ring, 3.94 px from sodium's outer ring (whose ring had run 9.06 px under the chip's corner) and 5.00 px from magnesium's (18 before). The "level 2" zoom fills 61.4% (the gate is 60%). The fix moves the chip only; no word changed.
   - A bench assertion now holds every `ions` chip clear of every disc edge.
   - A sweep of all 175 frames (every chip against every disc of radius 10 px or more) found no other case.
4. **Records and pages:**
   - the blueprint's 3.3 numbers and the safety line's "slide 3";
   - the Slides links and `unit.json`;
   - the kit README;
   - `docs/handoff-3-3.md`, with the kit-owner section (the teacher's change 3);
   - this file.

## What is on the branch

### The deck, `unit3/slides-3-3.html`
It replaces the rejected deck. It is the third rebuilt Unit 3 deck. It keeps 3.2's atom model, graph and table with new stages, as 3.2's last slide promised.
- **Size:** 25 slides and 175 frames.
- **Animations:** eight (`comb`, `water`, `share`, `graph`, `ptable`, `atom`, `ions`, `halo`), with 41 stages. Three stages play, each for 900 ms: the comb's lowering, lithium and cesium losing their outer electrons, and chlorine and iodine gaining one.
- **Checks:** 10 graded checks on slides 6 to 11 and 14 to 17, answered C, A, B, A, C, B, A, B, C, A. There are also 3 Predict-now questions on slide 4 (C, B, A), revisited on slide 23.
- **Periods:** two.
  - Period 1 is slides 1 to 12, 41.75 min: electronegativity, the metals in water, and why metals react faster down a group.
  - Period 2 is slides 13 to 25, 46.5 min: the second ionization energy, the halogens, the I do / we do / you do, three checkpoints, the exit ticket and the self-rating.
- **Hook and thread:**
  - The hook is a comb that has been through dry hair; it picks up paper bits close by, not far away.
  - The thread is "A pull gets weaker with distance". In period 2 it becomes "Losing is easy far out. Gaining is easy close in."
- **Colors:**
  - Electronegativity gets the olive `--eng` (light `#56700a`, dark `#c5e06a`).
  - Second ionization energy is a lighter `--ien` bar, labelled "second".
  - Reactivity gets no color and no number anywhere.
- **Reactions are illustrations only.**
  - Metals in water and the halogen displacement grid are drawn from the reported observations, with "Shown in class by video only".
  - The notes on slides 3, 10 and 16 say when to show a video.
  - The drawings were checked for physical sense, with bench geometry assertions: Li, Na and K float and the others sink; bubbles only in water; K's flame above the surface; tube liquids level in holder plates; the comb's teeth down; HF drawn as overlapping clouds; ions without an outer circle.
- **Build:** made by `python3 tools/slides-kit/build.py 3 3` and never hand-edited.
- **md5 `64841afce448bf52a89e70287960ae89`** (328,288 bytes, 2,870 lines). The orchestrator's own rebuild reproduces it.
- **Deck history:**

  | Step | md5 | Change |
  |---|---|---|
  | 02 | `67e48219…` | first build (bench first, then the deck) |
  | 02a | `623eb48a…` | review 02's three fixes: slide 18's step 3 "Keep the unit, if there is one.", slide 9's "shared pair" chips, slide 17's "react faster up the group" (the gate deck) |
  | 03 | `0aa6500f…` | `share`'s halfway guide and "shared pair" leader dashed (slides 6 and 18) |
  | 03b | `64841afc…` | slide 15 frame 5's chip clear of the ring. No word changed |

### Deck 3.2, `unit3/slides-3-2.html` (two lines, at the teacher's word)
- **Step 01**, the start message's note 8: slide 17's answer line "C. Cl 1251, P 1012, Na 496 kJ/mol. In period 3, ionization energy rises left to right." The md5 went 2660c64d → bd5dacca.
- **Step 03a**, the gate reply: option C's feedback gets the same labels. The md5 went bd5dacca → **3261d87c9b5ed29af976cc8ff689c1e9**.
- Each step is its own commit, with 3.2's suite in both themes, the matrix and the strict flags, at 23 of 23.

### The lesson parts, `tools/slides-kit/parts/lessons/3-3/`
- **`sims.html`:** the eight animations, on 3.2's parts painter.
- **`css.css`:** 3.3's layouts and colors, including `.slide.zooming .pwide{z-index:auto}` (slide 17's wide zoom).
- **`gen_slides.py`:** writes `slides.html` and `budget.json`.
- **The checks:**
  - `chem.js` has 197 assertions, with `facts.js` re-deriving every value from the reading's data;
  - `zoomchecks.js`;
  - the bench (`gen_scratch.py`, `scratch.html`, `scratch-check.js`) has 417 assertions on all 41 stages.

### Other files
- **The registry:** one new entry, 3.3: form `unit5`, section `l33`, next `l34`, `checks` 10, periods 1 to 12 and 13 to 25.
- **The blueprint, `unit3/blueprint.html`,** numbers only, section `l33`:
  - the deck line: "Deck: 25 slides. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24.";
  - the four objective cells: 6 to 9, 10 and 11, 14 and 15, 16 and 17;
  - the three C.5(C) matrix cells: ionization energy "Deck 3.2, slides 14 to 17; Deck 3.3, slides 11, 14, 15", electronegativity "Deck 3.3, slides 6 to 9", reactivity "Deck 3.3, slides 10, 11, 14 to 17";
  - the safety line's "slide 2" → "slide 3".
- **`unit3/old-slides/README.md`:** the line for the moved deck.
- **`tools/slides-kit/README.md`:** additions only, 3.3's lines beside 3.2's.
- **`tools/slides-kit/docs/handoff-3-3.md`:** new. It covers:
  - the deck facts, the animations and stages, the colors with contrast in both themes, the geometry, the data rules, the layout lessons, the bench, the known limitations, what 3.4 reuses, and the blueprint form;
  - "For the kit's owner: the zoom audit cannot see a blank zoom" (below).
- **`tools/slides-kit/docs/handoff-3-2.md`:** the md5 after each 3.2 fix.
- **The Slides links are on:**
  - the Unit 3 page's 3.3 tile;
  - the lesson page's top-bar button;
  - `"3.3": "slides-3-3.html"` in `mockups/ui2/units/3/unit.json`.
- **`workshop/`:** this workshop's ASSIGNMENT, status, log, lesson sheet, plan, briefs, reports and reviews.
  - Its `artifacts/` folder is removed in the merge prep.
  - Its files stay in history at `75e0f436`: the bench, contact and zoom sheets of every step, the md5 tables, the contrast tables and the suite logs.

## Verification (before the merge)
- **Final suite for 3.3:** `suite.py 3 3 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23** (2,315 s) on deck `64841afc` (step 03b; step 03's run on `0aa6500f` passed the same).
  - **Walk:** 175 of 175 frames at rest in both themes, 0 at the ceiling. Back passes 175 of 175.
  - **Zoom:** 676 states in each theme, with a minimum fill of 61% (slide 15 frame 5's "level 2" unit). 0 bare-text lines are out in 1,877 re-flowed states.
  - **Matrix:** 12 cells per theme, 2,292 states, 0 fails and 0 gap warnings in both themes.
    - The cells: tablet 1024 × 768, laptop 1366 × 768 and 1536 × 864, projector 1920 × 1080, each at ×1, ×1.25 and ×1.5.
  - **Layout:** 0 intersections over 5,869 boxes in both themes.
  - **Other audits:**
    - chem passes 197 in both themes, and the bench 417 of 417;
    - timing gives 41.75 and 46.5 min;
    - keys 48, click 51, supgap 17;
    - readability passes, with every frame at 35 prose words or fewer and every slide at grade 8 or lower (the highest 7.5, slide 5);
    - xcheck 105 of 105.
- **Final suite for 3.2** (step 03a): the same flags, 23 of 23 (2,353.9 s) on `3261d87c`.
  - walk 169 states per theme;
  - zoom 692 states per theme;
  - matrix 12 of 12 cells per theme, 0 fails, 0 warns;
  - xcheck 102 of 102.
- **xcheck on the repo blueprint:** 3.3 105 of 105, 3.2 102 of 102. The 3.1 dry run reads as before.
- **Contrast:** the lowest gated canvas text is 4.66 : 1 in light (the `--eng` value chips on their tint) and 5.48 : 1 in dark.
- **Small screens:** no finding to list as "small screen, waived by the teacher's rule", in either deck.
- **By eye:** every slide at 1920, every stage frame, dense frames at 1366, and the zoom sheets in bands, in both themes. There are no stacked lines and no crop that cuts a drawing short, and every drawing makes physical sense. Slide 15's ring was the one defect, now fixed.
- **Other decks:** all 34 registered decks rebuild byte-identical on the merged tree. Before the merge, `build.py --all` reproduced all 34 on the branch (`workshop/artifacts/03b/md5-build-all.txt`, in history at `75e0f436`).

## Open items
- **Line ends and wraps (left, as the teacher's reply says):**
  - slide 18's "900 kJ/mol − 738 kJ/mol = 162 kJ/mol." wraps after "=" in the narrow column;
  - the footer reference wraps on the last frames of slides 2 and 6 (the shared footer);
  - slides 23 and 25 have whole-slide grades of 6.7 and 6.4, under the audit's 8.
- **For the kit's owner:**
  - **The zoom audit measures the zoomed area, not the painted pixels.** Slide 17 frame 6 zoomed to a blank screen and passed, because its canvas sits in a `.pwide` container with its own stacking context under the zoom backdrop. It was fixed in 3.3's own CSS, `.slide.zooming .pwide{z-index:auto}`. Other decks with an animation inside a positioned container with a z-index may have the same fault. The handoff suggests a painted-pixel check; no audit was changed.
  - **The layout audit does not test chip boxes against discs**, only labels against shapes. Slide 15's ring got through that way.
    - Review 03 swept every frame at 1920 × 1080, testing every chip (an rrect that holds a label, at most 420 × 170 px) against the edge of every recorded disc of radius 10 px or more. Its output is in history at `75e0f436` (`workshop/artifacts/03b/chipring-sweep-*.txt`).
    - The sweep missed sodium's outer ring, which ran under the same chip's corner, because those rings are recorded differently. A check in the audit would need to see every drawn ring.
  - **In a zoomed check card, clicking an option shows no feedback line.** The shared runtime hides a still-empty feedback line in the zoomed copy. This is the same in every deck; found in step 03a.
- **For the pages kit's owner:** `bash mockups/ui2/build.sh 3` imports Unit 3 from V1 `c3e8ac37`, which predates the teacher's fix `0480b8e5` (the 3.1 noble-gas item no longer calls germanium a metal). Any run rewrites `unit3/lesson-3-1.html` and reverts that fix. Step 03 discarded the change, and the discarded diff is in history at `75e0f436` (`workshop/artifacts/03/lesson-3-1-build-diff-discarded.txt`). The fix needs to reach the build's source before the next `build.sh 3`.
- **Without the web font:** the decks load DM Sans from Google Fonts. With the fallback font, slide 15's "level 2: close in" chip is 10.25 px wider and touches the ring by 0.57 px. With DM Sans it is 9.68 px clear. Anchoring the chip by its left edge would push it into magnesium's ring instead, so it is left.
- **Decks not yet rebuilt:** `unit3/slides-3-4.html` is still the pre-rebuild deck.

## Merge
Before merging, fetch main and merge it into the branch:
- keep every registry entry exactly once;
- keep every README, blueprint and log line;
- keep every workshop's files under `workshop/` and every `unit.json` entry.

Then rebuild every registered deck and confirm each md5. Merge with `--no-ff`, push, and record the merge commit at the top of `workshop/status.md` and here. If main moved meanwhile, repeat from the fetch.
