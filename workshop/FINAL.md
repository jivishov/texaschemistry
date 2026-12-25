# FINAL: Unit 2, Lesson 2.3 deck (Average atomic mass)

## The workshop
- **Branch:** `claude/workshop-unit2-2-3`, made from main `b94da3e2`. After the gate it merged main once: `e92ceec2`, with decks 8.5, 9.1, 11.1 and 3.2, at `2d0f8d5f`.
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session and in lean mode.
  - The orchestrator wrote:
    - the lesson sheet;
    - the plan, with its fidelity review and revision 2;
    - briefs 01, 01a and 02;
    - the reviews of the bench, the deck, the fix round and the final step;
    - the gate message, the merges and the merge prep.
  - One implementer agent built the bench and the deck, ran fix round 01a, and then ran final step 02.
- **The teacher's word:** the session that started this workshop, `session_01QHCxikrnbo4yQrit3GAVzQ`, relayed two messages, and those counted as the teacher's word:
  - the start message, with its notes and the screen rule;
  - the teacher's reply to the gate.
- **The rejected deck:** the old `unit2/slides-2-3.html` was moved unread to `unit2/old-slides/slides-2-3.html` at setup and never opened. `unit2/slides-2-4.html` and `2-5.html` were left alone.
- **Process slips,** none with any effect beyond what is listed:
  - In step 01 the implementer sent the managing session two progress messages with `send_message`, against the rule. The managing session noticed, and brief 02 repeated the rule.
  - The implementer once ran an empty heredoc in a Bash command. It ran nothing.

**Status:** merged into `main` on 2026-12-25 as merge commit **`55e07745`**. It was a `--no-ff` merge of branch commit `26f04ac3` on top of main `e92ceec2`, which had not moved since `2d0f8d5f`.
- Deck md5 `a79b1c777fd90221c2c0d9db35c74053`.
- Final suite 23 of 23.
- All 33 registered decks rebuild byte-identical on the merged tree, and the registry has 33 entries, each once.
- After the gate, step 02's files changed: the blueprint number, the Slides links and `unit.json`, the handoff, the README lines and this file. The deck changed only by the two layout fixes below.

The teacher's reply to the gate, 2026-12-25 19:25 UTC:

> "accept. Run the final step. No changes to the deck (md5 5869256e27cef0334d5c8ce315d6b900). [...] All correct. Judgment calls 1 to 9 stand [...]. Open item 2 (single words on last lines) stays as it is."

The same reply allowed the merge into main after step 02 without a further gate, on two conditions: that the final suite passed and that the orchestrator's review accepted it. Both hold. The final suite passes 23 of 23, and review 02 accepts step 02.

## Changed after the gate
The reply allowed one kind of fix: "a finding at laptop or projector size is fixed, words unchanged where possible, and recorded in FINAL.md". Step 02 found two such findings and fixed them. No audit had caught either. Each fix is one CSS rule in `parts/lessons/2-3/css.css`, and neither changes a word.

1. **Word-bank chips, slides 14, 15 and 17, frame 3.**
   - **Problem:** the isotope names in the chips ("carbon-12", "chlorine-35", "chlorine-37") drew a second pill inside the chip. Fix round 01a had wrapped those names in `.isn` spans, and the kit's `.bank span` rule styled them as chips of their own. The gate deck had this defect.
   - **Fix:** each chip is now one pill. Text and positions are unchanged; only the three chips' widths changed.
2. **Option rows in zoomed cards: slide 4 frame 0 zoom 2, slide 8 frame 5 zoom 1, and slide 17 frames 1 and 2 zoom 1.**
   - **Problem:** at every laptop and projector size, the last option ran into the card's padding up to its border. On slide 17 the answer's tick stood across the border.
   - **Fix:** the row now keeps the card's inner margin, so the zoom scales a little smaller. The rule applies only in a zoomed card, so slides that are not zoomed are unchanged.

Before and after shots and diffs are in history at the step 02 commit `d8fe7ebf`, in `workshop/artifacts/02/fix-bank/` and `fix-zoomrow/`. The same zoomed option-row defect shows in 4 of 2.2's zoomed states, which were left untouched (see Open items).

