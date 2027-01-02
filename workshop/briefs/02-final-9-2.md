# Brief 02: final step for deck 9.2 (dark theme and the full zoom matrix, final suite, handoff, README)

Step: 02 · Kind: final · Lesson: 9.2 · Effort: high · Time box: none, but no refactoring and no new features

## Goal
The teacher accepted deck 9.2 at the gate (relayed by the session that started this workshop; `workshop/status.md`, "The teacher's
reply"): "Accept. No changes to the deck (md5 e152c9434d4b2a4bbfcbed21643897fe). Judgment calls 1 to 11 stand." Then: "Final step: dark
theme and the full zoom matrix, final suite with --theme both --matrix --strict-gaps --small-screens-warn. A finding only in a
phone-size or tablet-size cell is listed as "small screen, waived by the teacher's rule". A finding at laptop or projector size is
fixed, words unchanged where possible, and recorded in FINAL.md. Then README, handoff-9-2.md, FINAL.md." On the open items: record 9.2's
dark-theme carbon and nitrogen as the Unit 9 shades for 9.3 to 9.5 and note 9.1's darker shades as a possible later fix, for the teacher
to decide (9.1 is not touched); the three audit faults stay a note in the handoff under a heading for the kit's owner; Unit 9's blueprint
stays without deck lines.

Main 1afa0de (deck 2.4) is merged into the branch (403a2fd); the Slides links for 9.2 are on (a7cfe4e, the orchestrator's). Reference
md5s for the other 37 decks: `workshop/artifacts/00/md5-main-1afa0de.txt`.

**Done** means: the final suite passes every audit in both themes with the matrix on (any phone-size or tablet-size finding listed,
not fixed; any laptop or projector finding fixed in `parts/lessons/9-2/` only); the 37 other decks byte-identical; the handoff in its
final form; README lines true; report and artifacts in place; one final commit pushed.

## Read first
1. `workshop/reviews/01-deck-9-2.md`, `workshop/reviews/01a-fix-9-2.md`, and the GATE MESSAGE and the teacher's reply in
   `workshop/status.md`.
2. `tools/slides-kit/docs/handoff-9-1.md` (the final form of a Unit 9 handoff: its headings and its "Final suites" record) and
   `docs/handoff-10-1.md` ("Final suites", "Screens: the teacher's rule").
3. `tools/slides-kit/README.md`, the suite flags and the 9.1 and 9.2 lines.

## Build
1. **Final suite**, from the repo root: `python3 tools/slides-kit/suite.py 9 2 --theme both --matrix --strict-gaps --small-screens-warn
   --out <scratch>/kit-final`. Save its summary as `workshop/artifacts/02/suite-final.txt`. For each failing line: name the cell (size
   and zoom) and the frame; a fail only in a phone-size or tablet-size cell is listed as "small screen, waived by the teacher's rule"
   and not fixed; a fail at a laptop or projector size is fixed in `parts/lessons/9-2/` with words unchanged where possible, the deck
   rebuilt with `build.py 9 2`, and the suite run again until it passes. Never make the projected slide worse (smaller type, cramped
   pictures) to satisfy a small screen.
2. **If the deck changed:** rerun the bench (`scratch-check.js` and the bench suite, light and dark), your text scan, and deck 10.1's crop
   probe in both themes (as in 01a, unchanged), and record each change for FINAL.md (slide.frame, what, before and after). If the deck did
   not change, say so; the crop probe and text scan of 01a stand.
3. **By eye:** the dark contact sheets and the matrix zoom sheets the suite writes (the laptop and projector cells at full size where a
   tile raises a question): clipped formulas, superscripts touching lines, one-word last lines, floating badges, particles over borders,
   captions that do not match the picture at rest, footer wraps.
4. **`docs/handoff-9-2.md`, final form:**
   - Under the color code: "9.2's dark-theme carbon `#717a85` and nitrogen `#4a7bdd` (light `#5b6470`, `#3d6fd6`) are the Unit 9 shades
     for 9.3 to 9.5." and a note that deck 9.1 uses `#5b6470` and `#3d6fd6` in both themes, a possible later fix, the teacher's to
     decide (9.1 stays as it is).
   - Keep "For the kit's owner" with its three faults (no audit or test file changes).
   - A "Final suites" section: the command, the md5 it ran on, each audit's line per theme, the matrix cells, the small-screen list
     (or "none").
   - Every number in the handoff true for the final deck (md5, sizes, counts, the stroke table, the bench count 539 or its new value).
5. **README:** the 9.2 lines true for the final deck (built, markers, handoff pointer, the build and dry-run examples); add nothing else.

## Verify
- The 37 other decks rebuilt with `--out` into scratch: md5s equal to `workshop/artifacts/00/md5-main-1afa0de.txt`.
- `git status --short` shows only allowed files.
- Artifacts under `workshop/artifacts/02/` (JPEG at most 800 KB each): `suite-final.txt`, dark contact sheets, the matrix zoom sheets
  (a selection is enough if the full set is too large; name what is left out), the small-screen list if any, the md5 list.

## Constraints
- Files you may change: `tools/slides-kit/parts/lessons/9-2/*`, `unit9/slides-9-2.html` (built by the kit), `tools/slides-kit/docs/
  handoff-9-2.md`, `tools/slides-kit/README.md` (9.2 lines only), `workshop/reports/02-final-9-2.md`, `workshop/artifacts/02/`. Nothing
  else: not `parts/shared/`, not any other lesson's parts (run 10.1's crop probe as it is), not any audit or test file, not `suite.py`,
  not the zoom matrix, not the blueprint, not the lesson or unit pages, not `unit.json`, not the registry unless a 9.2 key it names moved.
- Shell: never `rm` with globs or variables; never a heredoc or here-string in a Bash command (write files and commit messages with the
  file-writing tool, commit with `git commit -F`); short plain commands.
- Git: checkpoints allowed (`[implementer] 02 WIP: <what>`), final commit `[implementer] 02: final step for deck 9.2, final suite
  <N> of <N>`, stage by path, push to `claude/workshop-unit9-9-2` only; no merge, no rebase other than `git pull --rebase` on a rejected
  push, no force push, never `main`. Every commit message ends with:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01Wzg9adSdmFmE4wtJ9Rv1vu
  ```
- Scratch in `/tmp/claude-0/s/046489446170/scratchpad/impl01/` with `progress.md` kept current (a usage limit may stop you; the
  orchestrator resumes you).
- Never send messages to other sessions; your report is your final answer.

## Report
`workshop/reports/02-final-9-2.md` in the form of `workshop/templates/report.md`, short: the final suite's lines per theme and its
matrix cells, the small-screen list (or none), every change after the gate (or "none: the deck is e152c943"), the deck md5 and size, the
37 md5s compared, the handoff and README changes, `git status --short`. **Return the report's full text as your final answer.** Stop and
report.
