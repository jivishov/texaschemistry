# Brief 02: final step for deck 9.1 (dark theme, zoom matrix, final suites, handoff)

Step: 02 · Kind: final · Lesson: 9.1 · Effort: high (resumes the step 01 implementer) · Time box: none, but no refactoring and no new features

## Before you start
- **Playwright:** `require('playwright')` works from any directory and `chromium.launch()` needs no options. Never run `playwright install`.
- **Usage limit:** the 5-hour usage limit can stop the turn. Commit and push a checkpoint after each numbered item below that
  changes files, and after each long suite run.
- **Shell rules:** keep each Bash command short and plain; write scripts with the file tool, not heredocs; never `rm` with globs
  or variables.
- **Scratch folder:** `/tmp/claude-0/s/754325096424/scratchpad/impl91/`.
- **Start:** `git pull` to `7d9bf6f9` or later; the tree must be clean.

## Goal
Finish deck 9.1 for the merge. The teacher accepted the deck at the gate (md5 `80317d1e0548f3727112bd9c0925118a`), word for word:
"Accept. No changes to the deck (md5 80317d1e0548f3727112bd9c0925118a). Judgment calls 1 to 6 stand, including the Unit 9 color
code and the "unit9" cross-check form in its own file. 1. Go to step 02 as you listed it. Final suites with --strict-gaps
--small-screens-warn, both themes with the matrix. A finding only in a tablet-size cell is listed as "small screen, waived by
the teacher's rule", not fixed. A finding at laptop or projector size is fixed; say what changed in the final record.
2. The blueprint stays as it is, without deck lines. Leave the periods cell."

The branch now holds main 745ebed2 (decks 8.4, 8.5, 8.6; merge d0b82b11). The registry has 30 entries; all 30 built decks rebuild
byte-identical. The orchestrator has already switched on the Slides links and the unit.json map (7d9bf6f9). The README already
has 9.1's lines.

**Done** means:
- the final suite, both themes with the matrix, passes every audit, xcheck included. The only exception is a finding that lives
  only in a tablet-size or phone-size cell, listed and waived (below);
- the deck is unchanged (md5 80317d1e), or, if a laptop or projector finding forced a fix, every change is listed with its reason
  and the frames it touches;
- the 29 other registered decks stay byte-identical (the table in `workshop/status.md`);
- the report `workshop/reports/02-final-9-1.md` and the artifacts under `workshop/artifacts/02/` are committed and pushed.

## Read first
1. `workshop/reviews/01b-fix-9-1.md`, the GATE MESSAGE at the end of `workshop/status.md` and its "Open items".
2. `tools/slides-kit/README.md`, "The audit gaps" and the `--matrix`, `--strict-gaps` and `--small-screens-warn` rows.
3. `workshop/briefs/02-final-8-5.md` and `workshop/reports/02-final-8-5.md`, as the model for a final step under the new audits.

## Build
**1. Dark theme.**
- Run `suite.py 9 1 --theme dark --strict-gaps --small-screens-warn --out <scratch>/dark` (matrix off) first. Fix only what
  fails, and only in `parts/lessons/9-1/`.
