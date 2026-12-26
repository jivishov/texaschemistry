# Brief 02: final step for deck 2.3 (blueprint number, dark theme, zoom matrix, final suites, README, handoff, Slides links)

Step: 02 · Kind: final · Lesson: 2.3 · Effort: extra-high · Time box: none, but no refactoring and no new features · Implementer: in session (the step 01 implementer)

## Before you start
- **Playwright:** `require('playwright')` works from any directory and `chromium.launch()` needs no options. Never run `playwright install`.
- **Usage limit:** the 5-hour usage limit can stop the turn at any moment.
  - Commit and push a checkpoint after each numbered item below that changes files, and after each long suite run.
  - Keep `workshop/artifacts/02/progress.md` current, with the item, the last passing check and the next step, so that a new agent can resume.
- **Shell rules** (the teacher's, binding; nobody can answer a permission prompt in this session):
  - Never `rm` with a glob or a variable. To replace a file, write a new file name, or remove one named file.
  - Never put a heredoc inside a Bash command, empty ones included. Write every script and multi-line file with the file-writing tool, then run it.
  - Keep each Bash command short and plain: one tool or a short pipe, absolute paths, no long `&&` chains.
  - No `send_message` and no `send_later`. The managing session reads the branch.
- **Scratch folder:** `/tmp/claude-0/s/625147938854/scratchpad/impl01/` as in step 01, outside the repo. Use new subfolder names (`dark02`, `final02`, ...), and never delete old ones.
- **Start:** the branch `claude/workshop-unit2-2-3` at `2d0f8d5f` or later. The tree must be clean.

## Goal
Finish deck 2.3 for the merge. The teacher accepted the deck at the gate, through the managing session. In its essentials, the reply said:

> "accept. Run the final step. No changes to the deck (md5 5869256e27cef0334d5c8ce315d6b900). [...] Judgment calls 1 to 9 stand [...]. Open item 2 (single words on last lines) stays as it is. Step 02 as you listed it: "Deck: 19 slides" in the blueprint, dark theme and the full zoom matrix, final suite with --theme both --matrix --strict-gaps --small-screens-warn (a finding only in a tablet-size cell is listed as "small screen, waived by the teacher's rule"; a finding at laptop or projector size is fixed, words unchanged where possible [...]), README lines, handoff-2-3.md (note the nowrap gap of open item 3 for the kit's owner), [...] "2.3": "slides-2-3.html" in mockups/ui2/units/2/unit.json, Slides links on."

The branch now holds main `e92ceec2` (decks 8.5, 9.1, 11.1 and 3.2; merge `2d0f8d5f`).
- The registry has 33 entries.
- All 33 decks rebuild byte-identical. The 32 reference md5s are those `build.py --all` printed on `2d0f8d5f`: write them to `artifacts/02/md5-merged.txt` first (item 0).
- `FINAL.md`, `status.md` and `log.md` are the orchestrator's: do not write them.

**Done** means:
- items 0 to 7 are done, each with its evidence;
- the final suite, both themes with the matrix, passes every audit, xcheck included. The only exception is a finding that lives only in a tablet-size or phone-size cell, which is listed and waived (item 4);
- the deck is unchanged (md5 5869256e). If a laptop or projector finding forced a fix, every change is listed with its reason and the frames it touches;
- the 32 other registered decks stay byte-identical;
- the report `workshop/reports/02-final-2-3.md` and the artifacts under `workshop/artifacts/02/` are committed and pushed.

## Read first
1. The GATE MESSAGE in `workshop/status.md`, then `workshop/reviews/01-deck-2-3.md` and `workshop/reviews/01a-fix-2-3.md`.
2. `tools/slides-kit/README.md`: "The audit gaps" and the `--matrix`, `--strict-gaps` and `--small-screens-warn` rows.
3. As models for this step:
   - `workshop/briefs/02-final-2-2.md` (the same step for 2.2);
   - `workshop/briefs/02-final-3-2.md` and `workshop/reports/02-final-3-2.md` (the latest final step under these audits).
4. `tools/slides-kit/docs/handoff-2-2.md`, the model for the 2.3 handoff.

## Build
**0. Reference md5s.**
- Run `python3 tools/slides-kit/build.py --all` on the clean tree. Write the 33 `md5  path` lines as `artifacts/02/md5-merged.txt`, in the form `md5sum -c` reads.
- Confirm that the 2.3 line is `5869256e27cef0334d5c8ce315d6b900`, and that `git status --short` shows no change.

