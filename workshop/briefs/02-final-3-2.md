# Brief 02: final step for deck 3.2 (blueprint numbers, dark theme, zoom matrix, final suites, handoff, README, Slides links)

Step: 02 · Kind: final · Lesson: 3.2 · Effort: high · Time box: none, but no refactoring and no new features · Implementer: in session

## Before you start
- **Playwright:** `require('playwright')` works from any directory and `chromium.launch()` needs no options. Never run `playwright install`.
- **Usage limit:** the 5-hour usage limit can stop the turn at any moment. Commit and push a checkpoint after each numbered item below that changes files, and after each long suite run. Keep `workshop/artifacts/02/progress.md` current (item, last passing check, next step) so a new agent can resume.
- **Shell rules (nobody can answer a permission prompt in this session):**
  - never `rm` with a glob or a variable; to replace a file, write a new file name, or remove one named file;
  - never put a heredoc inside a Bash command; write every script and multi-line file with the file-writing tool, then run it;
  - keep each Bash command short and plain: one tool or a short pipe, absolute paths, no long `&&` chains.
- **Scratch folder:** `/tmp/claude-0/s/551501428021/scratchpad/impl32/` (outside the repo; the suite refuses a folder inside it). Use new subfolder names (`dark02`, `final02`, ...), never delete old ones.
- **Start:** the branch `claude/workshop-unit3-3-2` at `199af1b` or later; the tree must be clean.

## Goal
Finish deck 3.2 for the merge. The teacher accepted the deck at the gate (md5 `2660c64ddefbbe54c6524b6397f1781d`); the reply, in its essentials:
"Accept. Go ahead with step 02. No changes to the deck (md5 2660c64ddefbbe54c6524b6397f1781d). [...] Judgment calls 1 to 9 stand, including the cover line, the halo on the highlight ring and the gaps kept as gaps. Open items 3, 4 and 5 stay as they are. 1. Step 02 as you listed it: blueprint numbers for 3.2 only, dark theme and the full zoom matrix, final suites with --theme both --matrix --strict-gaps --small-screens-warn (a finding only in a tablet-size cell is listed as "small screen, waived by the teacher's rule"; a finding at laptop or projector size is fixed, words unchanged where possible, and recorded in FINAL.md), handoff-3-2.md, README lines, FINAL.md, "3.2": "slides-3-2.html" in mockups/ui2/units/3/unit.json, Slides links on."

The branch now holds main `1914f85` (decks 9.1 and 11.1; merge `199af1b`). The registry has 32 entries; all 32 decks rebuild byte-identical (`workshop/artifacts/00/md5-merged.txt`). FINAL.md is the orchestrator's; do not write it.

**Done** means:
- items 1 to 7 done, each with its evidence;
- the final suite, both themes with the matrix, passes every audit, xcheck included (111 of 111 with the new blueprint lines). The only exception is a finding that lives only in a tablet-size or phone-size cell, listed and waived (below);
- the deck is unchanged (md5 2660c64d), or, if a laptop or projector finding forced a fix, every change is listed with its reason and the frames it touches;
- the 31 other registered decks stay byte-identical (`workshop/artifacts/00/md5-merged.txt`);
- the report `workshop/reports/02-final-3-2.md` and the artifacts under `workshop/artifacts/02/` are committed and pushed.

## Read first
1. The GATE MESSAGE in `workshop/status.md`, `workshop/reviews/01-deck-3-2.md`, your reports 01 and 01a.
2. `tools/slides-kit/README.md`, "The audit gaps" and the `--matrix`, `--strict-gaps` and `--small-screens-warn` rows.
3. `workshop/briefs/02-final-3-1.md` and `workshop/reports/02-final-3-1.md`, and `workshop/reports/02-final-9-1.md`, as models for a final step under these audits.
4. `tools/slides-kit/docs/handoff-3-1.md`, the model for the 3.2 handoff.

## Build
**1. Blueprint numbers, `unit3/blueprint.html`, section `l32` and the alignment matrix only.** Nine changes, numbers only. They are exactly the lines of your step 01 scratch blueprint (`/tmp/claude-0/s/551501428021/scratchpad/impl32/blueprint-scratch.html`); `diff` the repo's file against it after the edit, and expect no difference.
- The four Slides cells of `l32`: 3.2.1 "5 to 7" → "6 to 8"; 3.2.2 "8 to 11" → "9 to 11"; 3.2.3 "12 to 16" → "14 to 16"; 3.2.4 "17, 18" → "17".
- The deck line: "Deck: 25 slides. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 24, self-rating 25." → "Deck: 25 slides. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24."
- The matrix row "C.5(C) atomic radius": "Deck 3.2, slides 5 to 11, 17, 18" → "Deck 3.2, slides 6 to 11, 17".
- The matrix row "C.5(C) ionization energy": "Deck 3.2, slides 12 to 18; Deck 3.3, slides 9 to 13" → "Deck 3.2, slides 14 to 17; Deck 3.3, slides 9 to 13" (the 3.3 part unchanged).
- Nothing else in the blueprint changes. Save `git diff unit3/blueprint.html` as `artifacts/02/blueprint-diff.txt`.

