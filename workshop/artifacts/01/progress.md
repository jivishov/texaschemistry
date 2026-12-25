# Step 01 (deck 8.5): progress

phase: P2 done (deck built, unit8/slides-8-5.html md5 a663e3df263baedc34f2b474bfbc1bcf), P3 next
last passing checks (scratch deck /tmp/claude-0/s/848849661017/scratchpad/impl85/deck/slides-8-5.html):
- chem.js light and dark: PASS 353 checks, 44 host-frames, 182 frames
- readability PASS; walk light PASS (max empty 31%); timing 46.5 / 46.75; keys, back, print, extras, fonts, supgap PASS (first quick run)
- light suite on the scratch deck before the last caption fix: 15 of 16 (zoom failed only on s18 f7/f8, the heater caption at 55%; the caption is now "An illustration of a water heater, not to scale.", to be confirmed in P3)
P1 (done, pushed in 6bb20991): scratch-check.js PASS 287; bench suite 3 of 3; 26 registered decks byte-identical.
next steps:
1. finish the light suite on the scratch deck (`suite.py 8 5 --deck <scratch> --out <scratchpad>/suite4 --theme light`), fix the deck.
2. registry 8.5 entry: "mentions" from `MENTIONS=<scratch json> python3 gen_slides.py`, then "built": true; `python3 build.py 8 5`.
3. commit "[implementer] 01 checkpoint P2: deck built" (parts, registry, unit8/slides-8-5.html, this file), push.
4. P3: full light suite on the repo deck (matrix off), xcheck on a scratch blueprint copy (XCHECK_DRY=1 first), bench suite again
   (the tubes, plate, lattice and road were changed in P2), nowrap check at 2.2 zoom, build.py --all md5s, sheets, handoff, report.
how the sims are made: from P2 on, sims.html is edited directly (impl85/part85.js and impl85/assemble.py in the scratchpad are
stale: do not rerun assemble.py). gen_slides.py writes slides.html and budget.json.
scratch build: `python3 build.py 8 5 --out /tmp/claude-0/s/848849661017/scratchpad/impl85/deck/slides-8-5.html`;
bench: `python3 build.py 8 5 --scratch --out /tmp/claude-0/s/848849661017/scratchpad/impl85/bench/scratch-8-5.html`, then
`DECK=<that file> OUT=<folder> node parts/lessons/8-5/scratch-check.js`.
P2 changes to the P1 animations (for the report): tubes: tall tubes for shake/still and shake, the picture steps back to shorter tubes
for amounts (chips under them), so the frames meet the 33% emptiness gate; plate: "rows: nitrate solutions", "columns: sodium salts"
under the chips in every stage; lattice: centered, up to 0.46 px/pm, the Cl⁻ chip left and the Ag⁺ chip right; road across (slide 17):
larger boxes, chips value over formula, the reaction's equation above the road; heater caption "An illustration, not to scale.".
wordings cut from the plan so far (for the report): s06 why card (crystals like); s09 check options formulas only, one row; s20
self-check row; s22 prompt "FePO₄ forms." (grade 8.3 > 8 with "precipitates"); s25 target 8.5.4 "; explain"; s26 Next line without
": molarity and dilution" (kept in the note; prose grade 10.7 > 8).
open doubts (for the report):
- the plan says "30 stages"; its section 4 lists 3+2+3+6+3+1+5+5 = 28. Built 28; the P1 commit says 28.
- the registry entry is committed with P1 (with "built": false) so the bench can be rebuilt from the checkpoint.
- the mix pour and mix none are crossfades (straight paths between beakers cross each other); the solid's movers placed by a search.
- the road runs down, not across, in slide 19's 808 px column.
- the soap tail is shortened (12 zigzag segments, not 17 bonds); Na+ beside each head.
- views/shells.py copied from 8.1 as the brief asks, though the lattice uses views/lattice.py only.
- keys_cfg and extras_cfg in the registry are the implementer's choices (the plan names none).
scratch folder: /tmp/claude-0/s/848849661017/scratchpad/impl85/