**1. Blueprint number, `unit2/blueprint.html`.**
- In section `l25`, the Lesson 2.3 block (the card "Slides and missions (`mass`)", line 251), change "Deck: 21 slides" to "Deck: 19 slides".
- Nothing else changes. Keep the line endings and the encoding.
- `git diff unit2/blueprint.html` must show one changed line and one changed number. Save it as `artifacts/02/blueprint-diff.txt`.
- Then run, with `--theme light`:
  - `suite.py 2 3 --only walk,xcheck`: 61 of 61, the count of your step 01 scratch run;
  - `suite.py 2 1 --only walk,xcheck`: it must pass as at its merge (137 of 137);
  - `suite.py 2 2 --only walk,xcheck`: it must pass as at its merge (92 of 92).
- The `XCHECK_DRY=1` runs of 2.4 and 2.5 (the README's Unit 2 example, with section `l25`, next `case` and each lesson's number) must still find every item.

**2. Slides links and `unit.json`.** Mirror what 2.2's final step did for 2.2: read `git log -p -1 -- unit2/lesson-2-2.html`, and the same for `unit2/index.html` and `mockups/ui2/units/2/unit.json`.
- In `mockups/ui2/units/2/unit.json`, `"slides": {"2.1": "slides-2-1.html", "2.2": "slides-2-2.html"}` becomes `"slides": {"2.1": "slides-2-1.html", "2.2": "slides-2-2.html", "2.3": "slides-2-3.html"}`. The file must still parse.
- In `unit2/index.html`, the 2.3 tile's `go-slides` link becomes `<a class="go-slides" href="slides-2-3.html">`, as on the 2.2 tile. Copy the tile's other attributes from 2.2's as they are there.
- In `unit2/lesson-2-3.html`, the top bar's `<a class="slides" aria-disabled="true" title="Slides unavailable">` becomes `<a class="slides" href="slides-2-3.html" title="This lesson's slide deck">`, as on `lesson-2-2.html`.
- If 2.2's commit used `bash mockups/ui2/build.sh 2`, do the same. Its gates must pass, and the pages may differ from the committed ones only by the 2.3 link. If anything else changes, write `git show HEAD:<path>` back over that page, edit the link by hand, and say so in the report.
- Open `unit2/index.html` and `unit2/lesson-2-3.html` in Chromium. Confirm that both links open `unit2/slides-2-3.html` and that its first slide renders.
- Save `git diff --stat` and the diff of the three files as `artifacts/02/links-diff.txt`.

**3. Dark theme.**
- First run `python3 tools/slides-kit/suite.py 2 3 --theme dark --strict-gaps --small-screens-warn --out <scratch>/dark02`, with the matrix off. xcheck reads the light walk, so it may need the light run's walk first (3.2's report says how it handled this). Fix only what fails, and only in `parts/lessons/2-3/`.
- Then check by eye on the dark contact and zoom sheets, at full size where a tile raises a question:
  - **`baskets`:** the hoop in front view, the backboard, the balls and the point chips; the 3 : 1 tally; the 2.25 average and the halfway mark, with both labels.
  - **`tile`:** the chlorine tile, its 35.45, and the cognate.
  - **`amu`:** carbon-12, its 12 u bar, the 1 u segment, and "the whole carbon-12 atom: exactly 12 u".
  - **`massSpec`:**
    - the source, the slits and the straight beam;
    - the magnet, with the paths curved only inside it;
    - the detector and the two spots;
    - the "Simplified. The bend is exaggerated, and the real beam is invisible." caption;
    - the "Simulation only." badge.
  - **`spectrum`:** the axis, the ticks and the bars of chlorine and magnesium, the percent labels, and the average arrow above the axis.
  - **`isoJar`:** the jar and the chlorine discs, plain and ringed, with the key naming both; the sorted rows; the counts; 3,544.81 u and 35.45 u.
  - **`massLine`:** the mass line, the isotope marks, the 24 px label spacing, `cu-q` "average = ?" at the top left, and the plain-mean side room.
  - **The rest:**
    - slide 5's legend and word cards;
    - the check cards and their feedback (click a wrong option, then the right one, on one check);
    - the word-bank `.term` chips, the timers and the routine rails;
    - the CER exit ticket, the self-rating rows, and the Next card with its icons.
