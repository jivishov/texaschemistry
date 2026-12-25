# Brief 02: deck 2.2 final step

Step: 02 · Kind: final · Lesson: 2.2 · Effort: extra-high · Time box: the items below only, no refactoring

Branch `workshop/unit2-2-2`, base 5775561 (main 0861055 already merged into the branch: 21 registered decks, all byte-identical after `build.py --all`; their md5s are in `/tmp/claude-0/s/937479382715/scratchpad/md5-merged.txt`).

## Goal
The teacher accepted deck 2.2 (md5 df3e83fec8840cace423b2090d38fd1f) and its judgment calls through the managing session, with one remark, R1. This step settles R1 and the two text fixes from review 01. It then writes the blueprint number, passes both themes and the full zoom matrix, adds the README lines and `docs/handoff-2-2.md`, and switches on the 2.2 Slides links. Done means `suite.py 2 2 --theme both --matrix` passes every audit, xcheck 92 of 92 included; 2.1's xcheck still gives 137 of 137; every other deck keeps its md5; and the report has been written.

## Read first
1. `workshop/reviews/01-deck-2-2.md` and `workshop/reports/01-deck-2-2.md`.
2. `workshop/plan/2-2.md`, sections 3, 4 (ionMeter), 9, 10 and 11.
3. `/tmp/claude-0/s/937479382715/scratchpad/impl01/progress.md`, for the workflow and the helper tools in that folder (`tools/`, `dshots`, `tojpg.py`, `tables.py`).
4. `tools/slides-kit/docs/handoff-2-1.md`, the form for the new handoff.

Scratch for this step: `/tmp/claude-0/s/937479382715/scratchpad/final02`. Keep `progress.md` there current after every sub-step, because a usage limit may stop you. Write the report `workshop/reports/02-final-2-2.md` early and fill it in as you go.

## R1. Slide 12 frame 7: the proton stage (the teacher's remark, first)
The managing session's words: "on the sheet the chips still read 'sodium / Na / neutral atom' and the caption 'every proton is matched: no charge' beside 12 protons and 11 electrons. If that is a mid-animation capture, confirm the rest state shows magnesium, Mg and the unmatched proton (charge +1), and make the walk capture the rest state; if it rests as on the sheet, fix it."

The final walk shot `/tmp/claude-0/s/937479382715/scratchpad/impl01/kit-out-22c/2-2/shots-light/082-s12f7.png` has the following, all still sodium's except the 12th proton disc, which is ringed:
- the row label "11 protons (+) in the nucleus";
- the chips "sodium", "Na", "neutral atom";
- "every proton is matched: no charge";
- the needle at 0.

The code's rest state for `proton` (`IONS.proton = [12, 11]`, played from `na`, 1600 ms) should show:
- "12 protons (+) in the nucleus";
- "12 protons: a different element, not a sodium ion";
- the chip "magnesium" alone;
- "charge +1", with the needle at +1.

1. **Find the cause.** Render `s12f7` at rest (`set('proton', true)`) and compare it with the walk shot. Then find why the walk captured this frame before the play ended. Slide 15's `mg2+` plays for the same 1600 ms and is captured at rest, so compare the two. If the rest state itself is wrong, fix the sim.
2. **Fix it inside `parts/lessons/2-2/` only.** For example: how the sim reports a running play, the frame's stage order, or a rest frame. Do not change the walk audit or any shared part: if the fix needs one, stop and report.
3. **The symbol chip.** Keep the proton stage without a symbol chip. A bare "Mg" would read as a neutral atom, and the true symbol "Mg⁺" would distract from "a different element". The dial gives the +1. Say this in the report in one line, for the teacher.
4. **Check every played stage at its walk capture.** Cover `na+`, `proton`, `mg2+`, `o2-`, Chadwick's plays, buildAtom's and any other play. Add an assertion in `chem.js` or `zoomchecks.js` (your choice) that fails if a captured frame is not at rest. Rerun the deck audits it touches (`walk`, `back`, `chem`, `layout`, `zoom`). Put the full frames `s12f7` and `s12f8` at rest, JPEG quality 70, in `workshop/artifacts/02/frames/`.

