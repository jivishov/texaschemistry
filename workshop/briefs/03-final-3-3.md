# Brief 03: the final step for deck 3.3

Step: 03 · Kind: final · Lesson: 3.3 · Effort: high · Starts after step 03a is committed (brief 03a, deck 3.2)

## Goal
The teacher accepted the gate. Their reply is in `workshop/status.md`, under "The teacher's reply to the gate". This step finishes the workshop's files for the merge.

When it is done:
- slide 6's leader lines are dashed;
- the blueprint carries 3.3's numbers;
- the 3.3 Slides links are on;
- the kit README and `docs/handoff-3-3.md` are written;
- the final suite passes in both themes with the full zoom matrix.

The orchestrator writes `FINAL.md` and does the merge. You do not.

Main was merged into the branch at `12ceb4f` (deck 2.3 landed): the registry has 34 decks. Step 03a changes deck 3.2 before you start. Take its new md5 from its report (`workshop/reports/03a-fix32-3-3.md`) and its commit.

## Items, in order (commit a WIP checkpoint after each of items 1 to 4)
1. **Slide 6 and slide 18: dashed lines in `share`** (`parts/lessons/3-3/sims.html`).
   - The runtime's `g.line(x0,y0,x1,y1,col,lw,dash)` resets the dash to solid unless it is given one. So the halfway guide (line 446) and the "shared pair" leader (line 452) draw solid, although `dashOn(g,[8,7])` comes before them.
   - Pass `[8,7]` to each `g.line` as its 7th argument, as slide 9's leaders do. Nothing else in `share` changes.
   - Add a bench assertion that these two lines are dashed. If `meta()` does not expose that, record the dash in `meta()` for these two lines.
   - Regenerate the deck, run the bench check and the stage facts, and look at slide 6 frames 1 to 5 and slide 18 frames 0 to 2 at 1920 × 1080 by eye, unzoomed and zoomed.
2. **Blueprint numbers** (`unit3/blueprint.html`, section `l33`, numbers only).
   - Apply plan section 5's lines with your step 02 patch script (`workshop/artifacts/02/deck/xcheck/patch-blueprint.py`), this time to the repo file:
     - the deck line: "Deck: 25 slides. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24.";
     - the four Slides cells: 6 to 9, 10 and 11, 14 and 15, 16 and 17, written as the blueprint writes them;
     - the three C.5(C) matrix cells. In the ionization energy row only the 3.3 part changes: "Deck 3.2, slides 14 to 17; Deck 3.3, slides 11, 14, 15". The electronegativity row becomes "Deck 3.3, slides 6 to 9", and the reactivity row "Deck 3.3, slides 10, 11, 14 to 17".
   - Also, in section `l33`'s Safety note, "at slide 2" becomes "at slide 3", and nothing else on that line.
   - Save `git diff unit3/blueprint.html` to `workshop/artifacts/03/blueprint-diff.txt`. Every changed line must change only numbers.
   - Then:
     - xcheck on the repo blueprint: 3.3 must pass 105 of 105, and 3.2 102 of 102;
     - the `l31` and `l32` dry runs must read as before;
     - the `l34` dry run must still find every item.
