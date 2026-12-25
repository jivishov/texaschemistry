# Step 01 (1.2) progress

Implementer: in-session agent, brief `workshop/briefs/01-deck-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl01/`.

- **Final state: step 01 done.** Checkpoint P3 carries the report `workshop/reports/01-deck-1-2.md` and the final artifacts. The
  deck and parts are those of 6746eb71: `unit1/slides-1-2.html` md5 dcbf2aecbc295d3d78de5816846acfac. Final full light suite
  (`<scratch>/suite7`, both themes): 22 of 23, the one fail xcheck on the repo blueprint (76 of 94, the old 19-slide lines);
  on the scratch blueprint 100 of 100. Bench: `scratch-check.js` PASS 474, bench suite 3 of 3. 27 reference decks unchanged.
  Probes on the final deck: no one-word last line (939 blocks), every side check fits (50 states), nowrap and crops by hand only
  slide 2's footer label wrapping (open question). Nothing left to do but the orchestrator's review. History below.
- Phase history: P2 done (checkpoint P2 5c24c10f). First full light suite on the P2 deck (light theme, `<scratch>/suite2`):
  12 of 17 (walk, readability, click, layout failed; xcheck on the repo blueprint expected to fail). Fixed since (all lesson parts):
  side-column checks in a wider column on their check and answer frames (`wck` 712 px on slides 8, 10, 11, 15, 16; `wcb` 580 px on
  slide 6; slide 12's column 45 % on its check frame; slides 7 and 18 keep 500), the lone side check's stem 40 px, tighter stem and
  option gaps; the box layout's 300 px column needed only with readouts or chips (sims.html, bench re-proved PASS 474); slide 5's legend
  one card; slide 7's first card on a cover; slide 9's board full width while its column is empty, its bins accumulating columns, its
  stem stepping back on the answer frame; slide 4's Q3 options B and C, slide 8's three questions and slide 23's prompt tightened or
  split; slide 24's hands-up line a label. Probe `<scratch>/ck12b.js`: every check fits before and after each click.
  Then (after hourly checkpoint 3946f01a): slide 23's prompt tightened by one word ("Real" cut) instead of split; the wrap rules
  (pretty on the slide, balanced in short blocks) and six non-breaking tails: probe `<scratch>/orphan12.js` finds no text block
  ending on one word (only three word banks with a lone last chip). By-hand nowrap and crop probe `<scratch>/nowrap12.js` (light,
  193 frames, 813 zoom states): every footer text, one-row option, nowrap text and canvas label on screen, no crop cutting a label;
  its only flags are slide 2's footer section label wrapping to two lines on frames 3, 4, 6, 7 (the plan's long footer text).
  Repo deck be8edde9588f8a0a987a7f70779768cf; the 27 reference decks rebuilt to scratch, 27 of 27 unchanged.
  Full light suite on be8edde9 (`<scratch>/suite4`, both themes): 18 of 23; FAIL walk light and dark, layout light and dark (all one
  cause: slide 12's table 8 px past its card once the heading tails were joined), xcheck (the repo blueprint, expected).
  Fixed: slide 12's table padding and widths (every clue on one line), the two cell joins dropped; the three word banks put their label
  on its own row. Probes on the build: no block ending on one word (934 blocks), every side check fits.
  Repo deck 106c585c (hourly checkpoint 4, 866904a4). Then: slide 13's tree joins removed (they left "the" alone on a first line;
  the tree labels are balanced whole instead). Suite on 54cc39e0 (`<scratch>/suite6`): 22 of 23, only xcheck on the repo blueprint;
  on the scratch blueprint 100 of 100. By eye on its sheets, fixed after it: slides 10 and 11's check frames ("1.8 g" touched "flaky
  orange-brown coat": dish B's value wraps into two lines when nearer than 40 px, sims.html), slide 15's check frame (the tag
  "through the paper: salt water" covered the flask's neck: a tag pushed left over 40 px wraps, sims.html), slide 24 (one bank of
  seven chips instead of two; the evidence frame breaks at its second sentence). Bench re-proved: `scratch-check.js` PASS 474 on
  `<scratch>/scratch12e.html` (md5 818956f0), bench suite 3 of 3 (`<scratch>/bench4`).
  Repo deck now dcbf2aecbc295d3d78de5816846acfac (hourly checkpoint 5); final full light suite running on it (`<scratch>/suite7`).
  Next: xc12 on suite7, probes (orphan12, ck12b, nowrap12) on the final deck, planq, rebuild27, artifacts from suite7 (`arts.sh`
  with suite7, `tojpg2.py`), the report (draft `workshop/reports/01-deck-1-2.md` plus `<scratch>/rep-*.md`), checkpoint P3.
  The scratch-blueprint cross-check: `python3 <scratch>/xc12.py dry` passes; real run `python3 <scratch>/xc12.py <suite out>/1-2`.
