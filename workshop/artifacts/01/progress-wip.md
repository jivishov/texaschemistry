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
