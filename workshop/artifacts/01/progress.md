# Brief 01 (deck 8.3): progress

phase: P1 (bench) done 2026-12-24; P2 (deck) next
last passing check: the bench, `scratch-check.js` PASS 460 checks; `suite.py 8 3 --deck <scratch> --only walk,layout,contact --theme light` 3 of 3 (walk 49 states, layout 0 overlaps, max empty 31% on the seed drop); sheets and logs in this folder
next step: P2 step 3, `gen_slides.py` for the 26 slides of plan section 5; then `chem.js`, `zoomchecks.js`, `budget.json`; registry `"built": true`, `mentions`, check `keys_cfg` and `extras_cfg`; `build.py 8 3`
how to rebuild the bench: `cd tools/slides-kit && python3 build.py 8 3 --scratch --out <scratchpad>/scratch83.html`, then `DECK=<that> OUT=<dir> node parts/lessons/8-3/scratch-check.js` (about 4.5 min)
done early: the registry's 8.3 entry is appended (`"built": false`, so `--all` skips it); the scratch build needs it. keys_cfg and extras_cfg are 8.1's values, provisional until the deck is built.
bench rooms (gen_scratch.py ROOMS) are guesses at the deck's rooms; the deck walk decides.
open doubts:
- the bench checks changes only within one slide's group of curves stages (window.__data83.groups): a curves stage on another slide is entered at rest, never changed to.
- flat/q's four dots are hollow rings (at 20 °C the KNO3 and NaCl points are 6 px apart).
- the cooling drop is an arrow down from the 60 °C point to the 20 °C level, then a dashed guide to the 20 °C point; the point runs down over the first 55% of the change, so the 20 °C chip and the words arrive after it.
- additions to report: the bowl of sugar in sat; the "60 g at 50 °C" chip in above; the bus stop sign's "bus stop".
other branches: origin/claude/workshop-unit8-8-2 exists (plan rev 2: hook a hair dryer by a sink, meter, cell, dissoc, acid, bars); no hook, worked example or check repeats 8.3's. 8-4 to 8-6 absent.
