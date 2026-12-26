diff --git a/tools/slides-kit/README.md b/tools/slides-kit/README.md
index 45dadca2..38da71a8 100644
--- a/tools/slides-kit/README.md
+++ b/tools/slides-kit/README.md
@@ -1,9 +1,9 @@
 # Slides kit: parts, builds and audits for the projector decks
 
-Every projector deck of the site (today `unit1/slides-1-1.html`, `unit4/slides-4-1.html`, `unit4/slides-4-2.html`, `unit5/slides-5-1.html`, `unit5/slides-5-2.html`, `unit5/slides-5-3.html`, `unit5/slides-5-4.html`, `unit5/slides-5-5.html`, `unit6/slides-6-1.html`, `unit6/slides-6-2.html`, `unit6/slides-6-3.html`, `unit6/slides-6-4.html`, `unit6/slides-6-5.html` and `unit6/slides-6-6.html`, and Unit 7's `unit7/slides-7-1.html`, `unit7/slides-7-2.html`, `unit7/slides-7-3.html`, `unit7/slides-7-4.html`, `unit7/slides-7-5.html` and `unit7/slides-7-6.html`) is one standalone HTML page assembled
+Every projector deck of the site (today `unit1/slides-1-1.html`, `unit1/slides-1-2.html`, `unit4/slides-4-1.html`, `unit4/slides-4-2.html`, `unit5/slides-5-1.html`, `unit5/slides-5-2.html`, `unit5/slides-5-3.html`, `unit5/slides-5-4.html`, `unit5/slides-5-5.html`, `unit6/slides-6-1.html`, `unit6/slides-6-2.html`, `unit6/slides-6-3.html`, `unit6/slides-6-4.html`, `unit6/slides-6-5.html` and `unit6/slides-6-6.html`, and Unit 7's `unit7/slides-7-1.html`, `unit7/slides-7-2.html`, `unit7/slides-7-3.html`, `unit7/slides-7-4.html`, `unit7/slides-7-5.html` and `unit7/slides-7-6.html`) is one standalone HTML page assembled
 from the parts in `parts/` by `build.py`, and audited by `suite.py`. Never hand-edit a built deck: edit a part or a generator, then build.
 `registry.json` lists every built deck and holds all of its deck-specific settings. `docs/handoff-4-1-4-2.md` has the clicker map,
-how the decks run, the animation list and the known limitations; `docs/handoff-1-1.md` has the same for 1.1, `docs/handoff-5-1.md` for 5.1, `docs/handoff-5-2.md` for 5.2, `docs/handoff-5-3.md` for 5.3, `docs/handoff-5-4.md` for 5.4, `docs/handoff-5-5.md` for 5.5, `docs/handoff-6-1.md` for 6.1, `docs/handoff-6-2.md` for 6.2, `docs/handoff-6-3.md` for 6.3, `docs/handoff-6-4.md` for 6.4, `docs/handoff-6-5.md` for 6.5 and `docs/handoff-6-6.md` for 6.6. `docs/handoff-7-1.md` has the same for 7.1, with the Unit 7 particle engine `pbox`. `docs/handoff-7-2.md` has the same for 7.2, with what decks 7.3 to 7.6 can reuse. `docs/handoff-7-3.md` has the same for 7.3, with the piston on 7.1's `pbox`.
+how the decks run, the animation list and the known limitations; `docs/handoff-1-1.md` has the same for 1.1, `docs/handoff-1-2.md` for 1.2, `docs/handoff-5-1.md` for 5.1, `docs/handoff-5-2.md` for 5.2, `docs/handoff-5-3.md` for 5.3, `docs/handoff-5-4.md` for 5.4, `docs/handoff-5-5.md` for 5.5, `docs/handoff-6-1.md` for 6.1, `docs/handoff-6-2.md` for 6.2, `docs/handoff-6-3.md` for 6.3, `docs/handoff-6-4.md` for 6.4, `docs/handoff-6-5.md` for 6.5 and `docs/handoff-6-6.md` for 6.6. `docs/handoff-7-1.md` has the same for 7.1, with the Unit 7 particle engine `pbox`. `docs/handoff-7-2.md` has the same for 7.2, with what decks 7.3 to 7.6 can reuse. `docs/handoff-7-3.md` has the same for 7.3, with the piston on 7.1's `pbox`.
 `docs/handoff-7-4.md` has the same for 7.4 (temperature: Charles's and Gay-Lussac's laws), with its copy of `pbox`, the heat box's free and pinned piston, and the bath, plot and tire models.
 `docs/handoff-7-5.md` has the same for 7.5 (the ideal gas law), with its copy of `pbox`, the scripted piston, the port entries and the helium-to-argon swap, and the flight, cube and reaction models.
 `docs/handoff-7-6.md` has the same for 7.6 (Dalton's law of partial pressures), with its copy of `pbox`, the two-gas mixture box, and the tube, alone, share, mass, air and vapor models.
@@ -40,7 +40,7 @@ history (its first line says so). The examples below write `<scratchpad>` for a
 | `parts/lessons/<U>-<L>/chem.js` | the lesson's chemistry audit (`meta()` of each placed animation, checked against the reading's data) |
 | `parts/lessons/<U>-<L>/zoomchecks.js` | optional: the teacher's explicit zoom checks for this deck (`module.exports=(rec,{has,cnt})=>[[name, ok], …]`), run by the zoom audit after its two generic checks |
 | `parts/lessons/<U>-<L>/scratch.html` | animation test bench: scratch slides of every stage (never in a repo deck) |
-| `parts/lessons/<U>-<L>/gen_scratch.py` | optional: writes `scratch.html` (1.1, 4.2, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.3, 6.4, 6.5 and 6.6 have one, and so do 7.1, 7.2, 7.3 and 3.1, as do 7.4, 8.1, 8.2, 8.3, 8.4, 8.5 and 8.6, and so do 7.5 and 7.6, and 9.1 and 11.1, and 3.2; 4.1's `scratch.html` is hand-written) |
+| `parts/lessons/<U>-<L>/gen_scratch.py` | optional: writes `scratch.html` (1.1, 1.2, 4.2, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.3, 6.4, 6.5 and 6.6 have one, and so do 7.1, 7.2, 7.3 and 3.1, as do 7.4, 8.1, 8.2, 8.3, 8.4, 8.5 and 8.6, and so do 7.5 and 7.6, and 9.1 and 11.1, and 3.2; 4.1's `scratch.html` is hand-written) |
 | `registry.json` | every built deck: file, head strings, periods, checks, markers, audit settings (fields below) |
 | `build.py` | assembles decks (repo, `--out`, `--scratch`) |
 | `suite.py` | runs a deck's audits and writes logs, JSON, screenshots and sheets outside the repo |
@@ -50,6 +50,7 @@ history (its first line says so). The examples below write `<scratchpad>` for a
 | `audits/fixtures/` | the audit-gap fixtures: two small decks (a play of 2 s and one of 8 s; a nowrap line and its control) and `run.py`, which proves the walk's capture at rest and the zoom audit's bare-text check (below, "The audit gaps") |
 | `split_parts.py` | splits a built deck back into its parts |
 | `docs/handoff-1-1.md` | the 1.1 handoff (deck facts, timers, animations and stages, the Unit 1 color code, the aquarium, the studies lanes, the jar test, the law-and-theory model, the lab, the SDS and the pictograms, captions, limitations, blueprint form) |
+| `docs/handoff-1-2.md` | the 1.2 handoff (deck facts, timers, the six animations and their 49 stages, the bench, the Unit 1 color code as 1.2 extends it (mass `--warm`, the atom colors, `--sea`), the particle model ("the rust box is not a formula"), the lab drawings, data and sources, checks and words, the zoom probe, notes for the kit's owner, blueprint form) |
 | `docs/handoff-4-1-4-2.md` | the 4.1 and 4.2 handoff (clicker map, animations, limitations) |
 | `docs/handoff-5-1.md` | the 5.1 handoff (clicker map, animations and stages, the Unit 5 color code, limitations, blueprint form) |
 | `docs/handoff-5-2.md` | the 5.2 handoff (clicker map, animations and stages, the Unit 5 color code, the inside-the-borders check, limitations, blueprint form) |
@@ -86,6 +87,7 @@ history (its first line says so). The examples below write `<scratchpad>` for a
 ```sh
 cd tools/slides-kit
 python3 build.py 1 1                                   # 1.1 -> unit1/slides-1-1.html
+python3 build.py 1 2                                   # 1.2 -> unit1/slides-1-2.html
 python3 build.py 4 2                                   # 4.2 -> unit4/slides-4-2.html (runs parts/lessons/4-2/gen_slides.py first)
 python3 build.py 5 1                                   # 5.1 -> unit5/slides-5-1.html
 python3 build.py 5 2                                   # 5.2 -> unit5/slides-5-2.html
@@ -140,7 +142,7 @@ change comes out byte-identical.
 4.1 `01-head`, `02-runtime`, `02b-shared`, `03-sims`, `04-slides` (no lesson CSS);
 4.2 `01-head-42` (CSS marker `01c-css-42`), `02-runtime`, `02b-shared`, `06-sims-42`, `08-slides-42`.
 Every new lesson uses `01-head-<U><L>`, `02-runtime`, `02b-shared`, `sims-<U><L>`, `slides-<U><L>`, and the CSS marker
-`css-<U><L>` if it has a `css.css`. Lesson 1.1 (built, `unit1/slides-1-1.html`): `01-head-11`, `02-runtime`, `02b-shared`, `sims-11`, `slides-11`, and the CSS marker `css-11` (it has a `css.css`). Lesson 5.1 (built, `unit5/slides-5-1.html`): `01-head-51`, `02-runtime`, `02b-shared`, `sims-51`,
+`css-<U><L>` if it has a `css.css`. Lesson 1.1 (built, `unit1/slides-1-1.html`): `01-head-11`, `02-runtime`, `02b-shared`, `sims-11`, `slides-11`, and the CSS marker `css-11` (it has a `css.css`). Lesson 1.2 (built, `unit1/slides-1-2.html`): `01-head-12`, `02-runtime`, `02b-shared`, `sims-12`, `slides-12`, and the CSS marker `css-12` (it has a `css.css`). Lesson 5.1 (built, `unit5/slides-5-1.html`): `01-head-51`, `02-runtime`, `02b-shared`, `sims-51`,
 `slides-51`, and the CSS marker `css-51` (it has a `css.css`). Lesson 5.2 (built, `unit5/slides-5-2.html`): `01-head-52`, `02-runtime`,
 `02b-shared`, `sims-52`, `slides-52`, and the CSS marker `css-52` (it has a `css.css`). Lesson 5.3 (built, `unit5/slides-5-3.html`): `01-head-53`, `02-runtime`,
 `02b-shared`, `sims-53`, `slides-53`, and the CSS marker `css-53` (it has a `css.css`). Lesson 5.4 (built, `unit5/slides-5-4.html`): `01-head-54`, `02-runtime`,
@@ -366,6 +368,9 @@ cd tools/slides-kit
 XCHECK='[{"lesson": "1.1", "blueprint": "../../unit1/blueprint.html", "section": "l11", "next": "l12", "form": "unit6",
   "teks_rows": {"C.1(A)": ["1.1.1"], "C.1(B)": ["1.1.2"], "C.1(H)": ["1.1.3"], "C.1(C)": ["1.1.4"]}, "objectives": ["1.1.1", "1.1.2", "1.1.3", "1.1.4"]}]' \
   node audits/xcheck.js --dry          # the same for 1.1 (the Unit 1 blueprint reads with the "unit6" form: "Checkpoint" singular)
+XCHECK='[{"lesson": "1.2", "blueprint": "../../unit1/blueprint.html", "section": "l12", "next": "l13", "form": "unit6",
+  "teks_rows": {"C.1(F)": ["1.2.1"], "C.1(G)": ["1.2.2", "1.2.3"], "C.2(A)": ["1.2.4"]}, "objectives": ["1.2.1", "1.2.2", "1.2.3", "1.2.4"]}]' \
+  node audits/xcheck.js --dry          # the same for 1.2 (section l12, up to l13; the "unit6" form, as 1.1)
 XCHECK='[{"lesson": "5.1", "blueprint": "../../unit5/blueprint.html", "section": "l51", "next": "l52", "form": "unit5",
   "teks_rows": {"C.8(A)": ["5.1.1", "5.1.2"], "C.8(B)": ["5.1.3", "5.1.4"]}, "objectives": ["5.1.1", "5.1.2", "5.1.3", "5.1.4"]}]' \
   node audits/xcheck.js --dry          # or XCHECK_DRY=1
