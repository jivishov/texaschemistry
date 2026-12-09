# Brief 01b: The teacher's six remarks on deck 6.1

The teacher's answers (2026-12-08):
- item 1: deck 6.1 only;
- item 3: no reference to Unit 5 anywhere (the class meets Unit 6 before Unit 5);
- item 6: slides 6, 11, 17 and 18;
- go now.

Step: 01b · Kind: fix (teacher review round) · Lesson: 6.1 · Effort: high · Time box: items 1 to 7 only, no refactoring

## Goal
The accepted 6.1 deck of step 01a (`unit6/slides-6-1.html`, md5 `2070798295f305064033e0a58a7f184a`) with the teacher's six remarks done. The screenshots are in `workshop/briefs/01b/`, one per remark, numbered as the items below.

Done means:
- the light-theme suite passes as in report 01a (xcheck's 17 old-blueprint rows excepted, which step 02 writes);
- the bench passes for the changed stages;
- the new assertions pass, and each fails on step 01a's deck (negative test);
- the seven other registered decks rebuild byte-identical;
- report 01b is written.

## Read first
1. The six screenshots in `workshop/briefs/01b/`.
2. `workshop/reviews/01a-fixes-6-1.md`, and your own reports `workshop/reports/01-deck-6-1.md` and `01a-fixes-6-1.md`.
3. `workshop/plan/6-1.md` revision 4 (the note at the top; section 6 items 32 to 38).
4. Your lesson files in `tools/slides-kit/parts/lessons/6-1/`. The shared option styles are in `tools/slides-kit/parts/shared/01-head.html` lines 100 to 122 (`.opt.picked`). Read them there, but override them in the lesson's `css.css`; never edit the shared file.

## Build
1. **The picked option is obvious** (remark 1, `1-picked-option.png`). This covers pick mode only: slide 4's three Predict-now questions (`data-mode="pick"`). Grade mode (`okmk`, `wrong`, `right`) is unchanged. Change `css.css` only:
   - the picked option is filled solid `--accent`, with its border in `--accent` and its text in `--slide`;
   - its letter badge is inverted: `--slide` fill, `--accent` letter;
   - while one option of a question is picked, the question's other options drop to opacity 0.45 or less;
   - no ✓ or ✗ mark on a picked option (Predict now is not graded);
   - the layout does not move when an option is picked;
   - `chem.js` assertion: in each of the three questions, after a click, the computed styles hold, and text on fill and letter on badge are 4.5 : 1 or more in the light and the dark theme. Read the dark tokens with the theme switched; the dark suite is step 02's.
2. **Water molecules are symmetric** (remark 2, `2-water-symmetry.png`). This covers every whole H₂O molecule the deck draws:
   - the slide 8 models;
   - the slide 12 model;
   - the product waters of the slide 6 and slide 11 scenes;
   - the reactant waters of the slide 17 scene;
   - the same stages on the bench.

   Rule: on screen, the two H centres are mirror images about the line through the O centre that bisects H–O–H. That means |O–H₁| − |O–H₂| within 2 px, and the two angles to the bisector within 2°.
   - For models, the bisector is vertical with the O on top, so the picture is the textbook V. With a vertical bisector, the symmetry needs pitch 0 at any yaw other than 0. The still view keeps a three-quarter yaw (RULES, 3D).
   - In scenes, keep each molecule's present bisector direction unless the fit needs another.
   - Make the change only by a rigid turn of the whole particle, the same at every key where the particle is whole.
   - Atoms, bonds, radii and the atom map stay unchanged.
   - The rule holds:
     - at every scene key where the water is whole;
     - in every held model;
     - in the reduced-motion still view;
     - at every sampled angle of a model that moves (below).
   - A water model that turns: a full turn passes edge-on, where the H atoms hide each other. So a water model rocks ±30° or less about its front view, at pitch 0, which keeps the mirror symmetry at every angle.
   - Slide 12's two models move the same way: if water rocks, hydrogen peroxide rocks too.
   - `chem.js` and `scratch-check.js` assert the rule. Report the molecules and states measured.
3. **No reference to Unit 5** (remark 3, `3-unit5-card.png`). The teacher's class meets Unit 6 before Unit 5, so the card does not make sense to them.
   - Remove the card `s08-u5`. The side column opens with the rule card. Merge the frames so no frame is left that changes nothing.
   - Slide 8 keeps its minutes and every other slide keeps its own. The period totals stay 44.5 and 45.0 min.
   - Remove every "Unit 5" from the deck: visible text, canvas text, aria labels and notes. This includes:
     - the slide 5 note "Unit 6 color code, Unit 5's word for word: …", which keeps the rest of its sentence;
     - the slide 8 slide note's "One word, two uses" sentence;
     - frame notes.
   - `chem.js` assertion: the built deck has no "Unit 5" (case ignored) anywhere, notes included.
   - Update every lesson-file reference to the removed card or to slide 8's frame numbers: `chem.js`, `facts.js`, `zoomchecks.js` and the check's answer frame.
   - Change `registry.json` only if an id it names changes.
4. **The bag's arrows stay inside the bag** (remark 4, `4-bag-arrows.png`), on `balanceCups` `bag/buoy` (slide 10 and the bench).
   - Each of the three arrows lies wholly inside the bag's outline, tail to head with its stroke and head, at least 10 px clear of the outline's stroke.
   - They stay vertical and point up. Where the bag's room allows, they do not cross the bubbles' circles; otherwise report it.
   - Orchestrator's judgment call (plan item 36): draw them in `--ink`, not `--accent`. In Unit 6's color code `--accent` means moles, and plan section 3 keeps it to slide 8's mole line.
   - The label "air pushes up (buoyancy)" keeps its place, unless the arrows' move needs it to shift.
   - Assert the geometry (painter-recorded boxes against the ellipse) in `scratch-check.js` and `chem.js`.
5. **No hidden or confusing overlap of atoms** (remark 5, `5-atom-overlap.png`). The screenshot is slide 11's vinegar scene, where a methyl H of acetic acid shows 42% of its disc and 28% of its symbol. "Check on other slides as well": this covers every scene and model in the deck and on the bench. The rule:
   - every sphere shows 85% or more of its disc and 100% of its symbol's ink (the kit's `sharesOf` measure);
   - it holds at every scene key, in every held model and in every reduced-motion still view;
   - for a model that turns or rocks, it holds at every sampled angle. A model that cannot meet it rocks instead of turning, or holds.

   Fix by turning whole particles (rigidly, the same at every key where whole) or by the scene's view. Moving whole particles is also allowed, as in step 01. Keep:
   - the 12 px gap rule;
   - the badge rules;
   - the atom map;
   - the scene fitting its panel above the band.

   Replace the step-01 "a quarter of its symbol" floor in `scratch-check.js`, `facts.js` and `chem.js` with this rule. Report every scene and model's smallest disc and ink share, before and after.
