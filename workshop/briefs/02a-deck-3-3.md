# Brief 02a: three fixes to deck 3.3 (review 02)

Step: 02a · Kind: fix · Lesson: 3.3 · Effort: high · Time box: these three items only

## Goal
Review 02 (`workshop/reviews/02-deck-3-3.md`) accepted the deck with three fixes. Each shows on the projected slide. Plan `workshop/plan/3-3.md` is amended to match (section 4's `atom` and `ptable` rows, section 5 slide 18, section 6 call 24).

1. **Slide 18, steps card, step 3.**
   - `gen_slides.py` line 566 (`STEPS4`): "Keep the unit. These values have none." becomes "Keep the unit, if there is one."
   - Change any audit copy of the old line (`chem.js`, `wording.txt` checks) to match.
2. **Slide 9, `atom` stages `enLF`, `enLF2`, `enCI`** (`sims.html`, the `atom` animation). Each atom's shared pair (the two `--an` discs on its outer circle, facing the other atom) is unlabelled. So lithium reads as having two outer electrons, and fluorine, chlorine and iodine as having eight.
   - **The chip:** add the chip "shared pair", in the style of `share`'s `pair` chip (`schip`, with a dashed leader drawn as in `share` lines 452 and after).
   - **Placement:** either one chip with a leader to each atom's pair, or one chip per atom, whichever reads more cleanly and passes the floors. The chip and leaders must not cover any electron, ring, nucleus, chip, label or arrow.
     - Labels stay 36 px or more.
     - There is a 12 px margin to the canvas edge.
     - Each leader ends within 6 px of its pair's discs, without crossing a disc.
   - **Stages:** the chip shows on all three stages. On `enLF2` and `enCI` it must not touch the pull arrows.
   - **Zoom:** the chip belongs to the drawing unit. Where the zoom has one unit per atom, a zoomed atom shows its pair whole; the chip may be cut only as allowed context (the crop rule).
   - **`meta()`:** list the chip box and each leader's endpoints.
   - **Checks:**
     - Add a stage fact in `facts.js`: on each en stage, the chip "shared pair" exists and each leader ends at its atom's pair.
     - Add a `scratch-check.js` assertion: no overlap with any other mark.
     - Update `zoomchecks.js` only if a unit's members change.
     - Slide 9's alt text (`gen_slides.py` line 346) already says "a shared pair on each outer circle": leave it.
3. **Slide 17, `ptable` `two`.** The chip "reacts faster up the group" becomes "react faster up the group". Change it everywhere it appears:
   - `sims.html` line 555 (`PTT.up`) and the unit name `'reacts faster up'` on line 602;
   - `facts.js` line 171;
   - `zoomchecks.js` line 55;
   - `gen_slides.py` line 544 (the alt text);
   - the bench (`gen_scratch.py` and `scratch.html`, if it copies the string).

   The text gets shorter, so the chip's position rule stays as it is. Re-check by eye that it still sits in its lane.

Nothing else in the deck changes: no other slide, wording, timing, color or stage.

## Read first
1. `workshop/reviews/02-deck-3-3.md`, and plan `workshop/plan/3-3.md` section 4 (the `atom`, `share` and `ptable` rows) and section 6 call 24.
2. Your own step's report, `workshop/reports/02-deck-3-3.md`: the bench, the floors and the checks you built.
3. `workshop/RULES.md` sections 3 to 5; `workshop/KIT.md`.

## Build
1. Edit the parts above, then regenerate:
   - `python3 gen_slides.py` in `parts/lessons/3-3`; `budget.json` must not change;
   - `python3 gen_scratch.py`, if the bench copies the strings.
2. Bench: run `scratch-check.js` and the stage facts with the suite's environment. Every assertion must pass, the new ones included. Save the stills of `enLF`, `enLF2` and `enCI` at full size, and look at them.
3. Build:
   - `cd tools/slides-kit && python3 build.py 3 3`;
   - then `python3 build.py --all`: the 31 other decks must equal `workshop/artifacts/00/md5-setup.txt`, except 3.2, which must be `bd5dacca03b256d8fb71ee3c00f0ebbc`;
   - `git status` must show no file outside this brief's list.

## Verify
1. Wait while `pgrep -f suite.py` prints anything. Then run `python3 suite.py 3 3 --theme light --strict-gaps --small-screens-warn --out /tmp/claude-0/s/776217232346/scratchpad/impl33/kit-out-33e`.
   - Every audit must pass except xcheck.
   - xcheck must fail on exactly the same 12 old blueprint lines as step 02's run 4, and no others.
   - Then run xcheck on your scratch blueprint copy (`bp/patch.py`, as in step 02): 3.3 must pass 105 of 105.
2. `chem.js` must pass, with the assertion count reported. Readability: report slide 18's whole-slide FK, prose FK and words per frame, before and after.
3. By eye, with Playwright at deviceScaleFactor 1, light theme, at 1920 × 1080 and 1366 × 768:
   - slide 9 frames 1, 3 and 4, unzoomed;
   - each zoom unit of those frames (press `.` through them, waiting 700 ms each);
   - slide 17 frame 6, unzoomed and with the table zoomed;
   - slide 18's steps card at frame 0 and at the last frame.

   Look for two lines on top of each other, a crop that cuts a drawing short, a chip touching another mark, and a leader that ends off its pair. Save JPEG screenshots (no PNG; each 800 KB or less) under `workshop/artifacts/02a/`.
4. Copy into `workshop/artifacts/02a/`:
   - the suite's `suite.json` and the logs' `*.log`, text only;
   - the readability JSON;
   - the bench check output;
   - `md5-build-all.txt`.

## Constraints
- **Files you may change:**
  - in `tools/slides-kit/parts/lessons/3-3/`: `sims.html`, `gen_slides.py`, `slides.html` (generated), `facts.js`, `scratch-check.js`, `zoomchecks.js`, `chem.js`, `gen_scratch.py` and `scratch.html` (generated);
  - `unit3/slides-3-3.html`, built by the kit only;
  - new files under `workshop/artifacts/02a/`, and `workshop/reports/02a-deck-3-3.md`.

  Nothing else: no shared part, no other lesson's part, no audit, `build.py`, `suite.py`, registry, blueprint, plan or lesson sheet. If you find you need a registry change (for example a zoom check's name), stop and report instead.
