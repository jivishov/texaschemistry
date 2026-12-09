# Brief 02a: The teacher's remark on slide 11 (acetic acid apart from HCO₃⁻), and review 02's F1

Step: 02a · Kind: fix · Lesson: 6.1 · Effort: high · Time box: items 1 to 4 only, about 2 hours including suite runs, no refactoring · Implementer: a new in-session agent

## Goal
The teacher reviewed the deck accepted in step 02 (`ee49970fe1a6bdb39a3589aaa9f53b6e`) and sent one remark with a screenshot (`workshop/briefs/02a/1-vinegar-spacing.png`, slide 11 frame 1, light theme):

> "Add more space btwn the baking soda and ac.acid molecules to legibly see them as 2 diff molecules."

At `vinegar/start` the nearest spheres of acetic acid and HCO₃⁻ are 19.3 px apart: the acid's H `0.5` and the ion's O `1.2`. That meets the 12 px particle rule, but at a glance the two molecules read as one block. Item 2 is review 02's F1 (three README lines).

Done means:
- the gap is 60 px or more at `start` and `break`;
- nothing else on slide 11 changes but positions and paths;
- the suite passes in both themes;
- the other seven decks are byte-identical;
- report 02a is written.

## Read first
1. The screenshot `workshop/briefs/02a/1-vinegar-spacing.png`.
2. `workshop/plan/6-1.md` revision 6:
   - section 4 (the scenes and drawing rules);
   - section 6, items 37, 40, 41, 42 and 45 (45 is this remark).
3. `workshop/reviews/02-final-6-1.md` (F1), and the motion and overlap parts of `workshop/reviews/01b-teacher-6-1.md` and `01c-fixes-6-1.md`.
4. RULES.md 3 and 8; KIT.md; `workshop/IMPLEMENTER.md` ("Never").
5. Your parts in `tools/slides-kit/parts/lessons/6-1/`:
   - `sims.html`: the scene notes above `SCN`, `SCN.vinegar` (`moves`, `turns`, `bends`), `scene()`, `sceneAt`, `gapsAt` and the vinegar stages' layout;
   - `facts.js` (the scene table, `gapOf`, `FLOOR_EXC`, the motion checks);
   - `chem.js`, `scratch-check.js`, `gen_scratch.py`.
6. `tools/slides-kit/docs/handoff-6-1.md`, "Live stages, reduced motion and the motion rules" and "The molecules and scenes".

## Measured by the orchestrator (the deck's own key positions, scene px; check them on the bench)
- **At start:**
  - acetic acid (reactant instance `r0`, atoms `0.x`) spans x −447 to −71;
  - HCO₃⁻ (`r1`) spans x −65 to 322;
  - Na⁺ (`r2`) spans x 344 to 666.
- **The four-key box** runs x −486 to 667. The acetate at `move` and `form` reaches −485.
- **The canvas** is 1472 px wide, and the box sits at 40.6 px from its left edge. At `form`, the box, the 28 px gap and the side tally leave about 61 px spare for the 12 px margins.
- **Moving acetic acid left, gap to HCO₃⁻:**
  - 38 px left (inside the present box): about 54 px;
  - about 50 px left: about 65 px, with the box about 12 px wider.
- **HCO₃⁻ to Na⁺** is 42.6 px at `start` but 18.1 px at `break`. So HCO₃⁻ should not move right.

