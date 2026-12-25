# Brief 02: final step for deck 8.4 (blueprint lines, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 · Kind: final · Lesson: 8.4 · Effort: high · Time box: none, but no refactoring and no new features

**Needs Playwright and Chromium** (KIT.md). First command: `node -e "console.log(require('fs').existsSync(require('playwright').chromium.executablePath()))"`. If it prints `false`, stop and report. Never install a browser, and never run two suites at once.

**The account has a 5-hour usage limit that can stop you at any moment.** Commit and push at each checkpoint below. Keep `workshop/artifacts/02/progress.md` current: phase, last passing check, next step.

**Shell rules:**
- Never `rm` with a glob or a variable.
- Never write a script with a heredoc inside a Bash command, a commit message included. Use the file-writing tool, then `git commit -F <file>`.
- Keep each Bash command short and plain, one action per command.

## Goal
The teacher accepted deck 8.4 at the gate on 2026-12-25: "Gate for deck 8.4: ACCEPTED, no changes (md5 7bb4fdbbf16f91492cb0210b8accff9c)". This step finishes it for the merge:
- it gives `unit8/blueprint.html` the planned 8.4 lines, so xcheck passes in full in the repo;
- it proves the dark theme and the zoom matrix, and runs the final suites;
- it adds 8.4 to the kit README;
- it brings `docs/handoff-8-4.md` to its final state.

**The base changed.** Main b2faae0e is merged into the branch (313f4abd). It brings decks 8.2 and 8.3, and the kit's audit change: the walk now shoots each frame at rest, and the zoom audit measures bare text. The audits are main's; never edit them. Read `tools/slides-kit/README.md`, "The audit gaps", first. The registry has 27 entries. `build.py --all` must keep:
- the 24 reference md5s in `workshop/status.md`;
- 8.2 `7e523e22767aa6b6101fd5a4452e458a`;
- 8.3 `27d7f5a58bda9ee656e469aee07c72a5`.

**Done** means:
- the final suite passes every audit in both themes with the matrix, `--strict-gaps --small-screens-warn`, xcheck included;
- the 26 other decks stay byte-identical, and 8.1, 8.2 and 8.3 still pass walk and xcheck on the edited blueprint;
- the report `reports/02-final-8-4.md` and `artifacts/02/` are committed and pushed.

## Read first
1. `workshop/reviews/01-deck-8-4.md`, `workshop/reviews/01a-fix-8-4.md`, `workshop/reports/01a-fix-8-4.md`.
2. `workshop/ASSIGNMENT.md`: note 4, the screen rule.
3. `tools/slides-kit/README.md`: "The audit gaps" and the xcheck section.
4. `workshop/briefs/02-final-8-3.md` and `workshop/reports/02-final-8-3.md`: the same step for 8.3, the model.

## Build
**1. Blueprint, `unit8/blueprint.html`.** Make exactly these edits and nothing else. Keep LF line endings. The objective wording stays.

