# impl01 progress (brief 01, deck 6.2)
- [x] Build 0: build.py --all, 8 decks byte-identical (md5s as brief); xcheck dry run saved xdry-before.txt (4.1..6.1 forms) and xdry-before-with62.txt (l62 reads: 21 slides, 15-18/19/20/21, objs "5 to 9","10, 11","12 to 14", matrix "5 to 14"). tools/xdry.py rebuilds XCHECK from registry.
- [ ] Reading phase
- [x] Reading phase (plan, brief, reading RX data, 6.1 sims/gen_slides/css)
- Layout decision (scene slides 7-11,18): main host full body; scene room = left of 691 sidecol and above full-width band (ptrow);
  band = step caption(s) 44px + MODEL (+ION/SOLID) one line each 34px; sidecol = badge + CAP + eq host (2nd rxnTypes instance, col mode) at form;
  check frames: sidecol = rule/check; CAP (+badge) in left-only band. Target rooms: non-ion 717x545, ion ~717x505, thermite ~717x450.
- [x] A1 sims.html: six animations, 80 stages (assembled from build62/p_*.js by build62/mk_sims.sh; never hand-edit sims.html)
- [x] A2/A3 fixes after probe: gen_scratch multi-template rooms (83 scratch slides), railWeld launch geometry, b5 band 226, thin space before state symbols, metalSwap in left region,
      ionText from IONS charge (NO3- -> NO₃⁻), CH4 rigid turn r0 [54,112,20] (methane start: no turn reaches 0.85; FLOOR_EXC 0.1 H .783, 0.4 H .802), methane/hcl/thermite bends re-tuned,
      dark dancer tokens deep tints, CO model facts in meta, ladder/CO chip inset 2-4 px from room edge
- [x] A4 facts.js + scratch-check.js written; scratch-check PASS 678 assertions (sc1.txt)
- [x] A5 bench DONE (11:16 UTC). Fixes: state symbol drawn as its own run (thin spaces are separate blank runs; silver pic eq has a trailing thin space, stPad) so the "(s)" outline encloses "(s)" only;
      scene badges fade out as spheres leave a key and back in at the next (BFADE 6 px; none drawn mid-regroup); partners: where two dancers would pass, every mover fades out/in;
      pattern tiles move on per-letter piece paths (PAT[...].go, tilePath: 'h' row, 'v' column, 'ab'); comb word tiles slide, fade out, products fade in.
      scratch-check.js now also measures every glide with motion on (68 tweens of 74 stage changes, 5 moments each, layout.js overlap()) -> PASS 737 assertions (sc3.txt, sc3/scratch-check-62.json).
      tools/glides.js dense sweep (19 moments per tween): 0 hits (glides2.txt).
      Bench suite (suite-bench.txt): walk, back, fonts, render3d, extras, zoom, layout PASS (overlap 0, no baseline; live 0 frames: 6.2 has no live stage).
      Bench sheets: workshop/artifacts/01/bench/bench-01..07.jpg (80 stages, 195-370 KB). scratch62.html md5 8f7c65694c611833fbceac98e6df2a7d.
- [x] B1 moved (plain mv, unread) + README last line changed
- [~] B (11:40 UTC): gen_slides.py written (26 slides, TIMES p1 45.5 / p2 45.75), budget.json, css-62 deck rules appended; deck built to <scratch>/d62.html (no console errors, no NOFIT).
      Rooms: check frames of slides 10, 11, 18 use left band l3 (CAP + badges; MODEL/ION captions not on check frames) beside a full-height side column;
      slide 12's "some fit none" card is a band caption (tightened: "Some fit two patterns. Some fit none. Then describe what happens."); slide 17's series card is a cover (.scov) over the
      picture area, left of the side column once it opens; slide 18's weld host lies over the scene host (#s18-weld absolute).
      gen_scratch.py rooms now = the deck's 92 (stage, room) pairs exactly (tools/rooms.js; rooms-deck.txt vs rooms-bench.txt); scratch 82 slides; registry bench extras slides 82.
      Re-bench running: sc4.txt (scratch-check), suite-bench2.txt (kit-out-bench2). Then: chem.js, zoomchecks.js, mentions, registry deck values, built true, build.
