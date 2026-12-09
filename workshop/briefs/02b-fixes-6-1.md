# Brief 02b: The teacher's remark on slide 18 (the scene runs backward before it starts), and the same on slide 17

Step: 02b · Kind: fix · Lesson: 6.1 · Effort: high · Time box: items 1 to 3 only, about 1.5 hours including the suite, no refactoring · Implementer: the 02a agent, context kept

## Goal
The teacher sent a second remark with a screenshot (`workshop/briefs/02b/1-mgo-order.png`, slide 18 frame 3, light theme):

> "The slide seems to show 2 MgO molecules when loaded and then swiftly turns into 2 Mg and 2O atoms and then on user click rearrange back to MgO molecules. Fix the proper order of visuals."

**Reproduced by the orchestrator** on the committed deck (`ee49970f…`), in Chromium at 1600 × 900 with motion on:
- **Slide 18, Next from frame 2 (`mgo/skeleton`, no scene) to frame 3 (`mgo/start`).** At 0, 80 and 160 ms the canvas shows the form key: two MgO units with their 2+ and 2− badges. By 300 ms the atoms run backward toward the start, and they settle at 2 Mg + O₂ by about 500 ms. See `workshop/briefs/02b/2-repro-s18-f2-to-f3.jpg` (0, 80, 160, 300, 500, 800, 1200 and 2000 ms).
- **Slide 17, Next from frame 5 (`sodium/balanced`, no scene) to frame 6 (`sodium/start`): the same.** At 120 ms the canvas shows Na⁺, OH⁻ and H₂ (the form key); at 2120 ms it shows 2 Na + 2 H₂O. See `workshop/briefs/02b/3-repro-s17-f5-to-f6.jpg`.
- **Correct today:**
  - loading the deck straight at `#18.3`;
  - Back from slide 18 frame 4 to frame 3;
  - arriving at slides 6 and 11, whose scene stage is frame 0;
  - a second visit to slide 11 (form, back to slide 10, then Next).

**The proper order:**
- The frame that starts a scene shows its start key from its first painted frame and holds still.
- Next regroups forward to the form key.
- Back restores the exact state at once.

Done means:
- no frame ever shows a scene's later key before its start key;
- the forward regroups and every motion rule are unchanged;
- the suite passes in both themes;
- report 02b is written.

## Read first
1. The screenshot and the two reproduction strips in `workshop/briefs/02b/`.
2. `workshop/plan/6-1.md` revision 7, section 6 item 46 (this remark), with items 40 and 41 (the regroup rules).
3. Your parts:
   - `sims.html`: the scene stages' `set` and redraw path, the tween and segment code (`sceneAt`, `segAt`), the regroup scheduler of items 40 and 41, the stage map `RA`, and whatever records the scene's current key between stages;
   - `facts.js` (`motionRun`, `motionStats`, `motionCheck`, `pressCheck`) and `chem.js`'s motion rows.
4. The runtime's animation contract in the shared runtime's opening comment: how `set(stage, animate)` is called on Next, on Back and on a slide entry. Read it only; do not change it.

## Build
1. **The teacher's remark: no backward run into a scene.**
   - a. **Find the cause and name it in the report.** Something leaves the scene's current key at the form key before the first visit, and the next `set` then tweens from it. Candidates: the four-key box, the layout pass, the zoom units, `meta()`, a stage set during setup, or a key kept from the last scene stage. Give the cause with the line or function.
   - b. **The fix (lesson parts only).** A scene stage tweens only from the same scene's key that is on screen at that moment, and only forward (start → break → move → form, as the regroup rules define). In every other case it draws its own key at once, with no tween. That covers:
     - coming from a stage without a scene (words, skeleton, balanced), another scene or another animation;
     - a slide entry, Back or a jump.
     - If the cause is in the shared runtime, stop and report instead of changing it.
   - c. **The transition table.** List every Next transition into or within a scene stage in the deck (slides 6, 11, 17 and 18) as `sNNfA → fB: from stage → to stage: tween from key x to key y | cut`. Only forward regroups may tween. Save the table as `artifacts/02b/transitions.txt`.
   - d. **Assertion** (lesson-local, in `chem.js` or `facts.js`, with motion on). For every transition of c. that enters a scene from a stage without it (at least s17f5 → f6 and s18f2 → f3):
     - sample the drawn atom positions (or the scene's reported key and tween state) at 0, 50, 100, 200 and 400 ms after Next;
     - assert that every sample equals the start key within 0.5 px and that no tween runs.

     Run it on the step 02 deck as well (a scratch build of the `git show HEAD:` parts, as in 02a) and show that it fails there for both slides. Save the output as `artifacts/02b/negative/`.
   - e. **Unchanged:**
     - the forward regroups on Next (slides 6, 11, 17 and 18), with their durations, speeds, rests and curved paths;
     - a press during a regroup;
     - reduced motion (every stage its end state);
     - Back's exact restore.

     The existing motion checks (`motionCheck`, `pressCheck`) pass with the same numbers as 02a, or say what moved and why.
2. **Handoff** (`tools/slides-kit/docs/handoff-6-1.md`). Add one sentence to the motion paragraph: a scene's first frame shows its start key at once, and only Next regroups forward (the teacher's remark, fix round 02b). Nothing else.
3. **Rebuild and verify.**
   - Run `python3 tools/slides-kit/build.py 6 1`. Give the md5 and size.
   - The seven other decks keep their md5s (the list in brief 02a item 4).
   - Run `suite.py 6 1 --theme both` (no matrix): every audit passes in both themes, with 0 overlaps.
     - If 02a's suite has not started yet, run one suite after 02a items 1 to 3 and 02b items 1 and 2, and use it for both reports.
     - Otherwise run it again here.
   - Re-run the bench (`scratch-check.js`) and give its count, with no assertion dropped.
   - The text diff of every frame against step 02's deck (DOM, canvas text, notes) is empty except what 02a reports.

## Verify
Put everything under `artifacts/02b/`. JPEG only, each 800 KB or less, no PNG.
- **Timed strips after the fix,** in the form of the reproduction strips (0, 80, 160, 300, 500, 800, 1200 and 2000 ms after Next):
  - s18 f2 → f3 and s17 f5 → f6: every shot shows the start key;
  - s18 f3 → f4 and s17 f6 → f7: the forward regroup.
- `transitions.txt`, and the assertion's output with its negative test.
- **In the report:**
  - the cause;
  - the fix (the functions changed);
  - the assertion counts;
  - bench and chem counts;
  - the md5 and size of `unit6/slides-6-1.html`;
  - the seven reference md5s;
  - the suite's `==` line and each audit's line per theme;
  - `git status --short`. It should show only what 02a lists, plus `workshop/reports/02b-fixes-6-1.md` and `workshop/artifacts/02b/`.

## Constraints
- **Files allowed to change:** as in brief 02a. No shared part, audit, `build.py`, `suite.py` or `registry.json` change. If the cause is shared, stop and report.
- **Git:** make no git state changes. `git show HEAD:<path>` is allowed.
- **Rejected deck:** never read `unit6/old-slides/slides-6-1.html`.
- **Gates and text:** never loosen a gate, skip a failing audit or truncate text.
- **Scope:** no refactoring beyond the fix.
- **Scratch work** goes in `/tmp/claude-0/s/698316117653/scratchpad/impl02a`. Leave no stray processes.

## Report
Write `workshop/reports/02b-fixes-6-1.md` with `templates/report.md`:
- items 1 to 3 with the evidence;
- the verification above;
- deviations;
- open questions.

Stop and report.