- **Git:**
  - At the end, make one commit on the current branch `claude/workshop-unit3-3-3`, staging your files by name only, never `git add -A` or `.`. The message ends with the two trailer lines below.
  - Then push with `git push -u origin claude/workshop-unit3-3-3`, retrying up to 4 times on a network error.
  - Never push to main, never merge, rebase, stash or reset.

  The trailer lines:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01QHCxij2au9X1JNveKDh4KD
  ```
- Never open any file under `unit3/old-slides/`.
- **Shell rules (the teacher's):**
  - never `rm` with globs or variables (write to new file names instead);
  - never put a heredoc inside a Bash command (use the file-writing tool for files);
  - keep each Bash command short and plain.

  Do not use send_message or send_later.
- Scratch and suite output go under `/tmp/claude-0/s/776217232346/scratchpad/impl33/` (outside the repo).
- The orchestrator does not touch the tree while you work, apart from `workshop/status.md`, `workshop/log.md` and `workshop/reviews/`. Leave those alone.

## Report
Write `workshop/reports/02a-deck-3-3.md` from `workshop/templates/report.md`:
- each fix as built (the exact strings, and the chip's place on each stage, with its box and the leaders' endpoints);
- the source diff (the files and the lines changed);
- the new md5 of 3.3, with bytes and lines; the 31 other md5s unchanged, and 3.2 at bd5dacca;
- the suite, audit by audit; xcheck's 12 lines, the same as before; the scratch-blueprint xcheck;
- chem and the bench counts; slide 18's readability before and after;
- the screenshot paths, with what you saw;
- any deviation, and the commit hash.

Then stop.