- [ ] B gen_slides.py / budget / css / chem.js / zoomchecks / registry / build
- [ ] V suite, xcheck, artifacts, md5s, git status
- [ ] Report
- [x] A re-bench with the deck's rooms DONE (12:00 UTC): scratch-check PASS 749 (sc4.txt); bench suite walk/back/fonts/render3d/extras/zoom/layout 7 of 7 PASS (suite-bench2.txt,
      overlap 0, no baseline); bench sheets regenerated workshop/artifacts/01/bench/bench-01..07.jpg (80 stages, 206-361 KB). scratch62.html md5 57fe7b4fb8937448d13badde19c430b3 (82 slides).
- [~] B (12:00 UTC): chem.js written (PASS 298 on <scratch>/d62.html: chem1.txt). Generator fixes: SAFEN co quotes the reading's sentence; check blocks first in show lists (cues "Next ▶ check");
      s06 caption labels "pattern 1..5" (no cue names a type before the check); s13 first row on frame 0 (frame 0 had no zoom unit) TIMES s13 [.5,.25,.25,.25,.25,.5,1.5];
      s19 card "You do: three tasks in your notebook." (fill); s08-p3 and s12-p2 data-zoom="none" (plan captions of 3-4 words fill 52-53% at 2.2x) -> report as deviation.
      Next: zoom2.txt (zoom on d62), zoomchecks.js from kit-out-z2 rec, mentions, registry deck values + built true, build.py 6 2, V1 suite.
- [~] B (11:58 UTC): registry 6.2 mentions (63, multi-line) + extras_cfg {#7.2, #s07-sim canvas, s07-p3, 26} written (built still false). zoomchecks.js written (21 checks;
      tools/zc.js <zoom json> runs it on a rec; on kit-out-z1 only the 3 known-stale items fail). zoom2 (kit-out-z2, d62 md5 57cb2e35...) running; chem1.txt PASS 298 on that same d62.
      Next: zoom2 result -> zc.js on it -> built true -> build.py 6 2 -> V1 suite into kit-out-62.
- [x] B DONE (12:00 UTC): zoom2 PASS (785 states, min fill 61%); zoomchecks.js 21 of 21 PASS on kit-out-z2 rec; registry built true; build.py 6 2 -> unit6/slides-6-2.html
      345222 bytes, 3056 lines, md5 57cb2e353c02cdd1c21d5da3b5e4b475 (= d62.html).
- [~] V1 suite running (12:00 UTC): suite62.txt, kit-out-62. tools/slidetable.py <dump> -> report slide table.
- [~] V (12:08 UTC): walk PASS, back PASS so far. Artifacts staged: workshop/artifacts/01/bench (sheets, bench JSON/logs, scratch-check), xcheck/dry-before*.txt, dry-after.txt (= before-with62),
      measurements.txt (tools/measure_txt.py). Report draft at workshop/reports/01-deck-6-2.md (placeholders SLIDETABLE SUITE REPO DEV OQ; slidetable.md from tools/slidetable.py dump62f.txt).
      Then: suite done -> copy deck artifacts (JPEG sheets, runsheet.pdf, JSON, logs) -> build.py --all md5s (V5) -> kitcheck.txt -> grep ellipsis -> fill report.
- [~] V1 (12:20 UTC): walk, back, fonts, keys, print, render3d, extras, chem (298), timing (45.5/45.75), supgap PASS. readability FAIL: inherent to plan wording
      (check text alone >35 words on slides 10, 11, 18 answer frames; s22 sample frame 47; s19 badge+steps 43; FK of rule cards 8/9/10 and s06 patterns; s05 FK 8.5 from
      the required Spanish terms; 14-word flags on s11 rule, s15/s18 check stems counted with formula fragments as words). Breakdown: budget-over35.txt (tools/budget.js).
      Decision: no wording change (B3 exact; tightening cannot reach the gate); report as the main open question. Waiting: zoom, click, layout, xcheck, contact, zoomsheet.