## What is on the branch

### The deck, `unit2/slides-2-3.html`
It replaces the rejected deck. It is the third rebuilt Unit 2 deck, and it keeps the Unit 2 color code with no new token.
- **Size:** 19 slides and 95 frames.
- **Animations:** seven (`baskets`, `tile`, `amu`, `massSpec`, `spectrum`, `isoJar`, `massLine`), with 24 stages. Two stages play, each for 1 s: the spectrometer's beam and the jar's sort.
- **Checks:** 8 graded checks on 6 slides (6, 7, 8 twice, 9, 10 twice, 11), with answers B, A, C, B, C, B, A, C. There are also 3 Predict-now questions on slide 4 (B, A, C), answered on slide 17. The registry says `"checks": 6` because xcheck counts the slides that hold a check.
- **Period:** one, 46.5 min, as the blueprint's lesson map gives it.
- **The worked example:** the I do / we do / you do on slide 9 (the boron you do has number-only options and a 60 s timer).
- **Closing slides:**
  - the checkpoint routine and three checkpoints on 13 to 16;
  - the predictions and the CER exit ticket on 17;
  - the self-rating on 18;
  - "Next" on 19.
- **Hook and launch:** the hook is points per basket. Whole baskets of 2 and 3 points in a 3 : 1 mix average 2.25. The launch is the reading's chlorine tile, 35.45, with the driving question.
- **The drawings, each checked at full size for physical sense, with bench geometry assertions:**
  - the hoop in front view;
  - the mass spectrometer, with paths straight through the slits and curved only inside the magnet. The split is exaggerated and captioned "Simplified. The bend is exaggerated, and the real beam is invisible.", and a "Simulation only." badge is shown;
  - the jar of 100 chlorine atoms;
  - carbon-12 with its 12 u bar.
- **Build:** made by `python3 tools/slides-kit/build.py 2 3` and never hand-edited.
- **md5 `a79b1c777fd90221c2c0d9db35c74053`** (276,223 bytes). The orchestrator's own rebuild reproduces it.
- **Deck history:**

  | Step | md5 | Change |
  |---|---|---|
  | 01 | `f7ae9e1a…` | first build (bench first, then the deck) |
  | 01a | `5869256e…` | six text fixes from review 01: cognates and isotope names kept whole, numbers kept with their units, "average = ?", the stem of `m-r9`, and option C in the bank's wording. Slide 8's card was kept (readability) |
  | 02 | `a79b1c77…` | the two layout fixes above: one pill per word-bank chip, and zoomed option rows that keep the card's margin. No word changed |

### The lesson parts, `tools/slides-kit/parts/lessons/2-3/`
- **`sims.html`:** the seven animations and their 24 stages.
- **`css.css`:** 2.3's layouts. The cognates and isotope names use `nowrap`, plus the two step 02 rules.
- **`gen_slides.py` and `content23.py`:** these write `slides.html` and `budget.json`.
- **The checks:**
  - `chem.js` has 149 checks, with `facts.js` re-deriving every value from the reading's data;
  - `zoomchecks.js`;
  - the bench (`gen_scratch.py`, `scratch.html`, `scratch-check.js`) has 550 assertions on all 24 stages, the geometry of the hoop, the spectrometer and the jar included.

### Other files
- **The registry:** one new entry, 2.3: form `unit2`, section `l25`, next `case`, `checks` 6.
- **The blueprint, `unit2/blueprint.html`:** one number. The 2.3 block's "Deck: 21 slides" is now "Deck: 19 slides".
- **`unit2/old-slides/README.md`:** two lines for the moved deck.
- **`tools/slides-kit/README.md`:** additions only, 2.3's lines beside 2.2's.
- **`tools/slides-kit/docs/handoff-2-3.md`:** new. It covers:
  - the deck facts, the animations, the color code with contrast in both themes, the drawings and their assertions, the data, the Unit 2 form, the layout lessons, and what 2.4 and 2.5 reuse;
  - a section for the kit's owner on zoomed text the audit does not measure (below).
