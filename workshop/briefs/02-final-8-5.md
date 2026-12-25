# Brief 02: final step for deck 8.5 (blueprint lines, registry mention, slide 2 fixes, dark theme, zoom matrix, README, handoff)

Step: 02 · Kind: final · Lesson: 8.5 · Effort: high · Time box: none, but no refactoring and no new features

## Before you start
- **Playwright:** `require('playwright')` works from any directory and `chromium.launch()` needs no options. Never run `playwright install`.
- **Usage limit:** the 5-hour usage limit can stop the turn. Commit and push a checkpoint after each numbered item below that changes files, and after each long suite run.
- **Shell rules** (no one can answer a permission prompt):
  - never `rm` with globs or variables; write to new file names instead;
  - never write a script with a heredoc inside a Bash command; use the file-writing tool;
  - keep each Bash command short and plain.
- **Scratch folder:** `/tmp/claude-0/s/848849661017/scratchpad/impl85/`.

## Goal
Finish deck 8.5 for the merge. The managing session accepted the deck at the gate on 2026-12-25 (md5 `36c7a41d3ee5c90f4285debb7e0d9b4b`): "Gate for deck 8.5: ACCEPTED … Run the final step and merge without a further gate."

The branch already holds main's kit change (merge db0edc0c). The walk now shoots each frame at rest, and the zoom audit measures bare text in every re-flowed state. Every suite in this step runs with `--strict-gaps --small-screens-warn` (kit README, "The audit gaps").

This step:
- gives `unit8/blueprint.html` the 8.5 lines;
- adds one registry mention;
- makes two small fixes on slide 2;
- proves the dark theme and the zoom matrix under the new audits;
- adds 8.5 to the kit README;
- brings `docs/handoff-8-5.md` to its final state.

**Done** means:
- the final suite, both themes with the matrix, passes every audit, xcheck included. The only exception is a finding that lives only in a tablet-size or phone-size cell, which is listed and waived (below);
- the 26 reference decks stay byte-identical;
- 8.1, 8.2 and 8.3's walk and xcheck still pass in full on the edited blueprint;
- the report `workshop/reports/02-final-8-5.md` and the artifacts under `workshop/artifacts/02/` are committed and pushed.

## Read first
1. `workshop/reviews/01-deck-8-5.md` and `workshop/reviews/01a-fix-8-5.md` (its "Left for step 02").
2. `workshop/reports/01a-fix-8-5.md` and `workshop/artifacts/01a/deck-xcheck-scratch-blueprint.txt`: your scratch blueprint's diff, which item 1 applies.
3. `tools/slides-kit/README.md`, "The audit gaps" and the `--strict-gaps` and `--small-screens-warn` rows.
4. `workshop/briefs/02-final-8-3.md`, as the model for items 4 to 8.

## Build
**1. Blueprint, `unit8/blueprint.html`.** Apply exactly the scratch diff in `artifacts/01a/deck-xcheck-scratch-blueprint.txt`, and nothing else.
- Keep the line endings (LF, no CR) and the objective wording.
- Write only 8.5's part. The 8.4 and 8.6 workshops edit the same shared lines (the Teach line, the note) on their own branches, and the orchestrator joins them at the merge.

| | Where | Change |
|---|---|---|
| a | the Teach line | "Lessons 8.1, 8.2 and 8.3;" → "Lessons 8.1, 8.2, 8.3 and 8.5;" |
| b | section `l85`, the objectives table's head | add `<th style="width:12%">Slides</th>` after Reading |
| c | section `l85`, rows 8.5.1 to 8.5.4 | add a last cell: `<td>6 to 9</td>`, `<td>10 to 12</td>`, `<td>15, 16</td>`, `<td>17 to 19</td>` |
| d | section `l85`, the "Models and missions" card | add `<li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li>` before `</ul>` |
| e | the matrix, two rows | C.11(D): add `<td>Deck 8.5, slides 6 to 12, 15 to 19</td>`; C.9(C) mass relationships: add `<td>Deck 8.5, slides 17 to 19</td>` |
| f | the note under the matrix | "(Lessons 8.1, 8.2 and 8.3 so far)" → "(Lessons 8.1, 8.2, 8.3 and 8.5 so far)" |

