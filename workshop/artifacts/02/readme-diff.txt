diff --git a/tools/slides-kit/README.md b/tools/slides-kit/README.md
index 7a5b078c..5fb9365d 100644
--- a/tools/slides-kit/README.md
+++ b/tools/slides-kit/README.md
@@ -10,6 +10,7 @@ how the decks run, the animation list and the known limitations; `docs/handoff-1
 The Unit 2 deck `unit2/slides-2-1.html` (Lesson 2.1, the first Unit 2 deck) is built and audited the same way; `docs/handoff-2-1.md` is its handoff.
 The Unit 2 deck `unit2/slides-2-2.html` (Lesson 2.2, the second Unit 2 deck) is built and audited the same way; `docs/handoff-2-2.md` is its handoff.
 The Unit 2 deck `unit2/slides-2-3.html` (Lesson 2.3, the third Unit 2 deck) is built and audited the same way; `docs/handoff-2-3.md` is its handoff.
+The Unit 2 deck `unit2/slides-2-4.html` (Lesson 2.4, the fourth Unit 2 deck) is built and audited the same way; `docs/handoff-2-4.md` is its handoff.
 The Unit 3 deck `unit3/slides-3-1.html` (Lesson 3.1, the first Unit 3 deck) is built and audited the same way; `docs/handoff-3-1.md` is its handoff.
 The Unit 3 deck `unit3/slides-3-2.html` (Lesson 3.2, Atomic radius and ionization energy, the second Unit 3 deck) is built and audited the same way; `docs/handoff-3-2.md` is its handoff.
 The Unit 3 deck `unit3/slides-3-3.html` (Lesson 3.3, Electronegativity and reactivity, the third Unit 3 deck) is built and audited the same way; `docs/handoff-3-3.md` is its handoff.
@@ -74,6 +75,7 @@ history (its first line says so). The examples below write `<scratchpad>` for a
 | `docs/handoff-2-1.md` | the 2.1 handoff (deck facts, timers and the clicker map, the nine animations and their stages, the drawn-atom conventions, the Unit 2 color code with its legend and contrast, the Unit 2 cross-check form, the layout conventions, limitations, what 2.2 to 2.5 reuse) |
 | `docs/handoff-2-2.md` | the 2.2 handoff (deck facts, timers and the clicker map, the six animations and their 35 stages, the plays and the rest-capture rule, the Unit 2 color code with `--neu` and its contrast, the drawn-atom conventions added by 2.2, the Unit 2 form for the shared section `l25`, limitations, what 2.3 to 2.5 reuse) |
 | `docs/handoff-2-3.md` | the 2.3 handoff (deck facts, the 8 checks on 6 slides and why the registry says 6, timers and the clicker map, the seven animations and their 24 stages, the two plays and the rest-capture rule, the color code (2.3's CPK constants; isotopes of one element in its color, the second one ringed) with its contrast, the drawings and their geometry assertions, the data and its sources, the Unit 2 form for `l25`, the layout lessons (cognates and isotope names held whole, numbers kept with their units), nowrap text the zoom audit does not measure, limitations, what 2.4 and 2.5 reuse) |
+| `docs/handoff-2-4.md` | the 2.4 handoff (deck facts, the 13 checks on 11 slides and why the registry says 11, timers and the clicker map, the nine animations and their 45 stages, the five plays and the rest-capture rule, the color code (the spectrum in `wl2rgb`, ultraviolet in false color, the line keylines) with its contrast, the drawings and their geometry assertions, the zoom part rules, the data and its sources, the Unit 2 form for `l25`, the layout lessons, for the kit's owner (stepped-back options in dark, the legend's "O", the crop code), what 2.5 reuses) |
 | `docs/handoff-3-1.md` | the 3.1 handoff (deck facts, timers, the eight animations and their stages, the table geometry and the wide layout, the Unit 3 color code with its legend and contrast, the data from the reading (`facts.js`), the bench, limitations, blueprint form) |
 | `docs/handoff-3-2.md` | the 3.2 handoff (deck facts, timers, the six animations and their 42 stages, 3.2's color additions (`--rad`, `--ien`, `--pom1`, `--pom2`, the ramps and the ring halo) with contrast in both themes, the atom model's geometry, the to-scale rules and the bench's geometry assertions, gaps not zeros, the cover's line under the driving question, the layout lessons, what 3.3 and 3.4 reuse, blueprint form) |
 | `docs/handoff-3-3.md` | the 3.3 handoff (deck facts, timers, the eight animations and their 41 stages, 3.3's color additions (`--eng` and the illustration tints) with contrast in both themes, the atom, ions, water and halo geometry and the to-scale rules, the data rules (no reactivity number, gaps not zeros, second ionization energy only for Na and Mg), the layout lessons, the bench, limitations, what 3.4 reuses, blueprint form, and a note for the kit's owner: the zoom audit cannot see a blank zoom) |
@@ -113,6 +115,7 @@ python3 build.py 7 6                                   # 7.6 -> unit7/slides-7-6
 python3 build.py 2 1                                   # 2.1 -> unit2/slides-2-1.html
 python3 build.py 2 2                                   # 2.2 -> unit2/slides-2-2.html
 python3 build.py 2 3                                   # 2.3 -> unit2/slides-2-3.html
+python3 build.py 2 4                                   # 2.4 -> unit2/slides-2-4.html
 python3 build.py 3 1                                   # 3.1 -> unit3/slides-3-1.html
 python3 build.py 3 2                                   # 3.2 -> unit3/slides-3-2.html
 python3 build.py 3 3                                   # 3.3 -> unit3/slides-3-3.html
@@ -169,6 +172,7 @@ Lesson 7.6 (built, `unit7/slides-7-6.html`): `01-head-76`, `02-runtime`, `02b-sh
 Lesson 2.1 (built, `unit2/slides-2-1.html`): `01-head-21`, `02-runtime`, `02b-shared`, `sims-21`, `slides-21`, and the CSS marker `css-21` (it has a `css.css`).
 Lesson 2.2 (built, `unit2/slides-2-2.html`): `01-head-22`, `02-runtime`, `02b-shared`, `sims-22`, `slides-22`, and the CSS marker `css-22` (it has a `css.css`).
 Lesson 2.3 (built, `unit2/slides-2-3.html`): `01-head-23`, `02-runtime`, `02b-shared`, `sims-23`, `slides-23`, and the CSS marker `css-23` (it has a `css.css`).
