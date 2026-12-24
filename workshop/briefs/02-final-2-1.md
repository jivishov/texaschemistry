# Brief 02: deck 2.1 final step (extra-high effort)

Branch `workshop/unit2-2-1`. Base for this step: the commit that adds this brief.

The teacher accepted deck 2.1 (md5 85fe13941769edcdbe64182c4595e6be) and judgment calls 1 to 7 through the managing session. They released this step with one remark, R1, folded in.

Read first:
- `workshop/reviews/01-deck-2-1.md` and `01a-fix-2-1.md`;
- `workshop/reports/01-deck-2-1.md` and `01a-fix-2-1.md`;
- the plan's sections 3, 9, 10 and 11 (`workshop/plan/2-1.md`);
- `/tmp/claude-0/s/539445712242/scratchpad/impl01/progress.md` and `/tmp/claude-0/s/539445712242/scratchpad/fix01a/progress.md`, for the workflow. sims.html is joined from `$S/sims-*.js` by `$S/join.py`, where `$S = /tmp/claude-0/s/539445712242/scratchpad/impl01`. Re-join after any sims edit; never hand-edit `sims.html` alone.

Scratch for this step: `/tmp/claude-0/s/539445712242/scratchpad/final02`. Keep `progress.md` current after every sub-step. Write the report `workshop/reports/02-final-2-1.md` early and fill it in as you go.

## R1. Slide 13, Rutherford's gold atoms (the teacher's remark, first)
The teacher's words (via the managing session): "the three atoms that should be identical are not. The left atom shows one electron, the other two show two, and in all three the electrons sit touching the nucleus in a row, which works against 'mostly empty space' on the very next frame. Give all three atoms the same electron count and place the electrons out near the dashed edge, clear of the alpha paths (as slide 14's and slide 20's Rutherford picture does), with no disc hidden or overlapped. Keep it small: this drawing only."

**What to change.** Only the `goldFoil` `atoms/real` drawing, shown on slide 13 from frame 2 on.
- Three identical atoms. Each has the same electron count as `atomModels`' Rutherford on slides 14 and 20: read the count and the placement rule from its code.
- The electrons sit out near the dashed edge, never touching the nucleus.
- Every electron disc must be:
  - clear of every alpha path and alpha head, by at least the disc's radius;
  - whole, never hidden or overlapped by another disc, a path, a label or the panel edge.
- Keep:
  - the paths, the near hit turned back, the near miss turned;
  - the caption "Not to scale. The real center is far too small to see.";
  - the stage's timing.
- `atoms/thomson` is not part of R1. Leave it as it is.

**Checks.** Add `scratch-check.js` assertions:
- equal electron counts in the three atoms, equal to `atomModels`' Rutherford count;
- each electron's distance from its nucleus is at least 0.6 of the dashed radius;
- each electron's clearance from every alpha path and head;
- no disc overlap;
- the near hit and near miss angles unchanged.

**Rerun.** Rerun the `goldFoil` bench, `scratch-check`, and the deck audits the change touches: `chem`, `layout`, `zoom` with the slide's zoom checks, and `walk` and `back` for slide 13.

**Slides 14, 19 and 20.** Look at their Rutherford pictures and say in the report whether they show the same convention: the same count, electrons near the dashed edge, none touching the nucleus. Do not change them if they do. If one does not, stop and report it; do not fix it in this step.

**Artifacts.**
- Full frames of s13f2 and s13f3 at rest: `workshop/artifacts/02/frames/`, JPEG quality 70. A helper is `/tmp/claude-0/s/539445712242/scratchpad/rev01/shot.js`: `DECK=<deck> OUT=<dir> node shot.js 13.2 13.3`.
- One bench tile of `atoms/real`: `workshop/artifacts/02/bench-atoms-real.jpg`.

## F1. The blueprint, numbers only
In `unit2/blueprint.html`, section `l21` (line 218), change "Teacher deck, about 24 slides, 2 periods" to "Teacher deck, about 27 slides, 2 periods".
- Nothing else in the file changes. Keep its line endings and encoding.
- `git diff unit2/blueprint.html` must show one changed line and one changed number.
- Report the file's new md5.
- The xcheck deck line then passes: 137 of 137.

## F2. Dark theme, full zoom matrix, final suites
1. `python3 tools/slides-kit/suite.py 2 1 --theme both --matrix` must pass every audit, xcheck included.
   - Fix any dark-theme or zoom-matrix defect inside `parts/lessons/2-1/` only.
   - If a defect needs a shared part or an audit change, stop and report it; do not work around it.
2. Copy the contact and zoom sheets of both themes into `workshop/artifacts/02/sheets/`, as JPEG at 800 KB or less each (no PNGs).
   - Copy the audit logs and the suite summary to `workshop/artifacts/02/`.
3. `python3 tools/slides-kit/build.py --all` must keep the thirteen registered decks at the md5s in `workshop/artifacts/01/v5-md5.txt`.
   - Report the 2.1 deck's final md5 and size.
4. The xcheck dry run with the 2.1 entry prints the corrected deck line.
   - The dry runs of the other forms are byte-identical to `workshop/artifacts/01/xcheck/xdry-after.txt` (diff them).