6. **Slower, smooth regrouping** (remark 6, `6-regroup-motion.png`), on slides 6, 11, 17 and 18 and their bench stages: every tween that moves atoms between scene keys.
   - Each key segment (start → break, break → move, move → form) eases in and out on its own. Every atom comes to rest at every key, with no sudden change of direction.
   - The `wordsToEq` glide (slides 17, 18: start → form in one press) passes through break and move as three such segments, with a rest of 0.3 s at break and at move.
   - The fastest atom's peak on-screen speed is 400 px/s or less on the 1600 × 900 canvas, and each segment lasts 1.0 s or more. Set durations from the scene's own distances.
   - Badges cross-fade with their segment.
   - Unchanged: reduced motion (every stage at its end state), Back (exact replay of the stage), and a press during a tween (it ends the tween cleanly, as now).
   - `chem.js` or `scratch-check.js` samples each tween at 60 Hz from the scene's keys. It asserts:
     - the peak speed;
     - zero speed at each key;
     - the segment durations.

     Report a table: scene, segment, longest path in px, duration, peak px/s.
   - Check the audits that run with motion (zoom's settle wait, layout's live frames) against the longer tweens. If a shared audit's wait is too short, report it; do not edit it.
7. **Record.** Change nothing else on the deck. List the changed text and the changed drawings, as built, in report 01b.

## Verify
1. Bench: `gen_scratch.py` and the bench suite on the scratch deck, as in step 01a. `scratch-check.js` must pass. The bench sheet shows the changed stages:
   - `bag/buoy`;
   - the water, vinegar, sodium and mgo scene keys;
   - `count/2H2O`, `count/atoms`, `pair/models`.
2. Build: `python3 tools/slides-kit/build.py 6 1`.
3. Suite: the full light suite as in step 01a, `python3 tools/slides-kit/suite.py 6 1 --theme light`, matrix off. xcheck must fail on the same 17 rows and no others.
4. Other decks: `python3 tools/slides-kit/build.py --all`. The seven other decks keep their md5s (4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`, 5.3 `44876806ce72dfde1cc9639f00d621d2`, 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`, 5.5 `4c00c2f2362c353084281678d3145498`).
5. Negative test: `chem.js` on step 01a's deck. Every new assertion fails on the defect it targets. Say which do not, and why.
6. Sheets under `workshop/artifacts/01b/`, JPEG of 800 KB or less each:
   - the walk contact sheets (all frames) and the zoom sheet;
   - the bench sheet for the changed stages;
   - full frames at 1600 × 900:
     - slide 4 with one option picked in each question, light and dark;
     - slide 8, every frame;
     - slide 10's `bag/buoy` frame;
     - slides 6 and 11 at each scene key;
     - slide 12's models;
     - slides 17 and 18 at their scene frames;
   - one motion strip per regroup tween: 8 evenly spaced moments of the tween in one row, for slides 6 (move), 11 (move), 17 and 18 (the glide).
7. Logs and JSON as in step 01a.

## Constraints
- Files allowed to change:
  - `tools/slides-kit/parts/lessons/6-1/*`;
  - the 6.1 entry of `tools/slides-kit/registry.json`, only if an id it names changes;
  - `unit6/slides-6-1.html`, built only by `build.py`;
  - `workshop/reports/01b-teacher-6-1.md`;
  - `workshop/artifacts/01b/`.
- No changes to:
  - shared parts (`parts/shared/*`);
  - audits, `build.py` or `suite.py`;
  - other decks;
  - `unit6/reading-6-1.html`.
- No git state changes: the orchestrator commits.
- Never open `unit6/old-slides/*` or `unit6/slides-6-2.html` to `unit6/slides-6-6.html`.
- Scratch work outside the repo: `/tmp/claude-0/s/783696735487/scratchpad/impl01b`.
- Time box: if one item cannot meet its rule without a refactor, stop on that item, report what you measured and what it would take, and finish the others.

## Report
Write `workshop/reports/01b-teacher-6-1.md` with `templates/report.md`. It holds:
- each item 1 to 7, done or not, with its evidence and the tables asked for;
- the suite verdict lines;
- the new assertion counts and the negative test;
- the deck md5 and the other seven md5s;
- `git status --short`;
- deviations and open questions.

Stop and report.