+Lesson 2.4 (built, `unit2/slides-2-4.html`): `01-head-24`, `02-runtime`, `02b-shared`, `sims-24`, `slides-24`, and the CSS marker `css-24` (it has a `css.css`).
 Lesson 3.1 (built, `unit3/slides-3-1.html`): `01-head-31`, `02-runtime`, `02b-shared`, `sims-31`, `slides-31`, and the CSS marker `css-31` (it has a `css.css`).
 Lesson 3.2 (built, `unit3/slides-3-2.html`): `01-head-32`, `02-runtime`, `02b-shared`, `sims-32`, `slides-32`, and the CSS marker `css-32` (it has a `css.css`).
 Lesson 3.3 (built, `unit3/slides-3-3.html`): `01-head-33`, `02-runtime`, `02b-shared`, `sims-33`, `slides-33`, and the CSS marker `css-33` (it has a `css.css`).
@@ -522,6 +526,10 @@ One entry per deck in `decks`:
    Lesson 2.3's bench is built and checked the same way (`scratch23.html`, `parts/lessons/2-3/gen_scratch.py` and
    `parts/lessons/2-3/scratch-check.js`): 25 scratch slides (27 frames), every stage of the seven animations (24 stages) in each room
    the deck gives it, 550 assertions (the geometry of the hoop, the spectrometer and the jar included); its `extras` also runs by hand.
+   Lesson 2.4's bench is built and checked the same way (`scratch24.html`, `parts/lessons/2-4/gen_scratch.py` and
+   `parts/lessons/2-4/scratch-check.js`): 45 scratch slides (50 frames), every stage of the nine animations (45 stages) in each room
+   the deck gives it, 1,103 assertions (the geometry of the stove, the burner and loop, the spectroscope, the ladder and the
+   strips, and the zoom part rules, included); its `extras` also runs by hand.
 4. The deck: `python3 build.py <U> <L>` writes `unit<U>/slides-<U>-<L>.html` (for 5.1, `python3 build.py 5 1` writes
    `unit5/slides-5-1.html`, and for 5.3 `python3 build.py 5 3` writes `unit5/slides-5-3.html`; move an older deck at that path to
    `unit<U>/old-slides/` first, as the rejected 5.1 and 5.3 decks were); `python3 suite.py <U> <L>` audits it, and the
