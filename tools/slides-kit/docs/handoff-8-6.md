# Unit 8 deck 8.6: handoff

Deck `unit8/slides-8-6.html`, "Molarity and dilution", Lesson 8.6, TEKS C.11(E), C.11(F). 26 slides, 189 frames, two periods (slides 1 to 13, 44.25 min; slides 14 to 26, 46.5 min), 12 checks on 11 slides (slide 11 holds two; the registry's `checks` is 11, the slides with a check, as 7.5's), 7 animations with 46 stages. Built from `workshop/plan/8-6.md` (revision 2) and `workshop/lessons/8-6.md` on deck 8.3's pattern (8.1's helpers with 8.3's fixed `fitCrops`), with 8.2's `EQ()`, `TAILS` and `text-wrap-style` rules, by `build.py 8 6` from `parts/lessons/8-6/`.

**State at the final step (brief 02), 25 December 2026: accepted by the teacher at the gate after fix 01a; rendered in Chromium in both themes, with the zoom matrix and the strict audit gaps (`suite.py 8 6 --theme both --matrix --strict-gaps --small-screens-warn`: 23 of 23); the blueprint lines are in `unit8/blueprint.html` (xcheck 115 of 115, and 8.1's 107, 8.2's 111 and 8.3's 106 on the same blueprint). The final suite's tally is in `workshop/reports/02-final-8-6.md`.** Deck md5 dd1ab0b77da20ba9c7857fd53d55bc41, 317,583 bytes (the gate's deck was f5d3bc6b…, 317,403 bytes; the final step gave four worked lines their break points, layout lesson 11; no text changed). The parts are in `parts/lessons/8-6/`, the settings in `registry.json`.

## Slides

| slides | what | animation |
|---|---|---|
| 1 | cover, the driving question, the keys card | |
| 2 | hook: one capful of dyed plant food in a small bucket and in a big bucket (no chemistry, nothing to drink) | `pail` |
| 3 | launch: fluoride in 48 High Plains wells (USGS, 2001), 16 at 4 mg/L or more; the lab's standards; prediction (60 s); the driving question | `wells` (`sample`, `lab`) |
| 4 | Predict now: three questions, answered on slide 24 | |
| 5 | targets (two periods), eight words with their Spanish, the color legend | |
| 6 | how much is dissolved: dilute and concentrated, 1.00 M, half the volume and half the moles | `bench` (`words` to `half`) |
| 7 | molarity from moles (we do: sucrose) | `bench` (`m1/still`, `m1`) |
| 8 | molarity from grams (we do: glucose) | `bench` (`m4/still`, `m4`) |
| 9 | the mass to weigh | `bench` (`m7/still`, `m7`) |
| 10 | weighing a hydrate | `bench` (`hyd/still`, `hyd`) |
| 11 | a volumetric flask, step by step; the side check (reading the meniscus) and a recall check | `flask` (`parts` to `mix`) |
| 12 | one mole in a kilogram of water: 0.979 M, not 1.00 M; the 1 kg table | `flask` (`kg/still`, `kg`, `flask1`) |
| 13 | period 1's summary: five rows, one a press, beside the mixed flask; the write card (90 s) | `flask` (`mix`) |
| 14 | warm-up (90 s) | |
| 15 | the molarity of each ion: Na₂SO₄ | `ions` (`na2so4/still` to `all`) |
| 16 | adding up the ions: AlCl₃, (NH₄)₂SO₄ | `ions` (`alcl3/still` to `total`) |
| 17 | adding water to a solution: the same particles in more water, then M₁V₁ = M₂V₂ with a pipette | `dil` |
| 18 | down to a fluoride standard: a serial dilution; acid into water (the Honors box in the notes only) | `serial` (`stock` to `acid`) |
| 19 | I do, we do, you do: dilutions (4 min) | `serial` (`ex/ido`, `ex/wedo`) |
| 20 to 26 | routine, three checkpoints, exit ticket (3 min), rating, next | |

Check letters: 6 B, 7 A, 8 C, 9 A, 10 C, 11 B (side) and C (recall), 12 B, 15 A, 16 C, 17 A, 18 B (each letter four times). Predict now: B, A, C.
Timers: slide 3, 60 s; 13 and 14, 90 s; 19, 4 min; 21 to 23, 30, 60 and 90 s; 24, 3 min.
Objectives: 8.6.1 slides 6 to 10; 8.6.2 slides 11, 12; 8.6.3 slides 15, 16; 8.6.4 slides 17, 18.
The check beside its picture: slide 11's first check stands in the side column (`div.sidecol`, options stacked) beside the `near` stage with its magnified neck. Every other check stands alone on a cover. The we-do prompts of slides 7 and 8 are cover cards too.

## The animations, stage by stage

Each is a `sim86(name, stages, params, paint, o)` over `D.canvasSim` (8.3's `sim83`, renamed, contract unchanged). No stage runs live: every stage is a still picture, and a change of stage is one eased tween of **1,000 ms or less** (`dur` in `sims.html`; with reduced motion the new picture stands at once). What leaves fades out over the first 45% of a tween and what arrives fades in over the last 45%. A stage that moves opens at rest on its own frame (`<stage>/still`) and plays on the next press. Labels 36 px or more, shapes 60 px or more, the 12 px panel margin. Every drawing is sized to its band's room (below), so the walk's one-third emptiness gate holds.

**`pail`** (slide 2; caption "An everyday model: a dyed plant food in water.")
- `two/still` (500 ms): a porch floor line; a small bucket and a big bucket (tapered walls, a handle meeting the rim at both ends) holding clear water to the same height; over each rim a tilted bottle cap of dyed plant food; chips "one capful"; labels "small bucket", "big bucket".
- `two` (1,000 ms): each capful pours inside its rim; the small bucket turns `--dye` deep, the big one `--dye` pale.
- `top/still` (900 ms): the deep small bucket beside an empty "second big bucket"; `top` (1,000 ms): the small bucket empty, the second big bucket pale to the first one's level; chip "still one capful". No canvas word says why.

**`wells`** (slide 3)
- `sample` (500 ms): 48 well icons in an 8 × 6 grid, 16 marked (`--e`), the rest `--muted`; chip "16 of 48: 4 mg/L of fluoride or more". Each icon is one well, not its place.
- `lab` (900 ms): the scene changes to a lab bench: three 100.0 mL volumetric flasks at their marks, `--conc` at three strengths, chips "1.00 mg/L", "2.00 mg/L", "4.00 mg/L"; a sample bottle "well water", "? mg/L". Caption: the tint is a code; fluoride solutions are colorless.

**`bench`** (slides 6 to 10): one painter, a bench line, a balance (pan, display in `--warm`), a weighing boat, volumetric flasks (round bulb, long neck, one mark, the volume printed on the bulb), chips.
- `words` (500 ms): two 250.0 mL flasks, `--conc` pale and deep, "dilute?" and "concentrated?". `liter` (900 ms): a 1 L flask, "1.00 mol of solute", "1.000 L of solution", "1.00 M". `half/still` (900 ms) and `half` (800 ms): a 500.0 mL flask beside it, "0.500 mol", "0.5000 L", "? M", then "1.00 M".
- `m1/still` (500 ms), `m1` (800 ms): a 500.0 mL flask, "0.250 mol KCl", then "500.0 mL = 0.5000 L" and "0.500 M KCl".
- `m4/still` (500 ms), `m4` (1,000 ms): the balance "7.46 g" with KCl grains in the boat, an empty 250.0 mL flask; then the grains go into the flask, filled to the mark (the balance, zeroed with the boat, reads 0.00 g again); an arrow boat to flask "7.46 g ÷ 74.55 g/mol = 0.1001 mol" (the plan's chip with "7.46 g" added), then "0.400 M KCl".
- `m7/still` (500 ms), `m7` (900 ms): an empty 250.0 mL flask tagged "goal: 0.150 M KNO₃", the balance "0.00 g" with the empty boat, "? g to weigh"; then "0.0375 mol" and the balance "3.79 g" with grains in the boat.
- `hyd/still` (500 ms), `hyd` (900 ms): a jar of crystals "MgSO₄·7H₂O, 246.47 g/mol", "MgSO₄ alone: 120.36 g/mol", an empty flask tagged "goal: 0.0500 M MgSO₄", the balance "0.00 g"; then the balance "3.08 g" and "MgSO₄ alone: 1.50 g". An empty flask never carries a molarity, only a goal tag.
- Sizes: the flask's bulb radius up to 140 px on `m1`, 118 on `m4`, 125 on `m7`, from the room's height.

**`flask`** (slides 11 to 13): the procedure for 250.0 mL of 0.400 M KCl, then the 1 kg case.
- `parts` (500 ms): a large 250.0 mL volumetric flask with "round bulb", "long neck", "the mark"; a 250 mL beaker, "a beaker's lines are a rough guide".
- `weigh` (900 ms): the balance "7.46 g", grains in the boat. `half` (1,000 ms): the boat empty ("0.00 g"), grains on the flask's bottom, water to about half the bulb. `swirl` (1,000 ms): curved arrows round the bulb, the grains gone.
- `near` (1,000 ms): the level just below the mark; a round inset magnifies the neck, the meniscus curving down, its lowest point below the mark. `mark` (900 ms): a dropper above the neck's mouth; the meniscus's lowest point on the mark. `mix` (900 ms): a stopper in the neck, "turn over several times", "0.400 M KCl".
- `kg/still` (900 ms): the scene changes: a tall-form beaker of water, "1.000 kg of water" (on two lines above the rim), the balance with a boat "58.44 g NaCl = 1.000 mol". `kg` (1,000 ms): the grains gone into the beaker; "1058.44 g", "÷ 1.03621 g/mL at 25 °C", "= 1021 mL", "1.000 mol ÷ 1.021 L = 0.979 M". `flask1` (900 ms): a 1 L volumetric flask at the mark, "1.000 L", "1.00 M". Beaker and flask are drawn on one volume scale (asserted); the beaker's radius up to 100 px from the room's height.

**`ions`** (slides 15, 16): molarity as stacked columns on one vertical scale (0 to 0.80 M, ticked at 0.10 M, the axis title "molarity (M)" horizontal above the axis). The compound's column in `--e`; each ion's column built from blocks as tall as the compound's molarity, as many as the ion's subscript (`--cat`, `--an`); an equation line at the top in 8.2's `EQ()` form.
- `na2so4/still` (500 ms), `na2so4` (1,000 ms): "Na₂SO₄ → 2Na⁺ + SO₄²⁻", the column "0.25 M", dashed slots, then "[Na⁺] = 0.50 M", "[SO₄²⁻] = 0.25 M". `all` (900 ms): the three blocks in an "all ions" column (they fade in place one after another), "0.75 M of ions in all".
- `alcl3/still` (500 ms), `alcl3` (1,000 ms): "AlCl₃ 0.150 M", then "[Cl⁻] = 0.450 M". `total/still` (500 ms), `total` (1,000 ms): (NH₄)₂SO₄ 0.120 M, then 0.360 M of ions in all. Each ion's charge is in its name (said in the notes).

**`dil`** (slide 17)
- `same/still` (500 ms): one square "100 mL" at the left of a row of four (the three to its right dashed and empty), 8 solute particles; the chip "8 particles before" from this stage on. `same` (1,000 ms): the outline grows to "400 mL", the 8 particles 2 a square, "8 particles after".
- `pipette` (900 ms): the scene changes: a bottle "stock: 2.00 M KCl" (`--conc` deep); a 25.00 mL volumetric pipette with its filler, vertical, its tip inside the neck of an empty 500.0 mL flask; "V₁ = 25.00 mL", "M₁ = 2.00 M". `fill` (1,000 ms): the pipette lifted away, the flask at the mark, `--conc` pale (one twentieth of the stock's strength), "V₂ = 500.0 mL", "M₂ = 0.100 M", and in `--muted` "water added: about 475 mL".
- The dashed squares are drawn as paths (the recorder skips `strokeRect`); the flask's bulb radius up to 110 px.

**`serial`** (slides 18, 19): flasks in a chain on a bench, arrows from source to target, each with the volume it carries.
- All five flasks are 100 mL flasks of one size; a flask that gives some of its contents stands below its mark by that volume (asserted).
- `stock` (500 ms): the label on three lines "stock", "1,000 mg/L", "fluoride" (`--conc` deepest; from `step2` "stock" over "1,000 mg/L"). `step1` (1,000 ms): one pipette (vertical, its filler on top, its tip in the target's neck), an arrow "10.0 mL" to a flask "100 mg/L", "÷ 10: a factor of 10".
- `step2` (1,000 ms): the step-1 chip and pipette fade; arrows "1.00 mL", "2.00 mL", "4.00 mL" to three flasks "1.00 mg/L", "2.00 mg/L", "4.00 mg/L"; no factor chips (the prediction stands on this stage). `times` (800 ms): "÷ 100", "÷ 50", "÷ 25" at the arrows' ends; under the standards "10 × 100 =" over "1,000 times", and so on.
- `acid` (900 ms): the scene changes: a volumetric flask with water to about half its bulb; a pipette with its filler, "a concentrated acid", its tip inside the neck and above the water; "acid into water, slowly". No numbers, no acid name. Caption: "In this course, a concentrated acid is diluted only on paper."
- `ex/ido` (500 ms): a bottle "stock: 1.50 M KNO₃", a pipette "? mL" in the neck of an empty 250.0 mL flask tagged "goal: 0.300 M KNO₃". `ex/wedo` (800 ms): "stock: 1.00 M", "10.00 mL" to a 100.0 mL flask "? M" (which then stands 10% below its mark), "10.00 mL" to a 250.0 mL flask "? M". The example's solutions are clear (no tint, no caption).
- Sizes: the chain's flask radius 56 px, the pipette's low point 60 px above the bench line.
- Slide 19 draws its solutions pale blue, without the tint code, as slide 11 does. Slides 17 and 18 announce the code on each frame.

## The color code

Everything of `handoff-8-1.md`, "The Unit 8 color code", and `handoff-8-3.md`'s `--temp` stays. 8.6 declares in `parts/lessons/8-6/css.css` (lines 11 and 12):

| meaning | token | light | dark | always with |
|---|---|---|---|---|
| temperature | `--temp` | #b05500 | #ff9a52 | "at 25 °C" (slide 12 only) |
| a solution's concentration, as a tint | `--conc` | #8848cc | #b98af0 | the molarity or mg/L written beside it; mixed from `--solvent` toward it (`f-c1` 25%, `f-c2` 55%, `f-c3` 100%), deeper for more concentrated |
| the hook's dyed plant food | `--dye` | #3f8a1c | #7fd65a | the words "one capful" and "deep" or "pale" in the notes |
| concentration: M and mg/L | `--e` | #7a2fc0 (shared) | #cc99ff (8.1's dark value) | the unit M or mg/L |

Contrast, from `chem.js` in each theme, measured again on the final deck in the final step (`workshop/artifacts/02/contrast.txt`, every row of step 01's sheet, the same values); text colors need 4.5:1, the fills `--conc` and `--dye` 4.2:1 (never text), `--conc` on `--solvent` 3:1:

| pair | light | dark |
|---|---|---|
| `--ink` on `--solvent` | 11.24:1 | 9.61:1 |
| `--ink` on `--solute` | 11.05:1 | 8.23:1 |
| `--temp` on `--slide` | 4.97:1 | 8.44:1 |
| `--e` on `--slide` | 6.88:1 | 8.08:1 |
| `--temp` on `--card` | 5.07:1 | 7.43:1 |
| `--e` on `--card` | 7.01:1 | 7.11:1 |
| `--conc` on `--slide` | 5.36:1 | 6.72:1 |
| `--conc` on `--card` | 5.46:1 | 5.91:1 |
| `--dye` on `--slide` | 4.23:1 | 9.85:1 |
| `--dye` on `--card` | 4.32:1 | 8.67:1 |
| `--conc` on `--solvent` | 4.41:1 | 4.22:1 |

Hue: `--conc` is 1.9° (light) and 2.4° (dark) from `--e`; `--dye` is 61° (light) and 53° (dark) from the nearest code hue (`--muted`).

Rules for later decks:
- `--conc` is a code, never a fact: fluoride and KCl solutions are colorless, and the captions say so whenever the tint shows.
- `--conc`'s hue is within 3° of `--e`'s, so a tint and its M or mg/L read as one meaning; `chem.js` checks it.
- On the cards, number values stay `--ink`; the colors are on the canvas and the legend (slide 5: `i.i-e`, `i.i-mol`, `i.i-v`).

## Data

`facts.js` copies the lesson sheet's data ("Data the deck may use", from `unit8/lesson-8-6.html`): the course molar masses, the worked examples `we1` to `we15`, the 1 kg case (USGS Bulletin 1421-C density, 1.03621 g/mL at 25 °C: 1058.44 g, 1021 mL, 0.979 M), the High Plains wells (USGS, 2001: 48 wells, 16 at 4 mg/L or more), the EPA Method 9214 stock and standards. Every number on a slide is on one of 149 `NUM` lines of `facts.js` that recomputes from the data, or is not a quantity (a timer, a step or question number, an objective code, a slide list): `chem.js` fails on any other digit, in the text or a check's feedback.

## Bench and checks

- The bench (`gen_scratch.py` → `scratch.html`, `scratch-check.js`): one scratch slide per stage, in the room the deck gives it (`ROOMS`: b10 and b20 for `m1`; b11 and b21 for `m4`, `m7`, `hyd`, `dil`; b21 for `words`, `liter`, `half`, `kg`, `flask1`; b12 for the chain; the example room for `ex`): 597 checks PASS. `suite.py 8 6 --deck <scratch> --only walk,layout,contact`: 3 of 3 (60 states, 0 overlaps). Sheets in `workshop/artifacts/01/bench-*.jpg`.
- **Physical sense**, asserted from each stage's recorded geometry (2,778 assertions, `workshop/artifacts/01/geometry.txt`): every liquid inside its vessel's inner outline and below its rim (and a pixel test of each flask's fill: full width below the neck); a volumetric flask's bulb wider than its neck, its mark on the neck; the level at the mark on every "to the mark" stage and below it on `near`; the meniscus curving down, its lowest point on the mark on `mark`; a pipette vertical, its filler on top, its tip inside the neck's inner width and above the liquid, never crossing a glass wall; a stopper in the neck's top; every vessel and the balance on the bench line (1 px), a boat on the pan; the balance display the stage's stated mass; a cap above its rim and its pour inside; a bucket's handle meeting its rim at both ends; on `top` the two big buckets' levels equal and the small bucket empty; on `sample` 48 icons, none overlapping, 16 marked; every `serial` arrow from its source flask to its target's neck; a giving flask below its mark by the volume it gave; the 1 kg beaker and the 1 L flask on one volume scale (beaker volume ÷ flask volume = 1.000 or 1.021).
- `chem.js`: 436 checks in each theme (71 host-frames, 189 frames), the stack guard among them (below, "For the kit's owner"): the lesson page's data and sheet items; the 12 checks (letters, one right option, feedback, the sheet's right option, 30 words or fewer); the 46 stages placed in the plan's order, every moving stage entered from its still; the numbers; predictions before outcomes and no cue naming an outcome; the glossary and its Spanish; no later-lesson word; the notes, timers, Honors (slide 18's notes only) and safety lines; the color code's contrast and hues.
- `zoomchecks.js`: 21 explicit checks (71 host-frames, 34 cover frames, 11 lone checks and slide 11's side check, 49 caption rows, 48 model captions, the cards and rows of slides 1 to 5, 12 to 14, 19 to 26, the sub-units of every animation).

## Blueprint lines this lesson added

Added in the final step (brief 02) to `unit8/blueprint.html`, Unit 6 form, 10 lines changed, LF kept, no audit edited (`workshop/artifacts/02/blueprint-edits.diff`):
- the Teach line: "Teacher decks of 26 slides in Lessons 8.1, 8.2, 8.3 and 8.6;";
- the `l86` objectives table: the header cell `<th style="width:12%">Slides</th>`, and the last cells 8.6.1 "6 to 10", 8.6.2 "11, 12", 8.6.3 "15, 16", 8.6.4 "17, 18";
- the `l86` "Models and missions" card, after the item-bank line on the same line (as 8.3's): `<li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li>`;
- the matrix: "Deck 8.6, slides 6 to 12, 15, 16" (the C.11(E) row) and "Deck 8.6, slides 17, 18" (the C.11(F) row), each as a fifth cell;
- the note under the matrix: "(Lessons 8.1, 8.2, 8.3 and 8.6 so far)".

The 8.4 and 8.5 workshops edit the Teach line and the note on their own branches; the merge joins them. `XCHECK_DRY=1` on all 27 registered decks before and after: only the `l86` block changes, and it finds every item (the deck line, the four slide cells, the two matrix cells, each row's slides equal to the union of its objectives' slides). xcheck on the repo blueprint: 8.6 115 of 115; 8.1 107, 8.2 111 and 8.3 106, as at their merges. The registry's `checks` is 11 (xcheck counts the slides with a check; slide 11 holds two, as 7.5's slides 16 and 18).

Left for merge prep (the orchestrator's): `"8.6": "slides-8-6.html"` in the `"slides"` map of `mockups/ui2/units/8/unit.json`, and the Slides links on the unit page's 8.6 tile and the lesson page's top bar. The README lines are in (brief 02).

## For the kit's owner: an overlap the layout audit does not see

The layout audit does not compare the children of one `.stack`, so two lines shown together in one band count as 0 overlaps.
- **Why.** The shared head puts every child of a `.stack` in one grid cell (`parts/shared/01-head.html`: `.stack{display:grid;min-width:0}`, `.stack>*{grid-area:1/1}`), so a frame can swap one line for the next in the same place. A frame that shows the new line without hiding the old one draws both on top of each other. The audit's DOM pair test skips a pair when one box lies inside the other within 2 px (meant for a line inside its card), and two lines centred in one cell are such a pair.
- **Met twice.** 8.6's slide 3, frame 2 (review 01): `s03-l1` ("A lab compares each sample with standards of known concentration.") over `s03-l0` ("In 2001, 48 wells …") in the launch band; fixed in round 01a by hiding `s03-l0` on that frame. 8.4's slide 3 had the same fault, in its own workshop.
- **8.6's guard** (`parts/lessons/8-6/chem.js`, round 01a) guards this deck only. Block B calls `Deck.go(s,f)` on every frame and records each `.stack` of the slide with more than one child shown, by block B's own test of shown (computed visibility `visible`, no ancestor with `display: none`):
  ```js
  const vis=window.__vis=e=>{if(!e||!e.isConnected)return false;if(getComputedStyle(e).visibility!=='visible')return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement)if(getComputedStyle(x).display==='none')return false;return true};
  stacks:[...S.el.querySelectorAll('.stack')].map(st=>({id:st.id||(st.closest('[id]')||{}).id||'?',shown:[...st.children].filter(vis).map(c=>c.id||c.className)})).filter(x=>x.shown.length>1),
  const STK=FR.filter(x=>x.stacks.length).map(x=>`s${x.s}f${x.f}: `+x.stacks.map(k=>k.id+' shows '+k.shown.join(' + ')).join('; '));
  ok('every frame: each stacked band shows one line at a time',!STK.length,STK);
  ```
  It fails the unfixed deck (ffd0436) at s3f2 only, `s3f2: s03-band shows s03-l0 + s03-l1`, and passes the deck since 01a (`workshop/artifacts/01a/stack-guard.txt`). It is stricter than an overlap test: it fails any `.stack` that shows two children, also one that a lesson's CSS lays out as a column (8.6's `.ptrow.rows>.stack`; no 8.6 frame shows two of its children).
- **A kit fix for every deck**, one line in `audits/layout.js`'s DOM pair loop, right after `const c=cut(A.r,B.r);`: two boxes in different children of one `.stack` that cut each other are an intersection, even when one lies inside the other.
  ```js
  {const k=A.e.closest('.stack');if(c&&k&&k===B.e.closest('.stack')&&[...k.children].findIndex(x=>x.contains(A.e))!==[...k.children].findIndex(x=>x.contains(B.e))){hits.push({kind:'dom',a:A.kind+' '+nm(A.e),b:B.kind+' '+nm(B.e),ox:c.ox,oy:c.oy,ra:A.r,rb:B.r});continue}}
  ```
  Tried in brief 02 on a scratch copy of the audit outside the repo (the kit's audit is not edited): on ffd0436 the layout audit fails with one intersection, `s3f2: text #s03-l0 "In 2001, 48 wells in Texas and …" ∩ text #s03-l1 "A lab compares each sample with…" (1408 × 129 px)`; on the accepted deck f5d3bc6b it passes, 0 intersections on 3,540 boxes. No other deck was run with the line: before adopting it, the kit's owner reruns every registered deck's layout audit.

## What later decks copy from 8.6

- **The `sim86` contract**, unchanged from `sim83`: copy it whole and rename it; replace the animations.
- **The volumetric flask** (`vflask` in `sims.html`): round bulb, long neck, one mark, the volume on the bulb, its fill path full width below the neck, the meniscus inset, the stopper, the dropper and the pipette with its filler; each with its geometry record (`geo`) for the bench assertions. Copy them with `scratch-check.js`'s physical-sense block.
- **The ion columns** (`ions`): any compound's ions on one molarity scale, from the subscripts.
- **The checks**: `facts.js` (`NUM` lines), `chem.js` and `zoomchecks.js` follow 8.3's pattern; replace the data and the assertions.

## Layout lessons of this render

1. **Size a drawing to its room.** The walk's one-third emptiness gate counts a canvas as one box, the union of its drawn shapes and labels with 12 px around it. Fixed sizes left more than a third of slides 7 to 9, 12, 17 and 18 empty in the taller rooms (up to 76%, slide 17). Each painter now takes its sizes from `R.H`, with a cap: the bulb radius up to 140 px (`m1`), 118 (`m4`), 125 (`m7`), 110 (`dil`), the 1 kg beaker up to 100. Slide 18's first frame stands at 33% (the gate's edge): the stock alone on the bench.
2. **The recorder skips `strokeRect`.** `drawn()` records paths, `fillText`, `fillRect` and `rrect`, so the dashed squares of `dil` were invisible to the emptiness measure. Draw an outline as `beginPath(); rect(); stroke()`.
3. **Pick the band by the caption lines.** When every caption of a slide is one line, the `b11` band (106 px) gives the picture 62 px more than `b21` (168 px) (slides 8 and 17 moved).
4. **A caption row needs about 25 characters for the zoom** (8.1's lesson 3). Three of the plan's rows ("What is its molarity?" twice, "0.75 M of ions in all.") filled 52% to 55% at the 2.2 cap; each was given its full sense (the report lists them).
5. **The 35-word gate on a checkpoint.** The sample frame counts the whole sample, and the self-check frame counts the prompt with the criteria. The plan's slide 21 sample (four frames filled in) ran 42 words: write the frames short enough that the filled sample is 35 or fewer, and the criteria as three-to-six-word questions.
6. **Rule cards and the register grade.** A two-sentence rule with "soluble", "ionic", "molarity", "subscript", "serial" or "dilution" passes grade 8 only with short other words: one swap does it ("every step" → "each step", "comes apart" → "splits").
7. **The 34 px floor holds on crowded cards.** Slide 21's write card overflowed by 28 px at the default 38 px; its frames went to 36 px and its bank to 34 px with less padding, never under the floor.
8. **A cue must not name the outcome** (8.3's lesson 4): slide 6's cue "still 1.00 M" became "half the volume".
9. **Physical sense needs pixel tests, not only boxes.** The bench's first volumetric flask filled its bulb only as wide as its neck; the geometry boxes were right, and only a pixel test of the fill (full width below the neck, 42 flasks) found it. Compare vessels on one volume scale (the 1 kg beaker and the 1 L flask), and let a flask that gives some of its contents stand below its mark.
10. **Lines in one `.stack` are not tested for overlap.** The layout audit does not count overlaps between children of one `.stack`. A frame that shows a new line must hide the old one, and 8.6's `chem.js` guards this.
11. **A working on screen keeps its break points** (final step, the audit gaps). `nb_text` joins every operator to its neighbours with no-break spaces, so a caption row or an answer line that is a whole working becomes one unbreakable run. It fits the projected slide on one line, but the zoom cannot wrap it: under `--strict-gaps` the zoom audit's bare-text check (gap B) found three caption rows running past the slide at 1920 × 1080 (s9f3 `s09-p2` 1,068 px, s10f3 `s10-p2` 38 px, s17f6 `s17-p5` 270 px), and then slide 9's answer line `s09-ans` 2 px out of its zoomed unit at 1366 × 768. Each now goes through `eqline()` (a break only right after each "=", the teacher's equation rule): unzoomed it is still one line in the same box, in both themes; zoomed it wraps after an "=". Put every working through `eqline()` (a check's answer as `'A. ' + eqline(…)`), not only the we-do lines.