**2. Slides links and `unit.json`** (mirror commit `fcf1da5`, which did the same for 3.1; read `git show fcf1da5 -- unit3/index.html unit3/lesson-3-1.html mockups/ui2/units/3/unit.json`).
- `mockups/ui2/units/3/unit.json`: `"slides": {"3.1": "slides-3-1.html"}` → `"slides": {"3.1": "slides-3-1.html", "3.2": "slides-3-2.html"}`. The file must still parse.
- `unit3/index.html`: the 3.2 tile's links group (`aria-labelledby="t-3-2"`) gets its Slides link exactly as the 3.1 tile has it, with `slides-3-2.html`.
- `unit3/lesson-3-2.html`: the top bar's `<a class="slides" aria-disabled="true" title="Slides unavailable">` → `<a class="slides" href="slides-3-2.html" title="This lesson's slide deck">`, as on `lesson-3-1.html`.
- Check in a browser that both links open the deck, and that no other line of the three files changed (`git diff --stat`, and the diff itself into `artifacts/02/links-diff.txt`).

**3. Dark theme.**
- Run `python3 tools/slides-kit/suite.py 3 2 --theme dark --strict-gaps --small-screens-warn --out <scratch>/dark02` (matrix off) first. Fix only what fails, and only in `parts/lessons/3-2/`.
- Then check by eye on the dark contact and zoom sheets, at full size where a tile raises a question:
  - the `pom` hook (the pom-pom colors `--pom1` and `--pom2` against the dark panel, the ruler and its numbers, the radius arrow);
  - the `trio`, `bond` and `atom` models (nucleus, inner levels, the outer circle, the electron, the radius chips, the `--accent` ring with its halo, the "Model, not a picture" caption);
  - the two graphs (axes, points, labels, the gap note, the iark labels);
  - the two table ramps (cell ink, the ends 31 and 244 pm, 376 and 2372 kJ/mol, the plain cells, the rings);
  - slide 5's legend and word cards, the check cards and their feedback, the word-bank chips, the timers, the self-rating rows, the cover (the new line under the question).
- Record the contrast ratios of the final deck in both themes in `artifacts/02/contrast.txt` (your step 01 `contrast.js` or the same measure). Text needs 4.5:1 at least; shapes need 3:1, or an outline that reaches it.

**4. Final suite:** `python3 tools/slides-kit/suite.py 3 2 --theme both --matrix --strict-gaps --small-screens-warn --out <scratch>/final02`.
- Every audit passes in both themes, xcheck included (111 of 111). Layout overlap is 0 in both themes.
- Give the matrix counts per theme, and the gap counts (walk: at rest, at the ceiling; zoom: bare text out).
- **The teacher's rule for every deck, word for word:** "A teacher's rule for every deck: the decks are used on a laptop and projected on a wall. Design and judge for laptop and projector screens at the browser zooms a teacher uses. Phone-size screens do not matter, and tablet sizes matter little. Run the suites unchanged (do not edit the shared audits or the zoom matrix); if a fail occurs only in a phone-size or tablet-size cell, do not fix it: list it in the report and the gate message as "small screen, waived by the teacher's rule" and go on. Fails at laptop or projector sizes are fixed as before. Do not make the projected slide worse (smaller type, cramped pictures) to satisfy a small screen."
  - List each waived finding in the report under "Small screen, waived by the teacher's rule", with the audit, the cell and the slide.
  - A finding at laptop or projector size is fixed, in `parts/lessons/3-2/` only, with the words unchanged where possible.
- **Run time.** Start long runs with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run in parts with `--only`, each under 600000 ms. Never report a cut-off run's partial log as a pass.

**5. If any fix changed the deck:** rebuild with `build.py 3 2`; rerun `chem.js` in both themes, the bench (`scratch-check.js`), and the final suite's failing audit in both themes; give the text diff of every changed frame against 2660c64d and full-size before/after JPEGs. If nothing changed, say so and give the md5.

**6. Rebuild check.** Run `python3 tools/slides-kit/build.py --all`, then `md5sum -c workshop/artifacts/00/md5-merged.txt` (32 lines; all OK unless item 5 changed 3.2, which then is the only line that differs). Save the output as `artifacts/02/build-all.txt`. The tree must have no change from the rebuild.

