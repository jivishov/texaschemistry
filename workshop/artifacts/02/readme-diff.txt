diff --git a/tools/slides-kit/README.md b/tools/slides-kit/README.md
index c87711cf..45dadca2 100644
--- a/tools/slides-kit/README.md
+++ b/tools/slides-kit/README.md
@@ -9,6 +9,7 @@ how the decks run, the animation list and the known limitations; `docs/handoff-1
 `docs/handoff-7-6.md` has the same for 7.6 (Dalton's law of partial pressures), with its copy of `pbox`, the two-gas mixture box, and the tube, alone, share, mass, air and vapor models.
 The Unit 2 deck `unit2/slides-2-1.html` (Lesson 2.1, the first Unit 2 deck) is built and audited the same way; `docs/handoff-2-1.md` is its handoff.
 The Unit 2 deck `unit2/slides-2-2.html` (Lesson 2.2, the second Unit 2 deck) is built and audited the same way; `docs/handoff-2-2.md` is its handoff.
+The Unit 2 deck `unit2/slides-2-3.html` (Lesson 2.3, the third Unit 2 deck) is built and audited the same way; `docs/handoff-2-3.md` is its handoff.
 The Unit 3 deck `unit3/slides-3-1.html` (Lesson 3.1, the first Unit 3 deck) is built and audited the same way; `docs/handoff-3-1.md` is its handoff.
 The Unit 3 deck `unit3/slides-3-2.html` (Lesson 3.2, Atomic radius and ionization energy, the second Unit 3 deck) is built and audited the same way; `docs/handoff-3-2.md` is its handoff.
 The Unit 8 deck `unit8/slides-8-1.html` (Lesson 8.1, the first Unit 8 deck; its lesson text is `unit8/lesson-8-1.html`, there is no reading file) is built and audited the same way; `docs/handoff-8-1.md` is its handoff, with the Unit 8 color code.
@@ -69,6 +70,7 @@ history (its first line says so). The examples below write `<scratchpad>` for a
 | `docs/handoff-7-6.md` | the 7.6 handoff (deck facts, timers, animations and stages, the copied `pbox` engine and the two- and three-gas mixture box, the tube, alone, share, mass, air and vapor models, the Unit 7 color code with water vapor's cyan and ring, sizes and the slowdown, the bench and its assertions, limitations, blueprint form) |
 | `docs/handoff-2-1.md` | the 2.1 handoff (deck facts, timers and the clicker map, the nine animations and their stages, the drawn-atom conventions, the Unit 2 color code with its legend and contrast, the Unit 2 cross-check form, the layout conventions, limitations, what 2.2 to 2.5 reuse) |
 | `docs/handoff-2-2.md` | the 2.2 handoff (deck facts, timers and the clicker map, the six animations and their 35 stages, the plays and the rest-capture rule, the Unit 2 color code with `--neu` and its contrast, the drawn-atom conventions added by 2.2, the Unit 2 form for the shared section `l25`, limitations, what 2.3 to 2.5 reuse) |
+| `docs/handoff-2-3.md` | the 2.3 handoff (deck facts, the 8 checks on 6 slides and why the registry says 6, timers and the clicker map, the seven animations and their 24 stages, the two plays and the rest-capture rule, the color code (2.3's CPK constants; isotopes of one element in its color, the second one ringed) with its contrast, the drawings and their geometry assertions, the data and its sources, the Unit 2 form for `l25`, the layout lessons (cognates and isotope names held whole, numbers kept with their units), nowrap text the zoom audit does not measure, limitations, what 2.4 and 2.5 reuse) |
 | `docs/handoff-3-1.md` | the 3.1 handoff (deck facts, timers, the eight animations and their stages, the table geometry and the wide layout, the Unit 3 color code with its legend and contrast, the data from the reading (`facts.js`), the bench, limitations, blueprint form) |
 | `docs/handoff-3-2.md` | the 3.2 handoff (deck facts, timers, the six animations and their 42 stages, 3.2's color additions (`--rad`, `--ien`, `--pom1`, `--pom2`, the ramps and the ring halo) with contrast in both themes, the atom model's geometry, the to-scale rules and the bench's geometry assertions, gaps not zeros, the cover's line under the driving question, the layout lessons, what 3.3 and 3.4 reuse, blueprint form) |
 | `docs/handoff-8-1.md` | the 8.1 handoff (deck facts, timers, the nine animations and what each of their 45 stages shows, the Unit 8 color code with its contrast, the data and where it comes from, the bench, the blueprint form and the lines each later lesson adds, what to copy for 8.2 to 8.6, the layout lessons of the first render) |
@@ -104,6 +106,7 @@ python3 build.py 7 5                                   # 7.5 -> unit7/slides-7-5
 python3 build.py 7 6                                   # 7.6 -> unit7/slides-7-6.html
 python3 build.py 2 1                                   # 2.1 -> unit2/slides-2-1.html
 python3 build.py 2 2                                   # 2.2 -> unit2/slides-2-2.html
+python3 build.py 2 3                                   # 2.3 -> unit2/slides-2-3.html
 python3 build.py 3 1                                   # 3.1 -> unit3/slides-3-1.html
 python3 build.py 3 2                                   # 3.2 -> unit3/slides-3-2.html
 python3 build.py 8 1                                   # 8.1 -> unit8/slides-8-1.html
@@ -157,6 +160,7 @@ Lesson 7.5 (built, `unit7/slides-7-5.html`): `01-head-75`, `02-runtime`, `02b-sh
 Lesson 7.6 (built, `unit7/slides-7-6.html`): `01-head-76`, `02-runtime`, `02b-shared`, `sims-76`, `slides-76`, and the CSS marker `css-76` (it has a `css.css`).
 Lesson 2.1 (built, `unit2/slides-2-1.html`): `01-head-21`, `02-runtime`, `02b-shared`, `sims-21`, `slides-21`, and the CSS marker `css-21` (it has a `css.css`).
 Lesson 2.2 (built, `unit2/slides-2-2.html`): `01-head-22`, `02-runtime`, `02b-shared`, `sims-22`, `slides-22`, and the CSS marker `css-22` (it has a `css.css`).
