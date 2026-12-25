diff --git a/tools/slides-kit/README.md b/tools/slides-kit/README.md
index e1b2b6a..c87711c 100644
--- a/tools/slides-kit/README.md
+++ b/tools/slides-kit/README.md
@@ -10,6 +10,7 @@ how the decks run, the animation list and the known limitations; `docs/handoff-1
 The Unit 2 deck `unit2/slides-2-1.html` (Lesson 2.1, the first Unit 2 deck) is built and audited the same way; `docs/handoff-2-1.md` is its handoff.
 The Unit 2 deck `unit2/slides-2-2.html` (Lesson 2.2, the second Unit 2 deck) is built and audited the same way; `docs/handoff-2-2.md` is its handoff.
 The Unit 3 deck `unit3/slides-3-1.html` (Lesson 3.1, the first Unit 3 deck) is built and audited the same way; `docs/handoff-3-1.md` is its handoff.
+The Unit 3 deck `unit3/slides-3-2.html` (Lesson 3.2, Atomic radius and ionization energy, the second Unit 3 deck) is built and audited the same way; `docs/handoff-3-2.md` is its handoff.
 The Unit 8 deck `unit8/slides-8-1.html` (Lesson 8.1, the first Unit 8 deck; its lesson text is `unit8/lesson-8-1.html`, there is no reading file) is built and audited the same way; `docs/handoff-8-1.md` is its handoff, with the Unit 8 color code.
 The Unit 8 deck `unit8/slides-8-2.html` (Lesson 8.2, Electrolytes and nonelectrolytes; its lesson text is `unit8/lesson-8-2.html`) is built and audited the same way, on 8.1's parts and color code; `docs/handoff-8-2.md` is its handoff.
 The Unit 8 deck `unit8/slides-8-3.html` (Lesson 8.3; its lesson text is `unit8/lesson-8-3.html`, there is no reading file) is built and audited the same way; `docs/handoff-8-3.md` is its handoff.
@@ -38,7 +39,7 @@ history (its first line says so). The examples below write `<scratchpad>` for a
 | `parts/lessons/<U>-<L>/chem.js` | the lesson's chemistry audit (`meta()` of each placed animation, checked against the reading's data) |
 | `parts/lessons/<U>-<L>/zoomchecks.js` | optional: the teacher's explicit zoom checks for this deck (`module.exports=(rec,{has,cnt})=>[[name, ok], …]`), run by the zoom audit after its two generic checks |
 | `parts/lessons/<U>-<L>/scratch.html` | animation test bench: scratch slides of every stage (never in a repo deck) |
-| `parts/lessons/<U>-<L>/gen_scratch.py` | optional: writes `scratch.html` (1.1, 4.2, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.3, 6.4, 6.5 and 6.6 have one, and so do 7.1, 7.2, 7.3 and 3.1, as do 7.4, 8.1, 8.2, 8.3, 8.4, 8.5 and 8.6, and so do 7.5 and 7.6, and 9.1 and 11.1; 4.1's `scratch.html` is hand-written) |
+| `parts/lessons/<U>-<L>/gen_scratch.py` | optional: writes `scratch.html` (1.1, 4.2, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.3, 6.4, 6.5 and 6.6 have one, and so do 7.1, 7.2, 7.3 and 3.1, as do 7.4, 8.1, 8.2, 8.3, 8.4, 8.5 and 8.6, and so do 7.5 and 7.6, and 9.1 and 11.1, and 3.2; 4.1's `scratch.html` is hand-written) |
 | `registry.json` | every built deck: file, head strings, periods, checks, markers, audit settings (fields below) |
 | `build.py` | assembles decks (repo, `--out`, `--scratch`) |
 | `suite.py` | runs a deck's audits and writes logs, JSON, screenshots and sheets outside the repo |
@@ -69,6 +70,7 @@ history (its first line says so). The examples below write `<scratchpad>` for a
 | `docs/handoff-2-1.md` | the 2.1 handoff (deck facts, timers and the clicker map, the nine animations and their stages, the drawn-atom conventions, the Unit 2 color code with its legend and contrast, the Unit 2 cross-check form, the layout conventions, limitations, what 2.2 to 2.5 reuse) |
 | `docs/handoff-2-2.md` | the 2.2 handoff (deck facts, timers and the clicker map, the six animations and their 35 stages, the plays and the rest-capture rule, the Unit 2 color code with `--neu` and its contrast, the drawn-atom conventions added by 2.2, the Unit 2 form for the shared section `l25`, limitations, what 2.3 to 2.5 reuse) |
 | `docs/handoff-3-1.md` | the 3.1 handoff (deck facts, timers, the eight animations and their stages, the table geometry and the wide layout, the Unit 3 color code with its legend and contrast, the data from the reading (`facts.js`), the bench, limitations, blueprint form) |
+| `docs/handoff-3-2.md` | the 3.2 handoff (deck facts, timers, the six animations and their 42 stages, 3.2's color additions (`--rad`, `--ien`, `--pom1`, `--pom2`, the ramps and the ring halo) with contrast in both themes, the atom model's geometry, the to-scale rules and the bench's geometry assertions, gaps not zeros, the cover's line under the driving question, the layout lessons, what 3.3 and 3.4 reuse, blueprint form) |
 | `docs/handoff-8-1.md` | the 8.1 handoff (deck facts, timers, the nine animations and what each of their 45 stages shows, the Unit 8 color code with its contrast, the data and where it comes from, the bench, the blueprint form and the lines each later lesson adds, what to copy for 8.2 to 8.6, the layout lessons of the first render) |
 | `docs/handoff-8-2.md` | the 8.2 handoff (deck facts, timers, the seven animations and what each of their 42 stages shows, the color additions to 8.1's code, the data and where it comes from, the bench and its checks, the layout lessons for 8.3 to 8.6) |
 | `docs/handoff-8-3.md` | the 8.3 handoff (deck facts, timers, the seven animations and what each of their 46 stages shows, the color code additions (`--temp`, the seven curve tints) with contrast in both themes, the data and its sources, the bench, the blueprint lines, the layout lessons) |
@@ -103,6 +105,7 @@ python3 build.py 7 6                                   # 7.6 -> unit7/slides-7-6
 python3 build.py 2 1                                   # 2.1 -> unit2/slides-2-1.html
 python3 build.py 2 2                                   # 2.2 -> unit2/slides-2-2.html
 python3 build.py 3 1                                   # 3.1 -> unit3/slides-3-1.html
+python3 build.py 3 2                                   # 3.2 -> unit3/slides-3-2.html
 python3 build.py 8 1                                   # 8.1 -> unit8/slides-8-1.html
 python3 build.py 8 2                                   # 8.2 -> unit8/slides-8-2.html
 python3 build.py 8 3                                   # 8.3 -> unit8/slides-8-3.html
@@ -155,6 +158,7 @@ Lesson 7.6 (built, `unit7/slides-7-6.html`): `01-head-76`, `02-runtime`, `02b-sh
 Lesson 2.1 (built, `unit2/slides-2-1.html`): `01-head-21`, `02-runtime`, `02b-shared`, `sims-21`, `slides-21`, and the CSS marker `css-21` (it has a `css.css`).
 Lesson 2.2 (built, `unit2/slides-2-2.html`): `01-head-22`, `02-runtime`, `02b-shared`, `sims-22`, `slides-22`, and the CSS marker `css-22` (it has a `css.css`).
 Lesson 3.1 (built, `unit3/slides-3-1.html`): `01-head-31`, `02-runtime`, `02b-shared`, `sims-31`, `slides-31`, and the CSS marker `css-31` (it has a `css.css`).