**7. Docs.**
- **`tools/slides-kit/docs/handoff-3-2.md`** (new), modeled on `handoff-3-1.md`: the state line (final md5, size, slides, frames, periods), the final suite line in both themes and the matrix counts; the timers; the six animations and their 42 stages; 3.2's color additions (`--rad`, `--ien`, `--pom1`, `--pom2`, both themes, the ramp ends and inks, the ring halo) with the contrast table from item 3; the atom model's geometry (nucleus size, levels, outer circle to scale, the caption); the to-scale rules (pm per px per stage) and the bench geometry assertions; the gaps-not-zeros rule; the cover's line under the driving question and why (plan call 34); the layout lessons of step 01 and 01a (the cover's 10 px margin, slide 17's zoomed row, the radius chip beside the model, the leader sliver at crop edges); "For 3.3 and 3.4": what the next Unit 3 decks reuse (the atom model, the ramps, the Unit 3 color code with 3.2's additions; 3.3 reuses ionization energy, so keep `--ien`).
- **`tools/slides-kit/README.md`**: 3.2's lines wherever 3.1 has its own (read every 3.1 hit of `grep -n "3-1\|3\.1" tools/slides-kit/README.md`):
  - the deck sentence (line 12's pattern: "The Unit 3 deck `unit3/slides-3-2.html` (Lesson 3.2) is built and audited the same way; `docs/handoff-3-2.md` is its handoff.", or join 3.1's sentence);
  - the `gen_scratch.py` row (add 3.2);
  - the handoff row for `docs/handoff-3-2.md`;
  - the build line `python3 build.py 3 2   # 3.2 -> unit3/slides-3-2.html`;
  - the parts line for Lesson 3.2 (its markers as `build.py` uses them; read the 3.2 registry entry and `slides.html`);
  - the xcheck dry-run block for 3.2 (section `l32`, next `l33`, form `unit5`, `teks_rows` and `objectives` as the 3.2 registry entry has them);
  - the bench paragraph, if 3.1 has one (3.2's bench: scratch slides, 42 stages, `scratch-check.js` count).
  Every other workshop's README line stays exactly as it is; add, never rewrite. Save `git diff tools/slides-kit/README.md` as `artifacts/02/readme-diff.txt`.

## Artifacts (`workshop/artifacts/02/`)
- the dark contact and zoom sheets, and the final light contact and zoom sheets, all as JPEG under 800 KB each (split as needed);
- the matrix summary per theme; the final suite log; `contrast.txt`; `build-all.txt`;
- `blueprint-diff.txt`, `links-diff.txt`, `readme-diff.txt`;
- full-size JPEGs of any frame a fix touched, before and after;
- `progress.md`.
No PNGs, no per-press folders.

## Report
`workshop/reports/02-final-3-2.md` from `workshop/templates/report.md`: the final md5 and size; the final suite line per theme; the matrix counts; the gap counts; "Small screen, waived by the teacher's rule" (or "none"); each fix with its file, line, reason and frames (or "none"); the contrast summary; the blueprint, links and README diffs (summarized, with the artifact paths); the rebuild check; `git status --short`; anything you saw and did not fix.

## Constraints
- **Files allowed to change:** `tools/slides-kit/parts/lessons/3-2/**`; `unit3/slides-3-2.html`, by `build.py` only; `unit3/blueprint.html` (item 1's nine lines only); `unit3/index.html` and `unit3/lesson-3-2.html` (item 2's links only); `mockups/ui2/units/3/unit.json` (item 2's map only); `tools/slides-kit/README.md` (item 7's added lines only); `tools/slides-kit/docs/handoff-3-2.md` (new); `workshop/reports/02-final-3-2.md`; `workshop/artifacts/02/**`.
- **Not allowed:** `parts/shared`, any audit, `build.py`, `suite.py`, the zoom matrix, `registry.json` (unless a fix requires it: say so and stop); another lesson's parts; other unit pages, other lesson pages; `workshop/status.md`, `log.md`, `FINAL.md`, `briefs/`, `reviews/`, `plan/`, `lessons/` (the orchestrator handles those).
- **Never open** `unit3/old-slides/slides-3-2.html` (the rejected deck), any other `old-slides` deck, `unit3/slides-3-3.html` or `unit3/slides-3-4.html`.
- **Git:** commit and push checkpoints by path to `claude/workshop-unit3-3-2` only ("[implementer] 02 WIP: ..."; final "[implementer] 02: final step for deck 3.2, final suite N of N"), each pushed with `git push -u origin claude/workshop-unit3-3-2` (retry network errors up to four times with backoff). Never `main`, no force push, no merge, no rebase; do not fetch or merge `main`. End every commit message with the two lines:
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01QHCxiiKaaKR8Pch5HnAVS3`.
- Do not use send_message or send_later. Report with your final answer.

Then stop and report.
