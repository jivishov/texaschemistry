# Lesson UI 2, applied to a kit unit

This folder turns a unit written for the pages kit into pages in the new lesson UI (the one first shown in
`mockups/lesson-ui-mock.html`). Units 9, 10 and 11 are built with it: `mockups/unit9/`, `mockups/unit10/` and
`mockups/unit11/`, linked from `mockups/index.html`.

It is a preview on this branch. It does not change the pages kit, the staging branches or the published site.

## Build

    bash mockups/ui2/build.sh            # Unit 9, from origin/staging/unit-9, kit from the Unit 8 branch
    bash mockups/ui2/build.sh 10         # a unit that has a folder in mockups/ui2/units/

    bash mockups/ui2/build.sh 10 origin/staging/unit-10 2c2b37c      # the kit pinned to one commit, so a diff of the pages
                                                                     # shows only changes made here
    python3 mockups/ui2/hub.py                                       # then the hub, mockups/index.html

The script needs both branches fetched. It writes the pages to `mockups/unit<N>/`, runs the fidelity audit and the frame
check on them, and leaves its work folder under the system temp folder (its path is printed; the audit and the tests
below can reuse it).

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
measures width overflow and tap targets on every screen. It checks that Play, Pause and Reset show the icon of the model's
own word, with that word as their name and tooltip, at 40 px or more, and that every other button of a model has a name.
It checks the top bar: the Read and Missions tabs, and Slides, each with its icon. Exit code 1 on any failure.

## Frame check

    node mockups/ui2/frames.js                                   # every lesson page, unit page, the hub and the 7.5 mock
    node mockups/ui2/frames.js mockups/unit10/lesson-10-1.html   # some pages

Runs at the end of every build, on that unit's pages. Each page is loaded three ways: from disk; as an iframe's `srcdoc`
in a page from `https://www.claudeusercontent.com`, which is how the Claude app's file preview shows it; and the same with
`sandbox="allow-scripts"`. Any script error fails it. A lesson page is switched to Missions and back with its tabs, and
to Missions with a `#mission` link in its text, and must show that part at its top each time. A unit page's tiles must
each have a picture band that has loaded and is marked decorative, a badge, the lesson line and a title; a lesson tile its
footer of Reading, Slides and Missions with their icons, no link inside another and none under 40 px; a planned tile its
note. The footers of a row of tiles must line up. From disk this is checked at 768x1024, 1024x768, 1366x657 and 1920x950,
and the first tile's Reading and Missions must open the lesson at those parts.

## Files