## T. Two text fixes (review 01)
- **T1. Slide 20, sample "claim and evidence".** The line "But never when its protons change." is a sentence fragment. Write "An atom becomes an ion when it loses or gains electrons. Its protons never change." Keep the frame at 35 prose words or fewer and FK 8 or less.
- **T2. Slide 10, radioactive card.** Its second sentence becomes "Radioactive nuclei are not stable and give off radiation." Use it if the card stays at FK 8 or less. Otherwise keep the current sentence and report the grade.

## F1. The blueprint, numbers only
In `unit2/blueprint.html`, section `l25`, the Lesson 2.2 block: change "Deck: 23 slides" to "Deck: 22 slides".
- Nothing else in the file changes. Keep its line endings and encoding.
- `git diff unit2/blueprint.html` must show one changed line and one changed number.
- Report the file's new md5.
- Then `suite.py 2 2 --only xcheck` must give 92 of 92, and `suite.py 2 1 --only xcheck` must give 137 of 137. Diff 2.1's `xcheck.json` with `workshop/artifacts/00/xcheck-ref-2-1/xcheck.json`: they must be identical.
- The dry runs of 2.3, 2.4 and 2.5 must still find every item.

## F2. Dark theme, full zoom matrix, final suites
1. `python3 tools/slides-kit/suite.py 2 2 --theme both --matrix --out <scratch>` must pass every audit.
   - Fix any dark-theme or zoom-matrix defect inside `parts/lessons/2-2/` only, then rebuild with `build.py 2 2`.
   - If a defect needs a shared part or an audit change, stop and report it; do not work around it.
2. Measure contrast in the dark theme with the same tool you used for light in step 01: the lowest text, `--neu`, iodine, + and − on their fills, and slide 10's symbols.
3. Copy the contact and zoom sheets of both themes to `workshop/artifacts/02/sheets/`, as JPEG at 800 KB or less each (no PNGs). Copy the audit logs and the suite summary to `workshop/artifacts/02/`.
4. `python3 tools/slides-kit/build.py --all`: the twenty other decks keep the md5s in `md5-merged.txt`. Report the 2.2 deck's final md5, size and frame count.
5. `grep -c "…" unit2/slides-2-2.html` must give 0.

## F3. Kit README and the handoff
Other workshops may edit `tools/slides-kit/README.md` on their own branches. **Insert lines only.** Use the form of the 2.1 lines already there (`git log -p --follow tools/slides-kit/README.md` shows how 2.1 and 7.4 added theirs):
- a line naming the Unit 2 deck `unit2/slides-2-2.html` where 2.1's is;
- a table row for `docs/handoff-2-2.md` after the `handoff-2-1.md` row;
- the build line `python3 build.py 2 2`;
- the 2.2 markers line;
- one line on the Unit 2 form's reading of the shared section `l25`: the lesson block, the deck line, fractional periods and the chapter cell.

Edit an existing line only where no insertion can say the same thing, and list every such edit in the report.

New file `tools/slides-kit/docs/handoff-2-2.md`, in the form of `handoff-2-1.md`. It covers:
1. **Deck facts:**
   - 22 slides, frames, 1.5 periods: slides 1 to 13 at 43.75 min, slides 14 to 22 at 25.75 min;
   - the 8 checks with their letters, and Predict now;
   - the timers and the clicker map.
2. **Animations:**
   - the six animations and their 35 stages;
   - which stages play, and how long;
   - reduced motion;
   - the R1 rest-capture rule.
3. **The Unit 2 color code:**
   - the one addition, `--neu`, with its light and dark values;
   - why it is not in slide 5's legend;
   - its entry through slide 6's particle table;
   - contrast in both themes.
4. **The drawn-atom conventions added by 2.2:**
   - electrons spread in a sunflower over the cloud, never on rings, with the spread assertion;
   - count discs with chips for nuclei over 30 particles;
   - one drawing per atom, the same in every copy;
   - the iodine CPK color `#940094`.
