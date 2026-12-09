# Review 02a: The teacher's remark on slide 11 (acetic acid apart from HCO₃⁻), and review 02's F1

Step: 02a · Report: `reports/02a-fixes-6-1.md` (the in-session agent, high effort; one run with 02b) · Verdict: **accepted**.

All four items of brief 02a are met:
- **Slide 11.** Acetic acid now stands **61.6 px** from HCO₃⁻ at `start` and at `break` (19.3 px before). The two reactants read as two molecules. Slide 11's layout is unchanged.
- **The motion and overlap rules** hold on the changed paths.
- **The assertion.** The new "two molecules, not one block" assertion passes on the deck and fails on the step 02 deck.
- **README.** The three lines of review 02 F1 now name the `unit6` form.
- **Handoff.** It carries the move and vinegar's new 2.4 s.
- **Suite.** Both themes, 23 of 23.

## Verified by the orchestrator (not from the report)
1. **The diff against `d630d84`** (brief 02b's commit; the orchestrator's snapshot `fa17b03` holds part of the files, made at the session hook's request while the agent ran). Seven files changed:
   - `sims.html`: one `SCN.vinegar.moves` entry `r0:[-35,30,0]`, the 02b lines and their comments;
   - `facts.js` (`APART`, `apartOf`, `entryCheck`) and `chem.js`;
   - `scratch-check.js` (the bench row);
   - the README's three lines, word for word as briefed;
   - the handoff (two places);
   - the deck.

   No shared part, audit, `build.py`, `suite.py`, registry or blueprint changed.
2. **The deck changed only in the scene code.** The deck's added and removed lines equal those of `sims.html`, so no slide text, note or caption changed. That confirms the agent's empty text diff by another route.
3. **Rebuild.** `build.py U L --out` for all eight decks:
   - 6.1 gives `be282a45170bddce53d8933fc9af9d36`, the working-tree deck;
   - 4.1 to 5.5 give their committed md5s.
4. **The gap, measured by the orchestrator's own script** (the deck's reported atom positions, its projection and sphere sizes; not the agent's code), on slide 11 frames 0 to 5:
   - `start` and `break`: **61.6 px** (`0.5` H to `1.2` O), against 19.3 px on the step 02 deck;
   - `move` and `form`: unchanged (acetate to HCO₃⁻'s side 101.4 px; the form's smallest particle gap 85.7 px);
   - the smallest particle gap at `start` is 42.6 px (was 19.4), and at `break` 16.4 px (the H⁺ in transit, unchanged);
   - the horizontal extent at `start` is −481 to 666 px, inside the four-key box's −485 at `move` and `form`. The box did not widen.
5. **Chem, run by the orchestrator** (`suite.py 6 1 --only chem`):
   - the deck: **PASS 312**;
   - the step 02 deck (`git show 05856b7`, md5 `ee49970f…`, `--deck`): **FAIL (14) of 312**. The failures are the new row ("at vinegar/start 19.3 px"), the slide 11 scene rows (the scene table now lists the move) and 02b's two entry rows.
6. **Pictures opened:**
   - the before and after crop of slide 11 frame 1 (the acid keeps its shape, 35 px left and about 28 px up; the gap is plain to see);
   - the dark frame of slide 11 frame 0 (the whole scene inside the panel with room on every side).
7. **The suite record** (`artifacts/02a/logs/suite-run.txt`): 23 of 23 in 1476.6 s, with the agent's separate dark fonts run. Its key numbers:
   - walk and back: 188 states per theme;
   - zoom: 775 states per theme, min fill 62%;
   - layout: 0 intersections in both themes;
   - chem 312, xcheck 84 of 84;
   - timing unchanged.
8. **Artifacts.** 7.2 MB for 02a and 02b together, every file 800 KB or less, no PNG.

## Deviations (report 02a)
1. **The 30 pm rise:** accepted. The brief allowed a vertical part that lowers the leftward move or keeps the layout. This one does both: 35 pm left instead of 50, and the four-key box unchanged to 0.1 px.
2. **Two numbers for the old gap** (19.4 by the scene's `gapsAt`, 19.3 recomputed): accepted, both named.
3. **Canvas labels compared as a set** in the text diff: accepted. One "C" changes its drawing order with depth. The deck diff in item 2 above shows no text changed.
4. **The deck md5 covers 02a and 02b:** as ordered.
5. **Extra artifacts** (layout comparison, crop, bench negative test): accepted.

## Open questions, decided
1. **The reactants sit left of centre at `start`.** The start key is 33 px wider on the left, inside the unchanged four-key box. No change: the scene keeps one box for all four keys, so nothing shifts between presses. Listed in `FINAL.md` under "seen in review".
2. **`briefs/02b/` untracked during the run:** the orchestrator's, committed in `d630d84`.

## Findings
None.