Save the diff as `artifacts/02/blueprint-edits.diff`.

**2. Registry, `tools/slides-kit/registry.json`.** Add exactly one entry to 8.5's `mentions`: `"s18:15": "Who takes part?"`. Change no other line. Save the diff as `artifacts/02/registry.diff`.

**3. Slide 2, two small fixes**, in `parts/lessons/8-5/` only:
- **The footer.** While zoomed, the left footer "Hook · Reading §8.5 (an everyday model)" wraps to two lines at 1920 × 1080.
  - Shorten it so it stays on one line in every zoom state at laptop and projector sizes. Example: "Hook · Reading §8.5 (everyday model)". If that still wraps, use "Hook · Reading §8.5".
  - Keep the plan's sense; update the registry's mentions only if the footer text is used there, and say so.
  - Check the other 25 footers in a zoom state at 1920 × 1080 and 1366 × 768, and fix any that wrap the same way.
- **The height-post zoom unit** shows a sliver of the sign's top edge at its lower left. End the unit with clearance above the sign box, so no part of the sign shows in that crop. The deck-wide crop assertion from 01a must still pass.

**4. xcheck and walk on the shared blueprint.**
- Before item 1, run `XCHECK_DRY=1` on every registered Unit 8 deck against the current blueprint, and save it as `artifacts/02/xcheck-dry-before.txt`.
- After items 1 and 2, run it again into `artifacts/02/xcheck-dry-after.txt`. Every other deck's lines must be byte-identical; only `l85` changes.
- Run `suite.py 8 5 --only walk,xcheck --theme light --strict-gaps --small-screens-warn`. Every line must pass; give the count (117 at 01a).
- Run the same for 8.1, 8.2 and 8.3 (`--only walk,xcheck --theme light`), and give each count.

**5. Dark theme.**
- Run `suite.py 8 5 --theme dark --strict-gaps --small-screens-warn` (matrix off) first. Fix only what fails, and only in `parts/lessons/8-5/`.
- Then check by eye on the dark contact and zoom sheets, at full size where a tile raises a question:
  - `ride` and `home`;
  - the `tubes` and their chips, `mix` (beakers, ions, the solid, the strike lines on slide 15);
  - `plate` (the gray wells and the yellow PbI₂ well);
  - `lattice`, `mass` (funnel, flask, balance, road);
  - `hard`: the water, the Na⁺, the patches, the heater;
  - Table 4.1 and its outlines, slide 5's legend, the cue chips, the timers, the self-rating rows.
- Record the contrast ratios of the final deck in both themes in `artifacts/02/contrast.txt`, covering the rows of `artifacts/01/contrast-8-5.txt` and the 01a soap-sketch rows.
  - Text needs 4.5 : 1 at least.
  - Shapes need 3 : 1, or an outline that reaches it.

**6. Final suite:** `suite.py 8 5 --theme both --matrix --strict-gaps --small-screens-warn --out <scratchpad>/final`.
- Every audit passes in both themes, xcheck included. Layout overlap is 0 in both themes.
- Give the matrix counts per theme, and the gap counts (walk at rest, zoom bare text).
- **The teacher's screen rule.** A finding only in a tablet-size or phone-size cell is not fixed. List it in the report under "Small screen, waived by the teacher's rule", with the audit, the cell and the slide.
  - A finding at laptop or projector size is fixed, in `parts/lessons/8-5/` only.
  - Never make the projected slide worse to satisfy a small screen.
- If a fix changed any frame's layout, rerun your nowrap scan and the deck-wide crop assertion (`artifacts/01a/scripts/declcheck.js`) on those frames.
- **Run time.** Start long runs with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run in parts with `--only`, each under 600000 ms. Never report a cut-off run's partial log as a pass.

**7. Rebuild check.**
- Give the text diff of every frame against the 01a deck (`36c7a41d…`): expect only slide 2's footer.
- Run `build.py --all`, then `md5sum -c workshop/artifacts/00/md5-setup.txt` (the 26 reference decks). Save the result as `artifacts/02/build-all.txt` with 8.5's new md5.

