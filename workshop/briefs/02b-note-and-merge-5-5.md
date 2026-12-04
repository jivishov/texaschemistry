# Brief 02b: Slide 13's frame 2 note, then the merge preparation

Step: 02b · Kind: fix · Lesson: 5.5 · Effort: high · Time box: parts A and B only

## Goal
The teacher said "fix the note, then merge".

- **Part A** rewrites one teacher note. Slide 13, frame 2 still names the CH₂O tiles icon, which brief 02a replaced with the bead icon. The light-theme suite then passes as in step 02a.
- **Part B** prepares the branch for the merge:
  - it switches on the 5.5 Slides link on the Unit 5 page;
  - it removes `workshop/artifacts/`, which stays in the branch history.

Done means:
- the note reads as below;
- the deck is rebuilt, and the six other decks are byte-identical;
- the light suite passes;
- the link matches 5.4's form;
- `workshop/artifacts/` is gone;
- report 02b is written.

## Read first
1. `workshop/reviews/02a-fixes-5-5.md` (open question 1) and `workshop/FINAL.md` (the open item and the merge instruction).
2. `tools/slides-kit/parts/lessons/5-5/gen_slides.py`, the slide 13 frame list (about line 437).
3. `unit5/index.html`: the 5.4 entry's links and the 5.5 entry's links.

## Build
**Part A: the note.**
1. In `gen_slides.py`, slide 13's frame `dict(show='s13-c2', note=…)`:
   - Now: "The empirical formula: the CH₂O tiles, 1, 2 and 1."
   - New: "The empirical formula: the bead mix, 1 black, 2 white, 1 red, as in CH₂O."

   No other text, note, cue, timing or markup changes.
2. Regenerate `slides.html`, then rebuild with `python3 tools/slides-kit/build.py 5 5` and `build.py --all`.
3. Run `suite.py 5 5 --theme light`, with no matrix and the output in the scratchpad. Every audit must pass, as in 02a:
   - chem: 352 checks;
   - xcheck: 56 of 56;
   - overlap: 0 intersections, no baseline.

   If any audit fails, stop and report before part B.

**Part B: the merge preparation** (only after part A passes).

4. In `unit5/index.html`, the 5.5 entry's link `<a aria-disabled="true" title="Slides unavailable">Slides</a>` becomes `<a href="slides-5-5.html">Slides</a>`, exactly as the 5.4 entry's. Nothing else in the file changes. Check that `unit5/slides-5-5.html` opens from that link (a relative path in the same folder).
5. Delete the folder `workshop/artifacts/` from the working tree (`rm -r`). It stays in the branch history. Do not stage, commit or otherwise touch git.

## Verify
- The note's text in the built deck (`unit5/slides-5-5.html`), quoted in the report.
- The md5 of `unit5/slides-5-5.html` before (`c0eb99ba0cf0ec612eb0560161c9f210`) and after, and the six reference md5s unchanged:
  - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
  - 4.2 `c3fa219a806963f9a66c3baf643153f4`
  - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
  - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
  - 5.3 `44876806ce72dfde1cc9639f00d621d2`
  - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
- The suite's verdict lines, in the report. Keep the logs in the scratchpad; nothing goes into `workshop/artifacts/`.
- `git diff unit5/index.html`: one line changed. `git status --short`: the expected list, with the deletions limited to `workshop/artifacts/`.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/5-5/gen_slides.py` and `slides.html` (generated);
  - `unit5/slides-5-5.html` (built only by `build.py`);
  - `unit5/index.html` (one link);
  - `workshop/artifacts/` (deleted);
  - `workshop/reports/02b-note-and-merge-5-5.md`.
- **No other changes:** no other file, no shared part, audit, kit script, registry, README, blueprint or other deck. Do not edit `workshop/status.md`, `workshop/log.md` or `workshop/FINAL.md`.
- **Rules:** never loosen a gate or skip a failing audit.
- **Git:** no git state changes; the orchestrator commits, pushes and handles the merge.
- **Rejected decks:** never read anything under `unit5/old-slides/` except its README.
- **Scratch:** `/tmp/claude-0/-home-user-texaschemistry/062790e8-acc2-53c2-9d45-898e60b5037b/scratchpad/impl02b`.

## Report
Write `workshop/reports/02b-note-and-merge-5-5.md` with `templates/report.md`:
- parts A and B, done or not, with the evidence;
- the suite verdict lines;
- the md5s;
- the index diff line;
- `git status --short` (summarize the artifact deletions by count);
- deviations and open questions.

Stop and report.
