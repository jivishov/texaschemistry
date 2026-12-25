# Step 01 (1.2) progress

Implementer: in-session agent, brief `workshop/briefs/01-deck-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl01/`.

- Phase: P2 done (checkpoint P2: `unit1/slides-1-2.html` built, md5 0a5208e9d2f2ce5db48a8769268c59f8; registry entry `built: true`
  with 54 mentions; old-slides README's two lines; `zoomchecks.js`; `contrast.txt`). P3 (the light suite) next. The scratch-blueprint
  cross-check: `python3 <scratch>/xc12.py dry` passes (10 lines replaced, each once); real run `python3 <scratch>/xc12.py <suite out>`.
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