- Then check by eye on the dark contact and zoom sheets, at full size where a tile raises a question:
  - the pass scenes: the `--water` box against the dark panel, the CPK spheres and their letters, the H⁺ ring and arrow in the
    dark `--e` (#cc99ff), the pair brackets and their end marks, the role words (`--cat`, `--an`) under the box, the charge badges;
  - `lamp` (the bulb's two states, the close-ups and their badges), `cloud`, `tests` (the litmus strips' colors, the zinc and
    carbonate bubbles), `catch`;
  - slide 5's legend and word cards, the check cards and their feedback, the word-bank chips, the timers, the self-rating rows.
- Record the contrast ratios of the final deck in both themes in `artifacts/02/contrast.txt`, from `scratch-check.js` or the
  same measure. Text needs 4.5:1 at least; shapes need 3:1, or an outline that reaches it.

**2. Final suite:** `suite.py 9 1 --theme both --matrix --strict-gaps --small-screens-warn --out <scratch>/final`.
- Every audit passes in both themes, xcheck included. Layout overlap is 0 in both themes.
- Give the matrix counts per theme, and the gap counts (walk at rest, at the ceiling; zoom bare text out).
- **The teacher's rule for every deck, word for word:** "A teacher's rule for every deck: the decks are used on a laptop and projected on a wall. Design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone-size screens do not matter, and tablet sizes matter little. Run the suites unchanged (do not edit the shared audits or the zoom matrix); if a fail occurs only in a phone-size or tablet-size cell, do not fix it: list it in the report and the gate message as "small screen, waived by the teacher's rule" and go on. Fails at laptop or projector sizes are fixed as before. Do not make the projected slide worse (smaller type, cramped pictures) to satisfy a small screen."
  - List each waived finding in the report under "Small screen, waived by the teacher's rule", with the audit, the cell and the slide.
  - A finding at laptop or projector size is fixed, in `parts/lessons/9-1/` only.
- **Run time.** Start long runs with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run in parts with
  `--only`, each under 600000 ms. Never report a cut-off run's partial log as a pass.

**3. If any fix changed the deck:** rebuild with `build.py 9 1`; rerun the review's text scan
(`node workshop/artifacts/01-review/textscan.js unit9/slides-9-1.html`, expect 0 hits), the bench (`scratch-check.js` on all 44
stages, the bench suite) and the final suite's failing audit in both themes; give the text diff of every frame against
80317d1e. If nothing changed, say so and give the md5.

**4. Rebuild check.** Rebuild every other registered deck with `build.py --out` to a scratch folder and compare md5s with the
table in `workshop/status.md` (29 decks). Save the result as `artifacts/02/build-all.txt` with 9.1's md5.

**5. Handoff, `tools/slides-kit/docs/handoff-9-1.md`.** Bring it to its final state:
- the state line with the final md5 and size, the final suite line in both themes and the matrix counts;
- the contrast table, both themes, from item 1;
- the teacher's decisions of 2026-12-25: the blueprint stays without deck lines, so the cross-check stays form "unit9"
  (`audits/xcheck-unit9.js`); 9.2 to 9.5 use the same form unless the teacher adds deck lines;
- a note under "For 9.2 to 9.5": lesson 9.4's case m-3 feedback reads "Both are 0.050 M." on this branch
  (`unit9/lesson-9-4.html`), but the mockup source `origin/staging/unit-9` (read by `mockups/ui2/build.sh 9`) still reads
  "Both are 0.010 M."; this workshop did not push that branch (the teacher's word), so whoever next updates it carries the fix;
- any layout lesson from items 1 and 2.

## Artifacts (`workshop/artifacts/02/`)
- the dark contact and zoom sheets, and the final light contact and zoom sheets, all as JPEG under 800 KB;
- the matrix summary per theme;
- `contrast.txt`, `build-all.txt`;
- the final suite log;
- full-size PNGs of any frame a fix touched, before and after.

## Report
`workshop/reports/02-final-9-1.md`: the final md5 and size; the final suite line per theme; the matrix counts; the gap counts;
"Small screen, waived by the teacher's rule" (or "none"); each fix with its file, line, reason and frames (or "none"); the
contrast summary; the rebuild check; anything you saw and did not fix.

## Constraints
- **Files allowed to change:** `tools/slides-kit/parts/lessons/9-1/**`; `unit9/slides-9-1.html`, by `build.py` only; the 9.1
  registry entry only if a fix requires it (say so); `tools/slides-kit/docs/handoff-9-1.md`; `workshop/reports/02-final-9-1.md`;
  `workshop/artifacts/02/**`.
- **Not allowed:** `parts/shared`, any audit, `build.py`, `suite.py`, the zoom matrix; another lesson's parts; `unit9/blueprint.html`;
  the unit and lesson pages; `unit.json`; `README.md`; `workshop/status.md` and `workshop/log.md` (the orchestrator handles those).
- **Git:** commit and push checkpoints by path to `claude/workshop-unit9-9-1` only ("[implementer] 02 WIP: …"; final
  "[implementer] 02: final step for deck 9.1, final suite N of N"); never main, no force push, no merge.
- Report to the orchestrator (this session) with SendMessage or your final answer, not with send_message to "@parent".
- Stop and report.
