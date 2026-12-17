# Lesson UI 2, applied to a kit unit

This folder turns a unit written for the pages kit into pages in the new lesson UI (the one first shown in
`mockups/lesson-ui-mock.html`). Units 9, 10 and 11 are built with it: `mockups/unit9/`, `mockups/unit10/` and
`mockups/unit11/`, linked from `mockups/index.html`.

It is a preview on this branch. It does not change the pages kit, the staging branches or the published site.

## Build

    bash mockups/ui2/build.sh            # Unit 9, from origin/staging/unit-9, kit from the Unit 8 branch
    bash mockups/ui2/build.sh 10         # a unit that has a folder in mockups/ui2/units/

The script needs both branches fetched. It writes the pages to `mockups/unit<N>/`, runs the fidelity audit on them, and
leaves its work folder under the system temp folder (its path is printed; the audit and the tests below can reuse it).

## Fidelity audit

    python3 mockups/ui2/audit.py --unit 9 --src WORK/site/tools/pages-kit/src/unit9 --data WORK/data.json --pages mockups/unit9

Runs at the end of every build and fails it on any loss. It compares each built page with the unit's source:

- every block of text of the reading, and every text of the missions, checks, glossary and lesson data, must be on the page
  as often as the source has it;
- every worked-example and mission answer, tolerance, unit and named wrong path must be equal;
- every choice must have the same options, key and feedback.

`--show-moved` lists blocks whose words are all present but not as one run, for a reading by eye. Text of the kit's own
page frame that has no place in the new UI is named in the `IGNORE` table of `audit.py`, each entry with its reason.
The audit reads the built file. What is on screen after an answer is checked by `check.js`.

## Check

    node mockups/ui2/check.js mockups/unit9/lesson-9-1.html            # 1366 x 657
    node mockups/ui2/check.js mockups/unit9/lesson-9-1.html 768 1024   # any other size

The check is driven by the page's own data. It answers every worked example, check and mission task wrong first and
compares the message on screen with the lesson's text, then answers right. It presses every control of every model, and
measures width overflow and tap targets on every screen. Exit code 1 on any failure.

## Files

| File | Role |
|---|---|
| `build.sh` | Kit build, data dump, conversion and audit, in one command |
| `prep.py` | Scratch copy of the kit with the staged unit in it, and the kit changes the unit's README calls for |
| `units/<N>/unit.json` | Where the unit's source is staged, the name of its slip module (`U2.U9`, `U2.thermo`, `U2.nuc`), kit modules it adds |
| `units/<N>/unit.css`, `unit.js`, `blocks.py` | Optional. The unit's own classes, a script loaded after its simulations, and its own reading block types |
| `audit.py` | Fidelity audit: source against page |
| `hub.py` | Writes `mockups/index.html`, one card per built unit |
| `dump.js` | Reads missions, items, glossary, objectives and slip messages from the kit-built pages |
| `convert.py` | Reading source plus that data, into one page per lesson, a unit page and an image manifest |
| `shell.html` | Page frame: bar, Read and Missions tabs, settings |
| `app.js` | Sections, worked examples, checks, missions, saved answers, model mounting |
| `ui.css` | The lesson UI's styles, taken from the lesson 7.5 mock |
| `kit.css` | New look for the kit's own model controls, and the kit's content classes |
| `adapter.js` | One fix so model readouts keep their subscripts when a row changes width |
| `check.js` | End-to-end check |

## How content moves

- **Text is copied, never rewritten.** `convert.py` stops on a block it does not know, and compares counts of paragraphs,
  tables, checks, models, worked examples, Honors boxes, key boxes and notes with the source.
- **Models keep their code.** The kit's modules, the unit's `common.js` and the lesson's `sims.js` are loaded unchanged.
  `kit.css` restyles their controls. A picture that is square or taller sits beside its controls.
- **Each two-page spread becomes one section.** The two review spreads become one Review section.
- **A worked example with a list to choose from becomes a choice task.** Scientific-notation answers use the kit's own box.
- **Hints wait.** A worked example's hint line shows on request or after a second wrong try.
- **Opener pictures** stay as the staged drawings, marked as pending. `image-manifest.json` lists the renders to make.

## What it does not do yet

- No case file tab. No unit has a staged case file yet.
- Mission answers in scientific notation (`sciq`) stop the build. Units 9, 10 and 11 have none.
- Units 9, 10 and 11 build in full (`mockups/unit9/`, `unit10/`, `unit11/`). The block types that only Unit 10 or Unit 11
  has are in `units/10/blocks.py` and `units/11/blocks.py`.

## A unit's own parts

Anything that belongs to one unit goes in `units/<N>/`, so two units can be worked on at once without touching the same
lines. `blocks.py` defines `block(lesson, nodes, i, sid, depth)`, asked only about a reading block the shared converter
does not know; it returns `(html, nodes_used)` or `None`. The code a page loads follows the lesson's own recipe
(`lesson.json`): kit modules, the unit's files and the lesson's simulations, in that order.