+Lesson 3.2 (built, `unit3/slides-3-2.html`): `01-head-32`, `02-runtime`, `02b-shared`, `sims-32`, `slides-32`, and the CSS marker `css-32` (it has a `css.css`).
 Lesson 8.1 (built, `unit8/slides-8-1.html`): `01-head-81`, `02-runtime`, `02b-shared`, `sims-81`, `slides-81`, and the CSS marker `css-81` (it has a `css.css`). Its `views/` folder holds the scripts that searched and re-check the fixed 3D views (`check-views.py`); build.py does not read it.
 Lesson 8.2 (built, `unit8/slides-8-2.html`): `01-head-82`, `02-runtime`, `02b-shared`, `sims-82`, `slides-82`, and the CSS marker `css-82` (it has a `css.css`).
 Lesson 8.3 (built, `unit8/slides-8-3.html`): `01-head-83`, `02-runtime`, `02b-shared`, `sims-83`, `slides-83`, and the CSS marker `css-83` (it has a `css.css`).
@@ -409,6 +413,9 @@ XCHECK='[{"lesson": "2.1", "blueprint": "../../unit2/blueprint.html", "section":
 XCHECK='[{"lesson": "3.1", "blueprint": "../../unit3/blueprint.html", "section": "l31", "next": "l32", "form": "unit5",
   "teks_rows": {"C.5(A)": ["3.1.1", "3.1.2", "3.1.3", "3.1.4"], "C.5(C)": ["3.1.5"]}, "objectives": ["3.1.1", "3.1.2", "3.1.3", "3.1.4", "3.1.5"]}]' \
   node audits/xcheck.js --dry          # the same for 3.1 (Unit 3 decks use the Unit 5 form)
