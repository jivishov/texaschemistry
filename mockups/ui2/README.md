# Lesson UI 2, applied to a kit unit

This folder turns a unit written for the pages kit into pages in the new lesson UI. Since the cut-over it builds the
site itself: the front page (`index.html` at the repository's root) and, for each of Units 1 to 11, the unit page
(`unit<N>/index.html`), one page per lesson (`unit<N>/lesson-<N>-<M>.html`, reading and missions together) and the case
file (`unit<N>/casefile.html`). Changes to those pages are made here and built; the pages are not edited by hand.

**The site before the cut-over is kept twice.** `v1/` is a byte-for-byte copy of the site as published at commit
`c3e8ac3` (front page, unit pages, readings, missions, case files, slide decks, blueprints), served at
`texaschemistry.app/v1/`; nothing in it is ever changed. And that commit is the source Units 1 to 7 are built from
(`V1` in `build.sh`).

What the cut-over left as it was: the slide decks (`unit<N>/slides-*.html`, linked from the unit pages and lesson pages
where the earlier unit pages linked them: Units 4, 5 and 6), the blueprints, and the earlier reading and missions pages
(`unit<N>/reading-*.html`, `missions-*.html`). No page links those any more, but they stay byte for byte where they
were: the slide-deck checks of nine lessons and the pages kit read them from disk, and old bookmarks still open. Their
"Unit home" and "Case file" links now lead to the new unit page and case file. What it replaced: `index.html`, each
`unit<N>/index.html` and each `unit<N>/casefile.html` of Units 1 to 7 (the earlier ones are in `v1/`). The preview
folders `mockups/unit<N>/` are gone; `mockups/index.html` forwards to the front page.

The migration's plan and record are `MIGRATION-UNITS-1-8.md` and `MIGRATION-LOG.md`.

## Build

    bash mockups/ui2/build.sh            # Unit 9, from origin/staging/unit-9, kit pinned to 2c2b37c
    bash mockups/ui2/build.sh 10         # a unit that has a folder in mockups/ui2/units/
    bash mockups/ui2/build.sh 7          # a unit of 1 to 7: its pages at the v1 commit are imported (see below)
    bash mockups/ui2/build.sh 8          # Unit 8, from its kit branch origin/claude/cool-dijkstra-7gok8j

    bash mockups/ui2/build.sh 10 origin/staging/unit-10 2c2b37c      # source ref and kit commit given separately
    python3 mockups/ui2/hub.py                                       # the front page alone, index.html at the root

The kit is pinned to commit `2c2b37c` (decision D1 of the migration plan); the unit's source ref is given on its own. The
refs must be fetched. The script writes the pages to `unit<N>/` at the repository's root, runs the fidelity audit and the
frame check on them, writes the front page (`index.html`) again from every built unit as its last step (the hub takes its styles from
`kit.css` and the unit pages, so a commit's hub matches its pages only when it is written after them), and leaves its
work folder under the system temp folder (its path is printed; the audit and the tests below can
reuse it).

### Units 1 to 7: the pages of the v1 commit are the source

A unit with `"published": true` in its `unit.json` has no committed kit source: `prep.py` takes all 74 reading and missions
pages and the unit's case file as they were at the v1 commit (`c3e8ac3`, `V1` in `build.sh`; the same pages are in `v1/`),
puts them and the pinned kit in a scratch site, requires `kit.py check` to rebuild 74 of 74 byte for byte, runs
`kit.py import N`, imports the unit's case file next to it (`casefile/casefile.json`), and stops unless the imported source
rebuilds every page of the unit, case file included, byte for byte. Those published pages are then the kit-built pages the
data is read from and the audit compares with. The kit is changed only in the scratch copy (a lesson code of letters,
`case7`, in its page reader; a case file's own code, Unit 2's `case`).

## Fidelity audit

    python3 mockups/ui2/audit.py --unit 9 --src WORK/site/tools/pages-kit/src/unit9 --data WORK/data.json --pages unit9

Runs at the end of every build and fails it on any loss. It compares each built page with the unit's source:

- every block of text of the reading, and every text of the missions, checks, glossary and lesson data, must be on the page
  as often as the source has it;
- every worked-example and mission answer, tolerance, unit and named wrong path must be equal, every answer field of a
  worked example with two or more, every number task of a case with a list of them, the wrong values a lesson's own tests
  list, the notation settings of an answer in scientific notation, and the significant figures a Unit 1 answer must have
  (`data-sig`, with its rounded answer). An answer field carrying a data attribute the page does not read fails the audit;
- every choice must have the same options, key and feedback, and every missions tab its fields and its set of picks;
- every drawing (`<svg>`) of the source must be on the page as written, byte for byte (an opener's drawing may give way to a rendered picture or to a redraw, each on the conditions below);
- with `--kit`, every code file the lesson's recipe names (kit modules, the unit's files, the models; with an activity
  also its item bank and missions data) must be in the page word for word; its sha256 is printed. An activity's data is
  made by that code, so its text is covered by it;
- the case file page (`casefile.html`) the same way: its missions against the published case file, its code against its
  own recipe.

`--show-moved` lists blocks whose words are all present but not as one run, for a reading by eye. Text of the kit's own
page frame that has no place in the new UI is named in the `IGNORE` table of `audit.py`, each entry with its reason.
The audit reads the built file. What is on screen after an answer is checked by `check.js`.

An opener is a rendered picture when `units/<N>/img/u<N><M>-opener.webp` and its `.json` exist (made by `mockups/render/make.py`), otherwise the lesson's drawing. The audit accepts the swap only when the picture's description equals the drawing's and every word of the drawing is on a label. `photo.js` then checks, at the six target screens, that every label is inside the picture and clear of the others; the build runs it and fails on any miss.

An opener is a redraw when `units/<N>/img/u<N><M>-opener.svg` exists and no rendered picture does: the same scene drawn again by hand in SVG (gradients, shadows, more detail), written to the page in place of the source's drawing, with no finish laid over it (`figure.illo.redraw`). The audit accepts it only when its `aria-label` equals the drawing's, its `viewBox` equals the drawing's, and every `<text>` of the drawing is in it as often; it reports `1 drawing redrawn with its description, frame and words`. Rules for writing one: the root is `<svg viewBox role="img" data-redraw="1" aria-label>` copied from the source; ids start with `rd<N><M>`; a gradient on a straight horizontal or vertical line needs `gradientUnits="userSpaceOnUse"`; scene colors are fixed and words on the scene sit on a light pill, so the picture reads the same in the dark theme; lengths that carry data (bars, liquid levels, scale marks) keep the source's numbers. Charts and tables among them keep theme colors for their words and axes; their marks have fixed colors. Twenty-three are in place: 1.6, 2.2, 3.2, 3.3, 3.4, 5.3, 5.5, 6.4, 7.1, 7.3, 7.4, 8.1, 9.3, 9.5, 10.1, 10.2, 10.3, 10.4, 10.5, 11.1, 11.2, 11.3, 11.4. The periodic-table outlines of 3.3 and 3.4 are made from the source cell by cell. Seven openers stay as staged: 2.1, 3.1, 4.2, 4.3, 4.4 and 4.5 are already drawn with gradients (the molecule models from measured bond lengths and angles), and 2.3 is not a drawing but a periodic-table tile in HTML.

## Check

    node mockups/ui2/check.js unit9/lesson-9-1.html                 # 1366 x 657
    node mockups/ui2/check.js unit9/lesson-9-1.html 768 1024        # any other size
    node mockups/ui2/check.js unit7/lesson-7-5.html 1024 768 dark   # in the dark theme
    node mockups/ui2/check.js unit7/casefile.html                   # a case file page

The check is driven by the page's own data. It answers every worked example, check and mission task wrong first and
compares the message on screen with the lesson's text, then answers right. It presses every control of every model, and
measures width overflow and tap targets on every screen (a target under 40 px in width or height, unrounded, reported
as width x height). It checks that Play, Pause and Reset show the icon of the model's
own word, with that word as their name and tooltip, at 40 px or more, that a step button (a model's named triangle) shows
the step sign, a triangle against a bar, not Play's triangle, that no control row shows one sign on two buttons with
different names, and that every other button of a model has a name.
It checks the top bar: the Read and Missions tabs, and Slides, each with its icon. Wherever a model or an activity has
a Play, Pause, Reset or Start over button (reading, case evidence, activities), it must be the icon with its word as
name and tooltip, never the word as text. Models in a case's evidence are pressed too, whether the page mounts them or the
lesson's own code does. A model with no control at all is reported as static. A checkbox inside its label is measured by
its label. Exit code 1 on any failure.

Every reading model is also measured as its section first shows it (`edges`): each part a student sees (text, a control,
a drawing, a box with a fill or a border) must sit inside the card's content box, the card less the inset of its prompt
(16 px), within 2 px on either side. A drawing stage that spans the card from edge to edge (a canvas, an svg, or a box
whose drawing is at least half its width) is the frame's own; what is in it is measured. So is the element picker a model
lays over itself (`.sim > .pt`, absolute: 4.1's bond explorer after "Choose from the table"), a panel that covers the whole
model by design. A part in a box that scrolls or clips is measured where that box shows it. Each model is measured again
after each press of its buttons (`pressEdges`: one at a time, at most 10, or `PRESS=N`; a press can open a panel or redraw
the controls, so the buttons are read again after each press; a failure names the press). The summary line counts the
models measured and the presses.

No element inside a model or an activity may show a `::before` or `::after` that a rule of the lesson UI's own components
gives it (`collide`): `ui.css` is read from its file, each of its rules that gives a pseudo-element a content is matched
against the elements of each model (first view and after each press) and of each mission and activity, and an element
fails when it shows that rule's content. A model whose class name is also a component's (`.pc`, `.path`, `.sw`) would
otherwise take its drawing: the worked example's path-card arrow showed in every element tile of 3.1 to 3.4 and 4.1 until
the path card's rules were scoped to `.pathrow`. `UICSS=FILE` checks a page against the `ui.css` it was built with.
No element inside a model or an activity may match any other `ui.css` rule either (`match`), but those whose subject is
a kit model component restyled on purpose (`MODEL_KEEP`, read from `convert.py`), and then none of the rule's other
classes may be matched inside the model. The page's own rules are used (fenced as built): a page rule is `ui.css`'s when
its selector with the fences taken off and its declarations are the same. `:hover`, `:focus` and `:active` are dropped, so
a rule that would match on a touch counts. Same states as `collide`.

Vertical rhythm (`gaps`): inside a reading model's card, an activity host and the models in it, a mission case card and
its tasks, two blocks stacked one under the other show at most 24 px between what is seen of them (a box with a fill, a
border or a shadow, a control or a drawing; else its text and its children's), so one block's padding and the next one's
margin are never both spent (the scale is 8, 12, 16, 24 px; 16 px between a brief's last paragraph and the card under
it). Measured on each reading model as its section first shows it, on each mission tab as it first opens and on every case
card. Rows (flex rows), tables (grids of three or more columns) and inline items that share a line are not stacks. Room a
model keeps on purpose for a line still to come (1.1's card sorter, 5.3's calculation trainer, 5.5's result line, 6.2 and
6.3's type sorter, 6.3's oxidation panels, 8.6's reason line, 4.4's Check at the foot of the drawing) is listed in `GAPS`
in check.js, each pair with its reason; `GAPS=0` drops the list.

A model's controls (`controls`; `adapter.js` part 3 lays them out). Its choices and its experiment's buttons stay where
the model put them. Playback (Play or Pause, previous and next step) in a model with no step segments goes in one bar 8 px
under the stage, from the stage's left edge: previous step, Play or Pause, next step, the step count, then undo, restart,
zoom out, zoom in and Reset view at its right end, on one line at 768 px and wider. A bar exists only for playback or step
buttons: view controls or a restart alone never get a row of their own, and with no bar they stay where the model put
them (a restart at the right end of its row). The bar is a trial: the model is laid out with it and measured, and when
the bar makes it more than 8 px taller, the bar is taken down at that window size and the controls stay where the model
put them (`_ui2nb` on the model, by window size). A model with step segments (a "Step" group, or numbered segments such
as "1 · Ions") keeps stepping as one control: back, Play and forward right after the segments, in that order, held
together (`.ui2tri`: a row too wide for one line wraps them as one piece). That row goes right under the stage, 8 px down
and as wide as the stage's drawing (`.ui2steps`), when it fits that width on one line and the model grows by 8 px or less
(`_ui2snb` else); otherwise it stays where the model put it, above the stage. Stepping never takes two rows. Step
segments with no back, Play or forward (5.1's silicon sphere) are a choice like any other and stay where the model put
them. Control rows
after the stage move above it only in a model with a bar. Play or Pause is 44 px square and filled, its icon centred;
step, restart and zoom buttons are 44 px, quiet, with the house sign; the source note and the message take the house
style; with a bar, no other control row under the stage; a label on the line of its control. Measured on each reading model as it first shows and after each press, on each
activity's models as the tab opens, once it is worked and after each press of their own buttons (after the reload
checks, as a press can change what the activity keeps), and on each case's models before and after they are pressed.
Play or Pause, a step sign and restart take the house look in every model, whether a bar holds them or not (Unit 7's gas boxes hold Play and Pause in one button, one icon over the other); a step or restart
button that shows a word shows the house sign and keeps the word as its name (a sorter's "Start again", a worked
calculation's "Back"); the buttons of the model's own answer parts (an answer row, a pick, a task) keep their words. A
button whose word the text names keeps the word (`.ui2word`, quiet, 44 px tall): the model's text, the text of the
section, task or case it stands in, and the strings of the model's own code (from its `U2.<name>=function` to the next
model's), where the word has another word beside it in the same string ("Then press Next step"; a button's label inside a
string of markup is that button, not a mention); a one-word label counts after press, click, tap, use or choose, or in
quotes. In a model with no Play the forward step is the main action (`.ui2pri`): filled, its word (a triangle shows its
name after its sign), in Play's place between previous and the step count. An undo ("Undo last factor") is a history
control: it opens the bar and sits with restart at its right end, in words. Restart sits at the right end of its row,
in the bar or not (outside the bar, `.ui2rend`; moved last in its row with a mark when parts followed it). The setup
zone is one wrapping row: a control row holding one button only, right after another control row, joins that row at its
end (`.ui2join`; back while the model hides its own row), and a wrapping row does not end with a lone button (the part
before it goes down with it, `.ui2wrapfix`, when the two fit on one line). In the bar each part keeps the bar's 8 px gap
(the kit pulls two icon buttons in a row together; not in the bar), and the group from undo or restart on sits at its
right end. The height rule: a model that the round's layout puts past the screen under the top bar gives that height back
from its stage, by at most the bar's row and 24 px (24 px with no bar), measured again at each layout pass (`.ui2cap`).
The stage keeps its width and gives the height alone: a drawing that fills its box draws itself again in it, and no
model meets its own narrow layout (4.4 draws another shape under 480 px). A drawing that would not fit the shorter box
makes the stage keep its shape instead, narrower and centred. A model that answers the cap by giving its stage another
shape, or by changing its classes, loses the cap at that window size. Inside a model the parts keep the kit's 10 px between
them (the first row's top, the readouts, the message, the note), so the round's layout adds no height of its own.
A model in a fold (an honors box) gets neither the cap nor the side layout below: it is drawn while the fold is shut, at a
size it never shows at, and draws again only once it is on screen (4.4's last domain model, 4.5's last boiling plot, 9.3's
dilution ladder); its bar goes under the stage's row as on any model.
`app.js` counts a write to a picture's style as the model's own change of shape only when the shape changed, so the cap
does not wake a shape the model drew while hidden (4.4). Control rows after the stage move above it from each level
between the stage and the model, also the outermost rows inside a block that follows (1.3's and 1.4's action rows in the
readouts' bar); a row with a text or number box stays where it is, and so does a row that shares its grid cell with
another part (2.4's mystery pick over its readouts: the model shows one of the two at a time). A tall picture beside its controls (`.tallpic`) keeps its bar in the picture's grid column, 8 px under it; the bar sticks under the picture and the picture keeps room for it, so the two leave the screen together. A stage with a bar beside one column in a flex row keeps the two columns: the bar goes under the stage in the stage's column, the side column spans both, and Tab goes from the stage to the side column to the bar (`.ui2side`, a grid of the widths the row gave). The stage is the model's largest drawing, or, when its view controls (zoom, Reset view) came from beside another drawing, that drawing, kept inside its own column (7.1's gas box beside its larger speed graph). A group or row the bar has taken every control from and that shows only its label is hidden with the label (11.2's "Step"). The restart's line icon keeps its line inside an activity too (`kit.css`; the page's copy of ui.css leaves out an activity's parts). Exceptions the gate allows, each a decision in the log: 2.1's "Your model" picture keeps
its caption look (`.mbprev`); 2.5's family predictor stacks a label over its control at the control's left edge
(within 12 px). `U2.BARS`, when a page sets it, limits the bar and the measure to the models it names (the pilot used
it; no page sets it now). The moved controls leave a comment where each was (`ui2:N`, the part `data-ui2from=N`):
`compare.js` reads a model's text and presses its buttons in the model's own order with it. `CTLNEG=1 node check.js
PAGE W H` is the gate's negative test: on the first model with a bar it puts in twenty-six faults one at a time (the
bar's order, 30 px under the stage, two lines, off the stage's left edge, a control row under the stage, Play 60 px wide,
Play not filled, a step button with a word, the restart's line icon drawn filled, the note's size, the message's font,
two parts of the bar touching, the bar's right end group pulled in, a button the text names showing the sign, the forward step of a model with no Play left quiet (on the first such model of
the page), a restart not at the right end of its row, Play moved off its step segments' row, a bar that holds only a
Reset view, playback out of a bar on a model with no height trial, a stepping row that fits put back above the stage, a
stepping row 20 px under the stage, an undo out of the bar, a one-button row under a control row, a lone button on a
wrapped row's last line, a label left without its control, a label at a line's end) and fails when the gate misses one
(a fault whose part the page does not have is reported as not applicable).

The height gate of the controls round (`cardh.js BASE AFTER W H PAGE...`; BASE holds the pages the teacher saw, for this
round bd5da6e, AFTER the pages now): each reading part is opened from the rail in turn (a fold that holds a model opened
too), each activity and each case of each mission; every model's card (`.card.model`, else the model's own box) is
measured once it has drawn on screen and again after one press of its Play, and the larger counts. A model more than
8 px taller than at BASE fails, unless `heights-exceptions.json` names it (page and key) with the reason. One line per
model (page, key, base, after, change) and a line per page (models, net change, how many more than 8 px taller, named
exceptions). `HNEG=1` adds its negative test: the first model that passes, made 12 px taller, must fail; `HCACHE=DIR`
keeps BASE's measures. Run at 1024x768 and 1366x657. `heights.js`, the gate of the round before (fits the screen as
before, growth over 24 px listed), stays for comparison.

An activity must draw, its model controls respond and a stray answer in each answer box get a message; then it is worked
to its end as a student would, and must report all of its total done and mark its mission done:

- A unit's driver for it, `units/<N>/drive.js` (`window.UI2DRIVE[tab]`), loaded into the page by check.js only: either
  a function that works the whole activity with the activity's own controls (7.1's postulate sorter, 6.1 and 6.2's
  balancing bench, 6.3's sorter), asserting each step, or `{ prep }`, which readies the model for each task of a task list
  (7.3 records the syringe readings a task needs, 7.4 the baths, 7.6 sets the temperature and the water levels).
- A task list named by the unit's settings (`UI2ACT.tasks`, its `unit.js`) is answered from the activity's own data (its
  tasks' answers). Each task must appear once the one before is solved and be accepted; the first is sent with Enter,
  which must reach the task's own Check; a solved task must fold once the next is solved and open again from its title.
- The case files' briefing and recommendation (Units 6 to 8, one shape) use `UI2CASE` in check.js: the briefing's button to
  the first evidence file; Check my plan empty (it must say what is missing), then the claim, evidence and limits that
  the case's own check accepts, named in the unit's `drive.js`. After the reload the recommendation must show the same
  choices again (`kept`).
- A unit with no driver and no settings: where the activity's code names its tasks' answers, the j-th box is answered
  with the j-th answer until one is not accepted.

Any script error fails the check, except one the unit lists in `units/<N>/known-errors.json` (page, the error's text, and
why: the evidence that the published page raises it the same way). Those are counted in the report line instead. So far:
5.1's jar puzzles, whose own code draws a frame of a 3D view it has just replaced (the published page: 12 times through the
six puzzles).

## Feedback comparison

    node mockups/ui2/compare.js 7 5 WORK/site/unit7 unit7            # lesson 7.5
    node mockups/ui2/compare.js 7 case WORK/site/unit7 unit7         # the case file

The published (or kit-built) page and the new page side by side, the same input in both, verdict and message compared.
Every worked-example field (each named wrong path, each listed wrong value, a stray value, the answer), every option of
every check, every number task, pick and Decide option of every case, the drawings in each case's evidence (a model the
lesson's own code mounts counts), and each activity: the text it draws first, a stray value and its own answers in each of
its answer boxes, or its buttons pressed in turn. `Math.random` is seeded alike on both pages. Exit code 1 on any
difference. Not counted, by design: hints wait for a request or a second wrong try; a right first part of a two-field
worked example opens the second part; the new boxes accept thousands separators. A worked example whose task is a model
(6.2's coefficient boxes) gets the same entries on both pages (blank, all 1, all 2, a 0, a letter, the answer found by the
published page's own judge, the answer doubled, the answer with one box off), its own Check pressed, and its message and
whole text compared. A field with required significant figures (Unit 1) also gets one figure too many and the rounded
answer as written; the published page's message is read wherever the unit's own code puts it.

Activities are compared to their end. Every read of an activity waits until it has settled: its text and its buttons (each
one's name and whether it is enabled) unchanged over three reads 80 ms apart, and nothing playing (no control showing
Pause, no 3D scene between two steps). A step of a 3D scene is a 1.5 s move and the scene repaints its Play label and
step buttons only when the move ends, so text alone is not enough. A read that has not settled after 30 s is taken as it
is and counted in the summary line. Each button press records which button it pressed and the buttons it chose from.
A part of an activity the new page moves on purpose is declared in the unit's driver data (`window.UI2MOVED`, keyed by
the activity's tab, each part with its reason): on both pages the activity's text is read without it, and the part's own
text is read on its own, so its words are still compared but not its place. The summary line names each one. So far:
3.1's navigator feedback box (`#nside`, moved beside the clue by `units/3/unit.js`).

After this first pass, an activity with a driver in `units/<N>/drive.js` (the one `check.js` uses) is worked again from a
fresh start on both pages (reloaded, nothing saved): the driver runs on each page, and each step's verdict and the
activity's text at that step are compared, then its end (its text, or that both pages left it, as the briefing does with
its button to the first evidence file; on the published page that button sits in the header's pager). An activity with
no driver is compared by its first text, its answer boxes or its buttons pressed in turn; the JSON names each activity's
mode (`driver`, `task list`, `generic`) with its steps, answer boxes and presses.

The browser starts with the flags of `check.js`, so 3D views draw in 3D (SwiftShader). `UI2_FLAT=1` starts it with WebGL
off on both pages, so every 3D view shows its flat drawing. The summary line gives the 3D views in activities and how many
show the flat drawing on each page. The sentence "The interactive 3D view is not available on this device" is in every 3D
view's markup, hidden while WebGL works; the compared text includes it on both pages either way.

## Source column in view

    node mockups/ui2/inview.js unit1/lesson-1-1.html                  # 1366 x 657
    node mockups/ui2/inview.js unit1/lesson-1-1.html 1024 768
    node mockups/ui2/inview.js WORK/site/unit1/missions-1-1.html 1366 657 old unit1/lesson-1-1.html   # published

For every activity laid out as a source column beside a task column (the case card's `.case > .ev` beside `.case >
.tasks`, or the unit's own `UI2ACT.cols`): with the last task fully on screen, at least half of the source column's
content, or the whole space under the top bar when the content is taller, must be visible. The page is tried at seven
scroll positions from the end of the task column at the window's bottom edge to the last task just under the top bar;
the best counts, and the first is reported too. Run at 1366 x 657 and 1024 x 768 on every page. Exit 1 on a failure.

A table hunt (3.1's navigator, `.ptx.hunt`) is tried too on a new page: an element is clicked so the message shows, and
the table's last row is put at the window's bottom edge; the clue and the message must then be fully on screen under the
top bar and cover no table cell ("nav hunt" in its line).

## Saved work

    node mockups/ui2/carry.js 7 5 WORK/site/unit7 unit7

Answers given on the published pages (agree or disagree, checks, a solved case, a Decide tried, the tab last open, the
theme) must show on the new page, and every old key must still be there. The new page of Units 1 to 8 merges the old keys
(`u2:<lesson code>:`) into its own (`ui2:u<unit>-<lesson>:`) on every load and never deletes them; activities keep reading
their own old keys through the kit's store. On the published page an agree-or-disagree row is found by its statement's whole
text (Unicode subscripts such as CaCl₂ read as the page's sub elements).

## Frame check

    node mockups/ui2/frames.js                                   # every lesson page, unit page, the hub and the 7.5 mock
    node mockups/ui2/frames.js unit10/lesson-10-1.html   # some pages

Runs at the end of every build, on that unit's pages. The kind of page comes from the page itself (a case file page, a
unit page with lesson tiles, the hub with unit cards, else a lesson), so a page built into any folder is checked as what it
is. Each page is loaded three ways: from disk; as an iframe's `srcdoc`
in a page from `https://www.claudeusercontent.com`, which is how the Claude app's file preview shows it; and the same with
`sandbox="allow-scripts"`. Any script error fails it. A lesson page is switched to Missions and back with its tabs, and
to Missions with a `#mission` link in its text, and must show that part at its top each time. A unit page's tiles must
each have a picture band that has loaded and is marked decorative, a badge, the lesson line and a title; a lesson tile its
footer of Reading, Slides and Missions with their icons, no link inside another and none under 40 px; a planned tile its
note. The footers of a row of tiles must line up. From disk this is checked at 768x1024, 1024x768, 1366x657 and 1920x950,
and the first tile's Reading and Missions must open the lesson at those parts.

## Answers shown by models

    node mockups/ui2/leaks.js --gate mockups/ui2/units/9 unit9/lesson-*.html       # the gate, as build.sh runs it
    node mockups/ui2/leaks.js unit9/lesson-9-3.html OUT.json                       # the scan alone, one page
    node mockups/ui2/guards-test.js mockups/ui2/units/9 unit9/lesson-*.html [--size 1024x768] [--dark] [--shots DIR]
    python3 mockups/ui2/leaklist.py 9                                                      # units/9/answers-shown.md

A mission's answer is not shown by a model of the reading while the student has not solved that task. `leaks.js` drives
every model of the reading as a student can (each button, list option and slider, then each number the lesson's missions
give dialed in) and matches every number it shows (readouts, text, number boxes, svg text and the text it draws into a
canvas) with the missions' number answers: the answer would be accepted, and the two are one number to the coarser of
their precisions; whole numbers under 10 are left out. Each match is classified in `units/<N>/answers-shown.json`: read
off (the task sends the student to the model), give-away (the model shows the value the task asks the student to work
out) or coincidence (the same digits, another quantity); a give-away is closed by a guard or a preset, or left as
residual with its reason (most often: the reading's own text states the value).

`guard.js` is written into each lesson page that has entries in its unit's `units/<N>/guards.json` (every other page is
unchanged). A guard names the model, its readouts
(by label, or a selector), the task it gives away (a case's number task, or an activity task by its saved key and index)
and the answer with its tolerance. While that task is not solved in the student's saved progress, a readout of that model
that shows a number matching the answer (the same rule) shows a note in its place that names the task: "Solve Launch
day, task 3 first" (an activity's task), "Solve Compare the fuels, case 4 first" (the case's number on the mission's
path), the mission's name taken from the guard's `closes`. Where that does not fit on one line of the readout, the note
reads "Solve the mission first" and the full name is its tooltip. The same number
in any text the model draws into its canvas becomes "?". This covers a student dialing the mission's givens in. Once the
task is solved the readout shows normally; the model works the same in every state. A preset opens a model on another of
its own presets, written into the page (supported, none in use: decision D13). A held sentence is one sentence of a
wrong-answer message or hint that states a later step's key: it is not shown while that later step is unsolved. A number
task's message that a hold leaves as a bare "Not yet." takes the page's own line for a wrong number with no hint of its
own ("Check which quantities to compare, then try again.", `app.js` hands it over as `UI2KIT.num`), which says nothing
about the answer (`span.ui2stand`; `check.js` counts it and fails a stand-in beside more than "Not yet."). `convert.py` stops the build when a guard's model or
a held sentence is not on the page.

The gate runs in `build.sh` after the frame check, for every unit that has `answers-shown.json` (all eleven). It fails when a match found with the guards off is not classified, when a match closed by a guard or
preset is still found as a student first sees the page or with the givens dialed in, when a guard or preset the list
names is missing from `guards.json`, or when a guard's answer is not its task's. The classification is data, so a new
model or mission that shows an answer fails the build until it is listed: add its entry to `answers-shown.json` (the
gate's message names the lesson, task, model and readout), with a guard in `guards.json` if it is a give-away the text
does not state, then run `leaklist.py` for the teacher's page. A match from a model in motion (moving
particles) is listed as found "sometimes" and may name the whole model (readout "*"). `guards-test.js` drives each guarded
model to its leaking state with fresh storage, checks the mask (and the canvas text), solves the task in the missions as
a student does (with the unit's `drive.js`, as `check.js` loads it) and checks that the readout shows again; with
`--shots`, a picture of each state.

## Files

| File | Role |
|---|---|
| `build.sh` | Kit build, data dump, conversion and audit, in one command |
| `prep.py` | Scratch copy of the kit with the unit in it: a staged unit's source, or a published unit imported from its pages (byte-identical roundtrip as gate) |
| `units/<N>/unit.json` | Where the unit's source is (`src`, `archive`, or `published`), the name of its slip module (`U2.U9`, `U2.thermo`, `U2.nuc`, `U2.gas`, `U2.soln`, or none), `legacy` (Units 1 to 8), kit modules it adds, each lesson's slide deck, each tile's symbol, picture subject and photo, the blueprint and files to `copy` |
| `live_tiles.py` | Takes a unit's tiles from its live unit page: each picture unchanged, symbol, lines, title, question, and the slide decks the live page links |
| `cssscope.py` | Scopes an activity's stylesheets to its host (the published page's docked frame, `.docked`, is the host), and fences the lesson UI's own rules out of it, and out of every model but for the kit model components it restyles on purpose (`mfence`, `convert.py` `MODEL_KEEP`) |
| `act.css` | The activity host's look, and the case file page's steps |
| `case.html` | The case file page's frame: no reading, the case file's three parts as steps |
| `compare.js` | Feedback comparison, published page against new page |
| `carry.js` | Saved work from the published pages shows on the new page |
| `units/<N>/tiles/*.svg` | The drawn placeholder of each tile's picture |
| `units/<N>/unit.css`, `unit.js`, `blocks.py` | Optional. The unit's own classes, a script loaded after its simulations, and its own reading block types |
| `audit.py` | Fidelity audit: source against page |
| `view3d_plus.py` | The 3D viewer with better light, shadows and surfaces, made from the kit's `view3d` at build time (see Picture quality) |
| `patches.py` | Declared replacements in a unit's model code (`PATCHES`) and the flags of the drawing finish for the reading's drawings (`FIN_DEFAULT`, `FIN`) |
| `hub.py` | Writes the front page, `index.html` at the root, one tile per built unit (words and pictures from `v1/index.html`): the lesson count from the unit page's tiles; the picture, badge, TEKS line and question from that unit's tile on the published front page (`index.html` at the root) |
| `dump.js` | Reads missions, items, glossary, objectives and slip messages from the kit-built pages |
| `convert.py` | Reading source plus that data, into one page per lesson, a unit page and an image manifest |
| `shell.html` | Page frame: bar, Read and Missions tabs, Slides, settings |
| `app.js` | Sections, worked examples, checks, missions, saved answers, model mounting, the part shown (`#read`, `#mission`) |
| `ui.css` | The lesson UI's styles, taken from the lesson 7.5 mock |
| `kit.css` | New look for the kit's own model controls, the kit's content classes, and the finish for models built from HTML |
| `adapter.js` | Model readouts keep their subscripts when a row changes width; Play, Pause, Reset and Start over buttons become icons, also a button a model sets to one of those words later (Unit 4's "Freeze", which reads "Pause" while its ice grows); a model's playback and view controls move into one bar under its stage, its other control rows above it, and a step or restart button with a word shows the house sign (part 3) |
| `finish2d.js` | The drawing finish for the models' 2D canvases (see Picture quality) |
| `check.js` | End-to-end check |
| `cardh.js` | The height gate of the controls round: every reading, activity and case model's card against the pages the teacher saw, more than 8 px taller fails unless `heights-exceptions.json` names it; `HNEG=1` negative test |
| `heights.js` | The height rule of the round before: each reading model before and after, fits under the top bar as it did, growth over 24 px listed |
| `inview.js` | Source column in view: with the last task of an activity on screen, its source column is too |
| `frames.js` | The pages in a srcdoc frame (the Claude app's preview), a sandboxed frame and from disk; the unit pages' tile rules |
| `labels.js` | The smallest text each model draws on its canvas, on the published page and the new page at the same screen size |
| `leaks.js` | Mission answers that a model of the lesson's reading shows: every model driven through its controls, every number it shows (canvas text included) matched with the number answers; with `--gate`, the build's answer-leak gate |
| `guard.js` | Written into the pages of a unit with `guards.json`: masks a guarded readout (and canvas text) while its task is unsolved, with a note that names the task, holds a sentence that states a later step's key; the match rule `leaks.js` uses |
| `guards-test.js` | Each guard tried with fresh storage: masked in the leaking state, shown again once the task is solved |
| `leaklist.py` | Writes `units/<N>/answers-shown.md` from `answers-shown.json` and `guards.json` |
| `units/<N>/answers-shown.json`, `guards.json` | The classified matches the gate reads; the unit's guards, presets and held sentences |
| `shots.js` | Screenshots for the review: every reading section, mission and case file part; every model is brought on screen and drawn first (a model drawn while its section was hidden redraws only on screen), and the models it had to redraw go to `OUTDIR/stale.txt` |
| `units/<N>/drive.js`, `known-errors.json`, `answers-shown.md` | check.js's drivers for the unit's activities; script errors the published page raises too; the classified list of answers shown by models, for the teacher |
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
the Pause icon. Other buttons (Next step, +1.00 mL, One half-life) keep their text. A button that holds both of its words
and shows one (Unit 7's gas boxes, Play and Pause in `.gbrp`) shows the icon of the word it shows. The same runs over
models in a case's evidence and in an activity as they are drawn. A slider's group is one row, its label, the slider and
its value, wherever the model sits (the reading, a case's evidence, an activity); two groups share a row where both fit.

A model whose picture is square or taller stands beside its controls (`tallpic`), so a control and what it changes are on
screen together. The shape that decides is the one the model gives its picture when it is made, then any shape it draws
while it is on screen. Models are made when the page loads, with their sections hidden; a model that picks its shape
from its width (4.2's ion tiles, 4.5's deformation and conductivity) measures nothing there and draws its narrow shape,
which does not count: the picture's box keeps the shape that last counted (`.ui2stale`) until the picture comes into view
and the model draws there. A picture inside the model's own wrapper (4.4's domain model) keeps the model's layout.

The model frame has no side padding: `kit.css` insets the parts it restyles (controls, readouts, messages, notes, a label)
by 16 px. A part it does not restyle, or one a model's own rule sets back to 0, gets one rule per part kind: a side margin
of 16 px, only in a reading model's card (`.model`), in `kit.css` for kinds found in more than one unit (the kit's action
row, the source note, the 3D scenes' side panel, play row and caption, the 3D molecule viewers' color key) and in the
unit's `unit.css` for the rest. A table 100% wide is narrowed by the same 32 px. A part keeps one inset, not two: a box
inset this way that holds readouts or controls the kit insets drops their own side inset, and a row that holds a view
with its own inset (a 3D scene) has its other side inset instead. The check above fails a part outside the card's content
box, so a new model's part on the edge shows up at the next check; a part inset twice is not caught by it (it needs the
page before the change to compare with), so look at each changed model.

### Picture quality: the 3D viewer, Unit 4's atoms and the drawing finish

Three declared changes to how a picture is made. None changes a model's data, its numbers or its text.

- **The 3D viewer** (`view3d_plus.py`). The kit's `view3d` module stays in the page word for word; a second copy, made from
  it at build time by exact replacements (the build stops if a piece is not found exactly once), follows it and takes its
  place as `U2.view3d`. It serves every 3D view in Units 1, 5, 6, 7 and 8 (48 views in 25 lessons). What it changes: a
  studio room with strip lights as the source of reflections, a second shadow light for soft contact shadows, drawn
  surfaces (wood grain, paper fiber, fine noise on plastic), solid boxes with rounded edges (see-through ones keep square
  edges), atom colors a tenth less saturated, rounder spheres and cylinders, a
  graded backdrop, a grid that fades with distance, and a sharper picture (pixel ratio 1.5 to 2). The surfaces are
  painted in code on a canvas with a fixed seed: no image files. Cost: one more shadow map and a higher pixel ratio; not
  yet timed on a Chromebook.
- **Unit 4's atoms** (`patches.py`, `PATCHES`). Unit 4 draws its atoms with its own ray-caster in the unit's code, not
  with `view3d`. Three pieces of that code are replaced at build time: the light (softer highlight, wrapped diffuse light,
  a sky tint, a soft clip of the brightest tones) and two outline weights. `convert.py` applies them when it reads a
  model's code, `audit.py` applies the same ones before it checks that the code is in the page word for word, and the
  build stops if a declared piece is in none of the unit's files.
- **Lab apparatus in the canvas models** (`finish2d.js`, `U2.sc`; calls declared in `patches.py`, `PATCHES`). The
  models drew their apparatus as plain lines and boxes. `U2.sc` is a small library that draws the real objects: beaker
  with lip and graduations, liquid with depth and a surface, round-bottom flask, thermometer, balloon, steel bulb, digital
  sensor, syringe, tubing, buret with stopcock, ring stand and clamp, volumetric pipet, foam cup, graphite electrode,
  alligator clip, insulated wire, battery cell, platinum foil, supply box, the Hofmann electrolysis apparatus, a
  conductivity probe with its cable and bench meter, a bench top, a wooden test tube rack and a metal block. Glassware is
  drawn as seen a little from above: a round rim with a near and a far edge, a liquid surface that is an ellipse, walls
  with thickness, a thick floor, a pouring spout and a printed scale on a beaker, light along the wall of a flask or a
  test tube. The foam cup is cut through, so its thick beaded wall and the lid that plugs it show. Glass
  is lighter in the dark theme. A model reaches it in one of two ways:
  - *Automatically.* A vessel a model draws as three plain lines (down one wall, along the floor, up the other, at
    least 30 px wide and tall) is drawn as glass, and the see-through liquid the model has just filled inside it gets
    depth and a surface. Its rim stays under the model's own top line, and a wide one (a trough, 200 px or more) gets a
    flat rim and no spout, so that what the model writes at its top stays clear. Ten models: 6.6 yieldLab, 8.1 dissolveCompare, 8.2 condBench and ionDrift, 8.3 satBalance and
    curveTool, 8.4 teaGlasses and sugarJar, 9.4 ionizeBox, 9.5 neutralMix.
  - *By a declared piece.* The model's own lines for a piece of apparatus are replaced by a call to `U2.sc` with the
    model's own positions, sizes and values, followed by the drawing state the replaced lines left behind. Unit 6: the
    electrolysis apparatus, electrodes, leads and supply (6.6). Unit 7: the water bath of 7.4 (both modes), the syringe
    and sensor of 7.3, the flask, tube and syringe of 7.5. Unit 8: the volumetric flask shared by four models of 8.6,
    the stock beaker and pipet of the dilution bench, the test tubes of 8.1 and the rack they hang in, the electrodes,
    leads and battery of 8.2, and the probe, cable, meter and bench top of 8.2's conductivity bench. Unit 9: the buret,
    stand, clamp and flask of the titration (9.5). Unit 10: the foam cup, thermometer and metal block of 10.3.
  Nothing a model computes, shows as a number or accepts changes: levels, volumes, readings and positions are the
  model's. While `U2.sc` draws, the finish's own light is off.
  - *Third pass* (`patches.py`, `PASS3`, merged into `PATCHES`): the models the first two passes left schematic.
    Unit 6: 6.5's four flasks, each with a balloon stretched over its neck (limp and hanging beside the neck until gas
    fills it). Unit 7, 7.2: the can as an aluminum can cut through, its hot plate and its tub of water; the barometer's
    dish of mercury and the light on its tube; the manometer's glass; the tire gauge's case, face and brass stem.
    Unit 8: the hand warmer's sealed pouch and steel disc (8.3), the well plate and its sixteen wells (8.5), the two
    vessels of the dilution particle view (8.6). Unit 9: the indicator tubes of 9.3 in a wooden rack. Unit 10: the two
    metal blocks in a foam box and the house, sofa and outdoor unit of the air conditioner (10.1); the sample of the
    heat bench, a beaker for water and ethanol and a block for the metals (10.2). Unit 11: the lead block with its
    bored channel and source, the charged plates with their leads and the screen (11.2 fieldBend); the paper,
    aluminum and lead shields and the counter (11.2 rayShield); the patient, the camera heads and the beam head (11.3).
    One label moves: "insulated" in 10.1 sits 7 px higher, above the foam wall.
  - *Fourth pass* (`patches.py`, `PASS4`, and two earlier Unit 7 replacements that gain a clamp). 7.4's bath stands on a
    hot plate, grey and off for the ice and room baths and glowing for the warm and hot ones, with the flask's neck or the
    bulb's stem held by a clamp on a ring stand whose rod is seen through the beaker; the beaker is a seventh shorter to make
    room, and the temperature is written under the plate. 7.4's tire is a wheel: tread, sidewall, alloy rim with five
    spokes, lug nuts and valve, with frost on the tread at 30 °F and below; its warning is the dashboard's low-pressure
    lamp, amber when lit. 8.5's soap sketch has water with a surface, a lumpy curd for the scum (the ions in it stay in
    view) and soap ions with rounded two-tone tails. The sketch stays a particle sketch, not to scale.
- **1.1's safety scene as a rendered picture** (`patches.py`, `_lab`; `units/1/img/u11-lab.webp` and `.json`; scene
  `mockups/render/scenes/u11lab.py`). The model "Spot the safety equipment and the hazards" drew its laboratory as a
  flat sketch. The sketch gives way to a path-traced picture of the same room: safety shower, fire extinguisher,
  eyewash, hot plate with the open ethanol bottle, the student pouring with goggles pushed up, the drink, the backpack
  and the fume hood, in the drawing's order. The room is kept narrow (4.3 m across) and the equipment is at the large
  end of what a school buys (a 20 lb extinguisher, a 2.5 L bottle, a 2 L beaker), so that each object is large enough
  to recognize. The model's description and code are the unit's; the picture goes in as one `<image>`, marked
  "RENDERED IMAGE", the frame takes the picture's shape (640 x 384 in place of 640 x 320, so the picture is a fifth
  taller on the page), and each of the eight spots moves to the point the scene script names for it (`s1` to `s8`),
  with `LAB_NUDGE` for fine placing. So that the taller picture, the answer and the message still fit on a laptop screen together, the
  answer, the two readouts and Start again share one row (`units/1/unit.css`), and on a screen 657 px high the picture
  is 720 px wide in place of 794.
  Which spot is equipment and which a hazard, and every message, are untouched. Without the picture file the sketch
  stays. The student is a simple modeled figure, not a photographed person.
- **Unit 1's hazard pictograms** (`patches.py`, `PATCHES['1']`; sizes in `units/1/unit.css`). The nine GHS symbols are
  drawn again inside the white field of a square-cornered diamond, and shown larger: 86 px in 1.1's chart (was 51) and
  67 px in the sample data sheet (was 46), where the two pictograms now stand on one line with the signal word level
  with their middle. They are this project's own drawings of the standard symbols, simplified for the screen.
- **The drawing finish** (`app.js`; flags in `patches.py`, `FIN_DEFAULT` and `FIN`; canvases in `finish2d.js`). A soft
  light on the filled shapes of a 2D drawing, so a flat sketch reads as objects. One look in three places:
  - *Reading drawings.* Every drawing of the reading is marked `data-fin="c v s p t l"` on its figure (a rendered picture gets
    none; `FIN` changes the flags for one drawing, or turns it `off`). `c`: a dot or ball gets a highlight and a darker
    edge. `v`: any other filled shape gets light from the upper left, or an even light from above when it is a bar.
    `s`: a soft shadow under the shape. `p`: a card or box drawn in a paper color with an outline (a flow box, a label
    plate, a house) gets a faint light, and a shadow when it stands alone; tiles packed in a grid get the light and no
    shadow, and a colored card over 30% of the drawing counts as a card. `t`: a tinted tile with an outline in its own
    color (a sublevel, a shaded cell of a periodic table) gets a light from above. `l`: a thick colored line (a wave, a
    pipe) gets a soft shadow. The light is a second shape laid over the first; the drawing's own markup stays byte for
    byte, so the drawings check of the audit is unchanged.
  - *Models drawn in SVG.* The same pass with `c v p t l s`. A model's own shapes are never changed, so here the shadow of
    a card or of a thick line is a shape of its own laid under it (at most 24 cards and 12 lines a drawing), and balls and
    other shapes get no shadow. The added shapes carry no id or class, only `data-fin="1"`. When a model redraws or moves a shape the drawing is finished again; if
    that costs more than 5 ms while the drawing keeps changing, the finish waits until it has been still for half a second.
  - *Models drawn on a canvas.* Every model takes its context from `U2.fit` once a frame. `finish2d.js` wraps `U2.fit`
    (`convert.py` places it right after the kit module that defines it, before any module takes it), and the context
    it hands out lays the same light over each plain fill, after the model's own call. At most 500 shapes a
    frame. The 3D views and Unit 4's ray-cast atoms are not touched.

  Left flat on purpose: a shape in a panel color with no outline, a dashed outline (an empty place), a see-through
  wash, a shape over 30% of the drawing that is not a card, one already drawn with a gradient, a thin or gray line,
  rings around one center (a wheel, a target), button icons, and drawings that are only words and lines (an equation,
  a Lewis structure). A bar keeps one color along its length, so a chart reads as before.
  `window.U2NOFIN = true` before the page's code turns all of it off. Not yet timed on a Chromebook.
- **The finish for models built from HTML** (`kit.css`, last section). The models that are HTML, not a canvas or a
  drawing (periodic tables, element cards, the calculator, sorters, step boxes, tables), in the reading and in a
  mission's activity, get the same light in CSS: one sheen from above on a colored tile over the tile's own color, a
  small lift under a tile or a key, a soft shadow under a card, a shallow well for a board, a screen or a readout, and
  a small lift under a model's buttons. Paint only: no size, space or text changes, so the height gate is unaffected.
  The shadows are written with `:where()`, so a model's own ring around a tile (picked, right, wrong) wins. A dashed
  outline stays flat. Three fixes ride along: the calculator's key signs sat on the left edge of each key and are now in
  the middle; the words of 6.2's and 6.3's choice buttons are centered; a table a model fills in has its head on a band.
  Both themes have their own strengths of light (`--fin-sheen`, `--fin-lift`, `--fin-key`, `--fin-card`, `--fin-well`).

## How content moves

- **Text is copied, never rewritten.** `convert.py` stops on a block it does not know, and compares counts of paragraphs,
  tables, checks, models, worked examples, Honors boxes, key boxes and notes with the source.
- **Models keep their code.** The kit's modules, the unit's `common.js` and the lesson's `sims.js` are loaded unchanged.
  `kit.css` restyles their controls. A picture that is square or taller sits beside its controls.
- **Each two-page spread becomes one section.** The two review spreads become one Review section.
- **A worked example with a list to choose from becomes a choice task.** Scientific-notation answers use the kit's own box.
- **A worked example whose task is a model keeps the model.** 6.2's balancing examples hold the lesson's own coefficient
  boxes (`U2.balIn`) with their own Check and message; each becomes a card of its own with the model as written and the
  lines after it. The audit compares the model's settings with the source; `check.js` answers it blank and right.
- **Hints wait.** A worked example's hint line shows on request or after a second wrong try.
- **Opener pictures.** A rendered picture where one exists (marked "Rendered image"). Otherwise a redraw where one exists (`units/<N>/img/u<N><M>-opener.svg`, see Fidelity audit), otherwise the staged drawing. A drawing or a redraw carries no mark. `image-manifest.json` lists each opener's state.

## Units 1 to 8

A unit with `"legacy": true`:

- its pages name the kit's lesson code first (`window.U2LESSON`), so the kit's store keeps the keys of the published pages;
- they load the lesson's own reading stylesheet after `kit.css`;
- their missions area is also `<section id="mbody">`, the element the lessons' and case files' own code watches to mount the
  models it puts in a case's evidence (as on the published missions page);
- feedback is given as on the published pages (all four of the kit's notation messages), and saved work is imported;
- a worked-example answer with a required number of significant figures (Unit 1, `data-sig`) is judged as the unit's own
  code judges it on the published page: after the value check, `U2.meas.judge`, with that slip's message.
- display fixes a unit needs go in its `unit.css`, the model's code unchanged: Unit 1's safety scene spots and Safety Data
  Sheet sections and Unit 4's "Reset view" over a 3D model are 40 px targets (the look of the scene is unchanged).

### Activity host

A missions tab with its own activity (`mount(el, api)` in the lesson's missions data) runs that code unchanged: the page
loads the lesson's item bank and missions data word for word and mounts the activity into `<div class="acthost">` with the
kit's api (`store`, `reveal`, `done(n)`, `next()`). The activity's stylesheets are scoped to the host and the lesson UI's
class rules are fenced out of it (`cssscope.py`); `act.css` gives its controls the lesson UI's look and 44 px rows. Of the
kit components the readings share, those the new page restyles (models, switches, readouts, messages, terms) take the new
look inside an activity too; the others (checks, check sets, timeline cards, mass tables, the model builder) keep their
published rules there.

A model's own markup can carry a class name the lesson UI uses for its own parts (`.box`, `.task`, `.eq`, `.back`). The
lesson UI's class rules are fenced out of every model as well (`cssscope.mfence`): a rule gets `:where(:not([data-sim],
[data-sim] *))` on its subject unless the subject is one of the kit model components the lesson UI restyles on purpose
(`convert.py` `MODEL_KEEP`: the model, its controls row and groups, switches, buttons, readouts, messages, notes, terms,
icons, monospace text); a subject with no class or id (`.honors p`) counts as the nearest compound on its left that names
one, and a kept subject's other non-kept compounds get the guard (`.ans .btn`). Rules on bare elements (`p`, `button`)
are the page's base styles and still apply everywhere. This fence is the one mechanism: `ui.css` keeps its own
`:where(:not(.sim *))` on three rules only, where the fence does not reach (`.read .sim`, as a model's own 3D view carries
the kept class `.sim`; `.back` and `.casecard p`, for parts in a card with no `[data-sim]`: Unit 6's case file's 3D labels
and 4.5's note and message).

The host adds, without touching the activity's code or text (only classes, attributes and generated text):

- Enter in an answer box presses that task's own Check button, as Enter submits a standard case.
- Play, Pause, Reset and Start over as icons on models the activity draws, whenever it draws them.
- With a unit's settings (`window.UI2ACT` in `units/<N>/unit.js`; Unit 7 names its task lists and its cards' two
  columns): a solved task folds to its title line, with the student's answer and a check mark, and opens again when its
  title is pressed; the task solved last stays open with its explanation; a task that appears is brought into view.
  Side by side, the model column stays in view under the top bar beside the task list, and scrolls in its own frame where
  it is taller than the window (7.3's syringe with its readings tables at 1366 x 657 and 1024 x 768). In one column
  (900 px and narrower) the activity's own order holds: text, model, tasks.
- Unit 7's task rows read like the standard cases (`units/7/unit.css`): a 54 px box without spin arrows, the filled Check,
  the same feedback block.
- The numbered set and puzzle pickers of Units 3 and 5 (`.rdots`, drawn 41 x 39 px) are at least 40 px square.
- 3.1's table navigator (`units/3/unit.css`): up to 1500 px wide its brief sits above the periodic table, so the table takes
  the card's width and each element is at least 40 px tall (21 x 23 px beside the brief at 1024 px; 25 x 23 px on the
  published page).

### Case file page

One page per unit, `casefile.html` (decision D7): the case file's three parts (Briefing, Evidence files,
Recommendation) as a row of steps, each with its count; the briefing and the recommendation are activities through the
host, the six evidence files cases through the case engine. Its code is its own recipe's (`casefile.json`), unchanged.

### Unit page

The blueprint tile first and the case file tile last, as on the unit pages before, each with one way in. The blueprint
is the file next to the pages (`blueprint.html` in the unit's folder; Unit 8 copies its blueprint there, `"copy"`).
Slides are linked exactly where the earlier unit page linked a deck (`"slides"` in the unit's `unit.json`, a file name
next to the pages): to link a new deck, add it there and build the unit.

## What it does not do yet

- Units 1 to 11 build in full (`unit1/` to `unit11/` at the root). The block types that only one unit has are in that
  unit's `blocks.py`: Unit 1's starter list (1.6), Unit 2's sub-headings, lists, quotation, label lines, notebook task
  and pigment samples (2.1 to 2.5), Unit 4's name-parts box (4.2), Unit 7's postulate list, and Unit 10's and Unit 11's
  own blocks.

## A unit's own parts

Anything that belongs to one unit goes in `units/<N>/`, so two units can be worked on at once without touching the same
lines. `blocks.py` defines `block(lesson, nodes, i, sid, depth)`, asked only about a reading block the shared converter
does not know; it returns `(html, nodes_used)` or `None`. The code a page loads follows the lesson's own recipe
(`lesson.json`): kit modules, the unit's files and the lesson's simulations, in that order. `unit.js`, if there is one,
comes after them and before the page's own code; `drive.js` is check.js's alone (it never goes into a page). A unit whose
lessons keep part of their code in the lesson's `setup.js` (Unit 2: opener art, model figures) sets `"setup": true` in its
`unit.json`, and that file is loaded word for word after the lesson's code and before `unit.js`.