## Build
1. **The teacher's remark: two molecules, not one block** (`rxnAtoms`, slide 11, `vinegar/start` and `vinegar/break`; the bench's vinegar stages).
   - a. **The gap.**
     - At `vinegar/start`, every sphere of acetic acid is 60 px or more, edge to edge on screen, from every sphere of HCO₃⁻.
     - At `vinegar/break`, the same holds between the acetate part (acetic acid without its acidic H) and HCO₃⁻'s atoms. The H⁺ in transit keeps the 12 px particle rule.
   - b. **How.** Move acetic acid as a whole particle. Add an `r0` entry to `SCN.vinegar.moves` in the same form as `r2` (pm, `[x, y, z]`).
     - Use the least leftward move, rounded to 5 pm, that gives 60 px at both keys. Add a small vertical part only if it lowers the leftward move or keeps the layout, and say why.
     - Leave unchanged:
       - Na⁺'s move;
       - the view `[−10°, 14°]`;
       - every turn (`r0`, `p0`, `p1`);
       - the atom map;
       - the move and form keys' positions of every product;
       - the ring.
     - If the move system applies `r0`'s move to the acidic H at `break` as well, that is fine, as long as a. and the particle rule hold.
     - Write the reason in the scene note above `SCN`, beside Na⁺'s: the teacher's remark, plan item 45.
   - c. **The layout of slide 11 stays.**
     - From `form` on, the tally stays beside the scene.
     - The caption band keeps its place and the scene-to-caption gap.
     - Every label and shape stays 12 px or more inside the panel.
     - Every frame passes the layout audit with 0 overlaps.

     If the box must widen, report by how much and the new 12 px margins at the `form` key.
   - d. **The motion rules still hold** on the changed paths, `start → break` and `break → move`:
     - no two atoms meet between keys (the overlap rule of items 37 and 40, with the 8 px bend gap where a path curves);
     - each segment eases, lasts 1.0 s or more and peaks at 400 px/s or less;
     - the atoms rest 0.3 s at every key;
     - a press during a regroup finishes the motion first (item 41).

     Re-search the vinegar `bends` only if a check fails, with the same search as report 01c, and give the old and new values. Report vinegar's new regroup time (today 2.35 s).
   - e. **The vinegar start floor** (item 42, `FLOOR_EXC`) stays 0.788 or better with the whole symbol. Every other sphere still shows 85% or more of its disc and all of its symbol, at every key and at the sampled moments.
   - f. **Assertions** (`facts.js` and `chem.js`, lesson-local):
     - the scene table lists `r0`'s move and its reason;
     - a new, named assertion checks the acid–HCO₃⁻ gap of 60 px or more at `start` and `break` (as in a.), separate from the 12 px rule, with the measured gaps printed;
     - the motion checks of d. run on the new paths.

     Run the new assertion on the step 02 deck (`ee49970f…`, rebuilt to a scratch file from `git show HEAD:` copies of the parts) and show that it fails there. Save the output as `artifacts/02a/negative/`.
   - g. **Bench.** Re-run `gen_scratch.py` and `scratch-check.js` and report the count, with no assertion dropped (01d: 567).
   - h. **No text changes.** Slide text, captions, notes, aria labels, timing and frame counts stay as they are. Prove it with a text diff of every frame (DOM text, canvas text and notes) against the step 02 deck, saved as `artifacts/02a/text-diff.txt`. It must be empty.
2. **Review 02 F1: README** (`tools/slides-kit/README.md`, three lines, nothing else):
   - The `audits/` row: "xcheck (Unit 4 and Unit 5 blueprint forms)" becomes "xcheck (Unit 4, Unit 5 and Unit 6 blueprint forms)".
   - The xcheck section's bullet "- Both forms: the rate slide's review lines, …" becomes "- All forms: the rate slide's review lines, …". The rest of the line stays.
   - The registry table's `blueprint` row:
     - "`form`: `"unit4"` (absent means `"unit4"`) or `"unit5"` (xcheck's forms, above)" becomes "`form`: `"unit4"` (absent means `"unit4"`), `"unit5"` or `"unit6"` (xcheck's forms, above)";
     - "`teks_rows` (form `"unit5"`)" becomes "`teks_rows` (forms `"unit5"` and `"unit6"`)".
     - The rest of the row stays.
