# final02 progress (step 02, deck 2.2 final)

Start: HEAD 7783dcf0, branch workshop/unit2-2-2, git status clean.

## Sub-steps
- [ ] reading list
- [ ] report skeleton
- [ ] R1 cause
- [ ] R1 fix + assertion + audits + frames
- [ ] T1
- [ ] T2
- [ ] F1
- [ ] F2
- [ ] F3
- [ ] F4
- [ ] report final

## Notes
- [x] reading list done (brief, review/report 01, plan 3/4/9/10/11, impl01 progress, handoff-2-1, template, RULES/KIT/FINAL)
- R1 finding: rest state of s12f7 correct (r1/rest-light-s12f7.png: 12 protons, line "12 protons: a different element, not a sodium ion",
  chip magnesium only, charge +1, needle +1). Walk waits fixed 1100 ms (walk.js) -> ALL 9 plays (fire 2400, fields 1800, knock 2400,
  addp/addn 1600, na+/proton/mg2+/o2- 1600) captured mid-play in kit-out-22c (montage final02/plays-before.jpg). s15f1 mg2+ is NOT at rest
  either (brief's premise wrong: shows "12 electrons", "every proton is matched", Mg, neutral atom, charge 0, needle +2). s12f7 shot needle is
  at ~+1 (not 0 as brief says); label "charge 0".
- R1 plan: all plays 1000 ms (one const PLAY_MS in sims.html; knock T from it); scratch-check PLAY lengths + press times; chem.js new check 16
  (every stage change on a shown host reached by PageDown, at 1100 ms playing() idle and boxes == 3 s). Edit sims.html directly (simparts stale).
- R1 applied: sims.html PLAY_MS=1000 (all 9 plays), knock T=PLAY_MS; scratch-check PM=1000 + press times (500/500/450/300, double 300/600, Back 500, <=600);
  chem.js check 16 (two lines: all 20 changes at rest at ~1100 ms; s12 f7 texts). Bench scratch-check PASS 780 (sc1.txt, scratch22 md5 af52b3dd).
  chem on new scratch deck (deck22.html b6f6708c) PASS 128 (kit-c1); on OLD repo deck FAIL exactly the 8 plays + s12f7 texts (kit-c0) = proof.
- NEXT: T1, T2 (gen_slides.py), rebuild, then real build + audits walk/back/chem/layout/zoom light.
