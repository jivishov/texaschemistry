# Brief 03b: slide 15 frame 5, the ring that crosses the "level 2: close in" chip

Step: 03b · Kind: fix · Lesson: 3.3 · Effort: high · Time box: this one item

## Goal
Step 03 found this by eye: report 03, open question 2, and `workshop/artifacts/03/eye-dark/`.

On slide 15 frame 5 (`ions`, stage `na2`), the `--accent` ring around sodium's level 2 electron reaches 3.3 px into the left edge of the "level 2: close in" chip. It is drawn at (182.3, 68.4), with r 29 including the stroke. The chip sits at [208, 18, 363, 118] in canvas px at 1920 × 1080. The text is clear, but the ring cuts the chip's border. This shows on the projected slide at every size and in both themes.

The teacher's rule fixes a finding at laptop or projector size, with the words unchanged, so this one is fixed. The layout audit does not see it, because it tests labels against shapes, not a chip's box.

My sweep of all 175 frames at 1920 × 1080 tested every chip (an rrect that holds a label, at most 420 × 170 px) against every disc of radius 10 or more. It found this one case and no other.

Done means:
- the chip clears the ring by at least 6 px, with nothing else in the stage made worse;
- a bench assertion holds it;
- the final suite passes again in both themes with the matrix;
- the 34 decks are rebuilt, with only 3.3 changed;
- `docs/handoff-3-3.md` carries the new md5;
- a short report is written;
- the work is in one commit.

## Read first
- `workshop/reports/03-final-3-3.md` (open question 2) and `workshop/artifacts/03/eye-dark/gap15b.js`. This is the measurement; reuse it.
- `tools/slides-kit/parts/lessons/3-3/sims.html`, `ions`, around line 800: `cx1=A.cx+Ra+ZN-20` places the chip.
- `tools/slides-kit/docs/handoff-3-3.md`: the geometry section, known limitations, and where step 03 put the md5.
- The sweep script: `/tmp/claude-0/s/776217232346/scratchpad/rev03/chipring.js` (usage in its header; run it with DECK and OUT set).

## Build
1. **Move the chip.** In `ions`, stage `na2` only, move the chip right (or up and right) so that:
   - its box clears the ring's outer edge by at least 6 px;
   - it clears every other mark in the stage by at least as much as before (gap15b's list: the second bar's chip, the "Na+" label, the right-hand atom);
   - it stays inside the canvas and keeps its alignment.

   Change the placement only: no word, size or color, and no other stage. If the clean way to do this changes another stage's chip, stop and report.
2. **Bench assertion.** Add one to `scratch-check.js`: in every `ions` stage, each chip's box clears every disc's edge (rings and electrons) by at least 4 px.
   - It should fail on the current placement and pass on the new one. Show both.
   - If `meta()` does not expose what it needs, record the chip box and the disc in `meta()` for `ions`.
3. **Regenerate and build.**
   - Run `python3 gen_slides.py` and `gen_scratch.py` if the bench needs it. `budget.json` must not change.
   - Then run `python3 build.py 3 3`.
   - Run the bench check, the stage facts and `chem.js` (197).
   - Run the sweep `chipring.js` on the new deck: it must print no case.
4. **Look by eye** at slide 15 frames 4, 5 and 6 at 1920 × 1080 and 1366 × 768, light and dark, unzoomed and with the drawing zoomed. Save JPEG crops at ×3 of the chip and ring, before and after, beside each other, under `workshop/artifacts/03b/`.
5. **Final suite again.**
   - Wait while `pgrep -f suite.py` prints anything. Then run `python3 suite.py 3 3 --theme both --matrix --strict-gaps --small-screens-warn --out /tmp/claude-0/s/776217232346/scratchpad/impl33/kit-out-33g`, in the background (about 40 minutes).
   - Every audit must pass in both themes. A tablet-only finding is listed as "small screen, waived by the teacher's rule".
   - A laptop or projector finding is fixed in 3.3's own parts, words unchanged.
6. **Rebuild and records.**
   - Run `python3 build.py --all`. The 33 other decks must stay byte-identical: 3.2 at `3261d87c…` and 2.3 at `a79b1c77…`. List all 34 in `workshop/artifacts/03b/md5-build-all.txt`.
   - Update `docs/handoff-3-3.md`:
     - md5, bytes and lines, wherever step 03 put them;
     - the geometry section, giving the chip's clearance;
     - known limitations: remove the ring item;
     - a one-line history entry for 03b.
7. **Artifacts** under `workshop/artifacts/03b/`, JPEG only, each 800 KB or less:
   - `suite.json` and the logs' `*.log`;
   - the contact and zoom sheets of both themes;
   - the zoom matrix summary per theme;
   - the before and after crops;
   - the sweep output.

## Constraints
- **Files you may change:**
  - `tools/slides-kit/parts/lessons/3-3/`: `sims.html`, `scratch-check.js`, `gen_scratch.py` and `scratch.html` (only if the bench needs them), and `slides.html` if regeneration rewrites it;
  - `unit3/slides-3-3.html`, built by the kit only;
  - `tools/slides-kit/docs/handoff-3-3.md`;
  - new files under `workshop/artifacts/03b/`, and `workshop/reports/03b-ring-3-3.md`.

  Nothing else: no shared part, no other lesson's part, no audit, registry, blueprint, page, README, plan, `FINAL.md` or `status.md`. Do not run `mockups/ui2/build.sh`.
- **Git:**
  - Make one commit at the end on `claude/workshop-unit3-3-3`, staging your files by name only (never `git add -A` or `.`). The message starts `[implementer] 03b:` and ends with the two trailer lines below.
  - Push with `git push -u origin claude/workshop-unit3-3-3`, retrying up to 4 times on a network error.
  - Never push to main; never merge, rebase, stash, reset or restore.
  - If a commit fails on `index.lock`, wait a few seconds and retry; never delete the lock.

  The trailer lines:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01QHCxij2au9X1JNveKDh4KD
  ```
- Never open any file under `unit3/old-slides/` or `unit2/old-slides/`. Leave `unit3/slides-3-4.html` alone.
- **Shell rules (the teacher's):**
  - no heredoc in a Bash command at all, not even an empty one (use the file-writing tool);
  - never `rm` with globs or variables (write to new file names instead);
  - keep each Bash command short and plain.

  Do not use send_message or send_later.
- Scratch and suite output go under `/tmp/claude-0/s/776217232346/scratchpad/impl33/`.
- No model identifiers in any file or commit message.

## Report
Write `workshop/reports/03b-ring-3-3.md` from `workshop/templates/report.md`:
- the source diff;
- the chip's old and new box, with its clearance to every mark in the stage, before and after;
- the bench assertion, failing before and passing after;
- the sweep result;
- the deck md5 before (`0aa6500f…`) and after, with bytes and lines;
- the suite, audit by audit, per theme, with the matrix cells, fails, warns and any waiver;
- the 34 md5s (the count unchanged);
- what you saw by eye;
- any deviation, and the commit hash.

Then stop.