- [x] V1 DONE (12:16 UTC): 15 of 17 PASS; FAIL readability (inherent, see above) and xcheck (87 of 101; the 14 fails all read the blueprint's old 6.2 numbers).
      zoom 785 states min fill 61%, 23 explicit PASS; layout overlap 0, no baseline, 15 of 15 canvases; click 55 assertions; keys 48; timing 45.5/45.75.
- [x] V4 artifacts copied (deck/: JSON, logs, runsheet.pdf, contact/zoom sheets JPEG <=785 KB, readability-budget-over35.txt; xcheck/xcheck-62.log; kitcheck.txt).
- [x] V5: build --all, 8 reference md5s unchanged, 6.2 57cb2e35 345222 B 3056 lines; git status only allowed paths. V6: no "…" in the deck.
- [ ] Report: fill SUITE and REPO placeholders, add readability analysis + OQ; then final message.
- [x] Report written (12:25 UTC): workshop/reports/01-deck-6-2.md (suite table, readability analysis, xcheck lines, repo state, 13 deviations, 7 open questions).
      Remaining: final short message to the orchestrator.

# Fix round 01a (brief workshop/briefs/01a-deck-6-2-fix.md; step 01 committed 7559e6b; review workshop/reviews/01-deck-6-2.md; plan rev 4 section 6)
- [ ] 1 check frames 10/11/18 (badges off, silver/eqs+solid equation only, new thermite/eqs (81 stages), co caption + canvas CO badge, new check wording, no "mass")
- [ ] 2 other wording (s11 rule, s15 stem, s6/8/9/10 rules, s5 meanings, s19 steps+I do, s22, s23, s24 sample2) + chem.js plan rows
- [ ] 3 s17 beakers fill panel (box before/after)
- [ ] 4 s18 lower Fe3+ badge; badge-gap assertion (scratch-check + chem.js), negative test on step-01 build
- [ ] 5 bench re-run   - [ ] 6 notes   - [ ] 7 build + suite kit-out-62a + build --all; report 01a + artifacts/01a
- [~] 4 (01a): sims.html edited DIRECTLY now (build62 pieces are stale: never run mk_sims.sh again). badgesAt unchanged; new thirdPass() after S.box
      (re-places badges missing the 1/3 rule on 5° rays inside the step-01 scene box, so no sphere moves on screen; BRAY puts thermite's lower Fe³⁺
      at start/break straight under its ion). facts.js: BADGE_GAP, badgeGaps(sc,discs) (discs = instrument's painted badge discs; spheres = facts proj).
      tools/badgegap.js: step 01 bench (scratch62.html) 28 of 47 fail (a01/badgegap-step01.txt) BUT the lower Fe³⁺ passes there (0.30);
      beside the lower Fe no place meets the rule (tools/fe3search.js: left 0.56+, right 0.83+). New build: 5 of 47 fail, all thermite, all need
      the box to grow (top O²⁻ start/move/form, Al³⁺ 5.0 move/form) -> named exceptions BADGE_EXC (like FLOOR_EXC) + report. Next: BADGE_EXC, assertions.
- [~] (01a, resumed after compaction) items 1, 2, 4 code done (sims.html RT rx stages + eqBlock + plan + meta + coPlan/COBADGE; facts.js rxEq/BADGE_*;
      scratch-check.js BG; gen_slides.py + gen_scratch.py regenerated (26 slides; 83 scratch); chem.js PLAN/CK/BAN mass/BGD). Item 3 geo edited
      (MSF 1.2, DW = R.W, head 202). scratch62a.html rebuilt md5 6ec5a440. Next: probe stages, zoomchecks.js, scratch-check, bench, deck, suite.
- [~] (01a) item 3 done: metalSwap MSF 1.2, bw 240, beakers at 19%/81% of the room; ink box (tools/beakbox.js) s17f3 before x 70-715 (44%), after (bench cu/start) 158-1344 (81%); cu/after 78%.
      co/answer: labels 6 px over the pictures (l1 room 6 px short), chip fit check by its real x. silver eqs: stPad (outline cleared "+").
      zoomchecks.js updated (s10 f6-8 equation only, s18 f6-7 equation, s11 f8-9 + status badge). Slide 5 displacement meaning: colon -> period
      (15-word sentence; deviation). Deck readability PASS. Running run_bench01a.sh (scratch-check, negative test, extras direct with bench cfg, bench suite).
- [x] (01a 17:42 UTC) scratch-check on scratch62a: PASS 752 (badge assertion 47 badges at 11 keys, 5 named thermite exceptions). Negative test, extras (direct, bench cfg), bench suite running.
      Report draft could not be written via Write in scratch (harness: subagent report files); deliver report text in the final message if the Write to workshop/reports is refused too.
      Next after bench: suite into kit-out-62a (suite62a.txt), build --all md5s, tools/art01a.sh, tools/frametable.js (SL=5,6,8,9,10,11,15,18,19,22,23,24 RJ=kit-out-62a/6-2/readability.json), beakbox before/after to artifacts.
- [x] (01a DONE ~18:25 UTC) bench 6/6 + extras PASS, scratch-check 752 PASS, negative test FAIL (badge assertion 27 beyond ceilings); deck suite 16/17 (xcheck same 14);
      deck 56cce258 346950 B 3085 lines; build --all unchanged; artifacts workshop/artifacts/01a; report workshop/reports/01a-deck-6-2-fix.md. Final message next.

# Fix round 01b (brief workshop/briefs/01b-deck-6-2-thermite.md; 01a committed 9dfb254; review workshop/reviews/01a-deck-6-2.md F5)
Copy of this file: workshop/artifacts/01b/progress.md (coordinator: copy after every update; a successor may lack the scratch folder).
Scratch = /tmp/claude-0/s/109628809460/scratchpad/impl01. Helper scripts copied to workshop/artifacts/01b/tools/ (see "Helpers" below).
Rulings (coordinator): particle moves in thermite only (Al at start/break, Fe at move/form), every scene rule kept, every move reported;
gap measure stays edge to edge; BADGE_EXC must end empty (no exceptions); add "not between" (b) and show it failing on the 01a build first.
Rules: no git state changes; only tools/slides-kit/parts/lessons/6-2/**, unit6/slides-6-2.html (build.py only), workshop/reports/01b-deck-6-2-thermite.md,
workshop/artifacts/01b/**. Never open rejected decks (unit6/old-slides/*, unit4/old-slides/*, unit5/old-slides/slides-*, unit6/slides-6-3..6-6).
Node: NODE_PATH=/opt/node22/lib/node_modules. Probes/audits need env DECK and OUT.

## Code changes so far (all in tools/slides-kit/parts/lessons/6-2/) — DONE
- facts.js: BADGE_EXC=[] (was 5 thermite entries); new BETWEEN_PAD=12, segDist(), badgeBetween(sc,discs) (exported) = rule (b):
  for each badge disc, min over pairs of spheres outside the badge's particle of the segment distance to the disc centre, minus disc r; pass >= 12.
  SCN.thermite moves: r5 [-625,-287,0], r6 [145,-137,0], p5 [-625,-325,0], p6 [145,-175,0] (same in sims.html SCN).
- scratch-check.js: BG rows merge badgeBetween (margin, pair, between); new assertions: "no named exception (BADGE_EXC empty)";
  "every thermite badge at every key sits between no two other spheres" (TB>=15, all pass); "not between measured on the other scenes and listed"
  (OB>=30, listed not asserted). Console badge lines add "; not between: margin X px (pair)[ (BETWEEN)]".
- chem.js: BTW=badgeBetween over scenesAt; assertion BADGE_EXC empty; assertion every thermite badge on slide 18 passes (b) (BTT>=20), other
  scenes' between ones listed in the message; chem62-deck.json gets between:BTW.
- sims.html: BRAY={} comment; scene(): thermite (BFIX) uses fixPass instead of thirdPass, then S.box re-taken (keys + regroup paths);
  new fixPass(S,ki,lim) (before "draws a scene at key t"): 3 rounds over the key's badges; ok(x,y) = clear 14 px of every sphere, 74 px (2*BR+12)
  from other badges, 3*own gap <= other gap, (b) >= BR+12; rays every 5° from -45° (72 rays), first ok point per ray, score d+e+2*min(s,72-s)+8*gy+gx
  (growth beyond the pre box); if no ray finds one, a 0.5 px grid within 200 px of the particle centre, best = max of min(other/3-own, (b)-BR-12) - growth.
  SCN.thermite bends segment 1 (break->move) re-tuned (old: "0.0":[-35,-114,-87,-70],"1.0":[111,-98,169,-8],"2.0":[-154,-127,-202,-82],"3.0":[112,-126,13,-80],
  "4.0":[34,-15,0,0],"5.0":[96,20,35,27],"6.0":[-12,61,0,52]) new: {"0.0":[-66,-148,-58,-36],"1.0":[73,-125,42,-67],"2.0":[-192,-86,-192,-133],
  "3.0":[142,-153,43,-42],"4.0":[0,-52,0,8],"5.0":[49,27,77,51],"6.0":[-8,65,-5,52]}. Segment 1450 ms, peak 375 px/s.

## Moved particles (thermite only; scale 0.47, view yaw 10° pitch 14°; px in one scene frame: Fe₂O₃ axis x 355.4, upper Fe³⁺ at start y 177.3)
| atom | keys | instance move offset old -> new | pm old | pm new | Δpm | px old | px new | Δpx |
| Al (5.0) | start, break | r5 [-593.2,-372] -> [-625,-287] | (-353.2,-297) | (-385,-212) | -31.8, +85.0 | (191.9,394.9) | (177.2,356.8) | -14.7, -38.1 |
| Al (6.0) | start, break | r6 [113.2,-222] -> [145,-137] | (353.2,-297) | (385,-212) | +31.8, +85.0 | (518.9,381.0) | (533.6,341.6) | +14.7, -39.4 |
| Fe (0.0) | move, form | p5 [-593.2,-372] -> [-625,-325] | (-353.2,-297) | (-385,-250) | -31.8, +47.0 | (191.9,394.9) | (177.2,374.1) | -14.7, -20.8 |
| Fe (1.0) | move, form | p6 [113.2,-222] -> [145,-175] | (353.2,-297) | (385,-250) | +31.8, +47.0 | (518.9,381.0) | (533.6,358.9) | +14.7, -22.1 |
(projection z=0: x_px = 355.4 + 0.46286 x_pm; y_px = 252.5 - (0.45604 y_pm + 0.01974 x_pm). Deck frames: 01a probe Al5 start (193.7,380.4);
01b probe Al5 start (177.2,354.7) — the 01b frame sits 2.1 px higher than the table frame.) Moves are outward AND RAISED (deviation, see below).

## Why raised (deviation; numbers for the report)
- Room slide 18 (sceneRoom): 717 px wide; frames 0-3 band 226 -> 429 px tall; frames 4-5 469. Scene box is one union over all keys -> 429 binds.
- (a) with no exception forces each key's top O²⁻ (4.0) badge above or beside O4 -> lowest possible box top 29.5 (start), 31.6 (move), 36 (form) (tools/o4top.js);
  the built box top is at 21.1 (table frame).
- Outward/lower only (x >= 353.2, y <= -297 pm, mirrored pair), tools/olscan.js (KEY=start|form XMAX=653.2 XS=5 YMIN=-357 YS=3): start needs box bottom >= 462.6
  (Al at x ±523..533 pm; 459.2 only with Al at ±728 pm, 788 px wide > 717); form needs >= 463.6 (Fe at ±503 pm). Height >= 463.6 - 29.5 = 434.1 > 429 at 0.47 (5.1 px over).
  (At the sphere floor k 0.4545 that bound scales to about 419.8 — might fit, not built; scale NOT changed: the brief says report first.)
  At the 01a spots themselves no place meets (a)+(b) for the lower Fe³⁺ (start) or the lower Al³⁺ (form).
- Built (raised): box 490.3 x 423.1, fits at every key.

## Results so far
- thermprobe on 01a scratch (scratch62a-01a.html, md5 221862d2) -> tp01a/; on 01b scratch -> tpb/ ; table tpb/badgetable.md:
  before: (a) fails 5 (start O²⁻ 4.0 0.61; move Al³⁺ 5.0 0.34, O²⁻ 4.0 0.37; form Al³⁺ 5.0 0.43, O²⁻ 4.0 0.58); (b) fails 3 (start Fe³⁺ 1.0 -13.3 (5.0–6.0);
  move Al³⁺ 6.0 -0.7 (0.0–1.0); form Al³⁺ 6.0 -21.7 (0.0–1.0)). after: all 15 pass (a) (max 0.33) and (b) (min margin 12.1, form Al³⁺ 6.0).
- Negative run, new scratch-check on the 01a build: sc01b-neg/scratch-check-on-01a.txt: FAIL (2) 755 — the one-third assertion (5 thermite) and the thermite (b)
  assertion (the three above). DONE.
- scratch-check try 1 (scratch md5 bee69535, before bends re-tune): FAIL (2): thermite break->move overlap rule (pairs 0/2 15.5, 1/6 19.6) -> bends re-tuned. (sc01b-try1/)
- Current scratch: scratch62b.html md5 c8e1acde593b3c9cc44c757374cd7ba9 (build.py 6 2 --scratch --out <scratch>/scratch62b.html); thermprobe all pass, fits true.

## Status of items
- Item 1 moves: DONE (code). Item 2 assertions: DONE (code; negative run done). 
- Item 3 bench: scratch-check on c8e1acde PASS 755 (sc01b/scratch-check.txt; thermite motion 1462 ms peak 375 px/s, overlap excess 0.99 <= 1; (b) other scenes: 32 badges, 14 between, halogen and silver, listed). Bench suite DONE: 6 of 6 PASS, overlap 0 (kit-out-bench01b/suite-bench.txt). (was: run_bench01b.sh (scratch-check -> sc01b/scratch-check.txt; bench suite --only walk,back,fonts,render3d,layout,zoom --theme light
  -> kit-out-bench01b/). Need: every assertion PASS, overlap 0, bench 6/6.
- Item 4: build.py 6 2 DONE (unit6/slides-6-2.html md5 4e7ad758f5ae23984035aa8d2b925040, 350206 B, 3116 lines). TODO: python3 tools/slides-kit/suite.py 6 2 --theme light --out <scratch>/kit-out-62b > <scratch>/suite62b.txt
  (expect 16/17, xcheck the same 14 lines as xfail-01a.txt: compare failing xcheck lines); build.py --all; md5 the eight by name:
  unit4/slides-4-1.html ebd342f1ee0e11c47157141cf3b2a59b, unit4/slides-4-2.html c3fa219a806963f9a66c3baf643153f4, unit5/slides-5-1.html f5bdd830591d8d23583af5409ad4dc98,
  unit5/slides-5-2.html 6e65af0fa5ac3dd4cd087b23cb0120f8, unit5/slides-5-3.html 44876806ce72dfde1cc9639f00d621d2, unit5/slides-5-4.html adb1eab7fade3e6f2f0b30fe42d89e43,
  unit5/slides-5-5.html 4c00c2f2362c353084281678d3145498, unit6/slides-6-1.html be282a45170bddce53d8933fc9af9d36.
- Artifacts TODO: run <scratch>/tools/art01b.sh (copy in artifacts/01b/tools/) after the deck suite. Contents (workshop/artifacts/01b/): deck/ (suite JSON, txt, logs of kit-out-62b/6-2; suite62b.txt), bench/ (kit-out-bench01b), scratch-check/
  (sc01b/scratch-check.txt + json, sc01b-neg/scratch-check-on-01a.txt), badge-table.md (tpb/badgetable.md + positions), moved-particles.md (table above),
  frames/s18f0..f5.jpg (from kit-out-62b/6-2/shots-light/*-s18f{0..5}.png via PIL quality 85), sheets/contact-s18.jpg (tools/sheet.py + tools/tojpg.py, <= 800 KB). No PNGs.
- Report TODO: workshop/reports/01b-deck-6-2-thermite.md per workshop/templates/report.md (Done, Verification, Repo state, Deviations, Open questions);
  include (b) results on other scenes with frames (from chem62-deck.json "between" and scratch-check OB list).
- Final message: deck md5/size, suite verdicts, badge table before/after, moved particles, eight md5s, git status --short, deviations, open questions.

## Helpers (scratch tools/, copies in workshop/artifacts/01b/tools/)
- thermprobe.js: opens DECK with audits/lib open + layout instrument, for each thermite key (start, move, form) Deck.go to the stage, prints fits/room/box,
  atoms (pm via facts.proj, px) and per badge facts.badgeGaps + badgeBetween; writes OUT/thermprobe.json. Run: DECK=... OUT=... node thermprobe.js
- run_bench01b.sh: scratch-check (DECK=scratch62b OUT=sc01b) then suite.py --deck scratch62b --only walk,back,fonts,render3d,layout,zoom --theme light --out kit-out-bench01b.
- eng01b/eng.js: Node module of the scene engine = stub window.Deck header + sims.html lines 21-531 + module.exports={scene,sceneAt,keyScr,segAt,segModel,segStats,motion,...}.
- bends2.js (engine path, scene, GROW, TOL, SEGS): annealing of the bend offsets so no pair overlaps more than at its keys + TOL; START=1 starts from current bends.
- gridok.js / gridbest.js / fe1scan.js / olscan.js / o4top.js: offline badge feasibility searches ((a)+(b)+clear 14) on given atom px.
- tojpg.py (png -> jpg <= 800 KB), sheet.py (out cols width imgs...): contact sheets. art01a.sh: 01a artifact copier (template for art01b).
- Note: orchestrator commits cf2f416/1dee067 snapshot my 01b files (parts match HEAD as of 18:40); git status shows only unit6/slides-6-2.html M and workshop/artifacts/01b/ ??.
- (18:46) Item 3 DONE. Item 4: deck suite RUNNING: suite.py 6 2 --theme light --out <scratch>/kit-out-62b > <scratch>/suite62b.txt. Artifacts written so far: artifacts/01b/thermite/badge-table.md, moved-particles.md, tools/.
- (18:55) report DRAFT written: workshop/reports/01b-deck-6-2-thermite.md with PENDING_OTHER_SCENES / PENDING_SUITE / PENDING_REPO markers to fill after the deck suite (chem62-deck.json 'between' for other scenes with frames; suite table; md5s; git status). Deck suite RUNNING (suite62b.txt).
- (19:08) PENDING_OTHER_SCENES filled from kit-out-62b/6-2/chem62-deck.json (24 of 52 between: halogen s9 K⁺1.0 f0-6, K⁺3.0 f0-6, Br⁻4.0 f0-2, Cl⁻0.1 f3-6; silver s10 Ag⁺0.0 f3-5). chem PASS 301. Suite still running.
- (19:15) Item 4 DONE: deck suite 16/17 (xcheck the same 14 lines, sorted diff empty vs xfail-01a.txt); chem PASS 301; build --all: eight md5s unchanged; deck 4e7ad758 350206 B 3116 lines.
  Artifacts DONE (tools/art01b.sh run; plus frames/s18f2-at-rest.jpg, s18f3-at-rest.jpg via tools/rest18.js on the built deck; deck/xcheck-fails-01b.txt, md5-after-build-all.txt). No PNGs.
  Report DONE: workshop/reports/01b-deck-6-2-thermite.md (no PENDING markers left). Remaining: final message to the coordinator only.
