# Brief 02: final step for deck 8.6 (blueprint lines, dark theme, zoom matrix, strict suites, README, handoff)

Step: 02 · Kind: final · Lesson: 8.6 · Effort: extra-high (a fresh implementer) · Time box: none, but no refactoring and no new features

Before anything else: run `node -e "require('playwright')"` once. If the usage limit stops you, the last pushed checkpoint is the resume point: keep `workshop/artifacts/02/progress.md` current.

## Shell rules (the teacher's, binding)
- Never `rm` with a glob or a variable. Write to new file names instead.
- Never put a script in a heredoc inside a Bash command, empty ones included. Write scripts with the file-writing tool.
- Keep each Bash command short and plain.
- No `send_message`, no `send_later`.

## Goal
Finish deck 8.6 for the merge. The managing session accepted the deck at the gate, for the teacher: "Gate for deck 8.6: ACCEPTED, no changes (md5 f5d3bc6b2b14db121cd480f15ae9f48c)." Main's kit change (the audit gaps) is already merged into this branch (c7a0b135). The audits are main's: use them as they are.

This step:
- gives `unit8/blueprint.html` the planned 8.6 lines, so xcheck passes in full in the repo;
- runs the final suites as main's README now says for every new workshop: `--strict-gaps --small-screens-warn`, both themes, with the matrix;
- re-shoots the contact and zoom sheets, so they show the fixed slide 3;
- adds 8.6 to the kit README;
- brings `docs/handoff-8-6.md` to its final state, with the audit finding under a heading for the kit's owner.

**Done** means:
- the final suite, both themes and the matrix, with `--strict-gaps --small-screens-warn`, passes every audit, xcheck included. A finding only in a tablet-size cell shows as `WARN … [small screen: tablet]` and is listed, not fixed. A finding at laptop or projector size is fixed;
- the 26 reference decks stay byte-identical, and 8.1, 8.2 and 8.3 still pass walk and xcheck on the edited blueprint;
- the report `reports/02-final-8-6.md` and the artifacts under `artifacts/02/` are committed and pushed, and then removed in one last commit (below).

## Read first
1. `workshop/reviews/01-deck-8-6.md` and `workshop/reviews/01a-fix-8-6.md`.
2. `tools/slides-kit/README.md`, "The audit gaps (walk capture time, zoom bare text)" and the suite flags `--strict-gaps` and `--small-screens-warn`.
3. `workshop/artifacts/01/deck-xcheck-scratch-blueprint.txt`: the scratch blueprint's lines from step 01. They are the edits below.
4. `workshop/briefs/02-final-8-3.md`: the same step for 8.3, as a model.

## Build
**1. Blueprint, `unit8/blueprint.html`.** Make exactly these edits and nothing else. Keep the line endings (LF, no CR), and keep the objective wording.

| | Where | Old | New |
|---|---|---|---|
| a | the Teach line (line 114) | "Teacher decks of 26 slides in Lessons 8.1, 8.2 and 8.3;" | "Teacher decks of 26 slides in Lessons 8.1, 8.2, 8.3 and 8.6;" |
| b | section `l86`, the objectives table's head (line 327) | `…<th style="width:12%">Reading</th></tr>` | `…<th style="width:12%">Reading</th><th style="width:12%">Slides</th></tr>` |
| c | section `l86`, objective rows 8.6.1 to 8.6.4 (lines 329 to 332) | each row ends `<td>§8.6.k</td></tr>` | add a last cell: `<td>6 to 10</td>`, `<td>11, 12</td>`, `<td>15, 16</td>`, `<td>17, 18</td>` |
| d | section `l86`, the "Models and missions" card (line 349) | its list ends `…</li></ul></div>` | add `<li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li>` before `</ul>` |
| e | the matrix, the two 8.6 rows (lines 386 and 387) | each ends with its case-file cell | add a last cell: `<td>Deck 8.6, slides 6 to 12, 15, 16</td>` (C.11(E)); `<td>Deck 8.6, slides 17, 18</td>` (C.11(F)) |
| f | the note under the matrix (line 390) | "(Lessons 8.1, 8.2 and 8.3 so far)" | "(Lessons 8.1, 8.2, 8.3 and 8.6 so far)" |

The 8.4 and 8.5 workshops edit lines a and f on their own branches. The orchestrator joins them at the merge: write only 8.6's part. Save the diff as `artifacts/02/blueprint-edits.diff`.