| | Where (main's line numbers) | Old | New |
|---|---|---|---|
| a | the Teach line (114) | "Teacher decks of 26 slides in Lessons 8.1, 8.2 and 8.3;" | "Teacher decks of 26 slides in Lessons 8.1, 8.2, 8.3 and 8.4;" |
| b | section `l84`, the objectives table's head (265) | `…<th style="width:12%">Reading</th></tr></thead>` | `…<th style="width:12%">Reading</th><th style="width:12%">Slides</th></tr></thead>` |
| c | section `l84`, objective rows 8.4.1 to 8.4.4 (267 to 270) | each row ends `<td>§8.4.k</td></tr>` | add a last cell: `<td>6 to 10</td>`, `<td>11, 12</td>`, `<td>15, 16</td>`, `<td>17, 18</td>` |
| d | section `l84`, the "Models and missions" card (287) | its list ends `<li>Item bank: 20 items (12 reading, 8 slides)</li></ul>` | add `<li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li>` before `</ul>` |
| e | the matrix, the C.11(C) rate of dissolution row (383) | ends `<td>None</td></tr>` | add a last cell `<td>Deck 8.4, slides 6 to 12, 15 to 18</td>` |
| f | the note under the matrix (390) | "(Lessons 8.1, 8.2 and 8.3 so far)" | "(Lessons 8.1, 8.2, 8.3 and 8.4 so far)" |

Save the diff as `artifacts/02/blueprint-edits.diff`.

**2. xcheck, unchanged.**
- Before step 1, run `XCHECK_DRY=1` for 8.1, 8.2, 8.3 and 8.4 against the current blueprint, into `artifacts/02/xcheck-dry-before.txt`.
- After step 1, run it again, into `xcheck-dry-after.txt`. The 8.1, 8.2 and 8.3 lines must be byte-identical; only 8.4's block reads new cells.
- Then run `suite.py 8 4 --only walk,xcheck --theme light --strict-gaps --small-screens-warn`. Every line must pass; the scratch run gave 117 of 117.
- Run the same for 8.1, 8.2 and 8.3, and give their counts.
- **Checkpoint:** commit and push.

**3. Dark theme.**
- Run `suite.py 8 4 --theme dark --strict-gaps --small-screens-warn` with the matrix off first. Fix only what fails, and only in `parts/lessons/8-4/`.
- Then check by eye on the dark contact and zoom sheets, at full size where a tile raises a question:
  - `towel`: the towels in both tints against the slide (`--towel` with `--ink` was 3.80 : 1), the line, the pegs, the posts, the sun and the drips;
  - `tea`: the mug, the pitcher, the ice, the steam and the grains;
  - `surface`: the crystal, the water molecules, the discs and the flow arrow;
  - `pieces`;
  - `cube`: the `--solute` and `--cut` faces, the grids, the inset and the `--area` chips;
  - `trace`: every tint, the dashes, the reference lines, the key, the icons and the chips;
  - `fair`: the beakers, the rod, the stopwatches and the time line;
  - slide 5's legend, the tables, the word banks, the timers, the self-rating rows, the Next cards, and the picked-option style.
- Record the ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes. Text needs 4.5 : 1; shapes and strokes need 3 : 1, or an outline that reaches it.
- **Checkpoint:** commit and push.

**4. Final suite:** `suite.py 8 4 --theme both --matrix --strict-gaps --small-screens-warn --out <scratch>/final`.
- Every audit must pass in both themes, and xcheck every line. Give the matrix counts per theme, the layout overlap (0, no baseline) and chem in both themes.
- **The audit gaps.** A gap A finding (a frame not at rest) or a gap B finding (bare text off screen in a re-flowed zoom) fails at laptop and projector sizes. Fix it in 8.4's parts. A finding only in a tablet-size cell is listed under "Small screen, waived by the teacher's rule", with the audit, the cell and the slide.
- Never make the projected slide worse to satisfy a small screen.
- If a fix changes a frame's layout, run your `nowrap.js` and `textscan.js` scans again on those frames, and look at them at full size.
- **Run time.** Start the long run with `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only`, each part under 600000 ms. Never report a cut-off run as a pass.

**5. One small layout item (review 01a, open question 2).** Slide 19's row 3 answer may be set at its sentence break, to fill its two-line slot. The words are unchanged. Do it only if the zoom fill and the scans stay clean.

**6. Rebuild check.**
- Give the text diff of every frame against the accepted deck (7bb4fdbb), from the walk logs' frame texts. None is expected, unless a dark fix changed text.
- `build.py --out` every registered deck to the scratchpad and compare with the md5s above, into `artifacts/02/build-all.txt`.

**7. README, `tools/slides-kit/README.md`.** Add 8.4 wherever 8.3 is listed, as new text only, without reflowing other lines. Where 8.3 has a line of its own, give 8.4 one right after it.
- After line 15: "The Unit 8 deck `unit8/slides-8-4.html` (Lesson 8.4, How fast a solid dissolves; its lesson text is `unit8/lesson-8-4.html`, there is no reading file) is built and audited the same way; `docs/handoff-8-4.md` is its handoff."
- Line 36: "as do 7.4, 8.1, 8.2 and 8.3" becomes "as do 7.4, 8.1, 8.2, 8.3 and 8.4".
- The docs table: a row for `docs/handoff-8-4.md` after 8.3's (line 68). It names the deck facts, the seven animations and their 41 stages, the color additions (`--area`, `--cut`, the trace tints, the towel and tea tints) with contrast in both themes, the rate model and its tEnds, the bench and its geometry assertions, the blueprint lines, the layout lessons, and the note for the kit's owner.
- After line 97: `python3 build.py 8 4                                   # 8.4 -> unit8/slides-8-4.html`.
- After line 144: "Lesson 8.4 (built, `unit8/slides-8-4.html`): `01-head-84`, `02-runtime`, `02b-shared`, `sims-84`, `slides-84`, and the CSS marker `css-84` (it has a `css.css`)."
- After line 390, the dry-run example for 8.4: `"lesson": "8.4"`, `"section": "l84"`, `"next": "l85"`, `"form": "unit6"`, `"teks_rows": {"C.11(C)": ["8.4.1", "8.4.2", "8.4.3", "8.4.4"]}` and the four objectives, with the comment `# the same for 8.4 (its C.11(C) rate of dissolution row)`.

Save the diff as `artifacts/02/readme.diff`.

**8. Handoff, `docs/handoff-8-4.md`, in its final state.**
- The state line, with the final md5 and size.
- The contrast table for both themes, as measured in step 3.
- The blueprint lines this lesson added.
- What 8.5 and 8.6 copy from 8.4 and what they replace: the `sim84` contract, the `trace` painter (solid for stirred, dashed for not stirred, thin reference lines), the cube drawing, and the `chem.js` guard.
- The layout lessons, with the two older phrases that put the ice "inside the liquid's top band" corrected to the floating rule.
- **A heading "For the kit's owner" (teacher's word):**
  - **The gap.** The layout audit does not flag two text boxes of equal size on top of each other. Two equal boxes count as containing each other, so the pair is skipped. Deck 8.4's slide 3, frame 3.2, had two captions in one `.stack` box (1690 × 155 px), and layout reported 0 overlaps.
  - **The guard.** 8.4's `chem.js` (stack, overlap and break guards) protects this deck only.
  - **The suggested fix.** Treat a pair as nested only when one box is strictly inside the other and the inner element is a DOM descendant of the outer. Also check that each `.stack` shows at most one visible line.
  - No audit is changed in this workshop.

**9. Registry:** no change. If a field must change, stop and report it instead.

## Verify
This is in Build, items 2 to 6. Under `workshop/artifacts/02/` go:
- the dark and the final light contact and zoom sheets (JPEG, 800 KB each at most);
- the matrix summary per theme;
- `contrast.txt`, `blueprint-edits.diff`, `readme.diff`;
- the two xcheck dry runs and `build-all.txt`;
- the final suite log and `progress.md`.

## Constraints
- **Allowed changes:**
  - `tools/slides-kit/parts/lessons/8-4/**`;
  - `unit8/slides-8-4.html`, by `build.py` only;
  - `unit8/blueprint.html`, edits a to f only;
  - `tools/slides-kit/README.md`, item 7's lines only;
  - `tools/slides-kit/docs/handoff-8-4.md`;
  - `workshop/reports/02-final-8-4.md`;
  - `workshop/artifacts/02/**`.
- **Not allowed:**
  - `parts/shared`, any audit, `build.py`, `suite.py`, `registry.json`;
  - another lesson's parts;
  - the unit and lesson pages, and `unit.json`: the orchestrator switches on the 8.4 Slides links at merge prep.
- **Commits:**
  - "[implementer] 02 checkpoint: …" after items 2 and 3, each pushed.
  - The last commit is "[implementer] 02: final step for deck 8.4 (blueprint, dark theme, zoom matrix, README, handoff); final suite <N> of <M>".
  - Stage named paths only, never `git add -A`.
  - Push with `git push -u origin claude/workshop-unit8-8-4` only. No other branch, no merge, no rebase, no force-push, never `main`.
  - End every commit message with the two lines `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01QHCxik5hCijwZwSGee7DES`.
- Scratch goes to `/tmp/claude-0/s/184684529176/scratchpad/impl02/`.
- No `send_message`, no `send_later`, no pull request. No model identifier in any file or commit.

## Report
Write `workshop/reports/02-final-8-4.md` from `templates/report.md`. It gives:
- the final deck md5 and size;
- the final suite tally per audit and per theme, and the matrix counts per theme;
- the xcheck counts for 8.4, 8.1, 8.2 and 8.3;
- the bench and chem counts;
- every fix at laptop or projector size: what changed, and on which slide;
- the waived small-screen findings;
- the blueprint and README diffs.

Then stop and send a final message of under 400 words.
