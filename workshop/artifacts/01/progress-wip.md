# impl01 progress (brief 01, deck 7.4)
## Done
- part 0 kit check: 16 decks rebuild byte-identical (kitcheck/md5-before.txt). xcheck dry run before: kitcheck/xdry-before.txt
- registry 7.4 entry appended (built:false; mentions {} placeholder; keys_cfg/extras_cfg provisional). Original at kitcheck/registry-orig.json
- l74 dry run with entry: kitcheck/xdry-l74-entry.txt = expected (21 slides, 5,6 / 7 to 10 / 11 to 14; C.10(A) 5,6; C.10(B) 5 to 14). Others identical (xdry-with-entry.txt).
## Next
- read 7.1 parts, runtime, audits; build bench (part A)
## Session 2 (after compaction) notes
- Read all 7.1 parts (gen_slides, css, gen_scratch, scratch-check, facts, sims) + runtime canvasSim (line 428).
- Layout decisions (report as deviations):
  - heat wide (s06, s07): band b12, R=1440x505; label row 36 on top; cylinder 444 tall; chips in right column at b.x+1008 (plan: above) ; legend 'nitrogen' under chips
  - heat sum (s14): no chips; label row 60
  - bath: side column (691) shortened above band; band b11/b21; table or Watch card in side column
  - plot: second host .sim.over full wide with band; T axis ~1150, plot h ~449 (<500 plan)
  - tire: s17 band (tire left, plot ~900 right); s18 room ex 835x687; you-do frames hide picture
  - soft: band only; bottle hook room ~1440x476 (bottle ~300-330 px tall, plan ~420); norther launch ~1440x427
- Tools in impl01/tools: tw.js (text widths), wrapm.js (wrap lines), measure71.js, xdry.py
## Session 3
- src/a.js (data+modules), b.js (heat model, HEAT_T fix via enter fallback), c1.js (helpers ring/lamp + bottle, norther, heat), c2.js (bath, plot, soft, tire, D.lesson74) written
- tools/assemble.py -> parts/lessons/7-4/sims.html (pbox copy verified identical). Next: css.css, gen_scratch.py, facts.js, scratch-check.js, build, iterate.
- Session 3: css.css, gen_scratch.py, facts.js (71 ARITH values agree), scratch-check.js written; bench builds (36 slides, no console errors); layouts fixed (bottle balloon hull, plot tick rows, K axis row, tire ex row with 128 px tire = deviation). Running scratch-check + suite next.
- Session 4 (bench): scratch-check.js written and run. Fixes: chip fill 7% (CHIPBG) for --temp contrast; panel-margin insets (norther band, heat pins, bath sensor/chip, tire chips/lamp); heat meta area 1e-6; soft drawn area = printed 4.50/4.00; meta metric precision (bottle box, bandX, soft w/h to 0.01); tire heads {A,B,B0}; sum legend row 64/16. Run 2: 4 FAIL (sum legend 11.9 px, contrast check still at .88) -> fixed; run 3 + suite + extras (bench cfg {"hash":"#9.0","canvas":"#x09-sim canvas","block":"x10-b12","slides":36}) running.
- Deck notes: band lines measured (deck/measure.js): slide 7 f0 line needs tightening ("The same gas at 300 K. The piston is pinned: the box is rigid, fixed in size." fits at 44 px); "Following a line..." and "Absolute zero: ..." need c40.
- NEXT: gen_slides.py (25 slides), budget.json, chem.js, zoomchecks.js, css additions, registry fix.
- BENCH: scratch-check 7.4 PASS 396 assertions (run 3, sc3.txt). Suite (walk..zoom) running -> suite-bench2.txt; extras by hand -> extras-bench.txt.
- Deck design decided (session 4): see deck/ notes in gen_slides.py header. Writing gen_slides.py now.
- BENCH DONE (session 4): scratch-check 7.4 PASS 396 assertions; suite on the scratch deck (light): walk PASS (36 states), back PASS, fonts PASS, zoom PASS (88 zoomed states, min fill 87%), layout PASS (0 overlaps, 907 boxes, live 6 frames), extras FAIL in the suite only (registry extras_cfg names deck ids) and PASS by hand with the bench cfg {"hash":"#9.0","canvas":"#x09-sim canvas","block":"x10-b12","slides":36}. Heat: least gap >= 0, rms max 303 px/s, T within 0.03%, push f400/f200 0.789 (face 0.81), r400/r300 1.293 (face 1.357). Sheets: workshop/artifacts/01/bench/bench-1..3 (669, 557, 290 KB).
## Session 5 (deck fixes)
- Applied walk-1 fixes: cover dq 52px (lesson css), s08 warm caption + c1 kept through baths, s10 warm/hot captions, s11 cards as covers, s12/s13 Watch card flex (.sidecol>.card.steps4), heads w/o "Watch:", stages on f0 (s09,s10 pK,s12,s13,s17), s06 f8/s16 f4 restage removed, s14 h2 58px, s13 last frame cue 'slide 14: One picture', rd/rvt padding.
- s18 f1,f2 restage pm35 (keys audit: zoom on sim stays while frames drive it; as 7.1 s19 f1).
- registry: keys card s18-i (the card shown at CR f3), extras block s06-p4, mentions from deck/mentions.js (deck/mentions.json) — REGENERATE if notes change.
- readability PASS after: I-can 7.4.1 drops "a"; s19 self-check line = plan's sentence only; s23 bank split in 2 <p>; s18 row-3 frame "Fall ="; s13 rule 3rd line = reading's 2 sentences; s13 f6 hides s13-p0.
- Next: walk (kit-out-d4), then scratch-check bench re-run, chem.js, zoomchecks.js, full suite.
- walk PASS (kit-out-d4: 179 states, max empty 31% s10f2). readability PASS.
- Orchestrator remarks (bench sheets) handled: tire frost = pale rim arc on top edge (c2.js); heat ease finishes when host shows again (c1.js wasHid) — probe9: f8 at 400 K/100%; pK label gap was 8 px edge, now 12 (c2.js lineAt, meta ringLabelBox.gap); s14 sum push label: does not fit right of 'free piston' (report numbers: label 400 px, needs x to 1422 > room 1058). TODO: extra JPEG sheet of moving frames at end state (reduced motion) in artifacts/01 + list in report.
- scratch-check re-run after soft/heat/tire/pK: PASS 396 (sc4.txt).
- Next: chem.js, zoomchecks.js, then full suite.