3. **The 3.3 Slides links.**
   - Add `"3.3": "slides-3-3.html"` to the `"slides"` map in `mockups/ui2/units/3/unit.json`.
   - Regenerate the Unit 3 pages with `bash mockups/ui2/build.sh 3`, as the 2.3 workshop did for Unit 2 (`git show 1d849a5` and its `workshop/artifacts/02/build-sh-2.txt` on main's history). Save the build output to `workshop/artifacts/03/build-sh-3.txt`.
   - The only page changes allowed:
     - the 3.3 tile's Slides link in `unit3/index.html` (from the muted "Slides unavailable" label to `href="slides-3-3.html"`);
     - the top-bar Slides button in `unit3/lesson-3-3.html`.

     If the build changes any other file, the front page included, stop and report. Do not keep other changes.
   - Save the diff to `workshop/artifacts/03/links-diff.txt`. With Playwright, take screenshots of the unit page's 3.3 tile and of the lesson page's top bar, and check that both links open the deck. Save the JPEGs under `workshop/artifacts/03/links/`.
4. **Kit README and handoff.**
   - `tools/slides-kit/README.md`, additions only, as 3.2's lines were added:
     - 3.3 in the deck list (line 14's sentence pattern);
     - the docs table (a `docs/handoff-3-3.md` row);
     - the build list (`python3 build.py 3 3`);
     - the markers list (`01-head-33`, `02-runtime`, `02b-shared`, `sims-33`, `slides-33`, CSS `css-33`);
     - the `gen_scratch.py` row ("and 3.3");
     - the xcheck dry-run list (the `l33` lines, with its three C.5(C) rows read together);
     - the bench paragraph, if 3.2 has one.

     Do not touch other workshops' lines.
   - `tools/slides-kit/docs/handoff-3-3.md`, new, in the shape of `handoff-3-2.md`:
     - the deck facts, md5 and sizes;
     - the periods and timers;
     - the eight animations and their 41 stages;
     - `--eng` and the tints with contrast in both themes (from your step 02 contrast table, re-measured in the dark suite);
     - the atom, ions, water and halo geometry, and the to-scale rules;
     - the data rules: no reactivity number, gaps not zeros, second ionization energy only for Na and Mg;
     - the layout lessons of steps 02 and 02a;
     - the bench;
     - known limitations;
     - what 3.4 can reuse;
     - the blueprint form.

     Also add a section headed **"For the kit's owner: the zoom audit cannot see a blank zoom"**. It must give:
     - the fault: the audit measures the zoomed rect, not painted pixels, so slide 17 frame 6's nine zoomed units, a canvas in a `.pwide` container with its own stacking context under the zoom backdrop, passed at fill 0.96 to 0.97 while the screen was blank;
     - how it was found: by eye, on the by-hand sheets;
     - the CSS used in `css-33`: `.slide.zooming .pwide{z-index:auto}`;
     - the risk for other decks: an animation inside a positioned container with a z-index;
     - a suggested check: painted pixels inside the zoomed rect.

     Change no audit.
5. **Final suite, after 03a's commit.**
   - Wait while `pgrep -f suite.py` prints anything. Then run `python3 suite.py 3 3 --theme both --matrix --strict-gaps --small-screens-warn --out /tmp/claude-0/s/776217232346/scratchpad/impl33/kit-out-33f` (about 45 minutes, in the background).
   - Every audit must pass in both themes, xcheck included, now that the blueprint carries the new numbers.
   - A finding only in a tablet-size cell (1024 × 768) is not fixed: list it as "small screen, waived by the teacher's rule".
   - A finding at laptop or projector size (1366 × 768, 1536 × 864, 1920 × 1080 at ×1, ×1.25, ×1.5) is fixed in 3.3's own parts, with the words unchanged where possible. Re-run until it passes, and list each fix with before and after.
   - Dark theme by eye: look at the dark contact sheets and zoom sheet in bands at full resolution, for contrast, unreadable chips, a tint that loses its edge, and stacked lines. Report what you saw.
6. **Rebuild check.** Run `python3 build.py --all`. Every registered deck must be byte-identical to the tree except 3.3, if item 1 or 5 changed it. List the 34 md5s in `workshop/artifacts/03/md5-build-all.txt`. 3.2 must equal step 03a's new md5, and 2.3 must be a79b1c777fd90221c2c0d9db35c74053.
7. **Artifacts** under `workshop/artifacts/03/`, JPEG only, each 800 KB or less (downscale to 1600 px wide if needed):
   - `suite.json` and the logs' `*.log`;
   - the contact and zoom sheets of both themes;
   - the zoom JSON's matrix summary (cells, states, fails and warns per theme);
   - the blueprint, links and README diffs.

## Constraints
- **Files you may change:**
  - in `tools/slides-kit/parts/lessons/3-3/`: `sims.html`, `css.css`, `gen_slides.py`, `slides.html`, `facts.js`, `scratch-check.js`, `zoomchecks.js`, `chem.js`, `gen_scratch.py` and `scratch.html` (the last two only as item 1 or a laptop or projector fix needs them);
  - `unit3/slides-3-3.html`, built by the kit only;
  - `unit3/blueprint.html`, numbers only, section `l33` only;
  - `mockups/ui2/units/3/unit.json` (the one entry), `unit3/index.html` and `unit3/lesson-3-3.html` (through `build.sh 3` only, the two links only);
  - `tools/slides-kit/README.md`, additions only;
  - `tools/slides-kit/docs/handoff-3-3.md`, new;
  - new files under `workshop/artifacts/03/`, and `workshop/reports/03-final-3-3.md`.

  Nothing else: no shared part, no other lesson's part, no audit, `build.py`, `suite.py`, registry (unless a zoom check's name must change, then stop and report), plan, lesson sheet, `FINAL.md` or `status.md`.
- **Git:**
  - Make WIP commits after items 1 to 4 and a final commit after item 7, on `claude/workshop-unit3-3-3`.
  - Stage your files by name only (never `git add -A` or `.`). Messages start `[implementer] 03:` and end with the two trailer lines below.
  - Push after each with `git push -u origin claude/workshop-unit3-3-3`, retrying up to 4 times on a network error.
  - Never push to main; never merge, rebase, stash or reset.

  The trailer lines:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01QHCxij2au9X1JNveKDh4KD
  ```
- Never open any file under `unit3/old-slides/` or `unit2/old-slides/`. Leave `unit3/slides-3-4.html` alone.
- **Shell rules (the teacher's, restated in the gate reply):**
  - no heredoc in a Bash command at all, not even an empty one (use the file-writing tool);
  - never `rm` with globs or variables (write to new file names instead);
  - keep each Bash command short and plain.

  Do not use send_message or send_later.
- Scratch and suite output go under `/tmp/claude-0/s/776217232346/scratchpad/impl33/`.
- No model identifiers in any file or commit message.

## Report
Write `workshop/reports/03-final-3-3.md` from `workshop/templates/report.md`:
- each item as done, with its diff summary;
- the deck md5 before and after, with the reason for any change;
- the final suite, audit by audit in both themes, with the matrix cells, states, fails and warns per theme, and any small-screen waiver;
- each laptop or projector fix, with before and after;
- xcheck on the repo blueprint (3.3 and 3.2) and the dry runs;
- the links check;
- the 34 md5s;
- what you saw in the dark sheets;
- every deviation, and the commit hashes.

Then stop.
