# Brief 01a (resume): finish and verify the fix round, deck 2.4

Orchestrator, 2027-01-01. The teacher paused all workshops on 26 Dec 06:35 UTC and the step 01a implementer was stopped mid-round. The teacher resumed workshop 2.4 on 1 Jan 23:30 UTC. This brief hands the rest of the round to a new implementer agent. Read, in order: `workshop/briefs/01-deck-2-4.md` (its rules hold), `workshop/reviews/01-deck-2-4.md` ("To fix"), `workshop/briefs/01a-fix-2-4.md` (the round itself), and `workshop/reports/01-deck-2-4.md` (the Progress section and the deviations).

## Where the round stands

- Branch `claude/workshop-unit2-2-4`. Main f919d9a9 (decks 1.2, 3.3 and 10.1, the 3.2 change, the 8.1 title fix) is merged in at 362c9c2c. The registry holds 37 entries, each once.
- WIP commit aa669858 holds the stopped round's work, not verified:
  - Fix 1, `sims.html`, slide 17: each drop's unit is its energy label plus 6 px each side, from the top row down past n = 2, with the drops re-spaced (`SL0`, `SL3`, `slot`).
  - Fix 2, `sims.html`, the source row: `EM_SP` second-row spacing `sr` 38 and 34; on two rows each source's unit is pushed straight into `X.U` as a column band (`P0`, `P1`, `Q0`, `Q1`).
  - Fix 3, `gen_slides.py`, slide 18's Sun-step note: the brief's sentence.
  - Checks: `facts.js` `srcPartsGeo` and `dropPartsGeo`, wired into `scratch-check.js` and `chem.js`; `meta()` gained `levelLabels` and `dropLabels`.
- `build.py 2 4` on 362c9c2c gives md5 6fb654a66b892cd72e3755740d83239c, the committed file. `build.py --all` leaves the tree clean, and the 36 other decks are byte-identical to main (`workshop/artifacts/00/md5-main-f919d9a9.txt`).
- Nothing of the verification was run: no bench check, no suite, no sheets, no report section.

## To do

1. Rebuild the bench and run `scratch-check.js`: PASS, with the new rows present (slides 6, 8, 12 and 17).
2. The full suite on the deck, light, `--strict-gaps --small-screens-warn` (as `tools/slides-kit/README.md` says): every audit passes. If a check or audit fails, fix it inside brief 01a's scope and say what you changed.
3. Look at slides 6, 8, 12 and 17 at full size and at every one of their zoom parts from the new zoom run. Each source zoom must show one source and its own label only. Each drop zoom must read as a drop from its own level, with no other level's label beside its start. Also check for text cut at a crop edge and for two lines printed on top of each other in one box. Then read the slide 18 Sun-step note.
4. `build.py --all`: the 36 other decks equal `workshop/artifacts/00/md5-main-f919d9a9.txt` (this replaces `md5-base.txt` for this round). `git status` is clean apart from your changes.
5. Regenerate the light contact and zoom sheets in `workshop/artifacts/01/` (JPEG under 800,000 bytes each).
6. One dark run: `suite.py 2 4 --theme dark --only walk,layout,zoom,contact --strict-gaps --small-screens-warn`. Save `workshop/artifacts/01/contact-dark-1.jpg` to `-3.jpg` (under 800,000 bytes each). Report every colour or contrast fault; fix none without writing it up as an open question first.
7. In `workshop/reports/01-deck-2-4.md`, add a section "Fix round 01a": what changed (the three fixes, the checks), the verification lines with counts, the new deck md5, the dark run, and any fail seen only in a tablet-size zoom cell, listed as "small screen, waived by the teacher's rule". Update the Progress section.
8. Commit with explicit paths: `[implementer] 01a checkpoint: <what>`, ending with the two trailer lines below. Push. Then stop and reply with a short summary: md5, counts, what you saw in the zoom parts, the dark faults, and the open questions.

Commit trailers (the last two lines of every commit message):

    Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
    Claude-Session: https://claude.ai/code/session_01QHCxiiFKqW588px3Hay2V3

## Rules (as brief 01)

- Allowed files only: the 2.4 parts, the registry's 2.4 entry, `unit2/slides-2-4.html`, the report, and `workshop/artifacts/01/`.
- Never open `unit2/old-slides/slides-2-4.html`. Leave `unit2/slides-2-5.html` alone.
- No change to `parts/shared`, to other lessons' parts or to the audits.
- No `rm` with globs or variables (write to new file names). No heredoc in a Bash command (use the file-writing tool). Keep each Bash command short and plain.
- No git commands other than `add`, `commit` and `push`.
- Never use `send_message` or `send_later`.
- No model names in commits or pushed files.
- The account has a 5-hour usage limit that can stop you at any moment. Commit and push a checkpoint after each step that changes a file.
- Screens: laptop and projector at the browser zooms a teacher uses. Tablet-only fails are listed, not fixed. Never make the projected slide worse for a small screen.