- **The Slides links are on:**
  - the Unit 2 page's 2.3 tile;
  - the lesson page's top-bar button;
  - `"2.3": "slides-2-3.html"` in `mockups/ui2/units/2/unit.json`.
- **`workshop/`:** this workshop's ASSIGNMENT, status, log, lesson sheet, plan, briefs, reports and reviews.
  - Its `artifacts/` folder is removed in the merge prep.
  - Its files stay in history at `d8fe7ebf`: the bench, contact and zoom sheets of steps 01 and 02, the md5 tables, the contrast tables and the suite logs.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 2 3 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23** (1,722.9 s) on deck `a79b1c77`.
  - **Walk:** 95 of 95 frames at rest in both themes, 0 at the ceiling. Back passes 95 of 95.
  - **Zoom:** 407 states in each theme, with a minimum fill of 63%. 0 bare-text lines are out in 1,286 re-flowed states.
  - **Matrix:** 12 cells per theme, 2,208 states, 0 fails and 0 gap warnings in both themes.
    - The cells: tablet 1024 × 768, laptop 1366 × 768 and 1536 × 864, projector 1920 × 1080, each at ×1, ×1.25 and ×1.5.
    - By class: tablet 552, laptop 1,104, projector 552.
  - **Layout:** 0 overlaps and 0 clipped in both themes.
  - **Other audits:**
    - chem passes 149 in both themes, and the bench 550 of 550;
    - timing gives 46.5 min;
    - click covers 8 checks and 3 Predict-now questions with 45 assertions;
    - readability passes, with every frame at 35 prose words or fewer and grade 8 or lower.
  - **xcheck:** 61 of 61 on the repo blueprint. On the same blueprint, 2.1 still gives 137 of 137 and 2.2 gives 92 of 92.
- **Hand zoom** (the implementer, 1366 × 768, 1536 × 864 and 1920 × 1080, 1,221 states): no nowrap text out of a unit, and no crop cuts a drawing short.
- **Contrast:** the lowest slide text is 5.47 : 1 in light and 7.09 : 1 in dark, with one exception, the legend's "O" swatch (see Open items).
- **Small screens:** no finding to list as "small screen, waived by the teacher's rule".
- **Other decks:** all 32 other registered decks rebuild byte-identical after the merge of main.

## Open items
- **Line ends:** a few boxes end with one word alone on their last line. They are left, as the teacher's reply says.
- **Two zoom gaps, for the kit's owner** (`docs/handoff-2-3.md`, "For the kit's owner"):
  - The zoom audit measures bare text in re-flowed cards. It does not see a nowrap row that runs into a card's padding up to its border. That was step 02's fix 2 here, and 2.2 has the same in 4 zoomed states, untouched because they are another lesson's.
  - It also does not measure nowrap text in zoomed animations or columns, or text running out vertically.
  - The handoff gives a one-line test that `audits/zoom.js` could add. The audit was not edited.
- **The oxygen swatch:** the "O" in slide 5's legend swatch is white on the CPK oxygen red, 4.40 : 1. That is under the kit's 4.5 : 1 text rule.
  - It is 34 px bold, which is large text under WCAG, where 3 : 1 is required.
  - It is the same in the accepted 2.1 and 2.2 decks.
  - Black ink would give 4.76 : 1. That is a call for the three decks together.
- **Slide 8's card:** it says "The table shows the average atomic mass". "The periodic table lists…" scored grade 8.1 against the limit of 8, and slide 3's periodic-table tile comes first.
- **Decks not yet rebuilt:** `unit2/slides-2-4.html` and `slides-2-5.html` are still the pre-rebuild decks.

## Merge
Before merging, fetch main and merge it into the branch:
- keep every registry entry exactly once;
- keep every README, blueprint and log line;
- keep every workshop's files under `workshop/` and every `unit.json` entry.

Then rebuild every registered deck and confirm each md5. Merge with `--no-ff`, push, and record the merge commit at the top of `workshop/status.md` and here. If main moved meanwhile, repeat from the fetch.
