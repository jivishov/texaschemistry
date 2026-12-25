# Step 02 progress (deck 3.3)

Phase: P1 done (64ee96a), P2 done (1d0f647), P3 in progress (chem.js and zoomchecks.js written, suite running)

## Done
- P1.0 kit check: 32 registered decks rebuilt with --out, all md5s equal to `workshop/artifacts/00/md5-setup.txt` (3.2 at bd5dacca03b256d8fb71ee3c00f0ebbc, step 01); `kitcheck.txt`.
- P1.0 `l33` dry run: identical to `workshop/artifacts/00/xcheck-dry-l33.txt` (deck line 24 slides, cells 5 to 8, 9 to 11, 12 13, 14 to 17, three C.5(C) rows).
- P1.1 `parts/lessons/3-3/sims.html` (marker sims-33): eight animations, 41 stages, built from fragments (3.2's helpers and painter copied, then comb, water, share, graph, ptable, atom, ions, halo). `css.css` (css-33): css-32 lines copied, 3.3 tokens added (--eng #56700a / #c5e06a, --h2o, --lilac, --clw, --brw, --iw, --glass, --comb, --paper; metal uses the shared --metal), `.pwide` for slide 17's wide table.
- P1.2 `gen_scratch.py` (41 bench slides); registry entry appended with `built: false`; bench builds.
- P1.3 `facts.js` (every fact recomputed from the readings) and `scratch-check.js` (3.2's pattern): first run FAIL 12 of 404 (panel margins on comb far, water bemg, atom enLF/enLF2, ions na2; three contrast gates; zoom crops of graph ehal/eg1, atom lose and gain, ions na2, halo rows at 1366). Fixed in the animations (below); second run PASS, 404 assertions. Offline stage facts (stagecheck.js on a meta() dump): 41 of 41; a 5-mutation copy fails 5 (the checks bite).
- Bench suite (before the fixes): walk, back, fonts, layout, zoom, contact PASS; extras FAIL by configuration on the bench (its block ids are the deck's), PASS by hand with the bench's ids. Rerun after the fixes (`bench/bench-suite.txt`): walk 41 states, back, fonts, zoom (234 zoomed states, min fill 63%), layout (0 overlaps, 0 clipped, 41 of 41 instrumented), contact PASS; extras FAIL by configuration again, PASS by hand with `{"hash":"#4.1","canvas":"#x04-sim canvas","block":"x05-d1","slides":41}` (`bench/extras-by-hand.json`). Stage facts on the final bench: 41 of 41 (`bench/stagecheck.txt`).
- P1 artifacts in `bench/`: contact sheet, full-size stills (comb far and near, water g2b and bemg, share pull and diff, ions sum and na2, halo rank, atom gain1), scratch-check logs of both runs and JSON, bench suite log and JSON, meta() dump.

## Fixes made on the bench (look at every stage)
- water bemg: rows of 2 (Be, Mg ringed) and 3 (Ca, Sr, Ba), each row across the room; titles and chips spaced 16 px or more; 10 px kept over row 1 for the ring.
- share: k = 30 px per unit (36 put the pair against fluorine's nucleus); pull arrows bounded so they end before the nucleus; the bond cloud at most .36 --rad (3.2's .46) so the --eng arrows keep 3 : 1 (the gate's constant follows the drawing).
- ptable two: pitch 73 px so the down arrow lane left of the period numbers fits.
- atom: nucleus radius holds the "+Z" em box; titles above the top electrons; gain1 pull arrows outside each new electron. Chips now under each atom's own circle, 6 px under its electrons (they touched the bottom electron); the left atom's "inner electrons" chip goes to two lines when one line would reach under the right atom (a zoom crop is a rectangle); en stages keep 12 px beside the outer electrons.
- ions: rings 58, 76, 96, nucleus 33 px; na2's "level 2: close in" chip 20 px left and 3 px lower (it touched magnesium's ring and the panel margin).
- comb: far position 6 px lower (chip inside the 12 px margin).
- graph: plot top 6 px lower, the y title kept in place (the ring around fluorine's point met the title's crop margin).
- halo: one holder plate per tube; header row 66 px (the colorless chip met row 1's crop at 1366 x 768).
- tokens: light --glass #6b7d87 (walls on water 3.36 : 1), dark --lilac #c4a2ea (flame edge 3.51 : 1).

## P2 so far
- gen_slides.py assembled from six fragments (scratchpad), 25 slides, 175 frames; css-33 classes added (sprite tints, chip.eng, chip.ien2, rampbar.eng, .wk, slide 11's table card), 3.2's slide-17 nowrap rules removed.
- Readability: first run three frames over 35 words (6, 14, 17); cut (report): slide 6 answer line "C. A bonded atom's pull."; slide 14 answer line "A. An electron from each Mg⁺ ion."; slide 17 option A "Its smaller atom pulls a new electron closer and harder." Second run PASS.

- By-eye pass (1920 and 1366, light): two faults found and fixed. Slide 15 frames 5 and 6: caption line l1 stayed visible under l2 and l3 (two lines stacked in one cell), so frame 5 now hides l1 (a stack check over all 175 frames finds no other). Slide 13 frames 1 to 4: with the 90 s timer beside it the bank wrapped to a second line and the third table row ran 3 to 6 px into the footer (layout audit); css-33 gives the question column 55% (the long third question keeps two lines) and the bank chips 32 px with 10 px padding (five words, 3.2 had four). Layout audit now PASS (0 overlaps, 0 clipped).
- `unit3/old-slides/README.md`: the active-deck line changed as 3.2's step did (one line out, one in): 3.3 added to the active decks, only 3.4 left as an earlier version.
- Registry: `mentions` (62, every "slide N" in notes and text, each read by hand), `built: true`; `build.py 3 3` wrote `unit3/slides-3-3.html`, md5 0aeb8e729e434aa93ba2427672831f83 (321929 bytes). No ellipsis in the deck text.

## P3 so far
- P2 committed and pushed (1d0f647).
- `chem.js` written (3.2's pattern, facts.js): first run FAIL 5 of 197, all in the audit itself (the stage id is "enCI" with a capital i; "potassium 496 kJ/mol − ..." read a working as a datum; the CER card's ruled lines are the shared kit's writing lines, so the hatch check reads the lesson's own sims, css and slides; two outcome patterns too wide: slide 1's "Some explode" is the plan's own cover line, and slide 3's "Iodine cleans cuts" is not the slide 7 outcome). Now PASS 197 assertions.
- `zoomchecks.js` written (3.2's pattern, every unit list read from `Deck.zoomUnits()` per frame): 18 checks. A zoom pass found one fail: slide 16 frame 7's caption "Iodine changes neither." fills 57% at the 2.2 cap (too short to reach 60%). First fixed by lengthening it to "Iodine changes neither salt." (a0eae413), then undone: the brief says tighten, never lengthen. Now the plan's text stays and the row is out of the zoom cycle (data-zoom none; 6.2, 6.3, 6.4 and 7.6 precedent for 3-to-4-word captions); zoomchecks asserts it. The suite started on a0eae413 was stopped (mine) before it finished.
- Stage id "enCI" is the plan's own spelling (plan section 4), kept.
- Suite run 2 (deck 5285ed1c, kit-out-33b): 15 of 17 PASS; fonts FAIL (slide 13's bank chips at 32 px, my P2 css: under the 34 px floor); xcheck FAIL 12 of 113, every one on the repo blueprint's old 3.3 lines (expected). Fix: slide 13's bank chips back to 34 px with 8 px padding and 6 px gaps (one line, table 23 px above the footer at 1920 and 1366). Rebuilt: md5 3f6f4e47309ecd3f8512795e2b659739.
- xcheck on the scratch blueprint (plan section 5's 8 lines): 3.3 105 of 105 PASS (walk from run 2); 3.2 dry run reads the same on both blueprints.
- Suite run 3 (3f6f4e47, kit-out-33c): 16 of 17 PASS, xcheck the same 12 old-line fails. xcheck on the scratch copy with run 3's walk: 3.3 105 of 105, 3.2 102 of 102 (3.2 walk run with --only walk); 3.2 on the repo blueprint 102 of 102.
- By hand (byhand.js, 45 frames, 194 zoomed states at 1920 and at 1366, 700 ms): 0 text boxes off screen. By eye on its sheets: slide 17 frame 6's nine zoom units were BLANK (the wide picture .pwide has z-index 1, a stacking context, so the zoomed canvas (z 50) stayed under the slide's zoom backdrop (z 40)); the zoom audit passed it (it measures rects). Fixed in css-33: .slide.zooming .pwide{z-index:auto}; seen fixed (zs17 sheet). Rebuilt: 67e48219696c8f1fb37d012e36160871.
- By eye on run 3's contact sheets: no stacked lines; last-frame footers with a long next-slide cue put the left reference on two lines (kit footer, as 3.2).
- Suite run 4 (67e48219, kit-out-33d, the final deck): 16 of 17 PASS; xcheck the same 12 old-line fails; scratch xcheck 105 of 105 with its walk. Blank scan of its 676 zoom shots: none blank.
- By hand on the final deck: 1920 and 1366, 0 text off screen; optwrap 0 wraps 2 + 1; footer probe: no text outside the footer (s2f4, s6f8 wrap to two lines inside).
- build --all: 31 equal to setup, 3.2 bd5dacca, 3.3 67e48219; 3.1 and 3.2 dry runs unchanged. No ellipsis character in the deck.
- Artifacts copied to deck/ (JPEG under 800,000 bytes). Report written (workshop/reports/02-deck-3-3.md). Checkpoint P3: commit and push; then the hand-back.
- xcheck dry run on a scratch blueprint with plan section 5's lines (8 lines changed): every item found, union of the objectives equal to the matrix rows (6 to 11, 14 to 17).
- Contrast table written (both themes; ramp ends read from the deck's ptable cells).
- Running: the light suite (kit-out-33).

## Next
- Suite verdicts; xcheck real runs (repo blueprint: expect fails on the old 3.3 lines only; scratch copy: 3.3 and 3.2 pass); by-hand nowrap at 2.2; sheets by eye; build --all; artifacts; report; checkpoint P3.

## Physical sense, stage by stage (bench stills at 1920 x 1080, light)
- comb far, near: a comb (spine with grip, teeth hanging down) over a table top; paper bits lie on the table; near: the bits under the teeth are lifted against the tips, the rest stay down; far: tips about 256 px above the table, no bit lifted. Sense: yes.
- water li, cs, g1a, g1k, g1rc: open beakers with a flared lip standing on one bench line, water at the same level in each; lithium, sodium (a melted ball) and potassium float at the surface, rubidium and cesium (denser than water) lie on the floor; bubbles in the water only, lilac flame only over potassium, burst lines only over cesium; labels above, observation chips below the bench line. Sense: yes.
- water g2a, g2b, bemg: group 2 beakers with the metal on the floor of the beaker (they sink); no bubbles for beryllium, three small bubbles for magnesium, more and faster for calcium, strontium, barium; Be and Mg ringed in bemg with 10 px room for the ring. Sense: yes.
- share pair, pull, values, diff, hcl: two nuclei on one axis, the shared pair between them inside one bond cloud; pull arrows above the pair, each pointing to its own nucleus and ending before it, fluorine's thicker; the pair sits off the fixed halfway line toward fluorine (or chlorine) with a bracket for the shift, which grows with the difference (hcl 0.96 shifts less than diff 1.78); nuclei never inside the pair. Sense: yes.
- graph e17, eall, ehal, eg1: Pauling values plotted against atomic number with gaps for the noble gases (no value), rings on F, Cl, Br, I (ehal) and Li, Na, K, Rb, Cs (eg1); axes from 0. Sense: yes.
- ptable encolor, icolor, rcolor, ensum, two: the full 18-column table with f-block rows; shading from data (no value cells left plain); ensum arrows down group 1 and 2 and up group 17 with chips in empty cells; two: the wide table with the group-1/2 and group-17 bands. Sense: yes.
- atom enLF, enLF2, enCl, lose0, lose1, gain0, gain1: rings drawn to scale for the outer circle only (caption says so), the nucleus "+Z" inside its circle, outer electrons on the outer ring, inner electrons as filled rings; lose0: the outer electron on the outer ring; lose1: the electron set apart beside each ion, the outer ring gone, the caption says the ion's size is not drawn; gain: the new electron lands on the outer ring with the pull arrow outside it. Sense: yes.
- ions na1, mg1, mg2, sum, na2: sodium and magnesium atoms side by side, electrons leave outward along arrows; bars on one kJ/mol scale from 0 (496, 738, 1451, 738 + 1451 = 2189 stacked, 4562 for sodium's second); na2's level 2 electron ringed. Sense: yes.
- halo before, cl, br, i, rank: upright test tubes in holder plates, liquid 45% of each tube, one color per tube from the reported results (yellow-orange bromine, brown iodine), no tube on the diagonal ("same halogen"), ticks for a reaction, crosses for none; rank 2, 1, 0 and Cl > Br > I. Sense: yes.

## Open doubts
- none yet
