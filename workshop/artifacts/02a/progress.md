# 02a progress (implementer)

Start: HEAD b1d276d, deck 59b0fc7137194a6bd1c377c33cd8e496 (194 frames). Scratch: /tmp/claude-0/s/320438639231/scratchpad/impl02a

- [x] reading done; before frames rendered (scratch before/, PNG, to convert to JPEG)
- [x] item 2 sims: mgo scene (k 0.79, moves, unitPass badges, canvas step caption); gen_slides s07: band s07-rowm (c3), new frame f6 mgo/form (label form), TIMES s07 4.75
- [x] item 3 sims: halogen k 0.48 (one row, Cl2/Br2 above, bends), silver k 0.52 ([Ag NO3][Cl Na] -> [Ag Cl][NO3 Na], bends)
- [!] item 5: infeasible without lowering FLOOR_EXC (best turn with no H over C: back H 0.766/0.769, ink 1, turn [132,196,76]); methane reverted to HEAD turn; proposal deck in scratch m-ch4-proposal.html
- [x] facts.js (6.1 reading mgo, SCN mirror, STAGES 83, QUESTIONS dots, unitCheck), chem.js (units UQ, STAGES 83)
- [x] item 4 eqwrap in gen_slides (49 equations, nowrap spans .eql/.eqr); item 6 ordl dots
- [x] chem.js equation-line assertion (both themes, every frame; canvas lines), bank readers .bank>span, zoomchecks s7 (+1 frame), gen_scratch (83, mgo c3t room), scratch-check (83, glides 77, mgo motion, unitCheck), budget s07 4.75 (P1 45.75)
- [x] slide 7 band 'c3 tight' (css.css) so the mg card keeps its badge on the mgn frame (f5-f7 as HEAD's two frames)
- [x] railWeld redraw (oblique side view: profiled rails, 3 sleepers, gravel, mold halves + clamps + cup, crucible with lid on a stand, pour glow/sparks/stream/fill 1.6 s, dull red weld); chem PASS 306 (deck md5 c3c61c416b6fb1c5ecd95a37389c43c1)
- [x] mgo break->move bend {"1":{"2.1":[70,10,0,0]}} (the two O crossed); scratch-check PASS 772 (artifacts scratch-check/)
- [x] quick suite light zoom/layout/timing/readability PASS; build --all: 8 reference md5s unchanged; greps 0/0 (removed an ellipsis in a sims comment)
- [x] frames before/after JPEG in frames/ (+ proposal-methane-*); frametext diff in textdiff/
- deck md5 614db689a310e4837d53738127732f73 (370134 bytes); full suite running in bg -> /tmp/claude-0/s/320438639231/scratchpad/impl02a/suite/suite-run.txt
- [x] handoff updated; report 02a drafted (SUITE_PLACEHOLDER / REPO_PLACEHOLDER to fill from the suite run)
- [ ] after suite: sheets (JPEG) + matrix summary + suite-run.txt into artifacts, fill report, git status, no stray processes
- [ ] build, scratch, suite (bg), build --all, frametext diff, greps, artifacts, handoff, report

## Walk fix (after first full-suite try)
- The first full suite failed walk light/dark: #s06-check and #s08-check overflowed their side columns by 7 px (s6f8, s6f9, s8f7, s8f8). Cause: item 4 keeps each equation side whole, so the check question takes 3 lines instead of 2.
- Fix: css.css, option rows of those two checks get 2 px padding top/bottom (was 4); font sizes unchanged. walk light and dark PASS (195 states each).
- Deck now md5 ba87f0e68b532c222408b0afcce92c6c, 370459 bytes.
- Next: full suite `suite.py 6 2 --theme both --matrix` in background (out impl02a/suite2), then build --all md5s, greps, frame-text diff, re-render s6f8/s8f7 frames, fill the report.
