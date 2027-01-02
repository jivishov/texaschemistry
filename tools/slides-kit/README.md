# Slides kit: parts, builds and audits for the projector decks

Every projector deck of the site (today `unit1/slides-1-1.html`, `unit1/slides-1-2.html`, `unit4/slides-4-1.html`, `unit4/slides-4-2.html`, `unit5/slides-5-1.html`, `unit5/slides-5-2.html`, `unit5/slides-5-3.html`, `unit5/slides-5-4.html`, `unit5/slides-5-5.html`, `unit6/slides-6-1.html`, `unit6/slides-6-2.html`, `unit6/slides-6-3.html`, `unit6/slides-6-4.html`, `unit6/slides-6-5.html` and `unit6/slides-6-6.html`, and Unit 7's `unit7/slides-7-1.html`, `unit7/slides-7-2.html`, `unit7/slides-7-3.html`, `unit7/slides-7-4.html`, `unit7/slides-7-5.html` and `unit7/slides-7-6.html`) is one standalone HTML page assembled
from the parts in `parts/` by `build.py`, and audited by `suite.py`. Never hand-edit a built deck: edit a part or a generator, then build.
`registry.json` lists every built deck and holds all of its deck-specific settings. `docs/handoff-4-1-4-2.md` has the clicker map,
how the decks run, the animation list and the known limitations; `docs/handoff-1-1.md` has the same for 1.1, `docs/handoff-1-2.md` for 1.2, `docs/handoff-5-1.md` for 5.1, `docs/handoff-5-2.md` for 5.2, `docs/handoff-5-3.md` for 5.3, `docs/handoff-5-4.md` for 5.4, `docs/handoff-5-5.md` for 5.5, `docs/handoff-6-1.md` for 6.1, `docs/handoff-6-2.md` for 6.2, `docs/handoff-6-3.md` for 6.3, `docs/handoff-6-4.md` for 6.4, `docs/handoff-6-5.md` for 6.5 and `docs/handoff-6-6.md` for 6.6. `docs/handoff-7-1.md` has the same for 7.1, with the Unit 7 particle engine `pbox`. `docs/handoff-7-2.md` has the same for 7.2, with what decks 7.3 to 7.6 can reuse. `docs/handoff-7-3.md` has the same for 7.3, with the piston on 7.1's `pbox`.
`docs/handoff-7-4.md` has the same for 7.4 (temperature: Charles's and Gay-Lussac's laws), with its copy of `pbox`, the heat box's free and pinned piston, and the bath, plot and tire models.
`docs/handoff-7-5.md` has the same for 7.5 (the ideal gas law), with its copy of `pbox`, the scripted piston, the port entries and the helium-to-argon swap, and the flight, cube and reaction models.
`docs/handoff-7-6.md` has the same for 7.6 (Dalton's law of partial pressures), with its copy of `pbox`, the two-gas mixture box, and the tube, alone, share, mass, air and vapor models.
The Unit 2 deck `unit2/slides-2-1.html` (Lesson 2.1, the first Unit 2 deck) is built and audited the same way; `docs/handoff-2-1.md` is its handoff.
The Unit 2 deck `unit2/slides-2-2.html` (Lesson 2.2, the second Unit 2 deck) is built and audited the same way; `docs/handoff-2-2.md` is its handoff.
The Unit 2 deck `unit2/slides-2-3.html` (Lesson 2.3, the third Unit 2 deck) is built and audited the same way; `docs/handoff-2-3.md` is its handoff.
The Unit 2 deck `unit2/slides-2-4.html` (Lesson 2.4, the fourth Unit 2 deck) is built and audited the same way; `docs/handoff-2-4.md` is its handoff.
The Unit 3 deck `unit3/slides-3-1.html` (Lesson 3.1, the first Unit 3 deck) is built and audited the same way; `docs/handoff-3-1.md` is its handoff.
The Unit 3 deck `unit3/slides-3-2.html` (Lesson 3.2, Atomic radius and ionization energy, the second Unit 3 deck) is built and audited the same way; `docs/handoff-3-2.md` is its handoff.
The Unit 3 deck `unit3/slides-3-3.html` (Lesson 3.3, Electronegativity and reactivity, the third Unit 3 deck) is built and audited the same way; `docs/handoff-3-3.md` is its handoff.
The Unit 8 deck `unit8/slides-8-1.html` (Lesson 8.1, the first Unit 8 deck; its lesson text is `unit8/lesson-8-1.html`, there is no reading file) is built and audited the same way; `docs/handoff-8-1.md` is its handoff, with the Unit 8 color code.
The Unit 8 deck `unit8/slides-8-2.html` (Lesson 8.2, Electrolytes and nonelectrolytes; its lesson text is `unit8/lesson-8-2.html`) is built and audited the same way, on 8.1's parts and color code; `docs/handoff-8-2.md` is its handoff.
The Unit 8 deck `unit8/slides-8-3.html` (Lesson 8.3; its lesson text is `unit8/lesson-8-3.html`, there is no reading file) is built and audited the same way; `docs/handoff-8-3.md` is its handoff.
The Unit 8 deck `unit8/slides-8-4.html` (Lesson 8.4, How fast a solid dissolves; its lesson text is `unit8/lesson-8-4.html`, there is no reading file) is built and audited the same way; `docs/handoff-8-4.md` is its handoff.
The Unit 8 deck `unit8/slides-8-5.html` (Lesson 8.5, Solubility rules and precipitates; its lesson text is `unit8/lesson-8-5.html`, there is no reading file) is built and audited the same way; `docs/handoff-8-5.md` is its handoff.
The Unit 8 deck `unit8/slides-8-6.html` (Lesson 8.6, Molarity and dilution; its lesson text is `unit8/lesson-8-6.html`) is built and audited the same way; `docs/handoff-8-6.md` is its handoff.
The Unit 9 deck `unit9/slides-9-1.html` (Lesson 9.1, What makes an acid or a base; its lesson text is `unit9/lesson-9-1.html`, there is no reading file) is built and audited the same way, with its own cross-check form (`audits/xcheck-unit9.js`, below, "Cross-check forms"); `docs/handoff-9-1.md` is its handoff, with the Unit 9 color code.
The second Unit 9 deck `unit9/slides-9-2.html` (Lesson 9.2, Naming acids and bases; its lesson text is `unit9/lesson-9-2.html`) uses the same form; `docs/handoff-9-2.md` is its handoff, with what 9.2 adds to the Unit 9 color code.
The Unit 11 deck `unit11/slides-11-1.html` (Lesson 11.1, The nucleus and its stability, the first Unit 11 deck; its lesson text is `unit11/lesson-11-1.html`, there is no reading file) is built and audited the same way; it sets the Unit 11 color code, and `docs/handoff-11-1.md` is its handoff.
The Unit 10 deck `unit10/slides-10-1.html` (Lesson 10.1, Energy, heat and the four laws, the first Unit 10 deck; its lesson text is `unit10/lesson-10-1.html`, there is no reading file) is built and audited the same way; it sets the Unit 10 color code, and `docs/handoff-10-1.md` is its handoff.

No path in the kit is absolute. `build.py` and `suite.py` find the repo root two folders above themselves (`../..`); the audits get
every path from the environment that `suite.py` sets. If the repo moves, nothing in the kit changes. No absolute path remains:
`grep -rnE -- '/(home|tmp)/' tools/slides-kit` finds only `docs/handoff-4-1-4-2.md`, which quotes the old build session's paths as
history (its first line says so). The examples below write `<scratchpad>` for a folder outside the repo.

## Layout
| Path | What |
|---|---|
| `parts/shared/01-head.html` | the head of every deck: all shared CSS, with `{{TITLE}}` and `{{DESCRIPTION}}` placeholders (each used twice: page and `og:` tags) |
| `parts/shared/02-runtime.html` | the runtime: frames, clicker keys, zoom cycle, notes, run-sheet, canvas animation base |
| `parts/shared/02b-shared.html` | chemistry data and drawing helpers used by more than one lesson |
| `parts/lessons/<U>-<L>/css.css` | lesson-only CSS (optional; inserted into the head) |
| `parts/lessons/<U>-<L>/sims.html` | the lesson's animations |
| `parts/lessons/<U>-<L>/gen_slides.py` | writes `slides.html` (the lesson's slides) from Python data; `build.py` runs it |
| `parts/lessons/<U>-<L>/slides.html` | generated, committed (so a deck can be rebuilt and diffed without running Python) |
| `parts/lessons/<U>-<L>/budget.json` | per-slide minutes, read by the timing audit |
| `parts/lessons/<U>-<L>/chem.js` | the lesson's chemistry audit (`meta()` of each placed animation, checked against the reading's data) |
| `parts/lessons/<U>-<L>/zoomchecks.js` | optional: the teacher's explicit zoom checks for this deck (`module.exports=(rec,{has,cnt})=>[[name, ok], …]`), run by the zoom audit after its two generic checks |
| `parts/lessons/<U>-<L>/scratch.html` | animation test bench: scratch slides of every stage (never in a repo deck) |
| `parts/lessons/<U>-<L>/gen_scratch.py` | optional: writes `scratch.html` (1.1, 1.2, 4.2, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.3, 6.4, 6.5 and 6.6 have one, and so do 7.1, 7.2, 7.3 and 3.1, as do 7.4, 8.1, 8.2, 8.3, 8.4, 8.5 and 8.6, and so do 7.5 and 7.6, and 9.1, 9.2 and 11.1, and 3.2 and 3.3, and 10.1; 4.1's `scratch.html` is hand-written) |
| `registry.json` | every built deck: file, head strings, periods, checks, markers, audit settings (fields below) |
| `build.py` | assembles decks (repo, `--out`, `--scratch`) |
| `suite.py` | runs a deck's audits and writes logs, JSON, screenshots and sheets outside the repo |
| `audits/` | `lib.js` (shared helpers) and the audits: walk, back, fonts, keys, readability, print, render3d, extras, timing, supgap, zoom, click, layout (with the overlap check), contact, zoomsheet, xcheck (Unit 4, Unit 5 and Unit 6 blueprint forms), units, cycle. Unit 7 decks use the `unit6` form. |
| `audits/xcheck-unit2.js` | xcheck's Unit 2 blueprint form (`"unit2"`), loaded by `audits/xcheck.js` (below, "The blueprint cross-check") |
| `audits/xcheck-unit9.js` | the Unit 9 blueprint form (`"unit9"`), a standalone audit that `suite.py` runs in place of `audits/xcheck.js` for an entry whose `blueprint.script` names it (below, "Cross-check forms") |
| `audits/fixtures/` | the audit-gap fixtures: two small decks (a play of 2 s and one of 8 s; a nowrap line and its control) and `run.py`, which proves the walk's capture at rest and the zoom audit's bare-text check (below, "The audit gaps") |
| `split_parts.py` | splits a built deck back into its parts |
| `docs/handoff-1-1.md` | the 1.1 handoff (deck facts, timers, animations and stages, the Unit 1 color code, the aquarium, the studies lanes, the jar test, the law-and-theory model, the lab, the SDS and the pictograms, captions, limitations, blueprint form) |
| `docs/handoff-1-2.md` | the 1.2 handoff (deck facts, timers, the six animations and their 49 stages, the bench, the Unit 1 color code as 1.2 extends it (mass `--warm`, the atom colors, `--sea`), the particle model ("the rust box is not a formula"), the lab drawings, data and sources, checks and words, the zoom probe, notes for the kit's owner, blueprint form) |
| `docs/handoff-4-1-4-2.md` | the 4.1 and 4.2 handoff (clicker map, animations, limitations) |
| `docs/handoff-5-1.md` | the 5.1 handoff (clicker map, animations and stages, the Unit 5 color code, limitations, blueprint form) |
| `docs/handoff-5-2.md` | the 5.2 handoff (clicker map, animations and stages, the Unit 5 color code, the inside-the-borders check, limitations, blueprint form) |
| `docs/handoff-5-3.md` | the 5.3 handoff (clicker map, slides by period, animations and stages, the Unit 5 color code and the lesson tokens, the lesson's own checks, limitations, blueprint form) |
| `docs/handoff-5-4.md` | the 5.4 handoff (timers, animations and stages, the Unit 5 color code with 5.4's additions, slide 13's science, limitations, blueprint form) |
| `docs/handoff-5-5.md` | the 5.5 handoff (deck facts, timers, animations and stages, the molecules, the bar model, the Unit 5 color code with 5.5's additions, limitations, blueprint form) |
| `docs/handoff-6-1.md` | the 6.1 handoff (deck facts, timers, animations and stages, the molecules and scenes, the balances, the motion rules, the Unit 6 color code, no moles in 6.1, limitations, blueprint form) |
| `docs/handoff-6-2.md` | the 6.2 handoff (deck facts, timers, animations and stages, the scenes and their scales, the badges, the activity series, the Unit 6 color code uses, limitations, blueprint form) |
| `docs/handoff-6-3.md` | the 6.3 handoff (deck facts, timers, animations and stages, the scenes and their scales, the oxidation-number tool and its chips, the e⁻ chips and the H⁺ label, the ladder, the badges, the sub and sup spacing rule, the Unit 6 color code uses, limitations, blueprint form) |
| `docs/handoff-6-4.md` | the 6.4 handoff (deck facts, timers, animations and stages, the methane scene and its scale, the conversion map and its colors, the gallon scale and EPA's bar, the octane view, the wrong paths, safety badges, limitations, blueprint form) |
| `docs/handoff-6-5.md` | the 6.5 handoff (deck facts, timers, animations and stages, the sandwich hook, the flasks and their balloon scale, the particle model and its sizes, the amount ÷ coefficient bars, the conversion map grown for limits, excess and liters, safety badges, limitations, blueprint form) |
| `docs/handoff-6-6.md` | the 6.6 handoff (deck facts, timers, animations and stages, the pump hook, the Hofmann tubes, the volume boxes, the 3D electrolysis and its sizes, the map's liters paths and yield row, the yield lab and its runs, safety badges, limitations, blueprint form) |
| `docs/handoff-7-1.md` | the 7.1 handoff (deck facts, timers, animations and stages, the `pbox` engine and the `kt` module, the Unit 7 color code, sizes and slowdowns, the bench and its clock, limitations, blueprint form) |
| `docs/handoff-7-2.md` | the 7.2 handoff (deck facts, timers, the seven pressure animations `pin`, `card`, `can`, `wall`, `baro`, `mano`, `gauge` and their stages, the pressure helpers and `ATM`, what 7.3 to 7.6 can reuse, rules learned, limitations) |
| `docs/handoff-7-3.md` | the 7.3 handoff (deck facts, timers, animations and stages, the piston on 7.1's `pbox` engine and the lesson modules, the Unit 7 color code with the badge, sizes and the slowdown, the bench, limitations, blueprint form) |
| `docs/handoff-7-4.md` | the 7.4 handoff (deck facts, timers, animations and stages, the copied `pbox` engine and the heat box's free and pinned piston, the bath, plot and tire models, sizes and slowdowns, the bench and its clock, limitations, blueprint form) |
| `docs/handoff-7-5.md` | the 7.5 handoff (deck facts, timers, animations and stages, the copied `pbox` engine with the scripted piston, the port entries, the helium-to-argon swap and the thermostat, the `gl` module and the flight, cube and reaction models, the Unit 7 color code with moles and grams, the 35-word gate and the one-line equations, the bench, limitations, blueprint form) |
| `docs/handoff-7-6.md` | the 7.6 handoff (deck facts, timers, animations and stages, the copied `pbox` engine and the two- and three-gas mixture box, the tube, alone, share, mass, air and vapor models, the Unit 7 color code with water vapor's cyan and ring, sizes and the slowdown, the bench and its assertions, limitations, blueprint form) |
| `docs/handoff-2-1.md` | the 2.1 handoff (deck facts, timers and the clicker map, the nine animations and their stages, the drawn-atom conventions, the Unit 2 color code with its legend and contrast, the Unit 2 cross-check form, the layout conventions, limitations, what 2.2 to 2.5 reuse) |
| `docs/handoff-2-2.md` | the 2.2 handoff (deck facts, timers and the clicker map, the six animations and their 35 stages, the plays and the rest-capture rule, the Unit 2 color code with `--neu` and its contrast, the drawn-atom conventions added by 2.2, the Unit 2 form for the shared section `l25`, limitations, what 2.3 to 2.5 reuse) |
| `docs/handoff-2-3.md` | the 2.3 handoff (deck facts, the 8 checks on 6 slides and why the registry says 6, timers and the clicker map, the seven animations and their 24 stages, the two plays and the rest-capture rule, the color code (2.3's CPK constants; isotopes of one element in its color, the second one ringed) with its contrast, the drawings and their geometry assertions, the data and its sources, the Unit 2 form for `l25`, the layout lessons (cognates and isotope names held whole, numbers kept with their units), nowrap text the zoom audit does not measure, limitations, what 2.4 and 2.5 reuse) |
| `docs/handoff-2-4.md` | the 2.4 handoff (deck facts, the 13 checks on 11 slides and why the registry says 11, timers and the clicker map, the nine animations and their 45 stages, the five plays and the rest-capture rule, the color code (the spectrum in `wl2rgb`, ultraviolet in false color, the line keylines) with its contrast, the drawings and their geometry assertions, the zoom part rules, the data and its sources, the Unit 2 form for `l25`, the layout lessons, for the kit's owner (stepped-back options in dark, the legend's "O", the crop code), what 2.5 reuses) |
| `docs/handoff-3-1.md` | the 3.1 handoff (deck facts, timers, the eight animations and their stages, the table geometry and the wide layout, the Unit 3 color code with its legend and contrast, the data from the reading (`facts.js`), the bench, limitations, blueprint form) |
| `docs/handoff-3-2.md` | the 3.2 handoff (deck facts, timers, the six animations and their 42 stages, 3.2's color additions (`--rad`, `--ien`, `--pom1`, `--pom2`, the ramps and the ring halo) with contrast in both themes, the atom model's geometry, the to-scale rules and the bench's geometry assertions, gaps not zeros, the cover's line under the driving question, the layout lessons, what 3.3 and 3.4 reuse, blueprint form) |
| `docs/handoff-3-3.md` | the 3.3 handoff (deck facts, timers, the eight animations and their 41 stages, 3.3's color additions (`--eng` and the illustration tints) with contrast in both themes, the atom, ions, water and halo geometry and the to-scale rules, the data rules (no reactivity number, gaps not zeros, second ionization energy only for Na and Mg), the layout lessons, the bench, limitations, what 3.4 reuses, blueprint form, and a note for the kit's owner: the zoom audit cannot see a blank zoom) |
| `docs/handoff-8-1.md` | the 8.1 handoff (deck facts, timers, the nine animations and what each of their 45 stages shows, the Unit 8 color code with its contrast, the data and where it comes from, the bench, the blueprint form and the lines each later lesson adds, what to copy for 8.2 to 8.6, the layout lessons of the first render) |
| `docs/handoff-8-2.md` | the 8.2 handoff (deck facts, timers, the seven animations and what each of their 42 stages shows, the color additions to 8.1's code, the data and where it comes from, the bench and its checks, the layout lessons for 8.3 to 8.6) |
| `docs/handoff-8-3.md` | the 8.3 handoff (deck facts, timers, the seven animations and what each of their 46 stages shows, the color code additions (`--temp`, the seven curve tints) with contrast in both themes, the data and its sources, the bench, the blueprint lines, the layout lessons) |
| `docs/handoff-8-4.md` | the 8.4 handoff (deck facts, timers, the seven animations and what each of their 41 stages shows, the color code additions (`--area`, `--cut`, the trace tints, the towel and tea tints) with contrast in both themes, the rate model and its tEnds, the bench and its geometry assertions, the blueprint lines, the layout lessons, the note for the kit's owner) |
| `docs/handoff-8-5.md` | the 8.5 handoff (deck facts, timers, the eight animations and what each of their 28 stages shows, the color code additions (`--ppt`, `--pbi2`, `EL.Ag`, `EL.K`, `EL.N`) with contrast in both themes, the data and its sources, the bench and the declared-box crop check, the blueprint lines, what later lessons copy, the layout lessons, and a note for the kit's owner on zoom crops cut short) |
| `docs/handoff-8-6.md` | the 8.6 handoff (deck facts, timers, the seven animations and what each of their 46 stages shows, the color code additions (`--conc`, `--dye`) with contrast in both themes, the data and its sources, the bench and its geometry assertions, the stack guard, the blueprint lines, the layout lessons, and the finding for the kit's owner) |
| `docs/handoff-9-1.md` | the 9.1 handoff (deck facts, timers, the five animations and their 44 stages, the copied 6.1 block and what changed, sizes and geometries, the Unit 9 color code with its legend, caption rule and contrast in both themes and the entries for 9.2 to 9.5, the cross-check form `unit9`, the bench, limitations, what 9.2 to 9.5 reuse, the teacher's screen rule) |
| `docs/handoff-9-2.md` | the 9.2 handoff (deck facts, timers, the five animations and their 44 stages, what was copied from 4.2 and 9.1 and what changed, sizes and geometries, what 9.2 adds to the Unit 9 color code with the legend's six entries and the contrast in both themes, the cross-check form `unit9` with 9.2's entry, the bench, limitations, what 9.3 to 9.5 reuse, the teacher's screen rule, notes for the kit's owner) |
| `docs/handoff-11-1.md` | the 11.1 handoff (deck facts, timers, the eight animations and what each of their 40 stages shows, the Unit 11 color code set by 11.1 (the page's own palette: `--prot`, `--neut`, `--beta`, `--alpha`, `--pull`, `--fis` reserved for 11.4) with contrast in both themes, the teacher's screen rule for every Unit 11 deck, the nuclide chart's data and windows, the bench, limitations (the xcheck crash noted for the kit's owner), blueprint form) |
| `docs/handoff-10-1.md` | the 10.1 handoff (deck facts, timers, the nine animations and what each of their 49 stages shows, the Unit 10 color code set by 10.1 (`--heat`, `--temp`, `--e`, `--elec`, `--chem`) with contrast in both themes, the data and where it comes from, the bench and its assertions, the blueprint lines and what each later lesson adds, the layout lessons, the teacher's screen rule, and two cross-check faults for the kit's owner) |

## Build
```sh
cd tools/slides-kit
python3 build.py 1 1                                   # 1.1 -> unit1/slides-1-1.html
python3 build.py 1 2                                   # 1.2 -> unit1/slides-1-2.html
python3 build.py 4 2                                   # 4.2 -> unit4/slides-4-2.html (runs parts/lessons/4-2/gen_slides.py first)
python3 build.py 5 1                                   # 5.1 -> unit5/slides-5-1.html
python3 build.py 5 2                                   # 5.2 -> unit5/slides-5-2.html
python3 build.py 5 3                                   # 5.3 -> unit5/slides-5-3.html
python3 build.py 5 4                                   # 5.4 -> unit5/slides-5-4.html
python3 build.py 5 5                                   # 5.5 -> unit5/slides-5-5.html
python3 build.py 6 1                                   # 6.1 -> unit6/slides-6-1.html
python3 build.py 6 2                                   # 6.2 -> unit6/slides-6-2.html
python3 build.py 6 3                                   # 6.3 -> unit6/slides-6-3.html
python3 build.py 6 4                                   # 6.4 -> unit6/slides-6-4.html
python3 build.py 6 5                                   # 6.5 -> unit6/slides-6-5.html
python3 build.py 6 6                                   # 6.6 -> unit6/slides-6-6.html
python3 build.py 7 1                                   # 7.1 -> unit7/slides-7-1.html
python3 build.py 7 2                                   # 7.2 -> unit7/slides-7-2.html
python3 build.py 7 3                                   # 7.3 -> unit7/slides-7-3.html
python3 build.py 7 4                                   # 7.4 -> unit7/slides-7-4.html
python3 build.py 7 5                                   # 7.5 -> unit7/slides-7-5.html
python3 build.py 7 6                                   # 7.6 -> unit7/slides-7-6.html
python3 build.py 2 1                                   # 2.1 -> unit2/slides-2-1.html
python3 build.py 2 2                                   # 2.2 -> unit2/slides-2-2.html
python3 build.py 2 3                                   # 2.3 -> unit2/slides-2-3.html
python3 build.py 2 4                                   # 2.4 -> unit2/slides-2-4.html
python3 build.py 3 1                                   # 3.1 -> unit3/slides-3-1.html
python3 build.py 3 2                                   # 3.2 -> unit3/slides-3-2.html
python3 build.py 3 3                                   # 3.3 -> unit3/slides-3-3.html
python3 build.py 8 1                                   # 8.1 -> unit8/slides-8-1.html
python3 build.py 8 2                                   # 8.2 -> unit8/slides-8-2.html
python3 build.py 8 3                                   # 8.3 -> unit8/slides-8-3.html
python3 build.py 8 4                                   # 8.4 -> unit8/slides-8-4.html
python3 build.py 8 5                                   # 8.5 -> unit8/slides-8-5.html
python3 build.py 8 6                                   # 8.6 -> unit8/slides-8-6.html
python3 build.py 9 1                                   # 9.1 -> unit9/slides-9-1.html
python3 build.py 9 2                                   # 9.2 -> unit9/slides-9-2.html
python3 build.py 11 1                                  # 11.1 -> unit11/slides-11-1.html
python3 build.py 10 1                                  # 10.1 -> unit10/slides-10-1.html
python3 build.py --all                                 # every registered deck
python3 build.py 4 2 --out /path/outside/deck42.html   # the same deck, written elsewhere
python3 build.py 4 2 --scratch --out /path/outside/scratch42.html   # the 4.2 animation bench (runs gen_scratch.py first)
```
Each build prints the path, size, line count and md5. A deck is five parts, each between `<!-- part: NAME start -->` and
`<!-- part: NAME end -->` lines (the part's text is exactly what lies between them), NAME taken from the registry's `markers` in this order:
1. head: `parts/shared/01-head.html` with `{{TITLE}}` and `{{DESCRIPTION}}` filled from the registry's `title` and `description`;
   if the lesson has `css.css`, it is inserted right before `</style>` between `/* part: CSS start */` and `/* part: CSS end */`
   lines, CSS being the registry's `css`;
2. runtime: `parts/shared/02-runtime.html`;
3. shared: `parts/shared/02b-shared.html`;
4. sims: `parts/lessons/<U>-<L>/sims.html`;
5. slides: `parts/lessons/<U>-<L>/slides.html` (in a scratch build `scratch.html`, marker `scratch-<U><L>`).

A change to a shared part (`parts/shared/*`) changes every deck: rebuild them all (`build.py --all`), re-run every deck's suite with
the matrix off, and list every deck's md5 before and after. A deck whose lesson parts did not change and whose shared parts did not
change comes out byte-identical.

### Marker convention
4.1 and 4.2 keep the names their decks were built with, so they rebuild byte-identical:
4.1 `01-head`, `02-runtime`, `02b-shared`, `03-sims`, `04-slides` (no lesson CSS);
4.2 `01-head-42` (CSS marker `01c-css-42`), `02-runtime`, `02b-shared`, `06-sims-42`, `08-slides-42`.
Every new lesson uses `01-head-<U><L>`, `02-runtime`, `02b-shared`, `sims-<U><L>`, `slides-<U><L>`, and the CSS marker
`css-<U><L>` if it has a `css.css`. Lesson 1.1 (built, `unit1/slides-1-1.html`): `01-head-11`, `02-runtime`, `02b-shared`, `sims-11`, `slides-11`, and the CSS marker `css-11` (it has a `css.css`). Lesson 1.2 (built, `unit1/slides-1-2.html`): `01-head-12`, `02-runtime`, `02b-shared`, `sims-12`, `slides-12`, and the CSS marker `css-12` (it has a `css.css`). Lesson 5.1 (built, `unit5/slides-5-1.html`): `01-head-51`, `02-runtime`, `02b-shared`, `sims-51`,
`slides-51`, and the CSS marker `css-51` (it has a `css.css`). Lesson 5.2 (built, `unit5/slides-5-2.html`): `01-head-52`, `02-runtime`,
`02b-shared`, `sims-52`, `slides-52`, and the CSS marker `css-52` (it has a `css.css`). Lesson 5.3 (built, `unit5/slides-5-3.html`): `01-head-53`, `02-runtime`,
`02b-shared`, `sims-53`, `slides-53`, and the CSS marker `css-53` (it has a `css.css`). Lesson 5.4 (built, `unit5/slides-5-4.html`): `01-head-54`, `02-runtime`,
`02b-shared`, `sims-54`, `slides-54`, and the CSS marker `css-54` (it has a `css.css`).
Lesson 5.5 (built, `unit5/slides-5-5.html`): `01-head-55`, `02-runtime`, `02b-shared`, `sims-55`, `slides-55`, and the CSS marker `css-55` (it has a `css.css`).
Lesson 6.1 (built, `unit6/slides-6-1.html`): `01-head-61`, `02-runtime`, `02b-shared`, `sims-61`, `slides-61`, and the CSS marker `css-61` (it has a `css.css`).
Lesson 6.2 (built, `unit6/slides-6-2.html`): `01-head-62`, `02-runtime`, `02b-shared`, `sims-62`, `slides-62`, and the CSS marker `css-62` (it has a `css.css`).
Lesson 6.3 (built, `unit6/slides-6-3.html`): `01-head-63`, `02-runtime`, `02b-shared`, `sims-63`, `slides-63`, and the CSS marker `css-63` (it has a `css.css`).
Lesson 6.4 (built, `unit6/slides-6-4.html`): `01-head-64`, `02-runtime`, `02b-shared`, `sims-64`, `slides-64`, and the CSS marker `css-64` (it has a `css.css`).
Lesson 6.5 (built, `unit6/slides-6-5.html`): `01-head-65`, `02-runtime`, `02b-shared`, `sims-65`, `slides-65`, and the CSS marker `css-65` (it has a `css.css`).
Lesson 6.6 (built, `unit6/slides-6-6.html`): `01-head-66`, `02-runtime`, `02b-shared`, `sims-66`, `slides-66`, and the CSS marker `css-66` (it has a `css.css`).
Lesson 7.1 (built, `unit7/slides-7-1.html`): `01-head-71`, `02-runtime`, `02b-shared`, `sims-71`, `slides-71`, and the CSS marker `css-71` (it has a `css.css`).
Lesson 7.2 (built, `unit7/slides-7-2.html`): `01-head-72`, `02-runtime`, `02b-shared`, `sims-72`, `slides-72`, and the CSS marker `css-72` (it has a `css.css`).
Lesson 7.3 (built, `unit7/slides-7-3.html`): `01-head-73`, `02-runtime`, `02b-shared`, `sims-73`, `slides-73`, and the CSS marker `css-73` (it has a `css.css`).
Lesson 7.4 (built, `unit7/slides-7-4.html`): `01-head-74`, `02-runtime`, `02b-shared`, `sims-74`, `slides-74`, and the CSS marker `css-74` (it has a `css.css`).
Lesson 7.5 (built, `unit7/slides-7-5.html`): `01-head-75`, `02-runtime`, `02b-shared`, `sims-75`, `slides-75`, and the CSS marker `css-75` (it has a `css.css`).
Lesson 7.6 (built, `unit7/slides-7-6.html`): `01-head-76`, `02-runtime`, `02b-shared`, `sims-76`, `slides-76`, and the CSS marker `css-76` (it has a `css.css`).
Lesson 2.1 (built, `unit2/slides-2-1.html`): `01-head-21`, `02-runtime`, `02b-shared`, `sims-21`, `slides-21`, and the CSS marker `css-21` (it has a `css.css`).
Lesson 2.2 (built, `unit2/slides-2-2.html`): `01-head-22`, `02-runtime`, `02b-shared`, `sims-22`, `slides-22`, and the CSS marker `css-22` (it has a `css.css`).
Lesson 2.3 (built, `unit2/slides-2-3.html`): `01-head-23`, `02-runtime`, `02b-shared`, `sims-23`, `slides-23`, and the CSS marker `css-23` (it has a `css.css`).
Lesson 2.4 (built, `unit2/slides-2-4.html`): `01-head-24`, `02-runtime`, `02b-shared`, `sims-24`, `slides-24`, and the CSS marker `css-24` (it has a `css.css`).
Lesson 3.1 (built, `unit3/slides-3-1.html`): `01-head-31`, `02-runtime`, `02b-shared`, `sims-31`, `slides-31`, and the CSS marker `css-31` (it has a `css.css`).
Lesson 3.2 (built, `unit3/slides-3-2.html`): `01-head-32`, `02-runtime`, `02b-shared`, `sims-32`, `slides-32`, and the CSS marker `css-32` (it has a `css.css`).
Lesson 3.3 (built, `unit3/slides-3-3.html`): `01-head-33`, `02-runtime`, `02b-shared`, `sims-33`, `slides-33`, and the CSS marker `css-33` (it has a `css.css`).
Lesson 8.1 (built, `unit8/slides-8-1.html`): `01-head-81`, `02-runtime`, `02b-shared`, `sims-81`, `slides-81`, and the CSS marker `css-81` (it has a `css.css`). Its `views/` folder holds the scripts that searched and re-check the fixed 3D views (`check-views.py`); build.py does not read it.
Lesson 8.2 (built, `unit8/slides-8-2.html`): `01-head-82`, `02-runtime`, `02b-shared`, `sims-82`, `slides-82`, and the CSS marker `css-82` (it has a `css.css`).
Lesson 8.3 (built, `unit8/slides-8-3.html`): `01-head-83`, `02-runtime`, `02b-shared`, `sims-83`, `slides-83`, and the CSS marker `css-83` (it has a `css.css`).
Lesson 8.4 (built, `unit8/slides-8-4.html`): `01-head-84`, `02-runtime`, `02b-shared`, `sims-84`, `slides-84`, and the CSS marker `css-84` (it has a `css.css`).
Lesson 8.5 (built, `unit8/slides-8-5.html`): `01-head-85`, `02-runtime`, `02b-shared`, `sims-85`, `slides-85`, and the CSS marker `css-85` (it has a `css.css`).
Lesson 8.6 (built, `unit8/slides-8-6.html`): `01-head-86`, `02-runtime`, `02b-shared`, `sims-86`, `slides-86`, and the CSS marker `css-86` (it has a `css.css`).
Lesson 9.1 (built, `unit9/slides-9-1.html`): `01-head-91`, `02-runtime`, `02b-shared`, `sims-91`, `slides-91`, and the CSS marker `css-91` (it has a `css.css`).
Lesson 9.2 (built, `unit9/slides-9-2.html`): `01-head-92`, `02-runtime`, `02b-shared`, `sims-92`, `slides-92`, and the CSS marker `css-92` (it has a `css.css`).
Lesson 11.1 (built, `unit11/slides-11-1.html`): `01-head-111`, `02-runtime`, `02b-shared`, `sims-111`, `slides-111`, and the CSS marker `css-111` (it has a `css.css`).
Lesson 10.1 (built, `unit10/slides-10-1.html`): `01-head-101`, `02-runtime`, `02b-shared`, `sims-101`, `slides-101`, and the CSS marker `css-101` (it has a `css.css`).

## Test
Needs Node with Playwright and Chromium (`require('playwright')`, `chromium.launch()`; in a Claude cloud session both are installed:
never run `playwright install`). Decks open as `file://` pages.
```sh
python3 suite.py 4 2                          # every audit of 4.2, both themes, matrix off
python3 suite.py --all --theme both           # every registered deck
python3 suite.py 4 2 --matrix                 # with the zoom viewport matrix (about 12 min per theme; once per workshop)
python3 suite.py 7 6 --strict-gaps --small-screens-warn            # every new workshop: the audit gaps fail instead of warning ("The audit gaps")
python3 suite.py 7 6 --matrix --strict-gaps --small-screens-warn   # the same with the matrix; findings of tablet-size cells only warn
python3 suite.py 4 2 --only walk,zoom --theme light
python3 suite.py 4 2 --deck /path/outside/scratch42.html --only walk --theme light   # a deck built with --out or --scratch
```
Order: walk, back, fonts, keys, readability, print, render3d, extras, chem, timing, supgap, zoom, click, layout, the deck's extra audits,
xcheck, then the contact sheets and the zoom sheets. walk, back, zoom, layout, contact and zoomsheet run once per theme; fonts once
(light, or dark with `--theme dark`). The suite prints one PASS or FAIL line per audit with its duration and verdict line, then a summary,
and exits 1 if any audit failed.

Results land in `<out>/<U>-<L>/`: `suite.json` (the summary), `logs/<audit>[-<theme>].log` (each audit's stdout and stderr), each
audit's JSON, the walk screenshots (`shots-<theme>/`), zoom screenshots, the run-sheet PDF, contact and zoom sheets, and from layout
`layout-<theme>.json`, `overlap-<theme>.txt` and the overlap crops (`overlap-<theme>/`). `<out>` is
`--out`, else `$SLIDES_KIT_OUT`, else `<system temp folder>/slides-kit-out`; the suite refuses a folder inside the repo. Copy the
logs and the sheets a step needs into `workshop/artifacts/NN/` (text logs; JPEG sheets at most 800 KB each; no per-press folders).

- `--deck <path>` audits a deck outside the repo with the lesson's settings; xcheck is skipped (it cross-checks the repo deck and its
  blueprint). A scratch build (it carries a `scratch-<U><L>` part) runs without the lesson's `zoomchecks.js` (the two generic zoom
  checks still run), and its walk and layout run with `EMPTY_MAX=1`: scratch slides hold one animation and a label, so the
  emptiness gate (at most one third of the body empty) is off for them (review 01). The suite prints that it did; an
  `EMPTY_MAX` already set in the environment wins. Every other gate stays, and a repo deck always runs with the default gate.
- `xcheck` reads `walk-light.json` from the same output folder: run walk in light theme first (the full suite does).
- The chemistry audit, the budget and the keys and extras settings refer to the lesson's real slides; on a scratch deck pick audits
  with `--only`.

### What the audits get from `suite.py`
| Variable | From | Used by |
|---|---|---|
| `DECK`, `OUT`, `DECKNAME` | the registry `file` (or `--deck`), the output folder, the deck's file name | every audit (`lib.js`), contact, zoomsheet |
| `ZOOM_CHECKS` | registry `zoom_checks` (absent for a scratch deck) | zoom (the lesson's explicit checks, after the two generic ones: every zoomed check shows its options; every prompt on a routine slide is a unit) |
| `BUDGET` | registry `budget` | timing |
| `KEYS_CFG`, `EXTRAS_CFG` | registry `keys_cfg`, `extras_cfg` | keys, extras |
| `MATRIX` | `0`, or `1` with `--matrix` (or `MATRIX=1`) | zoom |
| `STRICT_GAPS` | `0`, or `1` with `--strict-gaps` (or `STRICT_GAPS=1`) | walk, zoom (the audit gaps: warnings, or failures with `1`) |
| `SMALL_SCREENS_WARN` | `0`, or `1` with `--small-screens-warn` (or `SMALL_SCREENS_WARN=1`) | zoom (every finding of a tablet- or phone-size matrix cell is a warning) |
| `SLIDES` | registry `extra_slides` (`first,last`) | units, cycle |
| `XCHECK` | registry `matrix`, `blueprint` (`section`, `next`, `form`, `teks_rows`), `mentions`, `file`, `checks`, `periods`; `unit<U>/blueprint.html`; `<out>/walk-light.json` | xcheck |
| `EMPTY_MAX` | your environment if set; else `1` for walk and layout on a scratch deck; else the default (one third) | walk, layout |

Run one audit by hand with the same variables, for example
`DECK=$PWD/../../unit4/slides-4-2.html OUT=<scratchpad>/o DECKNAME=slides-4-2.html node audits/layout.js light`.

### The audit gaps (walk capture time, zoom bare text)
Two checks were added after the decks up to 8.1 were merged (`workshop/reports/kit-audit-gaps.md` lists what they find on every
registered deck). By default they print `WARN … [gap A]` or `WARN … [gap B]` lines and the audit's verdict stays what it was
(`PASS (N gap warnings)`); with `--strict-gaps` (`STRICT_GAPS=1`) they fail. **Every new workshop runs its suites with `--strict-gaps --small-screens-warn`**
(both: the gaps fail at laptop and projector sizes, and only warn in tablet-size matrix cells; the teacher's rule below).
- **A, the walk's capture time.** After each press the walk waits the old 1,100 ms (the floor), then until the slide is at rest: no
  `canvasSim` tween under way on a visible host (test-time instrumentation of `Deck.canvasSim`, as the layout audit's; the runtime is
  not changed), no lesson play controller running or waiting (an animation's own `playing()`), and no finite CSS animation or
  transition on the slide (a running timer's bar excepted). A live stage counts as at rest once its tween has ended. A frame still
  playing 6 s after the press (the ceiling) is shot as it is and named (`not at rest 6 s after the press`; its contact-sheet cell
  reads NOT AT REST). A frame busy at the floor is also measured there, so the old verdict stands; a check that fails at rest only is
  a gap A finding. `walk-<theme>.json` gives each press its `settle` (ms from the press to the shot) and, at the ceiling, `busy`.
- **B, bare text in a re-flowed zoom.** In every re-flowed state of the main pass and of every matrix cell, each visible text node of
  the clone is measured line by line (`Range.getClientRects()`): a line past the slide's edge, or out of the zoomed unit's box
  sideways, by more than 2 px is named with slide, frame, unit, cell (`main 1920x1080@1` or `<viewport>@<scale>`), its first words
  and how far it runs. The element checks see boxes only, so a `nowrap` line (or one joined by no-break spaces) inside a box could
  run off the screen unseen (7.4's slide 22 in its step 02).
- **Screen classes** (the teacher's rule: the decks run on a laptop and a projector; tablet sizes matter little, phone sizes not at
  all). Each matrix cell has a class in `zoom-<theme>.json` and on its verdict line: projector 1920 x 1080 (and the main pass),
  laptop 1366 x 768 and 1536 x 864, tablet 1024 x 768, phone under 760 px wide (the deck's scrolling page; no cell is one); the
  device scale factor does not change it. `--small-screens-warn` (`SMALL_SCREENS_WARN=1`) makes every finding of a tablet or phone
  cell a `WARN … [small screen: tablet]` line, never a failure; the cells themselves are unchanged. 1024 x 768 stays a tablet,
  though it is also XGA, the size of some older projectors. To count it as a projector (a room with an XGA projector), make
  `screenClass` in `audits/zoom.js` return `'projector'` for it first, e.g. `(w,h)=>w===1024&&h===768?'projector':w<760?…`; its three
  cells then fail under `--strict-gaps --small-screens-warn` like the other projector cells.
- **Fixtures**: `python3 audits/fixtures/run.py [--matrix]` builds the two fixture decks outside the repo and runs the walk and the
  zoom audit on them (6 cases with `--matrix`); `--before <rev>` runs the audits of an older revision instead (`--before d2ceda2`,
  main before the gaps were closed: the four gap cases fail, the control passes).

### The overlap check (layout audit)
RULES.md sections 3 and 11: nothing visible may overlap on any frame, in either theme. `node audits/layout.js [light|dark]` (default
light; `suite.py` runs it once per theme the run asks for) opens the deck with reduced motion, so every animation stage jumps to its
end state, goes to every frame of every slide, runs the older layout checks after 100 ms (options, emptiness, clipped text, canvas
text at the edge), then waits until the frame has settled (the boxes of the `.acc` cards, the options and the footer are the same two
animation frames apart, so compaction is done) and measures (for live stages, also with motion on; below):
- **DOM boxes**, in 1600 x 900 canvas px, on the current slide and in the footer: text lines (every visible element with its own
  visible text, and `p`, `li`, `td`, `th`, `h2`, `.line`, `.cell`, `.rh`, `.q`, `.ans`, `.fb`, `.tag`, `.term`, `.mean`, `.k`, `.small`,
  `.cap`, `.nm`, `.fm`, `.bt`, `.why`, `.big`, `.hdr` with visible text inside), cards (`.card`, `.phase`, `.wcard`, `.item`, `.key`,
  `.colh`, `.cer-box`), chips and badges (`.chip`, `.badge`, `.es`, `.rail li`, `.legend>span`, `.scale span`, `.opt`) and the footer
  spans `#sec`, `#cue`, `#count`. Only block-level boxes take part: computed display `block`, `flex`, `grid`, `list-item`,
  `table-cell` or `table-row`, and an `inline-block` (or `inline-flex`, `inline-grid`) that is a card, chip, badge, option or footer
  span by the lists above. Inline text (`sup`, `sub`, `b`, `span`, `i`, `.es`, `.nw`, `.gap`, inline formulas) and any other
  inline-block are part of their nearest block ancestor, not boxes of their own: a superscript poking into the line above, or a
  formula taller than its line, is the block's own text, not an overlap. A box is the block's border box. Skipped: hidden, `display: none`, zero-size and opacity-0
  elements (opacity multiplied up the ancestors), anything inside `.notes`, `script`, `style`, `svg`, a `.timer` that is not running,
  or a `.zoomed` clone.
- Two DOM boxes **intersect** when their rectangles overlap by more than 2 px in both directions and neither contains the other
  (within 2 px). Containment (a text line inside its card, a chip inside its row) and ancestor pairs are not intersections.
- **Canvas labels**, by test-time instrumentation (the runtime is not changed): `page.addInitScript` defines a setter for
  `window.Deck`; when the runtime assigns the Deck object, the setter installs a setter for its `canvasSim`, and the wrapped
  `canvasSim(host, spec)` replaces `spec.draw` so the animation paints through a proxy of the painter `g`. Each `text`, `chem`, `badge`
  (and `fit`) call records a label box, in paint order: x from the call's x and align, width from `ctx.measureText` with the font the painter set
  (`chem`: the width it returns), y from y and the baseline (centred for `middle`), height the font size. Each `circle`,
  `electron` (the dot, not its faint halo) and `badge` call records a **disc** (centre and radius, half the stroke included);
  each `rrect` a rectangle. A shape is **opaque** when its fill alpha (a gradient: its least opaque stop) and `globalAlpha` at the
  call are both 0.9 or more. Calls drawn at `globalAlpha` 0.01 or less are invisible and skipped. The boxes of the last on-screen
  paint are kept on the host (`host.__boxes = {labels, shapes, stage, scenes}`, cleared at the start of each paint; the off-screen
  renders of `bounds()` are not recorded), with `host.__live` (the spec's `live(stage)`). The same setter wraps `Deck.spheres`:
  each call on an instrumented painter is one **scene**, and every label and sphere it draws carries the scene's number.
- Per visible animation and frame: no two labels intersect by more than 2 px in both directions (one label drawn twice at the same
  place counts once), and no label cuts a shape. Against a disc, a label is **inside** when all four corners of its box lie within
  r − 2 px of the centre (that shape's label) and **cuts** it when the box's nearest point to the centre lies within r − 2 px and it
  is not inside; a label in the empty corner of a circle's bounding square touches nothing. A badge's own label (the same `badge`
  call) is not tested against that badge. Against an `rrect`, a label fully inside (within 2 px) is its label; one crossing the edge
  by more than 2 px cuts it.
- **Scenes**: inside one `D.spheres` scene no label-against-label and no label-against-shape test runs (the renderer draws far to
  near, so a nearer sphere over part of a farther symbol is depth, not overlap); a scene's labels and spheres are still tested
  against everything outside it. The scenes and their boxes are listed.
- **Covered labels**: a label whose box lies fully (within 2 px) under an opaque shape drawn later in the same paint (inside the
  disc's r + 2 px, or inside the rectangle) is hidden: it is counted as a covered label and not tested. A label only partly under
  such a shape is tested as above.
- **Live stages with motion on**: after the reduced-motion pass, every frame on which a visible animation reported a live stage is
  measured again in a second browser context with motion on (same theme, same instrumentation): `Deck.go`, 1.4 s, the overlap
  check, a further 1.0 s, the check again. Its lines carry the frame tags `s<N>f<F>@live1` and `@live2`; the verdict line says
  `live: K frames at two moments`.
- The gate: any intersection fails the audit, unless the deck's baseline lists it (below). The audit also fails if a canvas
  animation of the deck was not wrapped or a visible one has no recorded paint (the instrumentation did not take), or if the
  registry names a baseline file that cannot be read.
- **Baselines** (review 01, F3): the two reference decks, 4.1 and 4.2, were built before the no-overlap rule and still carry
  intersections the teacher has not yet decided to fix. Their registry entries name an `overlap_baseline` file
  (`parts/lessons/4-1/overlap-baseline.json`, `parts/lessons/4-2/overlap-baseline.json`): `{"deck", "theme", "note", "entries":
  [{"frame": "s10f1", "a": "<A as printed>", "b": "<B as printed>"}]}`, strings and not coordinates, so small drifts do not
  matter (the `@live1`/`@live2` tags are part of the frame). A hit whose frame, A and B equal an entry's is **baselined** (marked
  `[baselined]`, counted in the verdict line, not a failure); an entry can match more than one hit with the same strings (the moving
  electrons of a live stage all print as `electron`). A hit with no entry fails as before; entries no hit matches are printed as
  stale baseline entries (not a failure). The baseline is matched to the deck by its registry `file`, so `--deck` runs have none.
  The files are records the orchestrator and the teacher review, written once by hand from a refined run (the union of several
  runs, since live moments move); the kit has no option that writes them. Only those two decks have one: **a new deck gets no
  baseline, and any intersection fails its gate.**

Each intersection is a line `s<N>f<F>: <box A> ∩ <box B> (<w> × <h> px)` with ids or classes and the start of the text (canvas: the
animation id, the stage, the label text and the shape kind; for a disc the numbers are the overlap with its bounding square).
`overlap-<theme>.txt` lists every frame with intersections (baselined ones marked) with both boxes as `[x0, y0, x1, y1]` in canvas
px, or says `no intersections, N frames, M boxes`; then the stale baseline entries, the live frames, the covered labels and the
spheres scenes. `overlap-<theme>/s<N>f<F>.jpg` (a live moment: `s<N>f<F>-live1.jpg`, taken in the motion-on context at the same
delay, so moving shapes may sit a little off their outlines) crops up to six frames with failing intersections (one per slide
first) with box A outlined red and box B blue. The helpers `instrument`, `settle` and `overlap` are
exported (`require('./layout')`) for tools that need the same boxes.

### The blueprint cross-check (xcheck) and its forms
The registry's `blueprint.form` names how `unit<U>/blueprint.html` prints a deck's numbers.
- `"unit4"` (or absent): the sentence "Slide checks: N, … The deck has N slides: period 1 uses slides 1 to A, period 2 slides B to C."
  in the lesson's section, and the objective rows `<tr><td>4.1.1</td><td>…</td><td>SLIDES</td>`.
- `"unit5"`: inside the lesson's section (`section` to `next`) the deck line of "Slides and missions", "Deck: N slides. Checkpoints A
  to B, predictions revisited C, CER exit ticket D, self-rating E." (N is the slide count; A to B the checkpoint routine slide and
  the three checkpoint slides, titles starting with "Checkpoint"; C and D the slide "Predictions and exit ticket"; E "Rate your
  learning"); the objectives table rows `<tr><td>5.1.k</td><td>…</td><td>…</td><td>SLIDES</td></tr>` (each slide exists and its footer
  reference names the objective); and in section `matrix`, for each TEKS code of `teks_rows`, the one row whose first cell carries
  the code and names "Deck 5.1, slides …" (its objectives cell names the code's objectives; each listed slide carries one of them;
  the listed slides equal the union of the objectives' slides). The check count and the period split are asserted against the
  registry's `checks` and `periods` and the deck, since a Unit 5 blueprint does not print them.
- `"unit6"`: read exactly as `"unit5"`, except that the deck line reads "Checkpoint" (the Unit 6 blueprint's singular): "Deck: N slides.
  Checkpoint A to B, predictions revisited C, CER exit ticket D, self-rating E."
- Unit 3's blueprint prints the Unit 5 form; its decks register `form: "unit5"`.
- Forms `"unit5"` and `"unit6"`: the rows of one code that name the deck are read together (6.5's C.9(C) mass and gas volume rows), so
  their slide lists together equal the union of the code's objective slides and their objectives cells together name the objectives.
- `"unit2"` (`audits/xcheck-unit2.js`; `xcheck.js` requires it and hands it the dry run and the run): inside the lesson's section the line
  "Teacher deck, about N slides, P periods" ("about" passes when N equals the deck) and the objectives rows `<tr><td>2.1.k</td><td>…</td><td>TEKS</td></tr>`
  (each TEKS cell names its `teks_rows` code); in section `map` the lesson-map row "2.1 …" (its periods cell); in section `matrix` the row
  carrying the code and "Deck 2.1" (its reading cell "§2.1.1 to §2.1.7"). Footers name reading sections (§2.1.k), not objectives: the
  reading's item bank (`window.ITEMS` in `unit<U>/reading-<U>-<L>.html`) maps each section to one objective, and the shared checks below
  run on the translated footers. The check count and the period split are asserted against the registry and the deck, as for Unit 5
  (`docs/handoff-2-1.md`, "The Unit 2 cross-check form").
  In a section that holds several lessons (`l25`, Lessons 2.2 to 2.5) the form reads the lesson's own block (its `<h3>` "Lesson 2.2 · …"
  to the next `<h3>`) and the block's line "Deck: N slides", with P from the lesson map; a fractional lesson-map period (2.2's "1.5") asks
  for ⌈P⌉ period markers, the second a half period; a chapter reading cell ("§2.2") stands for the sections the item bank maps to the
  row's objectives (`docs/handoff-2-2.md`, "The Unit 2 form for the shared section").
- All forms: the rate slide's review lines, every "slide N" mention (`mentions`) and the footer cues "slide N: title" of the walk.

#### Cross-check forms
A form can live in its own file. The registry's `blueprint.script` names it (`"script": "audits/xcheck-unit9.js"`), and `suite.py`
runs that file for the xcheck step in place of `audits/xcheck.js`, with the same `XCHECK` and `OUT`; an entry without `script` runs
`xcheck.js` as before. Form `"unit9"` (`audits/xcheck-unit9.js`) is for blueprints with no deck line and no slide numbers (Unit 9):
it asserts what the blueprint does print (the lesson's objectives table with its TEKS and "§9.1.k" Reading cells, the lesson-map
row, the matrix rows, the Checks table against the deck's check cards and their `data-item`, the Vocabulary table against the word
cards) and checks the slide numbers, check count and period split against the deck and the registry, with the shared part (rate
slide, mentions, footer cues) copied from `xcheck.js`. Its dry run is the 9.1 example below (`docs/handoff-9-1.md`, "The cross-check form "unit9"").

A dry run reads a Unit 5 or Unit 6 blueprint without a deck and prints the numbers it parsed (exit 1 if something is not found):
A Unit 2 blueprint (form `"unit2"`) has a dry run too; its example, for 2.1, is the last one below.
```sh
cd tools/slides-kit
XCHECK='[{"lesson": "1.1", "blueprint": "../../unit1/blueprint.html", "section": "l11", "next": "l12", "form": "unit6",
  "teks_rows": {"C.1(A)": ["1.1.1"], "C.1(B)": ["1.1.2"], "C.1(H)": ["1.1.3"], "C.1(C)": ["1.1.4"]}, "objectives": ["1.1.1", "1.1.2", "1.1.3", "1.1.4"]}]' \
  node audits/xcheck.js --dry          # the same for 1.1 (the Unit 1 blueprint reads with the "unit6" form: "Checkpoint" singular)
XCHECK='[{"lesson": "1.2", "blueprint": "../../unit1/blueprint.html", "section": "l12", "next": "l13", "form": "unit6",
  "teks_rows": {"C.1(F)": ["1.2.1"], "C.1(G)": ["1.2.2", "1.2.3"], "C.2(A)": ["1.2.4"]}, "objectives": ["1.2.1", "1.2.2", "1.2.3", "1.2.4"]}]' \
  node audits/xcheck.js --dry          # the same for 1.2 (section l12, up to l13; the "unit6" form, as 1.1)
XCHECK='[{"lesson": "5.1", "blueprint": "../../unit5/blueprint.html", "section": "l51", "next": "l52", "form": "unit5",
  "teks_rows": {"C.8(A)": ["5.1.1", "5.1.2"], "C.8(B)": ["5.1.3", "5.1.4"]}, "objectives": ["5.1.1", "5.1.2", "5.1.3", "5.1.4"]}]' \
  node audits/xcheck.js --dry          # or XCHECK_DRY=1
XCHECK='[{"lesson": "5.4", "blueprint": "../../unit5/blueprint.html", "section": "l54", "next": "l55", "form": "unit5",
  "teks_rows": {"C.8(C)": ["5.4.1", "5.4.2", "5.4.3"]}, "objectives": ["5.4.1", "5.4.2", "5.4.3"]}]' \
  node audits/xcheck.js --dry          # the same for 5.4
XCHECK='[{"lesson": "5.5", "blueprint": "../../unit5/blueprint.html", "section": "l55", "next": "case", "form": "unit5",
  "teks_rows": {"C.8(D)": ["5.5.1", "5.5.2", "5.5.3"]}, "objectives": ["5.5.1", "5.5.2", "5.5.3"]}]' \
  node audits/xcheck.js --dry          # the same for 5.5
XCHECK='[{"lesson": "6.1", "blueprint": "../../unit6/blueprint.html", "section": "l61", "next": "l62", "form": "unit6",
  "teks_rows": {"C.9(A)": ["6.1.1", "6.1.2", "6.1.3", "6.1.4"]}, "objectives": ["6.1.1", "6.1.2", "6.1.3", "6.1.4"]}]' \
  node audits/xcheck.js --dry          # the same for 6.1 (the Unit 6 form)
XCHECK='[{"lesson": "6.2", "blueprint": "../../unit6/blueprint.html", "section": "l62", "next": "l63", "form": "unit6",
  "teks_rows": {"C.9(A)": ["6.2.1", "6.2.2", "6.2.3"]}, "objectives": ["6.2.1", "6.2.2", "6.2.3"]}]' \
  node audits/xcheck.js --dry          # the same for 6.2
XCHECK='[{"lesson": "6.3", "blueprint": "../../unit6/blueprint.html", "section": "l63", "next": "l64", "form": "unit6",
  "teks_rows": {"C.9(B)": ["6.3.1", "6.3.2", "6.3.3"]}, "objectives": ["6.3.1", "6.3.2", "6.3.3"]}]' \
  node audits/xcheck.js --dry          # the same for 6.3
XCHECK='[{"lesson": "6.4", "blueprint": "../../unit6/blueprint.html", "section": "l64", "next": "l65", "form": "unit6",
  "teks_rows": {"C.9(C)": ["6.4.1", "6.4.2", "6.4.3"]}, "objectives": ["6.4.1", "6.4.2", "6.4.3"]}]' \
  node audits/xcheck.js --dry          # the same for 6.4
XCHECK='[{"lesson": "6.5", "blueprint": "../../unit6/blueprint.html", "section": "l65", "next": "l66", "form": "unit6",
  "teks_rows": {"C.9(D)": ["6.5.1", "6.5.2"], "C.9(C)": ["6.5.3"]}, "objectives": ["6.5.1", "6.5.2", "6.5.3"]}]' \
  node audits/xcheck.js --dry          # the same for 6.5 (its two C.9(C) rows read together)
XCHECK='[{"lesson": "6.6", "blueprint": "../../unit6/blueprint.html", "section": "l66", "next": "case", "form": "unit6",
  "teks_rows": {"C.9(C)": ["6.6.1", "6.6.2", "6.6.3"]}, "objectives": ["6.6.1", "6.6.2", "6.6.3"]}]' \
  node audits/xcheck.js --dry          # the same for 6.6 (next is the case-file section; its two C.9(C) rows read together)
XCHECK='[{"lesson": "7.1", "blueprint": "../../unit7/blueprint.html", "section": "l71", "next": "l72", "form": "unit6",
  "teks_rows": {"C.10(A)": ["7.1.1", "7.1.2", "7.1.3"]}, "objectives": ["7.1.1", "7.1.2", "7.1.3"]}]' \
  node audits/xcheck.js --dry          # the same for 7.1 (Unit 7 decks use the Unit 6 form)
XCHECK='[{"lesson": "7.2", "blueprint": "../../unit7/blueprint.html", "section": "l72", "next": "l73", "form": "unit6",
  "teks_rows": {"C.10(A)": ["7.2.1"], "C.10(B)": ["7.2.2", "7.2.3"]}, "objectives": ["7.2.1", "7.2.2", "7.2.3"]}]' \
  node audits/xcheck.js --dry          # the same for 7.2
XCHECK='[{"lesson": "7.3", "blueprint": "../../unit7/blueprint.html", "section": "l73", "next": "l74", "form": "unit6",
  "teks_rows": {"C.10(A)": ["7.3.1"], "C.10(B)": ["7.3.1", "7.3.2", "7.3.3"]}, "objectives": ["7.3.1", "7.3.2", "7.3.3"]}]' \
  node audits/xcheck.js --dry          # the same for 7.3 (its C.10(A) and C.10(B) rows; 7.3.1 is in both)
XCHECK='[{"lesson": "7.4", "blueprint": "../../unit7/blueprint.html", "section": "l74", "next": "l75", "form": "unit6",
  "teks_rows": {"C.10(A)": ["7.4.1"], "C.10(B)": ["7.4.1", "7.4.2", "7.4.3"]}, "objectives": ["7.4.1", "7.4.2", "7.4.3"]}]' \
  node audits/xcheck.js --dry          # the same for 7.4 (its C.10(A) row is shared with 7.2 and 7.3; the check reads only 7.4's entry)
XCHECK='[{"lesson": "7.5", "blueprint": "../../unit7/blueprint.html", "section": "l75", "next": "l76", "form": "unit6",
  "teks_rows": {"C.10(B)": ["7.5.1", "7.5.2", "7.5.3"]}, "objectives": ["7.5.1", "7.5.2", "7.5.3"]}]' \
  node audits/xcheck.js --dry          # the same for 7.5 (its C.10(B) row; its C.9(C) row, which xcheck does not read, is kept by hand)
XCHECK='[{"lesson": "7.6", "blueprint": "../../unit7/blueprint.html", "section": "l76", "next": "case", "form": "unit6",
  "teks_rows": {"C.10(C)": ["7.6.1", "7.6.2", "7.6.3"]}, "objectives": ["7.6.1", "7.6.2", "7.6.3"]}]' \
  node audits/xcheck.js --dry          # the same for 7.6 (next is the case-file section; its C.10(C) row is 7.6's alone)
XCHECK='[{"lesson": "2.1", "blueprint": "../../unit2/blueprint.html", "section": "l21", "next": "l25", "form": "unit2",
  "teks_rows": {"C.6(A)": ["2.1.1", "2.1.2", "2.1.3", "2.1.4", "2.1.5", "2.1.6"]}, "objectives": ["2.1.1", "2.1.2", "2.1.3", "2.1.4", "2.1.5", "2.1.6"]}]' \
  node audits/xcheck.js --dry          # the same for 2.1 (the Unit 2 form, audits/xcheck-unit2.js; also the section map from the reading)
XCHECK='[{"lesson": "3.1", "blueprint": "../../unit3/blueprint.html", "section": "l31", "next": "l32", "form": "unit5",
  "teks_rows": {"C.5(A)": ["3.1.1", "3.1.2", "3.1.3", "3.1.4"], "C.5(C)": ["3.1.5"]}, "objectives": ["3.1.1", "3.1.2", "3.1.3", "3.1.4", "3.1.5"]}]' \
  node audits/xcheck.js --dry          # the same for 3.1 (Unit 3 decks use the Unit 5 form)
XCHECK='[{"lesson": "3.2", "blueprint": "../../unit3/blueprint.html", "section": "l32", "next": "l33", "form": "unit5",
  "teks_rows": {"C.5(C)": ["3.2.1", "3.2.2", "3.2.3", "3.2.4"]}, "objectives": ["3.2.1", "3.2.2", "3.2.3", "3.2.4"]}]' \
  node audits/xcheck.js --dry          # the same for 3.2 (its two C.5(C) rows, atomic radius and ionization energy, read together)
XCHECK='[{"lesson": "3.3", "blueprint": "../../unit3/blueprint.html", "section": "l33", "next": "l34", "form": "unit5",
  "teks_rows": {"C.5(C)": ["3.3.1", "3.3.2", "3.3.3", "3.3.4"]}, "objectives": ["3.3.1", "3.3.2", "3.3.3", "3.3.4"]}]' \
  node audits/xcheck.js --dry          # the same for 3.3 (its three C.5(C) rows, ionization energy, electronegativity and reactivity, read together)
XCHECK='[{"lesson": "8.1", "blueprint": "../../unit8/blueprint.html", "section": "l81", "next": "l82", "form": "unit6",
  "teks_rows": {"C.11(A)": ["8.1.1", "8.1.2", "8.1.3", "8.1.4"]}, "objectives": ["8.1.1", "8.1.2", "8.1.3", "8.1.4"]}]' \
  node audits/xcheck.js --dry          # the same for 8.1 (Unit 8 decks use the Unit 6 form; each lesson adds its deck line, Slides cells and matrix cells after its gate)
XCHECK='[{"lesson": "8.2", "blueprint": "../../unit8/blueprint.html", "section": "l82", "next": "l83", "form": "unit6",
  "teks_rows": {"C.11(B)": ["8.2.1", "8.2.2", "8.2.3", "8.2.4"]}, "objectives": ["8.2.1", "8.2.2", "8.2.3", "8.2.4"]}]' \
  node audits/xcheck.js --dry          # the same for 8.2 (its C.11(B) electrolytes row)
XCHECK='[{"lesson": "8.3", "blueprint": "../../unit8/blueprint.html", "section": "l83", "next": "l84", "form": "unit6",
  "teks_rows": {"C.11(B)": ["8.3.1", "8.3.3"], "C.11(C)": ["8.3.2", "8.3.4"]}, "objectives": ["8.3.1", "8.3.2", "8.3.3", "8.3.4"]}]' \
  node audits/xcheck.js --dry          # the same for 8.3
XCHECK='[{"lesson": "8.4", "blueprint": "../../unit8/blueprint.html", "section": "l84", "next": "l85", "form": "unit6",
  "teks_rows": {"C.11(C)": ["8.4.1", "8.4.2", "8.4.3", "8.4.4"]}, "objectives": ["8.4.1", "8.4.2", "8.4.3", "8.4.4"]}]' \
  node audits/xcheck.js --dry          # the same for 8.4 (its C.11(C) rate of dissolution row)
XCHECK='[{"lesson": "8.5", "blueprint": "../../unit8/blueprint.html", "section": "l85", "next": "l86", "form": "unit6",
  "teks_rows": {"C.11(D)": ["8.5.1", "8.5.2", "8.5.3", "8.5.4"], "C.9(C)": ["8.5.4"]}, "objectives": ["8.5.1", "8.5.2", "8.5.3", "8.5.4"]}]' \
  node audits/xcheck.js --dry          # the same for 8.5 (its C.11(D) row and its C.9(C) mass relationships row)
XCHECK='[{"lesson": "8.6", "blueprint": "../../unit8/blueprint.html", "section": "l86", "next": "case", "form": "unit6",
  "teks_rows": {"C.11(E)": ["8.6.1", "8.6.2", "8.6.3"], "C.11(F)": ["8.6.4"]}, "objectives": ["8.6.1", "8.6.2", "8.6.3", "8.6.4"]}]' \
  node audits/xcheck.js --dry          # the same for 8.6 (next is the case-file section)
XCHECK='[{"lesson": "9.1", "blueprint": "../../unit9/blueprint.html", "section": "l91", "next": "l92", "form": "unit9",
  "teks_rows": {"C.12(B)": ["9.1.1", "9.1.2", "9.1.3", "9.1.4"]}, "objectives": ["9.1.1", "9.1.2", "9.1.3", "9.1.4"]}]' \
  node audits/xcheck-unit9.js --dry     # the Unit 9 form (its own file, above): what the blueprint prints for 9.1, with no deck
XCHECK='[{"lesson": "9.2", "blueprint": "../../unit9/blueprint.html", "section": "l92", "next": "l93", "form": "unit9",
  "teks_rows": {"C.12(A)": ["9.2.1", "9.2.2", "9.2.3", "9.2.4"]}, "objectives": ["9.2.1", "9.2.2", "9.2.3", "9.2.4"]}]' \
  node audits/xcheck-unit9.js --dry     # the same for 9.2 (its C.12(A) row; the map row prints "Not stated")
XCHECK='[{"lesson": "11.1", "blueprint": "../../unit11/blueprint.html", "section": "l111", "next": "l112", "form": "unit6",
  "teks_rows": {"C.14(A)": ["11.1.1", "11.1.2"], "C.14(C)": ["11.1.3", "11.1.4"]}, "objectives": ["11.1.1", "11.1.2", "11.1.3", "11.1.4"]}]' \
  node audits/xcheck.js --dry          # the same for 11.1 (the Unit 11 blueprint follows Unit 8's layout: unit6 form, with the deck line, Slides cells and matrix Slides column added after the gate)
XCHECK='[{"lesson": "10.1", "blueprint": "../../unit10/blueprint.html", "section": "l101", "next": "l102", "form": "unit6",
  "teks_rows": {"C.13(A)": ["10.1.1", "10.1.2", "10.1.3", "10.1.4"]}, "objectives": ["10.1.1", "10.1.2", "10.1.3", "10.1.4"]}]' \
  node audits/xcheck.js --dry          # the same for 10.1 (the Unit 10 blueprint follows Unit 11's layout: unit6 form, with the deck line, Slides cells and matrix Slides column added after the gate)
```

## registry.json
One entry per deck in `decks`:
| Field | Meaning |
|---|---|
| `unit`, `lesson` | numbers; the lesson parts are in `parts/lessons/<unit>-<lesson>/` |
| `built` | optional; `false` while the lesson's deck step has not run: `build.py --all` and `suite.py --all` skip the entry with one line, and `build.py <U> <L>` without `--out` refuses (`--out` and `--scratch --out` still work). The deck step sets it to `true`. Absent means built. |
| `file` | the built deck, relative to the repo root (`unit4/slides-4-2.html`) |
| `title`, `description` | the head strings (`<title>` and `og:title`; `meta description` and `og:description`) |
| `periods` | slide ranges per period, `[[1, 13], [14, 26]]` (the Unit 5 form of xcheck asserts them against the deck) |
| `checks` | the number of slides with a check ("Slide checks: N" in a Unit 4 blueprint; the Unit 5 form asserts it against the deck) |
| `markers` | the five part markers in build order (head, runtime, shared, sims, slides) |
| `css` | the CSS marker name if the lesson has `css.css`, else `null` |
| `keys_cfg` | slide and element ids the keys audit drives: `cr` (a slide whose frames drive an animation), `sim` (that animation's id), `card` (a card the zoom cycle reaches on frame 3), `tm` (the slide whose frame 1 starts a timer; the audit reads that timer's own length), `ex` (a slide used for the blank-screen tests), `hk` (a slide with a frame 1 and no `.timer` slot), `notes` (slide id and frame for the notes screenshot) |
| `extras_cfg` | `hash` (a frame with the turning 3D model), `canvas` (its canvas selector), `block` (a block revealed on the next press), `slides` (the slide count) |
| `budget`, `chem` | paths relative to the kit |
| `zoom_checks` | optional: path of the lesson's `zoomchecks.js`, relative to the kit |
| `blueprint` | `section`: the deck's section id in `unit<U>/blueprint.html`; `next`: the id of the section after it; `form`: `"unit4"` (absent means `"unit4"`), `"unit5"` or `"unit6"` (xcheck's forms, above); `teks_rows` (forms `"unit5"` and `"unit6"`): each TEKS code of the matrix section → the lesson's objectives in that row, `{"C.8(A)": ["5.1.1", "5.1.2"], "C.8(B)": ["5.1.3", "5.1.4"]}` |
| `matrix` | the lesson's objectives, as the blueprint's objective rows name them |
| `mentions` | every "slide N" mention in the deck's notes and text: `"<slide id>:<N>"` → the title of the slide meant |
| `extra_audits`, `extra_slides` | additional audits (`units`, `cycle`) and the slide range they cover |
| `overlap_baseline` | optional, relative to the kit: the file of accepted intersections of a reference deck built before the no-overlap rule (4.1 and 4.2 only; the layout audit, "Baselines" above). A new deck has none. |

## Add a lesson
1. Folder `parts/lessons/<U>-<L>/` with `sims.html`, `gen_slides.py` (writing `slides.html` next to itself; copy the pattern of
   `parts/lessons/4-2/gen_slides.py`), `budget.json`, `chem.js` (requires `../../../audits/lib`, as the 4.1 and 4.2 ones do), and
   `css.css` only if the lesson needs CSS of its own; `zoomchecks.js` if the teacher asks for zoom checks of this deck. Lesson parts never redefine shared behavior; an engine feature goes into the
   shared runtime behind a per-lesson option, and every registered deck is then rebuilt and re-audited.
2. A registry entry with every field above (no `overlap_baseline`); markers per the convention (`01-head-<U><L>`, `02-runtime`, `02b-shared`,
   `sims-<U><L>`, `slides-<U><L>`, `css-<U><L>`). For 5.1: `file` `unit5/slides-5-1.html`, `blueprint` `{"section": "l51", "next": "l52",
   "form": "unit5", "teks_rows": {"C.8(A)": ["5.1.1", "5.1.2"], "C.8(B)": ["5.1.3", "5.1.4"]}}`, `matrix` `5.1.1` to `5.1.4`; it carried `"built": false`
   until its deck step wrote `unit5/slides-5-1.html` and is now `"built": true` (a new lesson starts the same way). For 5.3: `file` `unit5/slides-5-3.html`,
   `blueprint` `{"section": "l53", "next": "l54", "form": "unit5", "teks_rows": {"C.8(A)": ["5.3.1"], "C.8(B)": ["5.3.1", "5.3.2", "5.3.3"]}}`,
   `matrix` `5.3.1` to `5.3.3`; it too carried `"built": false` until its deck step and is now `"built": true`.
3. Animations first, on a bench: `scratch.html` (or `gen_scratch.py`) in the lesson folder, then
   `python3 build.py <U> <L> --scratch --out <scratchpad>/scratch.html` and `python3 suite.py <U> <L> --deck <that file> --only walk,...`.
   Lesson 2.1's bench: `python3 build.py 2 1 --scratch --out <scratchpad>/scratch21.html` runs `parts/lessons/2-1/gen_scratch.py`,
   which writes `scratch.html`: 47 scratch slides, one per stage of the nine animations in the room the deck gives it (53 frames: a stage
   the deck shows in two rooms gets a frame per room). Audit it with `python3 suite.py 2 1 --deck <scratchpad>/scratch21.html --only
   walk,back,fonts,layout,zoom,render3d --theme light` and check it with `DECK=<scratchpad>/scratch21.html OUT=<scratchpad>/sc node
   parts/lessons/2-1/scratch-check.js` (both themes, reduced motion and motion on). The suite's `extras` fails on the bench by
   configuration alone (the registry's `extras_cfg` names deck ids), so run it by hand with bench ids.
   Lesson 3.1's bench is built and checked the same way (`scratch31.html`, `parts/lessons/3-1/gen_scratch.py` and
   `parts/lessons/3-1/scratch-check.js`): 40 scratch slides, every stage of the eight animations (39 stages) in each room the deck
   gives it (`massGraph` `ark` in two rooms), 353 assertions; its `extras` also runs by hand.
   Lesson 3.2's bench is built and checked the same way (`scratch32.html`, `parts/lessons/3-2/gen_scratch.py` and
   `parts/lessons/3-2/scratch-check.js`): 43 scratch slides, every stage of the six animations (42 stages) in the room the deck
   gives it (`atom` `p3cmp` in two rooms), 426 assertions; its `extras` also runs by hand.
   Lesson 3.3's bench is built and checked the same way (`scratch33.html`, `parts/lessons/3-3/gen_scratch.py` and
   `parts/lessons/3-3/scratch-check.js`): 41 scratch slides, every stage of the eight animations (41 stages) in the room the deck
   gives it, 412 assertions (the dash of `share`'s halfway guide and leader read from the strokes themselves included); its `extras`
   also runs by hand.
   Lesson 2.2's bench is built and checked the same way (`scratch22.html`, `parts/lessons/2-2/gen_scratch.py` and
   `parts/lessons/2-2/scratch-check.js`): 36 scratch slides, every stage of the six animations (35 stages), 780 assertions; its `extras`
   also runs by hand.
   Lesson 2.3's bench is built and checked the same way (`scratch23.html`, `parts/lessons/2-3/gen_scratch.py` and
   `parts/lessons/2-3/scratch-check.js`): 25 scratch slides (27 frames), every stage of the seven animations (24 stages) in each room
   the deck gives it, 550 assertions (the geometry of the hoop, the spectrometer and the jar included); its `extras` also runs by hand.
   Lesson 2.4's bench is built and checked the same way (`scratch24.html`, `parts/lessons/2-4/gen_scratch.py` and
   `parts/lessons/2-4/scratch-check.js`): 45 scratch slides (50 frames), every stage of the nine animations (45 stages) in each room
   the deck gives it, 1,103 assertions (the geometry of the stove, the burner and loop, the spectroscope, the ladder and the
   strips, and the zoom part rules, included); its `extras` also runs by hand.
4. The deck: `python3 build.py <U> <L>` writes `unit<U>/slides-<U>-<L>.html` (for 5.1, `python3 build.py 5 1` writes
   `unit5/slides-5-1.html`, and for 5.3 `python3 build.py 5 3` writes `unit5/slides-5-3.html`; move an older deck at that path to
   `unit<U>/old-slides/` first, as the rejected 5.1 and 5.3 decks were); `python3 suite.py <U> <L>` audits it, and the
   layout audit's overlap check must pass.

## Split a deck into its parts
```sh
python3 split_parts.py ../../unit4/slides-4-2.html <scratchpad>/parts42/
```
It writes `<NAME>.html` for every part and `<CSS>.css` for a lesson CSS block inside the head. The split head is the filled head
(titles in place, lesson CSS inserted); `parts/shared/01-head.html` is the same text with `{{TITLE}}` and `{{DESCRIPTION}}` and
without the lesson CSS. If the kit is ever lost, the reference decks carry every marker needed to recover the parts this way.