## session 6
- chem.js written (tools/slides-kit/parts/lessons/7-4/chem.js): PASS 204 checks on deck/d74.html (kit-out-c1).
- Next: zoomchecks.js, then full suite, registry built:true, build.py 7 4, part V, end-state sheet, report.
- zoomchecks.js written; zoom light PASS (kit-out-z3, 651 states, min fill 62%), all 17 explicit checks PASS.
- slide fixes for zoom: s08 rdV column widths (rows 39-50% -> 78%), s15 warm-up 38 px (59.6% -> 62%), s09/s10 bands grouped in .capgrp (short lines 53-59%),
  .zflow flex rows for .tbl.tl/.tbl.rvt (s11/s14 rows overflowed margins at 1x).
- chem: crop rule added (glyph-based); em-box-only: s08/s12 tub crop edge through "V = ..." readout em box (glyphs clear by 2 px) -> open question.
- end-state sheets: tools/endstates.js + tools/endsheet.py -> shots/end/endstates-1/2.jpg (regenerate from the final deck).
- Next: registry built:true, build.py 7 4, full suite, xcheck dry run, build --all md5s, artifacts, report.
- full suite restarted on a548ed58 (th 34 px fix after fonts FAIL on 32 px headers); quick audits PASS (kit-out-q1)
## session 7
- fonts FAIL on .tbl.rd th 32px -> 34px (css line 101); deck a548ed58; quick audits PASS (kit-out-q1); full suite re-running -> suite74.txt / kit-out-74
- tables.md (slides, option layouts), canvas-table.md, contrast.md made; artifacts: bench/ (regenerated), sheets/endstates-*, xcheck/, tables/, logs/scratch-check-bench.log
- report written with @@placeholders@@ (fill after suite: SUITETABLE, XCHECKFAILS, XCHECKNEW, MINFONT, ZOOMLINE, CHEMLINE, MD5TABLE, GITSTATUS, DECK*, EXTRAQ, SLIDETABLE, LAYOUTTABLE)
- next: suite end -> copy logs/contact/zoom sheets; xcheck non-dry with scratch bp; build --all md5; fill report