- Record the contrast ratios of the final deck in both themes in `artifacts/02/contrast.txt`, using your step 01 measure (`artifacts/01/contrast.json` has the light rows). Text needs 4.5 : 1 at least. Shapes and strokes need 3 : 1 against their background, or an outline that reaches it.

**4. Final suite.** Run `python3 tools/slides-kit/suite.py 2 3 --theme both --matrix --strict-gaps --small-screens-warn --out <scratch>/final02`.
- Every audit passes in both themes, xcheck included (61 of 61). Layout overlap is 0 in both themes.
- Give the matrix counts per theme and per screen class (projector, laptop, tablet). Give the gap counts: for walk, at rest and at the ceiling; for zoom, bare text out.
- Give `chem.js`'s count in both themes (149 in light at step 01a).
- **The teacher's rule.**
  - A finding that lives only in a tablet-size or phone-size cell is not fixed. List it in the report under "Small screen, waived by the teacher's rule", with the audit, the cell and the slide.
  - A finding at laptop or projector size is fixed, in `parts/lessons/2-3/` only, with the words unchanged where possible.
  - Never make the projected slide worse to satisfy a small screen.
- **Run time.** Start long runs with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms. Or run them in parts with `--only`, each part under 600000 ms. Never report a cut-off run's partial log as a pass.

**5. If any fix changed the deck:**
- Rebuild with `build.py 2 3`.
- Rerun `chem.js` in both themes, the bench (`scratch-check.js`), and the final suite's failing audit in both themes.
- Give the text diff of every changed frame against 5869256e, and full-size before and after JPEGs.
- Keep every play at 1,000 ms or less, and keep the 35-word and grade-8 limits.
- If nothing changed, say so and give the md5.

**6. Rebuild check.**
- Run `python3 tools/slides-kit/build.py --all`, then `md5sum -c workshop/artifacts/02/md5-merged.txt`. All 33 lines must be OK, unless item 5 changed 2.3, which is then the only line that differs.
- Save the output as `artifacts/02/build-all.txt`. The rebuild must leave the tree unchanged.

**7. Docs.**
- **`tools/slides-kit/docs/handoff-2-3.md`** (new), modeled on `handoff-2-2.md`. It covers:
  1. **The state line:** the final md5, size, slides and frames, and one period of 46.5 min. Add the final suite line in both themes and the matrix counts.
  2. **Deck facts:**
     - the 8 checks on 6 slides, with their letters B, A, C, B, C, B, A, C;
     - Predict now B, A, C;
     - the timers and the clicker map;
     - why the registry says `"checks": 6`.
  3. **Animations:** the seven animations and their 24 stages; the two plays of 1 s (`massSpec` and `isoJar`); reduced motion; the rest-capture rule kept from 2.2.
  4. **The color code:** what 2.3 adds to Unit 2's, if anything, with the contrast table from item 3. Isotopes of one element share its color: the second isotope is a ringed disc, and the key names both.
  5. **The drawings and their physical sense, with the bench geometry assertions:**
     - the hoop in front view;
     - the spectrometer, straight through the slits and curved only in the magnet, with the exaggerated split (radii 560 and 1,000 px) and its caption;
     - the jar;
     - the carbon-12 bar.
  6. **The data and its sources:**
     - the chlorine, magnesium, boron and copper isotopic masses and abundances;
     - the jar's 100 atoms;
     - the 10,000-ion counts 7,576 and 2,424.
  7. **The Unit 2 form:** 2.3's block in `l25`, with "Deck: 19 slides" written at this step.
  8. **The layout lessons:**
     - cognates and isotope names held whole with `nowrap`;
     - numbers kept with their units;
     - one isotope per line on slide 9;
     - the wording cuts for the 35-word budget and the grade-8 limit.
  9. A heading **"For the kit's owner: nowrap text the zoom audit does not measure"**. Under it, say:
     - the zoom audit's re-flow check measures child elements but not bare text;
     - so a `nowrap` span (2.3's cognates and isotope names, and 2.2's earlier case) could run past a zoomed unit at a laptop size while the audit passes;
     - 2.3's spans were checked by eye at 1366 × 768, 1536 × 864 and 1920 × 1080 (1,221 states);
     - a one-line test a kit fix could add to `audits/zoom.js`.

     Do not edit the audit.
  10. **What 2.4 and 2.5 reuse:** the helpers, the form, and the bench method.