3. **Handoff** (`tools/slides-kit/docs/handoff-6-1.md`):
   - In "The molecules and scenes", add acetic acid's move beside Na⁺'s ("vinegar's acetic acid … pm left at start and break, so the two reactants stand 60 px or more apart (the teacher's remark)"), with its measured gap.
   - In the motion paragraph, change vinegar's regroup time if it changed.
   - Nothing else.
4. **Rebuild and verify.**
   - Run `python3 tools/slides-kit/build.py 6 1`. Give the md5 and size.
   - Run `build.py --all` (or `--out` per deck): the seven other decks keep their md5s:
     - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
     - 4.2 `c3fa219a806963f9a66c3baf643153f4`
     - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
     - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
     - 5.3 `44876806ce72dfde1cc9639f00d621d2`
     - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
     - 5.5 `4c00c2f2362c353084281678d3145498`
   - Run `suite.py 6 1 --theme both --out <scratch>`, without the matrix. The deck changed after step 02's final run, but the change is inside slide 11's canvas, and the matrix ran in step 02.
     - Every audit passes in both themes, xcheck 84 of 84.
     - Layout overlap is 0 in both themes, the sphere scenes' live moments included.
     - Give the suite's `==` line and each audit's line per theme.
     - The dark fonts result comes from a `--theme dark --only fonts` run if `--theme both` runs fonts in light only, as in step 02.

## Verify
Put everything under `artifacts/02a/`. JPEG only, each 800 KB or less, no PNG, no per-press folders.
- **Frames at 1600 × 900:**
  - slide 11, frames 0 to 4, light theme;
  - slide 11, frame 0, dark theme;
  - slide 11, frame 1, light theme, cropped to the screenshot's area, for the teacher to compare;
  - the `form` frame with the side tally (frame 4), light.
- **Motion:** a strip of the vinegar regroup, start → break → move → form, with motion on, at the moments where atoms pass closest. Give the closest approach per segment and the peak speed.
- **Bench:** the bench sheet of the vinegar stages, and the `scratch-check` output.
- **Sheets:** contact sheets of the final deck in both themes.
- **Logs:** the suite's logs and `suite-run.txt`.
- **In the report:**
  - the `r0` move in pm;
  - the new gaps at `start` and `break` (and HCO₃⁻ to Na⁺);
  - the four-key box before and after, and the margins at `form`;
  - the regroup time and the peak speed;
  - the vinegar start floor value;
  - the bench count, chem's count, the new assertion and its negative test;
  - the md5 and size of `unit6/slides-6-1.html`;
  - the seven reference md5s;
  - `grep -c "…" unit6/slides-6-1.html` = 0;
  - the empty text diff;
  - `git status --short`. It should show only:
    - files under `tools/slides-kit/parts/lessons/6-1/`;
    - `unit6/slides-6-1.html`;
    - `tools/slides-kit/README.md`;
    - `tools/slides-kit/docs/handoff-6-1.md`;
    - `workshop/reports/02a-fixes-6-1.md` (new);
    - `workshop/artifacts/02a/` (new).

## Constraints
- **Files allowed to change:** only those in the `git status` list above.
- **No shared changes:** no shared part, audit, `build.py`, `suite.py` or `registry.json` change. If one seems needed, stop and report instead.
- **Untouched:** `unit6/blueprint.html` and `unit6/index.html`.
- **Git:** make no git state changes (no add, commit, stash, checkout or reset). The orchestrator commits. Reading old file versions with `git show HEAD:<path>` is allowed.
- **Rejected deck:** never read `unit6/old-slides/slides-6-1.html`.
- **Gates and text:** never loosen a gate or skip a failing audit, and never truncate text to fit.
- **Scope:** no refactoring. Change only what items 1 to 3 need.
- **Scratch work** goes in `/tmp/claude-0/s/698316117653/scratchpad/impl02a`. Leave no stray processes.

## Report
Write `workshop/reports/02a-fixes-6-1.md` with `templates/report.md`:
- each item 1 to 4, done or not, with the evidence;
- the verification above;
- the repo state;
- deviations with reasons;
- open questions.

Stop and report.