| File | Role |
|---|---|
| `build.sh` | Kit build, data dump, conversion and audit, in one command |
| `prep.py` | Scratch copy of the kit with the staged unit in it, and the kit changes the unit's README calls for |
| `units/<N>/unit.json` | Where the unit's source is staged, the name of its slip module (`U2.U9`, `U2.thermo`, `U2.nuc`), kit modules it adds, each lesson's slide deck, each tile's symbol, picture subject and photo |
| `units/<N>/tiles/*.svg` | The drawn placeholder of each tile's picture |
| `units/<N>/unit.css`, `unit.js`, `blocks.py` | Optional. The unit's own classes, a script loaded after its simulations, and its own reading block types |
| `audit.py` | Fidelity audit: source against page |
| `hub.py` | Writes `mockups/index.html`, one card per built unit (it counts sections and cases from the unit pages' tiles) |
| `dump.js` | Reads missions, items, glossary, objectives and slip messages from the kit-built pages |
| `convert.py` | Reading source plus that data, into one page per lesson, a unit page and an image manifest |
| `shell.html` | Page frame: bar, Read and Missions tabs, Slides, settings |
| `app.js` | Sections, worked examples, checks, missions, saved answers, model mounting, the part shown (`#read`, `#mission`) |
| `ui.css` | The lesson UI's styles, taken from the lesson 7.5 mock |
| `kit.css` | New look for the kit's own model controls, and the kit's content classes |
| `adapter.js` | Model readouts keep their subscripts when a row changes width; Play, Pause and Reset buttons become icons |
| `check.js` | End-to-end check |
| `frames.js` | The pages in a srcdoc frame (the Claude app's preview), a sandboxed frame and from disk; the unit pages' tile rules |
| `index.css` | The unit pages' and the hub's tiles |

## Unit pages and the lesson's top bar

A unit page has one tile per lesson, composed as on the unit pages of Units 1 to 8: a picture band across the top, the
element-style badge over its lower edge (the lesson's number over a two-letter symbol), the line with the lesson and its
TEKS code, the title, the lesson's question, and a footer. The footer is one row across the bottom of the tile, three equal
cells, each with an icon: Reading (filled, the main way in), Slides (quiet), Missions (in the accent). It sits at the
bottom of the tile, so the footers of a row of tiles line up. The tile itself is not a link.

Reading opens the lesson at its reading (`lesson-10-1.html#read`), Missions at its missions (`lesson-10-1.html#mission`,
which opens the mission the student was last on, the first one on a first visit), Slides opens the lesson's deck. The same
three, with the same icons (`ICON` in `convert.py`), are at the top of every lesson page: the Read and Missions tabs, and
Slides beside them.

The case file, while it is not staged, has a planned tile, as Unit 8 shows one: dashed, its picture faded, its badge muted,
and a note in place of the footer.

### Settings, in `units/<N>/unit.json`

    "slides": {"10.1": "slides-10-1.html", "10.2": "https://example.org/deck-10-2.html"},
    "tiles": {"10.1": {"sym": "Td", "subject": "A house on a hot afternoon ...", "photo": "tiles/10-1.webp"}, ...,
              "case": {"sym": "Cf", "subject": "..."}}

- `slides`: a lesson's deck, a path relative to the built pages or a full URL. A lesson with none shows Slides as a quiet
  label with the tooltip "Slides unavailable". A name for a lesson the unit does not have stops the build; a path to a
  file that is not next to the pages is reported. Units 9, 10 and 11 have no decks yet.
- `tiles`: one entry per lesson and one for the case file. `sym` is the badge's symbol (one capital and up to two small
  letters). `subject` is what the tile's picture shows; it goes to the image manifest. `photo`, optional, is a real
  picture (a path in `units/<N>/`, 640 x 240, svg, webp, png, jpg or avif); it replaces the drawn placeholder. A missing
  entry, symbol, subject or file stops the build.

The TEKS code beside "Lesson 10.1" is taken from the lesson's own `lesson.json` (its missions page subtitle names it). A
lesson whose source names none shows no code. The case file's source names none.

### Tile pictures

Until a photo exists, each tile shows a drawn placeholder, `units/<N>/tiles/10-1.svg` (and `case.svg`): a line drawing of
the lesson's subject in a muted stroke with one amber accent, in the manner of Unit 8's. They are drawn for these pages,
under 5 KB each, on a transparent ground, so the band's own colour shows through in either theme. The band shows the
middle of the picture at the tile's width (300 to 360 px), 92 px tall, and the badge covers its lower left, so a subject
sits right of centre between about a fifth and five sixths of the height.

Each band is a declared slot in the unit's `image-manifest.json` (`u101-tile` ... `u10-case-tile`, slot "unit page
tile", size 640 x 240, budget 32 KB, `alt` empty since the picture is decorative), with the placeholder's path. A render
named as the tile's `photo` takes its place at the next build, and the manifest then records its file and hash.

The tile styles are in `index.css`, which only the unit pages and the hub load.

The address keeps the part shown (`#read`, `#mission`) only where the page may write it. In an iframe's `srcdoc` (the
Claude app's file preview) and in a sandboxed frame, `history.replaceState` with a URL throws, so the page leaves the
address alone there; links in the text to `#mission` are handled by the page, since in a srcdoc frame the browser would
take them to the parent page's address.

## Models

The kit's models keep their code. `kit.css` gives their controls one look: one row height (44 px, 48 px on touch screens)
for buttons, choices and selects, so they line up. The model's header is its label and its prompt in the card's body
text. Play, Pause and Reset (and "Start over", the same action in Units 9 and 11) are icon buttons, 44 px square, with
the model's own word as name and tooltip; `adapter.js` does this once for every button a model makes with `U2.btn`, and
`app.js` runs it over each model after mounting. A model that switches Play to Pause by setting the button's text gets
the Pause icon. Other buttons (Next step, +1.00 mL, One half-life) keep their text.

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
