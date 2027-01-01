# Brief 02: final step for deck 1.2 (blueprint numbers, Slides links, the CSS comment, dark theme, zoom matrix, final suite, README, handoff)

Step: 02 (last) · Kind: final · Lesson: 1.2 · Effort: extra-high · Time box: about 3 hours including suite runs; no refactoring, no new features · Implementer: in session

## Before you start
- **Playwright:** `require('playwright')` works from any directory, and `chromium.launch()` needs no options. Never run `playwright install`.
- **Usage limit:** the account's 5-hour limit can stop your turn at any moment.
  - Commit and push a checkpoint after each numbered item below that changes files, and after each long suite run.
  - Keep `workshop/artifacts/02/progress.md` current: the item, the last passing check, the next step. A new agent must be able to resume from it.
- **Shell rules** (the teacher's, binding; nobody can answer a permission prompt in this session):
  - Never `rm` with a glob or a variable. To replace a file, write it under a new file name, or remove one file named in full.
  - Never put a heredoc inside a Bash command, not even an empty one. Write every script and multi-line file with the file-writing tool, then run it.
  - Keep each Bash command short and plain: one tool or a short pipe, absolute paths, no long `&&` chains.
  - No `send_message` and no `send_later`.
- **Scratch:** `/tmp/claude-0/s/312394076707/scratchpad/impl02/`, outside the repo. Use new subfolder names (`md502`, `dark02`, `final02`, ...). Never delete old ones.
- **Start:** branch `claude/workshop-unit1-1-2` at `35fef010` or later, with a clean tree.

## Goal
Finish deck 1.2 for the merge. The teacher accepted the deck at the gate, through the managing session. In its essentials, the reply said:

> "go. Run the final step. No changes to the deck beyond the stale CSS comment of open item 1 (gate md5 246e4ac5673ff6e13181698c3f071418). [...] Judgment calls 1 to 9 stand, including the rust box at 2 iron to 4 oxygen (no formula is taught here; say in handoff-1-2.md that the box is not a formula, for the Unit 6 decks), three checkpoints with slide 19's you-do as 1.2.3's written step, and the words added to the blueprint's package and assess lines."
> "Step 02 as your open item 1 lists it; final suite with --theme both --matrix --strict-gaps --small-screens-warn (a finding only in a tablet-size cell is listed as "small screen, waived by the teacher's rule"; a finding at laptop or projector size is fixed, words unchanged where possible, and recorded in FINAL.md)."
> "Open items 2 and 3: change nothing in the kit, in parts/shared or in deck 1.1. Write both (the zoomed cover controls and Think/Talk/Write rail, the 56 flaws your probe finds in 1.1, the lone-card 48 px rule) in handoff-1-2.md under a heading for the kit's owner, with how to run your zoom probe."

The branch already holds main `233f5eac`, merged as `35fef010`: decks 8.5, 8.6, 9.1, 11.1, 3.2 and 2.3, and the `suite.py` change for cross-check scripts. The registry has 34 entries. All 34 decks rebuild byte-identical (the orchestrator checked).
- `FINAL.md`, `status.md` and `log.md` belong to the orchestrator: do not write them.

**Done** means:
- items 0 to 9 are done, each with its evidence;
- the final suite (both themes, with the matrix) passes every audit, xcheck included. The only exception is a finding that lives only in a tablet-size or phone-size cell; such a finding is listed and waived (item 6);
- the deck differs from 246e4ac5 only by the CSS comment of item 3, plus any laptop or projector fix of item 6, each listed;
- the 33 other registered decks stay byte-identical;
- the report `workshop/reports/02-final-1-2.md` and the artifacts under `workshop/artifacts/02/` are committed and pushed.

## Read first
1. The GATE MESSAGE in `workshop/status.md`, then `workshop/reviews/01-deck-1-2.md`, `01a-fix-1-2.md` and `01b-fix-1-2.md` (the judgment calls, the nits, Z1 to Z3, the rail).
2. Your own reports `workshop/reports/01-deck-1-2.md`, `01a-fix-1-2.md` and `01b-fix-1-2.md`: the measurements, the contrast rows, the bench counts and the xcheck lines.
3. `workshop/plan/1-2.md` revision 3: sections 3 (the color code), 4 (animations), 5 (the slides, with "Blueprint alignment after the build"), 6 (judgment calls), 9 and 10.
4. `tools/slides-kit/README.md`: "The audit gaps", and the `--matrix`, `--strict-gaps` and `--small-screens-warn` rows.
5. As models: `workshop/briefs/02-final-1-1.md` and `workshop/briefs/02-final-2-3.md` (the same step for 1.1 and 2.3), and `workshop/reports/02-final-2-3.md` (the latest final step under these audits).
6. `tools/slides-kit/docs/handoff-1-1.md`, the model for the 1.2 handoff.
7. `workshop/artifacts/02/ref/README.txt` and the files it lists. They are the orchestrator's, so do not change them.

## Build
**0. Reference md5s.**
- On the clean tree, run `python3 tools/slides-kit/build.py --all`. Write its 34 `md5  path` lines to `workshop/artifacts/02/md5-merged.txt`, in the form `md5sum -c` reads.
- The 1.2 line must be `246e4ac5673ff6e13181698c3f071418`, and `git status --short` must show no change.

**1. Before the blueprint.**
- Run `python3 tools/slides-kit/suite.py 1 2 --only walk,xcheck --theme light --strict-gaps --small-screens-warn --out <scratch>/xc-before`.
- Expect 76 of 94, with the same 18 FAIL lines as `workshop/artifacts/01b/xcheck-repo-blueprint.txt`. Compare the sorted PASS and FAIL lines with `diff`. Save the log as `artifacts/02/xcheck-before-blueprint.txt`.

**2. Blueprint numbers, `unit1/blueprint.html`.** Make exactly the ten line edits that `artifacts/02/ref/blueprint-expected-diff.txt` shows, and nothing else. Keep LF line endings and UTF-8. The objectives' wording stays.
- a. The "Teach" line (109): "(26 in Lesson 1.1)" → "(26 in Lessons 1.1 and 1.2)".
- b. Section `l12`, the objectives table's Slides cells (204 to 207):
  - 1.2.1: "5, 6" → "6 to 8";
  - 1.2.2: "7 to 9" → "9 to 12";
  - 1.2.3: "10, 11" → "15, 16";
  - 1.2.4: "12" → "17, 18".
- c. Section `l12`, "Slides and missions", first item (223): "Deck: 19 slides. Checkpoint 13 to 16, predictions revisited 17, CER exit ticket 18, self-rating 19." → "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25."
- d. Section `matrix`:
  - C.1(F) (378): "Deck 1.2, slides 5, 6; Deck 1.5, slides 8, 9" → "Deck 1.2, slides 6 to 8; Deck 1.5, slides 8, 9";
  - C.1(G) light (379): "Deck 1.2, slides 7 to 11" → "Deck 1.2, slides 9 to 12, 15, 16";
  - C.2(A) light (381): "Deck 1.2, slide 12" → "Deck 1.2, slides 17, 18".
- e. The checkpoint paragraph (401): "(slide 4 in deck 1.1)" → "(slide 4 in decks 1.1 and 1.2)".
- f. Check the result:
  - `git diff --numstat unit1/blueprint.html` shows `10	10`;
  - md5 `1418df556e80858c15606b1006517e1e`, 65,228 bytes;
  - `diff <(git show HEAD:unit1/blueprint.html) unit1/blueprint.html` equals `artifacts/02/ref/blueprint-expected-diff.txt` byte for byte. Use a small script if a process substitution would need a heredoc.
  - Save `git diff unit1/blueprint.html` as `artifacts/02/blueprint-diff.txt`.
- g. Then run, with `--theme light`:
  - `suite.py 1 2 --only walk,xcheck`: every line passes. Give the count;
  - `suite.py 1 1 --only walk,xcheck`: it must still pass 120 of 120, because lines 109 and 401 are shared with 1.1.
  - Save both logs as `artifacts/02/xcheck-after-blueprint-1-2.txt` and `-1-1.txt`.

**3. The stale CSS comment** (the gate's open item 1, the only deck change the teacher allows).
- In `tools/slides-kit/parts/lessons/1-2/css.css`, lines 197 to 199, the comment
  `/* a zoomed word bank (step 01b): the label on its own row, the chips in rows of half the bank, rounded up, so the last row holds at`
  `   least two chips (5 chips 3 + 2, 4 chips 2 + 2, 7 chips 4 + 3); the clone's flex wrap left one chip alone at the wider zoom`
  `   (slides 13, 14, 21, 23) */`
  becomes
  `/* a zoomed word bank (step 01b): the label on its own row, the chips in rows whose last row holds at least two chips`
  `   (5 chips 3 + 2, 4 chips 2 + 2, 7 chips 2 + 2 + 3); the clone's flex wrap left one chip alone at the wider zoom`
  `   (slides 13, 14, 21, 23) */`
- Rebuild with `build.py 1 2`. Give the new md5 and size.
- Save a text diff of the old deck (`git show HEAD:unit1/slides-1-2.html` into scratch) against the new one as `artifacts/02/deck-diff.txt`. It must show only these comment lines.

**4. Slides links and `unit.json`.** Mirror 1.1's links, as switched on in 32e2ee1e and b985b352 (read `git show 32e2ee1e -- unit1/index.html unit1/lesson-1-1.html` and `git show b985b352`).
- In `mockups/ui2/units/1/unit.json`, `"slides": {"1.1": "slides-1-1.html"}` becomes `"slides": {"1.1": "slides-1-1.html", "1.2": "slides-1-2.html"}`. The file must still parse.
- In `unit1/index.html`, the tile of lesson 1.2 (`aria-labelledby="t-1-2"`): its `<a class="go-slides" aria-disabled="true" title="Slides unavailable">` becomes `<a class="go-slides" href="slides-1-2.html">`, exactly as on the 1.1 tile. Change no other tile.
- In `unit1/lesson-1-2.html`, the top bar's `<a class="slides" aria-disabled="true" title="Slides unavailable">` becomes `<a class="slides" href="slides-1-2.html" title="This lesson's slide deck">`, as on `lesson-1-1.html`.
- Do not run `mockups/ui2/build.sh 1`. Unit 1's pages were edited after their import (for example 4fa24e6b), so a rebuild would not reproduce them.
- Open `unit1/index.html` and `unit1/lesson-1-2.html` in Chromium. Confirm that both links open `unit1/slides-1-2.html` and that its first slide renders. Save 1280 × 800 JPEGs of the two pages and the opened deck under `artifacts/02/links/`.
- Save `git diff --stat` and the diff of the three files as `artifacts/02/links-diff.txt`. Each page shows one changed line.

**5. Dark theme.**
- Run `python3 tools/slides-kit/suite.py 1 2 --theme dark --strict-gaps --small-screens-warn --out <scratch>/dark02`, matrix off. Fix only what fails, and only in `parts/lessons/1-2/`.
- Then check the dark contact and zoom sheets by eye, at full size wherever a tile raises a question:
  - **`snack`** (slide 2): the hot car, the chocolate bar, the campfire and the marshmallow, the two scene labels.
  - **`dishes`** (slides 3, 10, 11, 17): both dishes in side view, the `--sea` water and its `--ink` surface line, the salt crust, the nail under dish B's water and its rust; the readouts "Mass in dish A" and "Seen in dish B"; the particle boxes `pA1`, `pA4`, `pA8`, `pB1`, `pB4`, `pB8`; `modelA` and `modelB` with their rings and chips; the key rows; "Fictional classroom data."
  - **`boxes`** (slides 6, 7, 18): the 3D boxes (front face, depth edges, back edges `--muted`), the atom discs in their fixed colors with symbols, the readouts, the limit rings and chips of slide 18, `mixAB` with the `--ink` ring, the particle caption.
  - **`look`** (slide 8): the two dishes, the test, its caption.
  - **`separate`** (slides 15, 16): the beaker, the sand, the iron filings and the red U-shaped magnet; the funnel, its filter paper and its stem inside the flask's neck; the burner, tripod, gauze and dish; the round-bottomed flask, the condenser with cold water in at its lower end, the stand and clamp, the receiving flask and its drops; every tag and caption.
  - **`plan`** (slide 19): every stage.
  - **The rest:** slide 5's six-entry legend and its twelve word cards; slide 9's sort board; slide 12's clue table; slide 13's summary tree; the word banks; the timers and the rails; the CER exit ticket; the self-rating rows; the Next card. Also click a wrong option, then the right one, on one check.
- Record the contrast ratios of the final deck in both themes in `artifacts/02/contrast.txt`, from your step 01 measure (`artifacts/01/contrast.txt` has the rows). Include every role color on its ground, the chips, the readings, the atom symbols on their discs and each disc against the panel, and the picked option. The minimums are 4.5 : 1 for text, 3 : 1 for large bold text, and 3 : 1 for shapes and strokes against their background, or an outline that reaches it. The atom colors stay fixed in both themes: if one fails on the dark panel, give its ratios and do not recolor it.

**6. Final suite.** Run `python3 tools/slides-kit/suite.py 1 2 --theme both --matrix --strict-gaps --small-screens-warn --out <scratch>/final02` on the final deck.
- Every audit passes in both themes, xcheck included. Layout overlap is 0 in both themes.
- Give the matrix counts per theme and per screen class (projector, laptop, tablet), and the gap counts: walk at rest and at the ceiling, zoom bare text out.
- Give `chem.js`'s count in both themes (236 in light at 01b).
- **The teacher's rule:**
  - a finding that lives only in a tablet-size or phone-size cell is not fixed. List it in the report under "Small screen, waived by the teacher's rule", with the audit, the cell and the slide;
  - a finding at laptop or projector size is fixed, in `parts/lessons/1-2/` only, with the words unchanged where possible. List each fix with its file, its reason and the frames it touches;
  - never make the projected slide worse to satisfy a small screen.
- **Run time:** a both-theme matrix run takes about an hour. Start it with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms. Or run it in parts with `--only`, each part under 600000 ms. Never report the partial log of a cut-off run as a pass.

**7. The zoom probe in the repo.** Copy `artifacts/02/ref/zorph01a.js` to `tools/slides-kit/parts/lessons/1-2/zoomprobe.js`.
- Change only its first comment line, to say it is deck 1.2's zoomed-state probe from review 01a. Make the `require` path relative: `require('../../../audits/lib')`, or `path.join(__dirname, ...)`.
- Run it on the final deck from the kit folder, light and dark: `DECK=<repo>/unit1/slides-1-2.html OUT=<scratch>/zp node parts/lessons/1-2/zoomprobe.js light 480`. It must print 813 states and 2 findings (the cover's controls) in each theme, as `ref/zorph-1-2-*.txt` show.
- Run it once on deck 1.1, light. It must print 1139 states and 56 findings, as `ref/zorph-1-1-light.txt` shows.
- Save the three outputs under `artifacts/02/zoomprobe/`.
- `build.py` does not read this file (it is no marker part). Confirm that the deck's md5 does not change because of it.

**8. If any fix of items 5 or 6 changed the deck:**
- rebuild with `build.py 1 2`;
- rerun `chem.js` in both themes, the bench (`scratch-check.js`, 475 assertions at 01a), and the failing audit in both themes;
- give the text diff of every changed frame against 246e4ac5, with full-size before and after JPEGs;
- keep the 35-word and grade-8 limits.

If nothing beyond item 3 changed, say so and give the md5.

**9. Rebuild check and docs.**
- **Rebuild check:** run `python3 tools/slides-kit/build.py --all`, then `md5sum -c workshop/artifacts/02/md5-merged.txt`. 33 lines must be OK; the 1.2 line differs by item 3 (and item 8, if any). Save the output as `artifacts/02/build-all.txt`. The rebuild must leave the tree unchanged.
- **`tools/slides-kit/docs/handoff-1-2.md`** (new), in the structure of `handoff-1-1.md` and at most its length. The 1.3 to 1.6 workshops start from this file. It covers:
  1. **State:** the final md5, size, slides and frames, and the periods (46.5 and 46 min); the final suite line in both themes and the matrix counts.
  2. **Deck facts:**
     - 11 checks, letters B, C, A, C, B, A, C (period 1) and A, B, C, A (period 2), which you check in the deck; slide 12's own check (plan revision 3);
     - Predict now B, C, A, revisited on slide 24;
     - the timers, from the deck; checkpoints 20 to 23, exit ticket 24, self-rating 25;
     - the build and suite commands, and the markers;
     - the rejected deck `unit1/old-slides/slides-1-2.html`, never read, and its README.
  3. **Animations:** `snack`, `dishes`, `boxes`, `look`, `separate` and `plan`, with their stages and slides; the bench (`gen_scratch.py`, `scratch-check.js` and its count); the opening-at-rest rule and reduced motion.
  4. **The color code:** what 1.2 adds to 1.1's (mass `--warm`, the atom colors from the reading's `COL`, fixed in both themes, the `--sea` liquid), the six-entry legend, and the contrast table of item 5.
  5. **The particle model:**
     - 3D boxes in one fixed view with one layer of atoms;
     - disc sizes in the ratio of the reading's `RAD`, with H at 60 px;
     - joined atoms touching, separate particles 16 px apart or more;
     - the counts and why they were cut;
     - an oxygen pair going into the rust whole;
     - the water particle in dish B, which joins nothing.
     - Then, in one paragraph on its own, the teacher's word: **the rust box is not a formula.** It draws 2 iron atoms to 4 oxygen atoms to show joining, and is no ratio. Real rust is a hydrated iron(III) oxide, near 2 iron to 3 oxygen, and holds water. The Unit 6 decks, which teach formulas, must not cite the box as rust's formula.
  6. **The drawings and their physical sense,** with the bench's geometry assertions: the magnet, the filter, evaporation, and distillation with cold water in at the condenser's lower end; dish B's water above the nail's head.
  7. **The data and its sources:**
     - 50.0 g of seawater at 3.5 % leaves about 1.8 g of salt;
     - iron melts at 1538 °C; water boils at 100 °C; salt boils at 1465 °C;
     - a drop of water holds more than a billion trillion particles;
     - the reading's `SAMPLES`, `SORTS.prop`, `GLOSS`, `PART` and `MIX`.
  8. **Checks and words:**
     - the picked-option style;
     - the 35-word cuts (the `CUT` table in `chem.js`);
     - the stem stepping back on answer frames, and "(the 35-word budget)" in the notes, as 1.1 writes it;
     - the side-column widths;
     - slide 12's check;
     - the zoomed word banks of 01b (label row; 3 + 2, 2 + 2 + 3; slides 19 and 22 keep one row).
  9. **The blueprint form:** `"unit6"`; item 2's ten edits; `next` is `"l13"`.
  10. A heading **"For the kit's owner"**. Change nothing in the kit, in `parts/shared` or in deck 1.1; say:
      - **The zoomed cover controls:** at 1.0 u2 the key row's captions wrap to "one step / back" and "full / screen". The key row is markup that each lesson copies in its own `gen_slides.py` (1.1, 1.2, 3.2, 6.1, 8.2, 8.4, 9.1 and others: `grep -rln "one step back" tools/slides-kit/parts/lessons/`), not a shared part. So a fix is a shared CSS rule for `.zflow .key span`, or an edit in every lesson.
      - **The Think/Talk/Write rail:** zoomed on slides 20 to 23, "Self-check" breaks at its hyphen into "Self- / check", and the other cells stretch to its height. The rail is 1.1's `rail()` markup, copied into 1.2, and deck 1.1 looks the same.
      - **Deck 1.1's 56 zoom findings:** in 1139 zoomed states, the same two cover lines, four banks with a lone chip, three rows of slide 25, and 47 other one-word last lines (`artifacts/02/ref/zorph-1-1-light.txt` at this step; rerun the probe for the list).
      - **The lone-card rule:** `.acc>.lone>p:not(.tag):not(.big):not(.bank){font-size:48px}` in `parts/shared/01-head.html`, line 145, with its runtime note in `02-runtime.html`, line 16. It sets a check that stands alone in a side column to 48 px, and drops it only after an overflow on entering the frame, never after a click. 1.2 sets its lone side-check stem back to 40 px in lesson CSS. A kit change (no `.lone` on `.check`) would let every lesson drop that override.
      - **How to run the zoom probe:** item 7's file and command; what it checks (a bank whose last chip row holds one chip alone, a wrapped text block whose last line is one word, both in the `.zflow` clone); its run time; and that the zoom audit checks neither.
  11. **For the next work:** slide 26's "Next" line, what 1.3 to 1.6 reuse (the legend, the boxes, the bench method, the zoomed-bank CSS), and the misconceptions each later Unit 1 deck picks up.
- **`tools/slides-kit/README.md`:** add 1.2's lines wherever 1.1 has its own. Read every hit of `grep -n "1-1\|1\.1\b" tools/slides-kit/README.md`; they are near lines 3, 6, 43, 52, 88, 143 and 366 to 368. Add:
  - `unit1/slides-1-2.html` after `unit1/slides-1-1.html` in the opening deck list, and `docs/handoff-1-2.md` for 1.2 in the handoff sentence;
  - 1.2 in the `gen_scratch.py` row;
  - a docs table row for `docs/handoff-1-2.md`, after 1.1's;
  - the build line `python3 build.py 1 2                                   # 1.2 -> unit1/slides-1-2.html`, aligned as 1.1's;
  - the markers sentence: "Lesson 1.2 (built, `unit1/slides-1-2.html`): `01-head-12`, `02-runtime`, `02b-shared`, `sims-12`, `slides-12`, and the CSS marker `css-12` (it has a `css.css`).";
  - an xcheck dry-run example for 1.2, after 1.1's, with the registry entry's section, next, form and `teks_rows` and the four objectives.

  Every other workshop's README line stays exactly as it is: add, never rewrite. Where 1.2 can only be named inside an existing line (a list), make the smallest edit and list it in the report. Save `git diff tools/slides-kit/README.md` as `artifacts/02/readme-diff.txt`.

## Artifacts (`workshop/artifacts/02/`)
- the dark contact and zoom sheets, and the final light contact and zoom sheets, all JPEG under 800 KB each (split as needed), under `sheets/`;
- the matrix summary per theme, the final suite log, `contrast.txt`, `md5-merged.txt` and `build-all.txt`;
- `xcheck-before-blueprint.txt`, the two `xcheck-after-blueprint-*.txt`, `blueprint-diff.txt`, `deck-diff.txt`, `links-diff.txt` with `links/`, `readme-diff.txt` and `zoomprobe/`;
- full-size JPEGs of any frame a fix touched, before and after;
- `progress.md`.

No PNGs, no per-press folders, and no change under `ref/`.

## Report
Write `workshop/reports/02-final-1-2.md` from `workshop/templates/report.md`. It gives:
- each item 0 to 9, done or not, with its evidence;
- the final md5 and size, and the deck diff of item 3;
- the final suite line per theme, the matrix counts and the gap counts;
- "Small screen, waived by the teacher's rule", or "none";
- each laptop or projector fix, with its file, reason and frames, or "none";
- the contrast summary;
- the blueprint, links and README diffs, summarized with the artifact paths;
- the xcheck counts for 1.2 and 1.1 before and after the blueprint;
- the zoom probe's three counts;
- the rebuild check and `git status --short`;
- anything you saw and did not fix.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/1-2/**` (item 3, item 7's new `zoomprobe.js`, and item 6's fixes if any);
  - `unit1/slides-1-2.html`, by `build.py` only;
  - `unit1/blueprint.html`, item 2's ten lines only;
  - `unit1/index.html` and `unit1/lesson-1-2.html`, item 4's links only;
  - `mockups/ui2/units/1/unit.json`, item 4's map only;
  - `tools/slides-kit/README.md`, item 9's added lines only;
  - `tools/slides-kit/docs/handoff-1-2.md`, new;
  - `workshop/reports/02-final-1-2.md`;
  - `workshop/artifacts/02/**`, except `ref/`.
- **Not allowed:**
  - `parts/shared`, any audit, `build.py`, `suite.py`, the zoom matrix;
  - `registry.json`. If a fix seems to need it, say so and stop;
  - another lesson's parts, deck 1.1, other unit pages and other lesson pages, `mockups/ui2/build.sh`;
  - `workshop/status.md`, `log.md`, `FINAL.md`, `ASSIGNMENT.md`, `briefs/`, `reviews/`, `plan/` and `lessons/`.
- **Never open** these, with no `cat`, `grep`, `head`, browser or diff:
  - `unit1/old-slides/slides-1-2.html` (the rejected deck), and any other `old-slides` deck;
  - `unit1/slides-1-3.html` to `unit1/slides-1-6.html`.
- **Git:**
  - Commit checkpoints by named path to `claude/workshop-unit1-1-2` only: "[implementer] 02 WIP: ...". Name the final one "[implementer] 02: final step for deck 1.2, final suite N of N".
  - Push each with `git push -u origin claude/workshop-unit1-1-2`. Retry network errors up to four times, with backoff.
  - Never touch `main`. No force push, no merge, no rebase. Do not fetch or merge `main`.
  - Stage named paths only, never `git add -A`.
  - End every commit message with the two lines `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01QHCxin6QB75aZjsfYjkzfS`.
- Write no model name into any file.

Then stop and report, in under 400 words: the commits, the deck md5, the suite tally, every laptop or projector fix, the waived findings, and anything left open.
