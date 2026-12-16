# Pages kit

Builds the reading and missions pages of a unit (`unitN/reading-N-L.html`, `unitN/missions-N-L.html`).

The generator that produced Units 1 to 7 (`kit/build.py` and its sources) was never committed. This kit was rebuilt
from the 74 published reading and missions pages. `check` and `roundtrip` prove that it reproduces every one of them
byte for byte, so a new unit built with it gets the same shared code, chrome and behavior as the published units.

## Commands

Run from the repository root.

| Command | What it does |
|---|---|
| `python3 tools/pages-kit/kit.py check` | Rebuilds the 74 published Unit 1-7 pages in memory from the kit modules and templates, compares bytes, and rewrites `registry.json` (each page's modules and md5). |
| `python3 tools/pages-kit/kit.py roundtrip DIR` | Imports Units 1-7 into source folders under `DIR`, builds them from there, compares bytes. |
| `python3 tools/pages-kit/kit.py import N DIR` | Writes published Unit N as a source folder in `DIR` (to edit a lesson of Units 1-7 elsewhere). |
| `python3 tools/pages-kit/kit.py build N [OUT]` | Builds Unit N from `tools/pages-kit/src/unitN/` into `unitN/` (or `OUT`). Units 1-7 are never rebuilt in place. A lesson listed in `unit.json` without a `lesson.json` yet is skipped, with a note. |
| `python3 tools/pages-kit/kit.py harvest` | Copies the shared modules out of the published pages again. Only needed if a published page's shared code is changed on purpose. |
| `node tools/pages-kit/qa.js unitN` | Browser checks of every reading and missions page of the unit (or of the pages named). |
| `node --test tools/pages-kit/tests/*.test.js` | Node tests of the arithmetic modules and of each new unit's data: every number its blueprint prints is recomputed, and every listed wrong answer is checked to fall outside the tolerance. `tests/load.js` loads modules without a browser. |

Results when the kit was rebuilt: `check` 74 of 74 byte-identical; `roundtrip` 74 of 74; `qa.js unit7` all pass.

## Page anatomy

A page is assembled in this order. Every part file ends with exactly one newline; the builder puts a blank line after
each part. Pages are written with CRLF line endings, as published.

1. `templates/head.html` with the title and description (each used twice: the page and its link preview).
2. CSS parts, then the rule `a.brand{color:inherit;text-decoration:none}`.
   Reading: `tokens`, `kit-reading`, `book`, the lesson's reading additions.
   Missions: `tokens`, `kit-missions`, the unit's missions stylesheet (if any), the lesson's missions additions.
3. `templates/reading-chrome.html` (top bar, the reading body inside `<main id="book">`, the pager, and the page-flip
   assets `../assets/book-turn.css` and `.js`) or `templates/missions-chrome.html` (top bar, tabs, case header).
4. `window.U2LESSON="NL";` then the JS parts:
   the unit's glossary parts (all lessons), the lesson's item bank, the kit modules the unit uses, the unit's shared
   code, the lesson's simulations, then either the reading setup (`window.LESSON`) and `reader`, or the lesson's
   missions data (`window.MISSIONS`) and `missions` (the missions controller with the unit's case-file strings).

## Kit modules (`modules/`)

| Name | Provides | Used by |
|---|---|---|
| `tokens` (css) | colors, type, buttons, light and dark themes | all |
| `kit-reading`, `kit-missions` (css) | simulation, check and glossary styles; missions layout | all |
| `book` (css) | the paginated book and scroll modes | all readings |
| `simkit` | `U2.el`, `U2.btn`, `U2.shell`, `U2.loop`, `U2.seg`, `U2.sayBox`, ... | all |
| `keepcase` | keeps element symbols in case inside uppercase labels; check renderer and glossary pop-ups | all |
| `elements` | `U2.E3` element data, periodic-table and trend models, chart kit | Units 1, 3-7 |
| `three` | Three.js r184, MIT | Units 1, 5-7 |
| `view3d` | `U2.view3d`: CPK colors, radii, molecules, lattices, overlap check | Units 1, 5-7 |
| `anim3d` | `U2.anim3d`: key-framed atom scenes, step buttons, reduced motion | Unit 6 |
| `chem` | `U2.chem`: molar mass, formula parsing, significant figures | Units 1, 5-7 |
| `markup` | `U2.holdHtml`, `U2.subsup` | Units 1, 6, 7 |
| `sci` | `U2.sci`: the scientific-notation answer box | Units 1, 6, 7 |
| `rxn` | `U2.rxn`: equations, balancing, mole ratios | Units 6, 7 |
| `gas`, `gasbox` | gas arithmetic; the particle box | Unit 7 |
| `meas` | measurement arithmetic | Unit 1 |
| `soln` | `U2.soln`: ion table, solubility rules (OpenStax 2e Table 4.1), precipitates and net ionic equations, molarity, dilution, mg/L, a membrane plant's concentration factor, reading solubility tables, answer judging with named slips | Unit 8 (source only: no published page holds it yet, so `check` and `harvest` skip it) |
| `reader` | reading controller: pagination, book and scroll, simpler language, checks, worked examples, anticipation guide, vocabulary, listen | all readings |
| `missions` (`missions.tpl.js`) | missions controller; `%%UNIT%%`, `%%CASE_TITLE%%`, `%%CASE_Q%%`, `%%CASE_BLURB%%` come from `unit.json` | all missions |

## A unit's sources (`src/unitN/`)

```
unit.json                  {"unit": "8", "small": "Unit 8 · Solutions and Solubility", "case": {...}, "lessons": ["81", ...]}
glossary-1.js ...          one glossary part per lesson (window.GLOSS entries {d, es}); every page loads all of them
common.js                  the unit's shared code and its one copy of each data set
missions.css               the unit's missions stylesheet (optional)
lessons/81/lesson.json     {"reading": {title, desc, css, js}, "missions": {title, desc, small, css, js}}
lessons/81/reading.html    the reading body
lessons/81/items.js        window.OBJ and window.ITEMS (12 reading checks, 8 reserved for slides)
lessons/81/sims.js         the lesson's simulations
lessons/81/setup.js        window.LESSON: running head, worked-example message, anticipation guide, init()
lessons/81/missions.js     window.MISSIONS
lessons/81/reading.css, missions-extra.css
```

In a recipe (`css`, `js`), a bare name is a kit module, `unit:<file>` is a unit file and any other name is a lesson
file. `import` writes Units 1-7 in exactly this layout, so `src/` folders and imported units look the same.

## Review scripts (`qa/`)

Run these on each new lesson as well as `qa.js`. Each script's header comment says what it checks and what it cannot.

| Command | What it does |
|---|---|
| `node tools/pages-kit/qa/sims.js unit8/reading-8-2.html [OUTDIR]` | Screenshots every simulation in every mode it offers, in light and dark, in Scroll mode. Steps a 3D scene through every key and plays a 2D animation to its end. Prints script errors. Look at every shot. |
| `node tools/pages-kit/qa/items.js tools/pages-kit/src/unit8/lessons/82` | Answer-length clues: whether the key is the longest option, and by how much. Also the DOK spread by surface and where each pick answer sits among its buttons. |
| `node tools/pages-kit/qa/slips.js unit8/reading-8-2.html [unit8/missions-8-2.html]` | Enters every slip value and checks that the right `U2.soln.SLIP` message appears, and that every answer is accepted. |
| `node tools/pages-kit/qa/frame3d.js unit8/reading-8-2.html "<expression>"` | For a 3D model: the worst overlap, the smallest bond angle and how much of the frame it fills. For a step scene, the same at every key. |
| `node tools/pages-kit/qa/holds.js unit8` (or single pages) | Readout markup: reports every readout held with `r.hold(texts)` whose texts carry a sub- or superscript, and every readout value that loses its `<sub>` or `<sup>` through the Scroll switch and two resizes. See the note below. |

Two limits of kit modules that a unit has to work around in its own files (found on the staged Unit 9 pages, 2026-12-16):

- **`r.hold(texts)` (`simkit`) drops formula markup.** It measures with plain text and writes plain text back. On a page
  with the `markup` module, a value such as H₂O or Na⁺ is `<sub>` and `<sup>` markup by then, so the next measure (a
  resize, the switch to Scroll) leaves "H2O" or "Na+" until the model sets the value again. For a readout whose values
  can carry a sub- or superscript, call `U2.holdHtml(r, texts)` (`markup`) in place of `r.hold(texts)`. `qa/holds.js`
  finds the calls. Published pages: one model is affected, `massPlot` in `unit1/reading-1-5.html` (its slope readouts
  read "g/cm3" after a resize, once the line is drawn). Unit 8: six readouts (8.1 dissolveCompare and likeSort, 8.2
  condBench, condLog and ionDrift, 8.3 curveChart). Neither is fixed yet.
- **The `div` and `mul` messages of `sci` are about mole counts** ("You multiplied by Avogadro's number where you should
  divide"). They fire for any answer below 1e-10 against an entry of 1 or more, and the reverse. A unit whose
  scientific-notation boxes hold another kind of quantity replaces the two messages once, in its common file:
  `Object.assign(U2.sci.SLIP, {mul: '...', div: '...'})`. The `x10` and `exp` messages fit any topic.

`src/unit8/HANDOFF.md` lists what the review of Lesson 8.1 found and how to prevent each problem in the next lessons.
