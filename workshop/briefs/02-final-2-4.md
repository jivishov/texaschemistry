# Brief 02: final step for deck 2.4 (slide 6's repeated zoom part, dark theme, zoom matrix, crop probe, final suites, links, README, handoff)

Step: 02 · Kind: final · Lesson: 2.4 · Effort: as set for this agent · Time box: none, but no refactoring and no new features · Implementer: in session (the step 01a and 01b implementer)

## Before you start
- **Playwright:** `require('playwright')` works from any directory and `chromium.launch()` needs no options. Never run `playwright install`.
- **Usage limit:** the 5-hour usage limit can stop the turn at any moment.
  - Commit and push a checkpoint after each numbered item below that changes files, and after each long suite run.
  - Keep `workshop/artifacts/02/progress.md` current (the item, the last passing check, the next step), so that a new agent can resume.
- **Shell rules** (the teacher's, binding; nobody can answer a permission prompt in this session):
  - No heredoc in a Bash command at all, not even an empty one. Write every script and multi-line file with the file-writing tool, then run it.
  - Never `rm` with a glob or a variable. To replace a file, write a new file name, or remove one named file.
  - Keep each Bash command short and plain: one tool or a short pipe, absolute paths, no long `&&` chains.
  - No `send_message` and no `send_later`.
- **Scratch folder:** `/tmp/claude-0/s/725831141336/scratchpad/impl02/`, outside the repo. Use new subfolder names, and never delete old ones.
- **Start:** the branch `claude/workshop-unit2-2-4` at the commit that adds this brief, or later. The tree must be clean.

## Goal
Finish deck 2.4 for the merge. The teacher accepted the deck at the gate (md5 a6f5d064be487f596aa0c47b09d76058), through the managing session. In its essentials, the reply said:

> "accept. Run step 02. [...] Judgment calls 1 to 5 and 7 stand [...]. Judgment call 6: yes. On slide 6 f2, drop the visible band's zoom part that repeats the bar's zoom (lesson-only, no word or at-rest pixel changed); re-run the zoom audit and the bench rows for that slide. Step 02 as you list it: final suite with --theme both --matrix --strict-gaps --small-screens-warn (a finding only in a tablet-size cell is listed as "small screen, waived by the teacher's rule"; a finding at laptop or projector size is fixed, words unchanged where possible, and recorded in FINAL.md); README lines; handoff-2-4.md (put the dark-theme contrast of the shared kit's stepped-back options and the slide 13 f1 pixel difference under a heading for the kit's owner; change nothing in parts/shared and no audit); "2.4": "slides-2-4.html" in mockups/ui2/units/2/unit.json; Slides links on; the blueprint's numbers if any changed. The widow on slide 2 f3 stays."

The branch holds main f919d9a9 (merge 362c9c2c). The registry has 37 entries. `FINAL.md`, `status.md` and `log.md` are the orchestrator's: do not write them.

**Done** means: items 0 to 9 are done, each with its evidence; the final suite, both themes with the matrix, passes every audit, xcheck included (the only exception: a finding that lives only in a tablet-size or phone-size cell, listed and waived); the deck differs from a6f5d064 only by item 1 (and any laptop or projector fix, each listed with its reason and frames); the 36 other registered decks stay byte-identical; the report `workshop/reports/02-final-2-4.md` and the artifacts under `workshop/artifacts/02/` are committed and pushed.

## Read first
1. The GATE MESSAGE in `workshop/status.md`, then `workshop/reviews/01a-fix-2-4.md` and `workshop/reviews/01b-fix-2-4.md`.
2. `tools/slides-kit/README.md`: "The audit gaps" and the `--matrix`, `--strict-gaps` and `--small-screens-warn` rows.
3. As models: `workshop/briefs/02-final-2-3.md` and `workshop/reports/02-final-2-3.md` (the same step for 2.3); `tools/slides-kit/docs/handoff-2-3.md`, the model for the 2.4 handoff.

## Build
**0. Reference md5s.**
- On the clean tree run `python3 tools/slides-kit/build.py --all`. Write the 37 `md5  path` lines as `workshop/artifacts/02/md5-merged.txt`, in the form `md5sum -c` reads.
- Confirm the 2.4 line is a6f5d064be487f596aa0c47b09d76058, the 36 others equal `workshop/artifacts/00/md5-main-f919d9a9.txt`, and `git status --short` shows no change.

**1. Slide 6 f2: drop the repeated visible band part (the teacher's judgment call 6).**
- In `parts/lessons/2-4/sims.html`, do not push the "the visible band" zoom part on slide 6's frame 2 (the regions stage with one row of names), where its crop gives the same picture as "the bar". Keep it everywhere else: slide 6 f0 (the nm scale), every frame of slide 8, slide 12 f0 and f1. Key the condition on something the animation knows (its stage, or one row of names), and say in the report which.
- No word changes and no pixel at rest changes.
- Update `barPartsGeo` in `facts.js` (and its rows in `scratch-check.js` and `chem.js`) so the check asserts the band part is absent on slide 6 f2 and present, holding "visible light" whole, where it is kept.
- Rebuild with `build.py 2 4`; give the new md5.
- Evidence:
  - the bench (`scratch-check.js`) count;
  - chem in light, and the zoom audit in light (`suite.py 2 4 --theme light --only zoom,chem --strict-gaps --small-screens-warn`), with slide 6 f2's unit count before and after (11 → 10 expected) and the cycle order;
  - a pixel comparison of every at-rest light and dark frame against the 01b shots (`/tmp/claude-0/s/725831141336/scratchpad/impl01b/kit-out-24b/2-4/shots-light/` and `kit-out-24b-dark/2-4/shots-dark/`): all identical, the known s13f1 row apart;
  - the zoom pictures of slide 6 f2 after the change, in a JPEG under `artifacts/02/`.

**2. Blueprint numbers, `unit2/blueprint.html`.** Read only. The 2.4 block (line 266) says "Deck: 25 slides"; confirm the deck has 25. If no number that names the 2.4 deck differs, change nothing and say so. If one differs, do not edit: report it and stop.

**3. Slides links and `unit.json`.** Mirror 2.3's commit `1d849a5e` ("item 2, 2.3 Slides links (unit.json, unit page tile, lesson top bar) via build.sh 2"): read `git show 1d849a5e` first.
- In `mockups/ui2/units/2/unit.json`, the `"slides"` map gains `"2.4": "slides-2-4.html"` after 2.3's entry. The file must still parse.
- In `unit2/index.html`, the 2.4 tile's `go-slides` link becomes `<a class="go-slides" href="slides-2-4.html">`, as on the 2.3 tile.
- In `unit2/lesson-2-4.html`, the top bar's `<a class="slides" aria-disabled="true" title="Slides unavailable">` becomes `<a class="slides" href="slides-2-4.html" title="This lesson's slide deck">`, as on `lesson-2-3.html`.
- If 1d849a5e used `bash mockups/ui2/build.sh 2`, do the same; its gates must pass, and the pages may differ from the committed ones only by the 2.4 link. If anything else changes, write `git show HEAD:<path>` back over that page, edit the link by hand, and say so.
- Open `unit2/index.html` and `unit2/lesson-2-4.html` in Chromium; confirm both links open `unit2/slides-2-4.html` and its first slide renders.
- Save `git diff --stat` and the diff of the changed files as `artifacts/02/links-diff.txt`.

**4. Dark theme.**
- Run `suite.py 2 4 --theme dark --strict-gaps --small-screens-warn` with the matrix off (xcheck may need the light walk first; 2.3's report says how it handled this). Fix only what fails, only in `parts/lessons/2-4/`.
- Check by eye on the dark contact and zoom sheets, at full size where a tile raises a question: the stove and pot; the fireworks; the spectrum bar, its names, sources (the lamp's filament), marker and caption; the two waves; the photon beams and packets; the lamps and the dye card; the burner and its wire loop; the spectroscope row; the hydrogen ladder, its drops and energy labels; every strip (bright lines and their keylines, dark lines); the legend, check cards and feedback (click a wrong option, then the right one, on one check), timers, rails, the CER exit ticket and the Next card.
- Record the contrast ratios of the final deck in both themes in `artifacts/02/contrast.txt` (text 4.5 : 1 at least; shapes and strokes 3 : 1 against their background, or an outline that reaches it), with the known shared-kit rows marked as such.

**5. Final suite.** Run `python3 tools/slides-kit/suite.py 2 4 --theme both --matrix --strict-gaps --small-screens-warn --out <scratch>/final02`.
- Every audit passes in both themes, xcheck included (107 of 107). Layout overlap 0 in both themes.
- Give the matrix counts per theme and per screen class (projector, laptop, tablet); the gap counts (walk: at rest and at the ceiling; zoom: bare text out); chem's count in both themes.
- **The teacher's rule.** A finding that lives only in a tablet-size or phone-size cell is not fixed: list it under "Small screen, waived by the teacher's rule", with the audit, the cell and the slide. A finding at laptop or projector size is fixed, in `parts/lessons/2-4/` only, with the words unchanged where possible. Never make the projected slide worse to satisfy a small screen.
- **Run time.** Start long runs with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run in parts with `--only`, each part under 600000 ms. Never report a cut-off run's partial log as a pass.

**6. Crop probe** (zoom part crops that cut a drawing; neither the zoom audit nor the zoom sheets find these).
- Take deck 1.2's crop probe from history: `git show ee5a2d3f:workshop/artifacts/02a/ref/cropprobe.js` and `cropprobe.py`, each redirected into a file in your scratch folder. Read both before running; fix only paths.
- Run it on the final deck, light, at 1920 × 1080. Save its text summary and the montages (JPEG, under 800 KB each) in `artifacts/02/crop/`.
- Triage every state with ink at a clip edge: allowed are lines that cross an edge by design (tick lines, the bar's outline, the ladder's level lines, the panel border sliver accepted in review 01a); a cut drawing, icon, arrowhead or any text is a finding at projector size: fix it in `parts/lessons/2-4/` only, then re-run the probe and item 7.
- Give the counts (zoomed states, clipped, with ink at an edge, real cuts, fixed).

**7. If any fix after item 1 changed the deck:** rebuild; rerun `chem.js` in both themes, the bench, and the failing audit in both themes; give the text diff of every changed frame and full-size before and after JPEGs; keep every play at 1,000 ms or less and the 35-word and grade-8 limits. If nothing changed after item 1, say so and give the md5.

**8. Rebuild check.** Run `python3 tools/slides-kit/build.py --all`, then `md5sum -c workshop/artifacts/02/md5-merged.txt`. The 36 other lines must be OK; the 2.4 line differs only by items 1 and 7. Save the output as `artifacts/02/build-all.txt`. The rebuild must leave the tree unchanged.

**9. Docs.**
- **`tools/slides-kit/docs/handoff-2-4.md`** (new), modeled on `handoff-2-3.md`:
  1. The state line: final md5, size, 25 slides, 139 frames, two periods (36.75 and 43.75 min), the final suite line in both themes and the matrix counts.
  2. Deck facts: the 13 checks on 11 slides with their letters (B C A C B A C / B C A B C A), Predict now B C A, why the registry says `"checks": 11`, the timers and the clicker map.
  3. Animations: the nine animations and their 45 stages; the five plays of 1 s; reduced motion; the rest-capture rule.
  4. The color code: what 2.4 adds to Unit 2's (the spectrum colors from `wl2rgb`, the UV false color, the line keylines), with item 4's contrast table.
  5. The drawings and their physical sense, with the bench geometry assertions (the stove, the burner and loop, the spectroscope row, the ladder to scale above a break, the strips at their wavelengths), and the zoom part rules of fix rounds 01a and 01b (sources as column bands on two rows; the bar, band and marker parts built from their content boxes, no clip pad; the marker's left edge; the band part dropped on slide 6 f2).
  6. The data and its sources: c and h as used; every worked number (656.3, 589.0, 410.2, 254, 940 nm; 90.5 MHz; 2.45 GHz); the hydrogen, mercury, sodium, helium and lithium lines; 1859 and 1868.
  7. The Unit 2 form: 2.4's block (line 266, "Deck: 25 slides", unchanged) and the registry's xcheck form.
  8. The layout lessons of this deck (stacked options, the names on two rows, the source row on two rows, the readability-audit periods).
  9. A heading **"For the kit's owner"**. Under it, without editing any shared part or audit: (a) the dark-theme contrast of the stepped-back wrong options (2.44, 2.47 and 3.41 : 1, from the shared opacity); (b) the Unit 2 legend's white "O" at 4.40 : 1 in dark; (c) the slide 13 f1 pixel difference between runs (one anti-aliased row at y 709, at most 1 level, no canvas, cause not found); (d) the crop code that widens a part to an outline whose centre lies inside it, and the growth of one of two parts with the same corner (why the band part was as wide as the bar, and why the marker part starts 8 px left of the bar).
  10. What 2.5 reuses: the helpers, the form, the bench method.
- **`tools/slides-kit/README.md`:** add 2.4's lines wherever 2.3 has its own: line 12 (deck sentence), line 76 (handoff row), line 115 (build line, aligned), line 171 (markers: `01-head-24`, `02-runtime`, `02b-shared`, `sims-24`, `slides-24`, CSS marker `css-24`), and the bench paragraph near line 522 (2.4's scratch slides, its 45 stages and its `scratch-check.js` count). Every other line stays exactly as it is: add, never rewrite; if 2.4 can only be named by editing an existing line, make the smallest edit and list it. Save `git diff tools/slides-kit/README.md` as `artifacts/02/readme-diff.txt`.

## Artifacts (`workshop/artifacts/02/`)
- the dark contact and zoom sheets, and the final light contact and zoom sheets, JPEG under 800 KB each (split as needed);
- the matrix summary per theme, the final suite logs, `contrast.txt`, `md5-merged.txt`, `build-all.txt`;
- `links-diff.txt`, `readme-diff.txt`, the slide 6 f2 zoom JPEG, `crop/`;
- full-size JPEGs of any frame a fix touched, before and after;
- `progress.md`.

No PNGs, and no per-press folders.

## Report
Write `workshop/reports/02-final-2-4.md` from `workshop/templates/report.md`: the final md5 and size; the final suite line per theme, the matrix counts and the gap counts; "Small screen, waived by the teacher's rule" or "none"; each fix with its file, line, reason and frames, or "none"; the crop probe's counts and triage; the contrast summary; the blueprint check, links and README diffs, summarized with artifact paths; the rebuild check and `git status --short`; anything you saw and did not fix.

## Constraints
- **Files allowed to change:** `tools/slides-kit/parts/lessons/2-4/**`; `unit2/slides-2-4.html`, by `build.py` only; `unit2/index.html` and `unit2/lesson-2-4.html`, item 3's links only; `mockups/ui2/units/2/unit.json`, item 3's map only; `tools/slides-kit/README.md`, item 9's added lines only; `tools/slides-kit/docs/handoff-2-4.md`, new; `workshop/reports/02-final-2-4.md`; `workshop/artifacts/02/**`.
- **Not allowed:** `parts/shared`, any audit, `build.py`, `suite.py`, the zoom matrix; `unit2/blueprint.html`; `registry.json` (if a fix requires it, say so and stop); another lesson's parts, other unit pages and lesson pages; `workshop/status.md`, `log.md`, `FINAL.md`, `briefs/`, `reviews/`, `plan/`, `lessons/`.
- **Never open** (no `cat`, `grep`, `head`, browser or diff): `unit2/old-slides/slides-2-4.html` and any other `old-slides` deck; `unit2/slides-2-5.html`.
- **Git:**
  - Commit checkpoints by path to `claude/workshop-unit2-2-4` only: `[implementer] 02 WIP: ...`, the last one `[implementer] 02: final step for deck 2.4, final suite N of N`.
  - Push each with `git push -u origin claude/workshop-unit2-2-4`; retry network errors up to four times with backoff.
  - Never `main`. No force push, no merge, no rebase; do not fetch or merge `main`. Stage named paths only, never `git add -A`.
  - End every commit message with the two lines `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01QHCxiiFKqW588px3Hay2V3`.
- Write no model name into any file.

Then stop and report, in under 400 words: the commits, the deck md5, the suite tally, the crop probe's result, every laptop or projector fix, the waived findings, and anything left open.
