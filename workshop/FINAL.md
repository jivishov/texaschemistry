# FINAL: Unit 9, Lesson 9.2 deck (Naming acids and bases)

## The workshop
- **Branch:** `claude/workshop-unit9-9-2`, made from main `233f5eac` (which held `unit9/blueprint.html` and deck 9.1). It merged main
  three times: `c8ce4fc7` at `8914db1b` (decks 3.3 and 1.2, the 3.2 and 8.1 fixes), `f919d9a9` at `5872ba02` (deck 10.1) and
  `1afa0de9` at `403a2fd4` (deck 2.4), each time keeping every registry entry once, every log line of both sides and this branch's
  ASSIGNMENT.md and status.md, and each time `build.py --all` gave every deck on main byte-identical.
- **How it ran:** per `workshop/ORCHESTRATOR.md`, in-session and in lean mode.
  - The orchestrator wrote the lesson sheet (`lessons/9-2.md`), the plan with its own fidelity review and revision 2, briefs 01, 01a and
    02, reviews 00, 01, 01a and 02, the gate message, the three merges of main, the Slides links and this file.
  - One implementer agent built the bench and the deck (step 01), fix round 01a and the final step 02. The 5-hour usage limit stopped it
    four times (and this session once, in the middle of a merge); each time the work on disk was committed unchanged as a checkpoint and
    the same agent resumed.
- **The teacher's word:** the session that started this workshop, `session_01Wzg9agktSKSA8fCFQ3Thgd`, relayed the start message (with its
  notes and the screen rule), the resumes after each usage limit, the note on crop probes and thin lines after deck 10.1, and the reply to
  the gate (2027-01-02 05:43 UTC).
- **The rejected deck:** none; `unit9/slides-9-2.html` did not exist on main.
- **Process slips,** none with any effect:
  - The implementer, before a context reset in step 01, ran `python3 - < /dev/null`, one empty heredoc and one here-string for a commit
    message (against the shell rule); none ran anything. From then on every message went through a file and `git commit -F`. The
    orchestrator once ran an empty heredoc early in the workshop; it ran nothing.
  - The 01a WIP commit message says "bench 540/540"; the true count is 539 (report 01a says so).
  - The plan put slide 18's rule card before its check, so the card gave the answer away; review 01 caught it and 01a swapped them.

**Status:** ready to merge; the merge commit is recorded here after the merge.

The teacher's reply to the gate (relayed; the teacher told that session "Go with your recommendations"):

> "Accept. No changes to the deck (md5 e152c9434d4b2a4bbfcbed21643897fe). Judgment calls 1 to 11 stand, including the recolored charge
> tiles, the chlorine family in the notes only, and 9.2's lighter dark-theme carbon and nitrogen." Open item 1 changes nothing (an open
> question); open item 2: deck 9.1 stays, 9.2's shades are the Unit 9 shades for 9.3 to 9.5, 9.1's darker shades a possible later fix;
> open item 3: note only; the Unit 9 blueprint stays without deck lines; the Slides links on and "9.2" in unit.json; merge into main
> after the final step without another gate, if the final suite passes and the orchestrator's review accepts the step.

Both conditions hold: the final suite passes 23 of 23 and review 02 accepts the step.

## Changed after the gate
- **The deck: nothing.** It is e152c943, the md5 the teacher accepted; the final suite found no laptop or projector fault to fix.
- **Files around it:** the Slides links switched on in `unit9/index.html` (the unit page tile) and `unit9/lesson-9-2.html` (the top bar),
  and `"9.2": "slides-9-2.html"` added to the slides map of `mockups/ui2/units/9/unit.json` (`a7cfe4e3`, the reply's item 5, the same
  edits as 9.1's). `docs/handoff-9-2.md` took its final form (the Unit 9 shades, "Final suites", the reply on the kit's-owner notes).

## What is on the branch

### The deck, `unit9/slides-9-2.html`
- md5 **e152c9434d4b2a4bbfcbed21643897fe**, 330,270 bytes, built only by `python3 tools/slides-kit/build.py 9 2` (markers `01-head-92`,
  `02-runtime`, `02b-shared`, `sims-92`, `slides-92`, CSS `css-92`).
- 26 slides, 175 frames, two periods: slides 1 to 13 (45.25 min) and 14 to 26 (46.5 min).
- 11 checks, the page's reading items cut to three options (slides 6 to 12 and 15 to 18; answers B A C B A C B A C B A); Predict now on
  slide 4 (C, A, B), revisited on slide 24; 9 rule cards; 5 word cards with Spanish; the Unit 9 legend with 9.2's two entries (six).