- **`tools/slides-kit/README.md`:** add 2.3's lines wherever 2.2 has its own. Read every 2.2 hit of `grep -n "2-2\|2\.2" tools/slides-kit/README.md`. The 2.2 lines are at about lines 11, 71, 106 and 159, plus the bench paragraph near line 492. Add:
  - the deck sentence, after 2.2's: "The Unit 2 deck `unit2/slides-2-3.html` (Lesson 2.3, the third Unit 2 deck) is built and audited the same way; `docs/handoff-2-3.md` is its handoff.";
  - the handoff row for `docs/handoff-2-3.md`, after 2.2's;
  - the build line `python3 build.py 2 3   # 2.3 -> unit2/slides-2-3.html`, aligned as 2.2's is;
  - the markers line for Lesson 2.3: `01-head-23`, `02-runtime`, `02b-shared`, `sims-23`, `slides-23`, and the CSS marker `css-23`;
  - the `gen_scratch.py` row and the bench paragraph, if 2.2 is named there. 2.3's bench has its scratch slides, its 24 stages and its `scratch-check.js` count (550).

  Every other workshop's README line stays exactly as it is: add, never rewrite. If 2.3 can only be named by editing an existing line (a list such as "as do 7.4, 8.1, …"), make the smallest edit and list it in the report. Save `git diff tools/slides-kit/README.md` as `artifacts/02/readme-diff.txt`.

## Artifacts (`workshop/artifacts/02/`)
- the dark contact and zoom sheets, and the final light contact and zoom sheets, all as JPEG under 800 KB each (split as needed);
- the matrix summary per theme, the final suite log, `contrast.txt`, `md5-merged.txt` and `build-all.txt`;
- `blueprint-diff.txt`, `links-diff.txt` and `readme-diff.txt`;
- full-size JPEGs of any frame a fix touched, before and after;
- `progress.md`.

No PNGs, and no per-press folders.

## Report
Write `workshop/reports/02-final-2-3.md` from `workshop/templates/report.md`. It gives:
- the final md5 and size;
- the final suite line per theme, the matrix counts and the gap counts;
- "Small screen, waived by the teacher's rule", or "none";
- each fix with its file, line, reason and frames, or "none";
- the contrast summary;
- the blueprint, links and README diffs, summarized with the artifact paths;
- the xcheck counts for 2.1, 2.2 and 2.3, and the 2.4 and 2.5 dry runs;
- the rebuild check and `git status --short`;
- anything you saw and did not fix.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/2-3/**`;
  - `unit2/slides-2-3.html`, by `build.py` only;
  - `unit2/blueprint.html`, item 1's one number only;
  - `unit2/index.html` and `unit2/lesson-2-3.html`, item 2's links only;
  - `mockups/ui2/units/2/unit.json`, item 2's map only;
  - `tools/slides-kit/README.md`, item 7's added lines only;
  - `tools/slides-kit/docs/handoff-2-3.md`, new;
  - `workshop/reports/02-final-2-3.md`;
  - `workshop/artifacts/02/**`.
- **Not allowed:**
  - `parts/shared`, any audit (`xcheck-unit2.js` included), `build.py`, `suite.py`, the zoom matrix;
  - `registry.json`, unless a fix requires it: then say so and stop;
  - another lesson's parts, other unit pages and other lesson pages;
  - `workshop/status.md`, `log.md`, `FINAL.md`, `briefs/`, `reviews/`, `plan/` and `lessons/`.
- **Never open** these, with no `cat`, `grep`, `head`, browser or diff:
  - `unit2/old-slides/slides-2-3.html` (the rejected deck), and any other `old-slides` deck;
  - `unit2/slides-2-4.html` and `unit2/slides-2-5.html`.
- **Git:**
  - Commit checkpoints by path to `claude/workshop-unit2-2-3` only: "[implementer] 02 WIP: ...", and the final one "[implementer] 02: final step for deck 2.3, final suite N of N".
  - Push each with `git push -u origin claude/workshop-unit2-2-3`. Retry network errors up to four times, with backoff.
  - Never `main`. No force push, no merge, no rebase. Do not fetch or merge `main`.
  - Stage named paths only, never `git add -A`.
  - End every commit message with the two lines `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01QHCxinMwpPHRg38MDx4mv1`.
- Write no model name into any file.

Then stop and report, in under 400 words: the commits, the deck md5, the suite tally, every laptop or projector fix, the waived findings, and anything left open.