5. `grep -c "…" unit2/slides-2-1.html` gives 0.

## F3. Kit README and the handoff
Other workshops (1.1, 3.1, 7.1) edit the same README on their own branches and merge after this one. So:
- **Insert new lines only:**
  - a line naming the Unit 2 deck `unit2/slides-2-1.html` after the paragraph that lists the decks;
  - a table row for `docs/handoff-2-1.md` after the 6.6 row;
  - the build line `python3 build.py 2 1`;
  - the 2.1 markers line;
  - the 2.1 xcheck dry-run example with form "unit2" (`xcheck-unit2.js`);
  - a note on the `gen_scratch.py` bench.
- **Edit an existing line** only where no insertion can say the same thing. List every such edit in the report.

New file `tools/slides-kit/docs/handoff-2-1.md`, in the form of `docs/handoff-6-6.md`. It covers:
1. **Deck facts:** slides, frames, periods and minutes, checks and letters, Predict now, timers, the clicker map.
2. **Animations:** the nine animations with their stages, motion and reduced motion, and the R1 convention for drawn atoms.
3. **The Unit 2 color code:** plan section 3 as built, with its tokens and the slide 5 legend, and contrast in both themes.
4. **The Unit 2 cross-check form:**
   - what `xcheck-unit2.js` reads and asserts;
   - its hooks in `xcheck.js`;
   - that its review-line check is circular by construction;
   - how 2.2 to 2.5 register: `blueprint.section` `l22` and the like, `next`, `teks_rows`, the reading's `ITEMS`.
5. **Layout conventions decided in this workshop:**
   - cards cover the picture on `t-concept wide` slides;
   - the side column only where a check's stem points at the picture;
   - answer frames step the stem back;
   - badges and captions drawn on the canvas.
6. **Known limitations:**
   - slide 20's rows compact to their tags;
   - slide 13 opens on `atoms/thomson` at rest;
   - a press during a long play.
7. **What 2.2 to 2.5 reuse:**
   - the color code, legend and tokens;
   - the drawn-atom conventions (CPK spheres, nucleus and electrons, not-to-scale captions);
   - the form;
   - the bench method.

## F4. The Slides link on the Unit 2 pages (merge prep, on the managing session's word)
The site's unit pages take deck links from `mockups/ui2/units/<U>/unit.json`. Unit 2 has `"slides": {}`.
1. Set it to `"slides": {"2.1": "slides-2-1.html"}`, the form Unit 6 uses. Change nothing else in the file.
2. Run `bash mockups/ui2/build.sh 2`. Its default refs are present locally.
   - Its gates must pass: audit, frames, photo and leaks.
   - It rewrites `unit2/index.html`, `unit2/lesson-*.html` and the root `index.html`.
3. The rewritten pages may differ from the committed ones only by the 2.1 Slides link:
   - the unit page's tile link for 2.1 (`go-slides`);
   - the lesson-2-1 top bar's `slides` link, from the disabled label to `href="slides-2-1.html"`;
   - anything `hub.py` derives from those two, if anything.
4. Show the full `git diff` of every page that changed in the report. If anything else changes in any page:
   - put the committed versions back by writing the output of `git show HEAD:<path>` over each file (`git checkout` and `git restore` are git state changes and not allowed);
   - leave `unit.json` changed;
   - stop F4 and report what else changed.
5. Open `unit2/lesson-2-1.html` and `unit2/index.html` in Playwright and confirm the link resolves to the new deck. A screenshot of each, as JPEG, goes in `workshop/artifacts/02/frames/`.

## Files allowed to change
- `tools/slides-kit/parts/lessons/2-1/**`;
- `unit2/slides-2-1.html` (by `build.py 2 1` only);
- `unit2/blueprint.html` (F1's one number);
- `tools/slides-kit/README.md` (inserted lines, plus any listed edit);
- `tools/slides-kit/docs/handoff-2-1.md` (new);
- `mockups/ui2/units/2/unit.json` (the slides line);
- `unit2/index.html`, `unit2/lesson-*.html` and the root `index.html`, as written by `build.sh 2` (the Slides link only);
- `tools/slides-kit/registry.json`, only if the mentions change;
- `workshop/artifacts/02/**` and `workshop/reports/02-final-2-1.md`.

Nothing else. Not:
- `tools/slides-kit/parts/shared/`;
- any audit under `tools/slides-kit/audits/`;
- any other deck, reading or missions page;
- any other unit.

## Constraints
- Never open `unit2/old-slides/*` or `unit2/slides-2-2.html` to `2-5.html`.
- No git state changes: no add, commit, stash, checkout, reset, restore or push. The orchestrator commits.
- RULES.md and KIT.md hold. If anything would need a shared part, an audit change or a file outside the list, stop and report it.

## Report
`workshop/reports/02-final-2-1.md`. It covers:
- each item (R1, F1 to F4), with the files changed and the diffs that matter;
- the new assertions;
- the suite table for both themes with the matrix;
- the deck md5;
- the blueprint md5;
- the thirteen md5s;
- the frame and sheet paths;
- the R1 answer for slides 14, 19 and 20;
- `git status --short`;
- deviations;
- open questions.

Return a concise summary of the same.
