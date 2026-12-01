# Brief 01c: Drawings sit inside the borders of their boxes

Step: 01c · Kind: fix (teacher review round) · Lesson: 5.2 · Effort: high · Time box: this one remark only (items 1 to 6 below), positions and sizes only, no rewording, no new content, no refactoring

## Goal
The teacher's second remark, with a screenshot of slide 17's conversion map, is in `briefs/01c/teacher-s17-stations.jpg`: "Improve the alignment of the drawings within the borders of their boxes." On that frame the balance icon sits on the grams box's left border and the particles dots sit on the particles box's left border. The three stations also crowd the panel's top and side borders.

The same fault shows elsewhere in the deck. The orchestrator's crops are in `briefs/01c/`:
- slide 9's ringed subscripts cross the glucose card's bottom border;
- slide 12's count chips cross the panel's top border;
- slide 11's inset card draws a second border just inside the panel's own, a doubled frame.

Done means: in every animation, every stage, every drawing and label lies inside its box with clear, even padding, and inside the panel with a clear margin. A new check proves this on the bench and in the deck. Nothing moves that does not need to; 4.1, 4.2 and 5.1 stay byte-identical.

## Read first
1. `briefs/01c/` (the teacher's image and three orchestrator crops), `reviews/01b-crystal-visibility.md` (step 01b runs just before this one and also changes `naclUnit`; build on its result).
2. In `tools/slides-kit/parts/lessons/5-2/sims.html`:
   - `panel()`;
   - the `massMap` stations (the "the three stations" block) and their header icons;
   - the `molarBuilder` formula card (`glu/*`: "glucose, a sugar" and the ringed subscripts);
   - `moleBench` (chips, cubes, ruler, labels);
   - `naclUnit` `inset` (the `g.rrect(12,12,…)` card in `draw`);
   - the `stats()` recorder.
3. The layout audit's canvas recorder that `chem.js` already loads at test time (step 01a, `instrument()`), for the new check.

## Build
The rule for every item: let **M** be the panel margin and **P** the box padding.
- **M:** every drawn shape and label stays at least 16 px inside the panel's border (`panel()`: the rounded rectangle at 3 px).
- **P:** a drawing that belongs to a box stays at least 10 px inside that box's border. This covers a station's icon and word, a chip's text, a card's formula and rings, and a table box's text.
- **Icons:** an icon sits beside its word on the same center line, inside the box.

Keep every size floor: labels 36 px or more, shapes 60 px or more, the copper cube 64 px or more. Where something must give, shrink a drawing's scale a little rather than break a floor; report every scale change.

1. **`massMap` stations (slides 17, 18, 19; every `massMap` stage).**
   - Inset the three stations from the panel by M, with an even gap between them.
   - In each station, put the icon (balance, mol badge, particle dots) and its word as one centered header row, inside the box by P.
   - Keep each station's chip and substance line centered under the header, inside by P.
   - Start and end the bridge arcs at the boxes' bottom edges without crossing a border; the arrowhead stops at the edge.
   - Keep the "molar mass (g/mol)" and "6.022 × 10²³" labels inside by M.
   - Slide 19 draws the map in a narrower panel (52/48). The same rule holds there.
2. **`molarBuilder` formula card (slide 9, `glu/*`; and any other stage that draws a formula in a card).** Fit the formula and its ringed subscripts inside the card by P: make the card taller or move the formula up. The rings must not touch the card's border. Leave the table under the card where it is, unless the card needs the room.
3. **`moleBench` (slide 12, every stage).** Move the count chips ("6.022 × 10²³" plus the particle word) and the gram chips inside the panel by M. Shrink the bench's scale slightly if needed: every size stays proportional, the copper cube stays at 64 px or more, and the drawn-to-scale check stays within 2%. Keep the labels under the bench ("copper" to "water", "drawn at true relative size") inside by M.
4. **`naclUnit` inset (slide 11 frames 3 to 7: `atoms`, `hop`, `mass`).** Remove the inner card so the panel's border is the only frame. Center the Na and Cl pair, their labels, the caption lines and the sum in the panel. Leave the electron dots and the hop as they are.
5. **The rest.** On every stage of the seven animations, apply M and P to anything else the new check (item 6) finds. Candidates: the hook's balance and fruit, the tableCell boxes and labels, the seven formula boxes on `O2/seven`, the struck chips, the atomToMole readouts, chips and flask, the `naclUnit` crystal stages. Fix each one by moving it, or by shrinking it within the floors. List every one in the report with its stage and what moved.
6. **The check.** Add an inside-the-borders check to `scratch-check.js` (every bench stage) and `chem.js` (every deck frame that draws a canvas):
   - from the recorder, every shape box and label box lies inside the panel by M;
   - every drawing a stage declares as inside a box (`meta()` lists the boxes and their contents: stations, cards, chips, table boxes) lies inside that box by P;
   - each station's icon and word share one center line within 4 px.

   Put the boxes in `meta()` and the rules in `facts.js`. Run the new check on the deck as it is before your changes and save its failures to `artifacts/01c/before.log`, so the check is shown to catch the fault.

Then rebuild with `python3 tools/slides-kit/build.py 5 2` and regenerate the scratch bench.

## Verify
1. Bench: `scratch-check.js` passes with the new check. Walk, fonts and layout on the scratch build (light) pass with 0 overlaps. Under reduced motion, the walk passes.
2. Deck: `python3 tools/slides-kit/suite.py 5 2 --theme light` (matrix off). Every audit passes except xcheck, which still fails only on the blueprint's old 5.2 numbers. Layout: 0 intersections, no baseline. Zoom passes. A moved drawing may change zoom-unit rects: update `units()` so each unit still frames its drawing.
3. `python3 tools/slides-kit/build.py --all`: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98` unchanged.
4. Artifacts under `workshop/artifacts/01c/`: JPEG only, each at most 800 KB, no PNG, no per-press folder.
   - The deck's contact sheets and zoom sheet from this suite run, in JPEG parts.
   - Full-frame JPEG crops at 1920 × 1080 of slide 9 frame 0, slide 11 frames 3 and 6, slide 12 frames 3 and 7, slide 17 frames 2 and 6, slide 18 frame 7 and slide 19 frame 10.
   - Every crop of an item 5 fix.
   - `before.log`, and every log of this run.

## Constraints
Files allowed to change: in `tools/slides-kit/parts/lessons/5-2/`, `sims.html`, `facts.js`, `chem.js`, `scratch-check.js` and `zoomchecks.js` (only if a unit rect moves). Also `unit5/slides-5-2.html` (by `build.py` only), `workshop/artifacts/01c/` and `workshop/reports/01c-drawings-inside-boxes.md`. No change to `gen_slides.py`, `css.css`, any shared part, audit, `build.py`, `suite.py`, `registry.json` or the blueprint; ask in the report if one seems needed. No git state changes: the orchestrator commits. Never open `unit5/old-slides/slides-*.html` or `unit4/old-slides/*`. No wording, color, timing or stage change. Anything else you notice goes under open questions.

## Report
Write `workshop/reports/01c-drawings-inside-boxes.md` per `workshop/templates/report.md`. Include:
- what moved, per item, with the old and new margins or paddings in px;
- every scale change;
- the before and after counts of the new check;
- the verdict line of every audit;
- the new md5 and size of `unit5/slides-5-2.html`;
- the three reference md5s;
- `git status --short`.

Stop and report.
