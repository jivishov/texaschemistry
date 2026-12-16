# Lesson UI 2, applied to a kit unit

This folder turns a unit written for the pages kit into pages in the new lesson UI (the one first shown in
`mockups/lesson-ui-mock.html`). Unit 9 is the first unit built with it: `mockups/unit9/`.

It is a preview on this branch. It does not change the pages kit, the staging branches or the published site.

## Build

    bash mockups/ui2/build.sh            # Unit 9, from origin/staging/unit-9, kit from the Unit 8 branch
    bash mockups/ui2/build.sh 10         # another unit, once its source has the same layout

The script needs both branches fetched. It writes the pages to `mockups/unit<N>/` and leaves its work folder under the
system temp folder.

## Check

    node mockups/ui2/check.js mockups/unit9/lesson-9-1.html            # 1366 x 657
    node mockups/ui2/check.js mockups/unit9/lesson-9-1.html 768 1024   # any other size

The check is driven by the page's own data. It answers every worked example, check and mission task wrong first and
compares the message on screen with the lesson's text, then answers right. It presses every control of every model, and
measures width overflow and tap targets on every screen. Exit code 1 on any failure.

## Files

| File | Role |
|---|---|
| `build.sh` | Kit build, data dump, conversion, in one command |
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

- No case file tab. Unit 9's case file is not staged.
- Mission answers in scientific notation (`sciq`) stop the build. Unit 9 has none.
- Only the `U2.U<unit>` module shape of Unit 9 is known to `app.js`.