+XCHECK='[{"lesson": "3.2", "blueprint": "../../unit3/blueprint.html", "section": "l32", "next": "l33", "form": "unit5",
+  "teks_rows": {"C.5(C)": ["3.2.1", "3.2.2", "3.2.3", "3.2.4"]}, "objectives": ["3.2.1", "3.2.2", "3.2.3", "3.2.4"]}]' \
+  node audits/xcheck.js --dry          # the same for 3.2 (its two C.5(C) rows, atomic radius and ionization energy, read together)
 XCHECK='[{"lesson": "8.1", "blueprint": "../../unit8/blueprint.html", "section": "l81", "next": "l82", "form": "unit6",
   "teks_rows": {"C.11(A)": ["8.1.1", "8.1.2", "8.1.3", "8.1.4"]}, "objectives": ["8.1.1", "8.1.2", "8.1.3", "8.1.4"]}]' \
   node audits/xcheck.js --dry          # the same for 8.1 (Unit 8 decks use the Unit 6 form; each lesson adds its deck line, Slides cells and matrix cells after its gate)
@@ -479,6 +486,9 @@ One entry per deck in `decks`:
    Lesson 3.1's bench is built and checked the same way (`scratch31.html`, `parts/lessons/3-1/gen_scratch.py` and
    `parts/lessons/3-1/scratch-check.js`): 40 scratch slides, every stage of the eight animations (39 stages) in each room the deck
    gives it (`massGraph` `ark` in two rooms), 353 assertions; its `extras` also runs by hand.
+   Lesson 3.2's bench is built and checked the same way (`scratch32.html`, `parts/lessons/3-2/gen_scratch.py` and
+   `parts/lessons/3-2/scratch-check.js`): 43 scratch slides, every stage of the six animations (42 stages) in the room the deck
+   gives it (`atom` `p3cmp` in two rooms), 426 assertions; its `extras` also runs by hand.
    Lesson 2.2's bench is built and checked the same way (`scratch22.html`, `parts/lessons/2-2/gen_scratch.py` and
    `parts/lessons/2-2/scratch-check.js`): 36 scratch slides, every stage of the six animations (35 stages), 780 assertions; its `extras`
    also runs by hand.