+Lesson 2.3 (built, `unit2/slides-2-3.html`): `01-head-23`, `02-runtime`, `02b-shared`, `sims-23`, `slides-23`, and the CSS marker `css-23` (it has a `css.css`).
 Lesson 3.1 (built, `unit3/slides-3-1.html`): `01-head-31`, `02-runtime`, `02b-shared`, `sims-31`, `slides-31`, and the CSS marker `css-31` (it has a `css.css`).
 Lesson 3.2 (built, `unit3/slides-3-2.html`): `01-head-32`, `02-runtime`, `02b-shared`, `sims-32`, `slides-32`, and the CSS marker `css-32` (it has a `css.css`).
 Lesson 8.1 (built, `unit8/slides-8-1.html`): `01-head-81`, `02-runtime`, `02b-shared`, `sims-81`, `slides-81`, and the CSS marker `css-81` (it has a `css.css`). Its `views/` folder holds the scripts that searched and re-check the fixed 3D views (`check-views.py`); build.py does not read it.
@@ -492,6 +496,9 @@ One entry per deck in `decks`:
    Lesson 2.2's bench is built and checked the same way (`scratch22.html`, `parts/lessons/2-2/gen_scratch.py` and
    `parts/lessons/2-2/scratch-check.js`): 36 scratch slides, every stage of the six animations (35 stages), 780 assertions; its `extras`
    also runs by hand.
+   Lesson 2.3's bench is built and checked the same way (`scratch23.html`, `parts/lessons/2-3/gen_scratch.py` and
+   `parts/lessons/2-3/scratch-check.js`): 25 scratch slides (27 frames), every stage of the seven animations (24 stages) in each room
+   the deck gives it, 550 assertions (the geometry of the hoop, the spectrometer and the jar included); its `extras` also runs by hand.
 4. The deck: `python3 build.py <U> <L>` writes `unit<U>/slides-<U>-<L>.html` (for 5.1, `python3 build.py 5 1` writes
    `unit5/slides-5-1.html`, and for 5.3 `python3 build.py 5 3` writes `unit5/slides-5-3.html`; move an older deck at that path to
    `unit<U>/old-slides/` first, as the rejected 5.1 and 5.3 decks were); `python3 suite.py <U> <L>` audits it, and the