- Last passing checks: P1.0, the 27 registered decks byte-identical (27 of 27). `scratch-check.js` PASS 474 on the bench rebuilt after
  the look and plan centering (`artifacts/01/scratch-check-12.txt`); bench suite 3 of 3 at P1. Scratch deck
  (`build.py 1 2 --out <scratch>/deck12.html`): `chem.js` PASS 235 checks (97 host-frames, 193 frames).
- Done so far: P1 files; `gen_slides.py` (26 slides, plan section 5) → `slides.html`; `css.css` slide rules; `budget.json` (periods 46.5
  and 46.0 min); `chem.js` (1.1's pattern, 8.4's guard copied whole, CUT table with the plan's reasons; modelA0 the one unplaced stage).
- Next step: `zoomchecks.js`, `contrast.txt`, the registry entry `built: true` with mentions (`python3 <scratch>/reg12.py
  <scratch>/entry12.json`), `build.py 1 2`, the old-slides README's two lines, checkpoint P2; then the light suite (P3).
- Decisions to report (P1): counts cut to fit H = 60 px (copper 6, water 5, salt 6 atoms, salt water 4 + 1 + 1 (slide 18's card then says
  6 particles, the count from meta()), sand grain + 2 water, dish A 3 water + 2 Na + 2 Cl, one water particle rising on pA4, dish B 3 Fe
  + 2 O pairs and no water); box depth 30 px; the side column 500 px; slide 17 full width over a one-line band; the nail rests on its
  head and shank; the filter's beaker fades to its tilted pose, then pours; the filter plays 2.0 s, the magnet 2.2 s, evapDone 2.0 s,
  distilled 2.5 s; a change into a playing stage from any stage but its own start is a plain 700 ms tween; the distillation's inner
  tube bends into the second flask's mouth; separate's drawings at scale 1.0 to 1.45 by stage; plan's icons stand or are held; a key row
  names only the elements its box shows; dish B's readout moves left as far as its text needs.
- Decisions to report (P2): side columns show one card at a time (1.1's accordion) where the plan says a card accumulates; slide 8's
  classify card on full-width frames (the picture steps aside; the column was too narrow for the three questions at 44 px); slide 17's
  check stands alone on its cover, so modelA0 is not placed (two model boxes at H 60 px leave no room beside them); slide 17's card and
  prediction run as one-line band presses; slide 24's self-check chips dropped (the plan names none); checkpoints 2 and 3's criteria
  derived from their samples; the right options' click lines begin "Correct. " (the bank's); the look and plan drawings centred in
  their rooms; slide 9's why lines from the lesson sheet.
- Looked at full size: the bench (P1 list); frame shots of slides 1 to 26 in light (scratch `fs1/`, `fs2/`, `fs3/` and montages):
  fixed slide 4 (cards past the right edge), slide 8 (classify card cut), slide 14 (third row clipped), word icons and legend dot
  enlarged, side-column check text raised to 40/38/36 px.
- Open doubts: dish B shows no water particle; the footer label "Reading §1.2 opener (an everyday example)" wraps on slide 2.
