# 02d progress

- [x] Read brief 02d; base c3a5c84, deck d3ae7f9e (200 frames, 88 stages); copy kept in scratch.
- [x] Probe: the weld room changes when the band `s18-roww` arrives (drawing ~50 px lower without it), so the band shows on the start frame and only its caption `s18-pw` arrives with the pour.
- [x] gen_slides.py: slide 18 f8 = start frame (`s18-weld:clamp`), f9 = play frame (`s18-weld:pour`, shows `s18-pw`), minutes 0.25 + 0.25.
- [x] Checks: chem.js (slide 18 frame order, cue, notes; the press check on f8/f9, both themes), zoomchecks.js (weld frames 8 to 10, chip 9 and 10, caption 9 and 10); facts.js unchanged (stage-based). sims.html: railWeld meta `pourF`.
- [x] Bench: clamp gets the room b1 (91 scratch slides); scratch-check PASS 820 assertions.
- [x] Scratch build d93c0e74 (201 frames): probe f8 clamp room band, caption hidden; f9 pour, caption shown; same host size and band. Text diff only slide 18.
- [x] Quick suite on the scratch build: keys, chem (327), timing 45.75/45.75, zoom light/dark (201 frames) all PASS. New chem on the old deck: FAIL (2), the two new slide 18 checks.
- [x] Repo build d93c0e7477e6e939b0af26356cbe36fc, 375343 bytes (same as scratch). Text diff only slide 18 (textdiff/). Searches 0 and 0.
- [x] Handoff: 201 frames, slide 18's two frames, 91 scratch slides, 820 assertions, 201 frames in the equation check.
- [ ] Full suite: started (suite02d)
- [ ] Artifacts (after the suite)
- [ ] build --all
- [ ] Report