**2. xcheck, unchanged.**
- Before step 1, run `XCHECK_DRY=1` for every registered deck that uses xcheck, against the current blueprint, into `artifacts/02/xcheck-dry-before.txt`.
- After step 1, run it again into `artifacts/02/xcheck-dry-after.txt`. Every other deck's lines must be byte-identical; only the `l86` block changes.
- `suite.py 8 6 --only walk,xcheck --theme light --strict-gaps --small-screens-warn`: every line passes. Give the count (the scratch run's was 115).
- `suite.py 8 1 --only walk,xcheck --theme light`, and the same for 8.2 and 8.3. They share the blueprint, so give each count. Each must pass as it did at its merge. Walk findings that main's report `workshop/reports/kit-audit-gaps.md` already lists for those decks are not 8.6's to fix: quote them, do not touch another lesson.

**3. The strict light suite on the merged kit.** Run `suite.py 8 6 --theme light --strict-gaps --small-screens-warn` (matrix off) first.
- Gap A (the walk at rest) or gap B (bare text in a re-flowed zoom) may name 8.6 frames that passed before. Fix each at laptop or projector size, only in `parts/lessons/8-6/`. Tell what changed, frame by frame.
- Keep every play at 1,000 ms or less. Never make the projected slide worse to satisfy a small screen.

**4. Dark theme.** Run `suite.py 8 6 --theme dark --strict-gaps --small-screens-warn` (matrix off). Fix only what fails, and only in `parts/lessons/8-6/`. Then check by eye on the dark contact and zoom sheets, at full size where a tile raises a question:
- **`pail`:** the buckets, rims and handles; the capful and its pour; the `--dye` liquid at both strengths; the chips.
- **`wells`:** the 48 icons and the 16 marked ones; the chip; on `lab`, the three tinted flasks, the well-water bottle and its cap.
- **`bench`:** the flasks, marks and bulb labels; the balance, its readout and the boat; the crystals and the jar; the goal tags and their leaders; the arrow and the chips in `--warm`, `--accent`, `--e` and `--ink`.
- **`flask`:** the beaker's lines; the stopper; the swirl and turn arrows; the inset circle, its leaders, "the mark" and "meniscus"; the `kg` beaker, the chips and 25 °C in `--temp`.
- **`ions`:** the axis, the ticks and the gridlines; "molarity (M)"; the `--solute`, `--cat` and `--an` blocks with their outlines; the dashed empty columns; the chips.
- **`dil`:** the squares and dashed dividers; the particles; the chips.
- **`serial`:** the flasks in their tints; the arrows and volumes; the factor chips; the pipettes and their fillers; the acid flask.
- **The rest:** slide 5's legend and word-card icons; slide 12's table; slide 14's warm-up table; the word banks, the routine rails and the timers; the self-rating rows; the Next cards with their icons; the picked-option style (click a wrong option, then the right one, on one check).
- Record the ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes, covering the rows of `artifacts/01/contrast.txt`. Text needs 4.5 : 1 at least. Shapes and strokes need 3 : 1 against their background, or an outline that reaches it.

**5. Final suite:** `suite.py 8 6 --theme both --matrix --strict-gaps --small-screens-warn --out <scratchpad>/final`.
- Every audit passes in both themes, and xcheck passes every line.
- Give the zoom matrix counts per theme and per screen class (projector, laptop, tablet).
- Layout overlap is 0 in both themes, with no baseline. 8.6's `chem.js` (the stack guard included) passes in both themes; give both counts.
- **The screen rule.** A finding only in a tablet-size cell (1024 × 768) is listed in the report under "Small screen, waived by the teacher's rule", with the audit, the cell and the slide. Nothing at laptop or projector size is waived.
- **Run time.** Start the long run with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, each part under 600000 ms. Never report a cut-off run's partial log as a pass.

**6. Rebuild check.**
- If anything changed in steps 3 to 5, give the text diff of every frame against the accepted deck (f5d3bc6b), taken from the walk logs' frame texts. Expect none unless a fix changed text.
- Build every registered deck with `--out` to the scratchpad. The 26 reference md5s must be those in `workshop/status.md`. Save the list as `artifacts/02/build-all.txt`.

**7. README, `tools/slides-kit/README.md`.** Add 8.6 wherever 8.3 is listed, as new text only, and do not reflow other lines. Where 8.3 has a line of its own, give 8.6 a line of its own right after it, so the merge with 8.4's and 8.5's lines stays simple.
- **Line 15:** after 8.3's sentence, on its own line: "The Unit 8 deck `unit8/slides-8-6.html` (Lesson 8.6, Molarity and dilution; its lesson text is `unit8/lesson-8-6.html`) is built and audited the same way; `docs/handoff-8-6.md` is its handoff."
- **The `gen_scratch.py` row (line 36):** "as do 7.4, 8.1, 8.2 and 8.3" becomes "as do 7.4, 8.1, 8.2, 8.3 and 8.6".
- **The docs table:** a row for `docs/handoff-8-6.md` after 8.3's (line 68): the deck facts, timers, the seven animations and their 46 stages, the color code additions (`--conc`, `--dye`) with contrast in both themes, the data and its sources, the bench and its geometry assertions, the stack guard, the blueprint lines, the layout lessons, and the finding for the kit's owner.
- **The build examples:** `python3 build.py 8 6                                   # 8.6 -> unit8/slides-8-6.html`, after 8.3's (line 97).
- **The Build markers paragraph:** "Lesson 8.6 (built, `unit8/slides-8-6.html`): `01-head-86`, `02-runtime`, `02b-shared`, `sims-86`, `slides-86`, and the CSS marker `css-86` (it has a `css.css`).", after 8.3's (line 144).
- **The xcheck section:** the dry-run example for 8.6 after 8.3's (lines 388 to 390): `"lesson": "8.6"`, `"section": "l86"`, `"next": "case"`, `"form": "unit6"`, `"teks_rows": {"C.11(E)": ["8.6.1", "8.6.2", "8.6.3"], "C.11(F)": ["8.6.4"]}`, and the four objectives.

Save the diff as `artifacts/02/readme.diff`.

**8. Handoff, `tools/slides-kit/docs/handoff-8-6.md`.** Bring it to its final state:
- the state line with the final md5 and size;
- the contrast table with both themes, as measured in step 4;
- the blueprint lines this lesson added (step 1);
- a heading **"For the kit's owner: an overlap the layout audit does not see"**. Put it under that heading: the layout audit does not compare the children of one `.stack`, so two lines shown together in one band count as 0 overlaps. 8.6's slide 3 had it (review 01), and 8.4's slide 3 had it too. 8.6's `chem.js` guards this deck only. Give the guard's code lines, and the one-line test a kit fix could add to `audits/layout.js`. Do not edit the audit;
- the layout lessons, any step 3 to 5 fixes included.

**9. Registry:** no change. If a field must change, stop and report it.

## Verify
This is in Build, items 2 to 6. Artifacts go under `workshop/artifacts/02/`:
- the final contact and zoom sheets, light and dark, all as JPEG under 800 KB. The zoom sheets must show slide 3 frame 2 with one caption line;
- the matrix summary per theme;
- `contrast.txt`, `blueprint-edits.diff`, `readme.diff`;
- the two xcheck dry runs and `build-all.txt`;
- the final suite log;
- `progress.md`.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/8-6/**`;
  - `unit8/slides-8-6.html`, by `build.py` only;
  - `unit8/blueprint.html`, edits a to f only;
  - `tools/slides-kit/README.md`, the lines in item 7 only;
  - `tools/slides-kit/docs/handoff-8-6.md`;
  - `workshop/reports/02-final-8-6.md`;
  - `workshop/artifacts/02/**`, and in the last commit the removal of `workshop/artifacts/`.
- **Not allowed:** `parts/shared`, any audit, `build.py`, `suite.py`, `registry.json`, another lesson's parts, the unit and lesson pages, and `unit.json`. The Slides links and the `unit.json` entry are the orchestrator's, at merge prep.
- **Commits:**
  - Checkpoint commits "[implementer] 02 checkpoint: …", pushed, at least after item 2 and after the dark run.
  - Then "[implementer] 02: final step for deck 8.6 (blueprint, dark theme, zoom matrix, README, handoff); final suite <N> of <M>", with the report and the artifacts.
  - Then one last commit that removes `workshop/artifacts/` and nothing else, "[implementer] 02: remove workshop/artifacts (kept in history at <the previous commit>)". Use `git rm -r -q workshop/artifacts`, a plain path, no glob.
  - Stage named paths only, never `git add -A`. Push with `git push -u origin claude/workshop-unit8-8-6` only. Never push to `main`, never merge, never force-push.
  - End every commit message with the two trailer lines of step 01.
- No model name in any file.
- Scratch output under `/tmp/claude-0/s/797336686854/scratchpad/impl02/`.

## Report
`workshop/reports/02-final-8-6.md`, from `workshop/templates/report.md`. It gives:
- the final deck md5 and size;
- the final suite tally per audit and per theme, with the flags used;
- the zoom matrix counts per theme and per screen class;
- the xcheck counts for 8.6, 8.1, 8.2 and 8.3;
- the bench and chem counts;
- every fix at laptop or projector size, frame by frame, if any;
- the waived small-screen findings, if any;
- the blueprint and README diffs.

Then a final message of under 400 words: both commits, the deck md5, the suite tally, every laptop or projector fix, and anything left open.
