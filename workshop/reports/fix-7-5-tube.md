# Fix round: deck 7.5, slide 17's delivery tube (2026-12-24)

**Merge.** `fix/deck-7-5-tube` into main as **8b80ed2** (`--no-ff`, on main d2ceda2; main had not moved). Branch commits: 1e2ff10 (F2,
fast-forward), 787d1bc (F1 sources and deck), 0c22183 (shots), c358e73 (suite logs, build list, handoff), 69181a8 (merge prep, log).

**Deck md5.** `unit7/slides-7-5.html` old `a13faa8efd6605713ce56fb0f7738c3a` (348,098 bytes, 2,980 lines), new
**`e9fea0b8700cb8a59d2344d22d318b84`** (348,982 bytes, 2,985 lines). `build.py --all`: the other 22 decks byte-identical to the md5
table in `workshop/status.md`. `registry.json` holds no md5 field for any deck, so none was added. The new md5 is in
`docs/handoff-7-5.md` and here. `status.md`'s table still reads `a13faa8e` for 7.5 (not touched, as instructed).

**F1, the tube.** The source and the render agreed with the teacher's question: the tube started above the stopper (`fy0-34`), ran
straight down the inside of the neck to the syringe's height (`by`, about 16 px above the acid) and then sideways out through the
flask's conical wall to the syringe. It is now: open end in the headspace (34 px under the stopper, 70 px above the acid), up through
the stopper, a rounded bend 24 px above it, across and down outside the flask (44 px clear of the glass), into the barrel at its 0
end. The syringe, numbers, text, stages, timing and scale are unchanged. The flask's zoom unit now reaches up over the bend.
Also fixed: slide 26's mission icon `ic-m3` (the same apparatus). Its tube left through the neck's wall of a flask full of acid. It now
has acid in the lower part, a stopper, and the tube from the headspace up through the stopper, bent, into the syringe's 0 end. No other
slide or bench entry draws the apparatus (the bench's three `rxn` stages use the same `sims.html`). Files changed:
`parts/lessons/7-5/sims.html`, `gen_slides.py`, `slides.html` (generated), `unit7/slides-7-5.html`, `docs/handoff-7-5.md`.

**F2.** 1e2ff107 merged as is (fast-forward onto d2ceda2): `mockups/ui2/units/7/unit.json` and `units/8/unit.json`, nothing else in them.

**Checks on e9fea0b8.** `suite.py 7 5 --theme both --matrix`: 23 of 23. Zoom matrix 12 combinations, 3,108 states a theme, 0 fails.
Layout overlap 0 in both themes. chem 216, xcheck 113 of 113, click 59 assertions. Bench (`scratch-check.js`): 400 PASS. Slide 17
was checked by eye at rest (frame 0, `start`) and at its last stage (frame 6, `read`) in both themes, and in the flask zoom.

**Shots, in history at c358e73** (`workshop/artifacts/fix-7-5-tube/`, removed for the merge at 69181a8):
- before: `before-s17f0-light-sim.png`, `before-s17f0-dark-sim.png`, `before-s17f6-light-sim.png`, `before-s17f6-dark-sim.png`,
  `before-s26-mission2.png`;
- after: `after-s17f0-light-sim.png`, `after-s17f0-dark-sim.png`, `after-s17f6-light-sim.png`, `after-s17f6-dark-sim.png`,
  `after-s17f0-light.png`, `after-s17f6-dark.png` (full slide), `after-s17f0-light-zoom-flask.png`, `after-s17f0-dark-zoom-flask.png`,
  `after-s26-mission2.png`;
- logs: `suite-7-5-both-matrix.log`, `bench-scratch-check.log`, `build-all.txt`.