5. **The Unit 2 form for the shared section:**
   - what changed in `xcheck-unit2.js`, and that 2.1's result is byte-identical;
   - how 2.3, 2.4 and 2.5 register: `blueprint.section` `"l25"`, `form` `"unit2"`, `next`, `teks_rows`, the deck line their blocks carry;
   - that each block's deck number is set in that lesson's last step.
6. **Known limitations:**
   - the shared re-flow zoom checks child elements but not bare text, so `nowrap` text in a zoom unit can run off screen while the zoom audit passes; 2.2 uses a lesson CSS rule; other decks are unchecked;
   - checkpoints at 3.25 min;
   - the font's hyphen in isotope names;
   - the 1.5-period split.
7. **What 2.3 to 2.5 reuse:**
   - the color code with `--neu`;
   - the drawn-atom helpers;
   - `ionMeter` (2.5) and `isoSymbol` (2.3);
   - the bench method and the form.

## F4. The 2.2 Slides links (merge prep, released by the managing session)
1. In `mockups/ui2/units/2/unit.json`, set `"slides": {"2.1": "slides-2-1.html", "2.2": "slides-2-2.html"}`. Change nothing else in the file.
2. Run `bash mockups/ui2/build.sh 2`. Its gates must pass.
3. The rewritten pages may differ from the committed ones only by the 2.2 Slides link:
   - the unit page's `go-slides` link on the 2.2 tile;
   - the `slides` link in the `unit2/lesson-2-2.html` top bar, from the disabled label to `href="slides-2-2.html"` with 2.1's title text;
   - anything `hub.py` derives from those two, if anything.
4. Show the full `git diff` of every page that changed in the report. If anything else changes in any page:
   - put the committed versions back by writing the output of `git show HEAD:<path>` over each file;
   - leave `unit.json` changed;
   - stop F4 and report what else changed.
5. Open `unit2/index.html` and `unit2/lesson-2-2.html` in Playwright. Confirm that both links open `unit2/slides-2-2.html` and that its first slide renders. Screenshots, as JPEG, go in `workshop/artifacts/02/frames/`.

## Files allowed to change
- `tools/slides-kit/parts/lessons/2-2/**`;
- `unit2/slides-2-2.html`, by `build.py 2 2` only;
- `unit2/blueprint.html`, F1's one number only;
- `tools/slides-kit/registry.json`, the 2.2 entry only, if a config change is needed;
- `tools/slides-kit/README.md`, inserted lines plus any listed edit;
- `tools/slides-kit/docs/handoff-2-2.md`, new;
- `mockups/ui2/units/2/unit.json`, F4's one key;
- the pages `build.sh 2` rewrites, with the 2.2 link only;
- `workshop/reports/02-final-2-2.md` and `workshop/artifacts/02/**`.

## Constraints
- No git state changes at all: `git status`, `git diff` and `git show` are fine, and the orchestrator commits.
- Never change `parts/shared/**`, `parts/lessons/2-1/**`, any audit (`xcheck-unit2.js` included), `build.py`, `suite.py`, another unit's files, or another registry entry.
- Never open, read, grep, diff or load `unit2/old-slides/slides-*.html` or `unit2/slides-2-3.html` to `unit2/slides-2-5.html`.
- Playwright and Chromium are installed; never run `playwright install`.
- Write no model name into any file.
- Never call send_message or send_later.

## Report
Use `workshop/templates/report.md`, in the form of report 01. It covers:
- R1's cause and fix, with the rest-capture check;
- T1 and T2 with their FK grades;
- the blueprint diff and md5;
- the suite verdict table for both themes and the matrix;
- contrast in the dark theme;
- the 21 md5s;
- the README insertions;
- the handoff's path;
- F4's diffs and screenshots;
- `git status --short`;
- deviations and open questions.

Stop and report: return a short summary (verdict table, deck md5, R1 cause and fix, anything you could not do).