- Five animations, 44 stages: `swap` (word tiles: the hook's spelling rule, chloride, nitrate, the roots), `shelf` (the two bottles),
  `jar` (HCl gas and solution, the old ammonia bottle, with CPK close-ups), `oxy` (3D nitrate, nitrite, sulfate, sulfite; acetic acid
  passing its H⁺ to water), `tiles` (Unit 4's charge tiles for sulfuric and phosphoric acid and the hydroxides).
- What 9.2 adds to the Unit 9 color code: H⁺ tiles `--e`, OH⁻ tiles `--an`, metal ions and acid anions `--metal`, the rule's added word
  piece with an `--accent` edge, "acid" `--cat` and "hydroxide" `--an`; dark-theme carbon `#717a85` and nitrogen `#4a7bdd`.

### The lesson parts, `tools/slides-kit/parts/lessons/9-2/`
`gen_slides.py` (writes `slides.html` and `budget.json`), `css.css`, `sims.html`, `facts.js` (every name, formula and quoted line re-read
from the lesson page), `chem.js` (141 assertions, light and dark), `zoomchecks.js`, `gen_scratch.py` with `scratch.html` and
`scratch-check.js` (the bench, 539 assertions), `registry_entry.py`. Copied from 4.2 (word and charge tiles), 9.1 (spheres, captions,
layouts) and 10.1 (fixed zoom clips); nothing imported; no shared part changed.

### Other files
- `tools/slides-kit/registry.json`: one 9.2 entry (38 entries, each once), form `unit9` with `audits/xcheck-unit9.js`, unchanged.
- `tools/slides-kit/README.md`: the 9.2 lines (intro, files table, build and dry-run examples, markers).
- `tools/slides-kit/docs/handoff-9-2.md`: the handoff (animations and stages, the color code additions and the Unit 9 shades, the stroke
  table, the bench, For 9.3 to 9.5, For the kit's owner, Final suites, the teacher's screen rule).
- `unit9/index.html`, `unit9/lesson-9-2.html`, `mockups/ui2/units/9/unit.json`: the Slides links (above).
- `workshop/`: `lessons/9-2.md`, `plan/9-2.md`, briefs `01-deck-9-2.md`, `01a-fix-9-2.md`, `02-final-9-2.md`, reviews `00-plan-9-2.md`,
  `01-deck-9-2.md`, `01a-fix-9-2.md`, `02-final-9-2.md`, reports `01-deck-9-2.md`, `01a-fix-9-2.md`, `02-final-9-2.md`, ASSIGNMENT.md,
  status.md, log.md lines, this file. `workshop/artifacts/` is removed before the merge (kept in history at `167366e9`).
- Not changed: `unit9/blueprint.html` (no deck lines, the teacher's decision at the 9.1 gate), the lesson pages' text (no plain error
  found), deck 9.1 and its parts, every other lesson's parts, `parts/shared/`, the audits, `suite.py` and the zoom matrix.

## Verification (step 02, before the merge)
- **Final suite:** `suite.py 9 2 --theme both --matrix --strict-gaps --small-screens-warn` passes **23 of 23** (2,391.5 s) on e152c943.
  - Walk 175 of 175 frames at rest in both themes, 0 at the ceiling; back 175 of 175 in both.
  - Zoom 631 states in each theme, minimum fill 62%, 0 bare-text lines out in 2,276 re-flowed states.
  - Matrix: 12 cells per theme (tablet 1024 × 768, laptop 1366 × 768 and 1536 × 864, projector 1920 × 1080, each at ×1, ×1.25, ×1.5),
    219 states each, 0 fails and 0 gap warnings in both themes.
  - Layout: 0 overlaps, 0 clipped, in both themes. chem 141 (dark run alone 141); timing 45.25 and 46.5 min; click 11 checks, 3
    Predict-now questions, 55 assertions; keys 48; print 16 PDF pages; supgap 176 pairs; readability, fonts, render3d, extras pass.
  - xcheck (unit9 form) 121 of 121; 9.1's still 127 of 127.
- **Crop probe** (deck 10.1's, unchanged), both themes on e152c943: 631 zoomed states, 99 clipped, 12 with ink at an edge, every one the
  bench line, the water box's floor edge or a close-up pointer line. The one real cut (slide 7.3) was fixed in 01a.
- **Strokes:** 31 measured in both themes, all 3 : 1 or more (the table in the handoff).
- **Text scan** (the orchestrator's and the implementer's): no one-word last line, no superscript touching a line, in 175 frames.
- **By eye:** every frame in light, the changed slides and the dark sheets, a laptop-cell selection of zoomed states.
- **Small screens:** no finding to list as "small screen, waived by the teacher's rule".
- **Other decks:** all 37 other registered decks rebuild byte-identical to main `1afa0de9`.

## Open items
- **Missions f-5 and f-6** use the chlorine family (per-, hypo-), which the deck keeps off screen: an open question in the lesson notes,
  unchanged (the reply's item 1).
- **Deck 9.1's dark carbon and nitrogen** (`#5b6470`, `#3d6fd6`, the light shades) against 9.2's lighter dark shades: a possible later
  fix, the teacher's to decide (recorded in `docs/handoff-9-2.md`).
- **For the kit's owner** (`docs/handoff-9-2.md`, nothing changed): the zoom audit never splits a table inside a card into rows; the
  readability audit counts "AlOH₃" and "ions" as two syllables; the runtime's line painter leaves round caps on.
- **Zoom parts noted, not changed:** on slide 7.3 the two names under the bench are in neither zoom part (a box holding one would cut the
  neighbouring drawing; they show in the whole picture's zoom and the caption); slide 15.4's "acid molecule" part takes in most of the
  water box (no cut); slide 20's zoomed rail breaks "Self-check" at its hyphen in a re-flowed state (the shared routine, as in 9.1).
- **Decks not yet rebuilt:** 9.3 to 9.5 (their guidance: `docs/handoff-9-1.md`, "For 9.2 to 9.5", and `docs/handoff-9-2.md`, "For 9.3 to
  9.5").

## Merge
Before merging, fetch main and merge it into the branch (every registry entry once; every README, blueprint and log line; every
workshop's files under `workshop/`; every `unit.json` entry). Rebuild every registered deck and confirm each md5. One merge at a time:
send the parent session "9.2 ready to merge" and wait up to 30 minutes for its go-ahead. Merge with `--no-ff`, push, and record the merge
commit at the top of `workshop/status.md` and here. If main moved meanwhile, repeat from the fetch.

MERGE_DONE