**8. README, `tools/slides-kit/README.md`.** Add 8.5 wherever 8.3 is listed, as new text only, without reflowing other lines. Where 8.3 has a line of its own, give 8.5 a line of its own right after it:
- the deck sentence near line 15;
- the `gen_scratch.py` row's list;
- a docs-table row for `docs/handoff-8-5.md`;
- the build example `python3 build.py 8 5`;
- the Build markers paragraph: `01-head-85`, `02-runtime`, `02b-shared`, `sims-85`, `slides-85`, CSS marker `css-85`;
- the xcheck dry-run example: `"lesson": "8.5"`, `"section": "l85"`, `"next": "l86"`, `"form": "unit6"`, `"teks_rows": {"C.11(D)": ["8.5.1", "8.5.2", "8.5.3", "8.5.4"], "C.9(C)": ["8.5.4"]}`, and the four objectives.

Save the diff as `artifacts/02/readme.diff`.

**9. Handoff, `tools/slides-kit/docs/handoff-8-5.md`.** Bring it to its final state:
- the state line with the final md5 and size;
- the contrast table, both themes;
- the blueprint lines this lesson added;
- what later lessons copy from 8.5 and what they replace: the `sim85` contract, the shared heater painter, the declared-box record and the crop assertion;
- the layout lessons, the 01a soap sketch included.
- **A heading "For the kit's owner: zoom crops cut short",** with:
  - the finding: `fitCrops` can cut a crop short to keep out a neighbour's label, and the zoom audit passes it when the crop fills the screen;
  - 8.5's nine cases before 01a;
  - the bench check (`declcheck.js` and the `meta()` declared boxes) and how another deck could adopt it.
  - It is a note for a kit session. Do not change any audit.

## Verify
This is in Build, items 4 to 7. Artifacts go under `workshop/artifacts/02/`:
- the dark contact and zoom sheets, and the final light contact and zoom sheets, all as JPEG under 800 KB;
- the matrix summary per theme;
- `contrast.txt`, `blueprint-edits.diff`, `registry.diff`, `readme.diff`;
- the two xcheck dry runs and `build-all.txt`;
- the final suite log;
- full-size PNGs of slide 2's zoomed footer and height-post crop, before and after.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/8-5/**`;
  - `unit8/slides-8-5.html`, by `build.py` only;
  - `unit8/blueprint.html`, the edits a to f only;
  - `tools/slides-kit/registry.json`, the one mention only;
  - `tools/slides-kit/README.md`, the lines in item 8 only;
  - `tools/slides-kit/docs/handoff-8-5.md`;
  - `workshop/reports/02-final-8-5.md`;
  - `workshop/artifacts/02/**`.
- **Not allowed:**
  - `parts/shared`, any audit, `build.py`, `suite.py`;
  - another lesson's parts;
  - `unit.json`, the unit and lesson pages, `workshop/status.md` and `workshop/log.md`. The orchestrator handles those at merge prep.
- **Commits:**
  - checkpoint commits "[implementer] 02 checkpoint: …", pushed;
  - the last commit: "[implementer] 02: final step for deck 8.5 (blueprint, registry mention, slide 2, dark theme, zoom matrix, README, handoff); final suite <N> of <M>".
  - Stage named paths only, never `git add -A`.
  - Push with `git push -u origin claude/workshop-unit8-8-5` only. Never push to `main`, never force-push.
  - End each commit message with:
    ```
    Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
    Claude-Session: https://claude.ai/code/session_01QHCxim1HKJjvJjjHLCweSP
    ```
- No `send_message`, no `send_later`. No model identifier in any file or commit.

## Report
`workshop/reports/02-final-8-5.md`, from `templates/report.md`. It gives:
- the final deck md5 and size;
- the final suite tally per audit and per theme;
- the matrix counts and the gap counts per theme;
- the xcheck counts for 8.5, 8.1, 8.2 and 8.3;
- the bench, chem and crop-assertion counts;
- the dark-theme fixes, if any;
- the waived small-screen findings, if any;
- the blueprint, registry and README diffs.

Then a final message of under 400 words.
