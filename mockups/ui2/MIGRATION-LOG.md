# Migration log: Units 1 to 8 to Lesson UI 2

The running record of the work done under `mockups/ui2/MIGRATION-UNITS-1-8.md`. One entry per step: what was done, the
check results with counts, what was decided in the teacher's place, what is open. Newest entry last.

Branch `claude/ui2-migrate-1-8`, started from `claude/tender-archimedes-rzerch` at `e9ad43f`. Kit pinned to `2c2b37c`
(decision D1). Everything is built under `mockups/`; nothing in `unit1/` to `unit8/`, the root `index.html`, `assets/`,
`tools/`, any slide deck or `workshop/RULES.md` is changed.

## Decided in the teacher's place (standing defaults)

| # | Default followed |
|---|---|
| D4 | Old addresses: phase 1 only. Old files are not touched. No redirects. |
| D5 | Answers shown by models (replaced on the teacher's word, see "Answer leaks closed" below): every mission question stays as it is, and a model of the reading does not show a mission's answer while the student has not solved that task. Display only: no question, given, answer, tolerance, reading text or model code changes. Each unit's list is data (`units/<N>/answers-shown.json`) that the build's gate reads. |
| D13 | A give-away whose value the reading's own text states (a worked example, a table, a quick check) is left as it is and listed as residual: a guard would hide the model's number and close nothing. Checked for every guard by the match rule against the text with the models left out. This undid two closures made first: 7.3 activity task 2 (worked example 1 gives 1,953 kPa·mL) and 7.5 activity tasks 1 and 2 (worked example 4 gives 1,767 L and 74.7 mol, so the calculator's launch preset stays as published). |
| D14 | An activity's own model on the Missions tab stays as published (7.4's bath record table works out V/T as readings are recorded). Only the reading's copy is guarded. |
| D15 | A number a guarded model draws into its canvas is masked as "?" while the task is unsolved, by the page wrapping the canvas text calls; the model's code is unchanged. A guard also masks another state of the same model that shows the same number (4.3's HCN, 10 electrons; 5.4's urea, 6.71% H; 9.4's 1.0 M acetic acid, 0.42%). |
| D16 | Unit 11's wrong-answer messages and hints that state a later step's key: that one sentence is held while the earlier step is on screen and the later one is unsolved. Since the earlier step always comes first, the sentence is held on the case's first run. |
| D17 | The answer-leak gate runs in `build.sh` for every unit with `answers-shown.json`. Unit 2 got its list in the polish round's review (below), so all eleven units are gated. A match from a model in motion (moving particles) is listed as found "sometimes" and may name the whole model. |
| D18 | A give-away whose value the mission's own case states is left as it is and listed as residual, as D13 does for the reading's text: 2.1 m1-3, whose evidence gives the ratio 1,836 that the task turns into a count of electrons. |
| D19 | A panel a model lays over itself (4.1's element picker, "Choose from the table") covers the whole model by design: `check.js` lets the panel span the card and measures its parts, which keep the same 16 px inset as every other part. |
| D20 | Vertical rhythm in models, activities and mission cases: 8, 12, 16 or 24 px between stacked blocks, at most 24, never a block's padding and the next one's margin both. Room a model keeps on purpose for a line still to come (a card held at its longest statement, an empty result line, a reason line kept two lines high) is left as it is and listed in `check.js` (`GAPS`), each with its reason. The reading's own spacing outside a model (between its sections, headings and paragraphs) is not part of this measure and is unchanged. |
| D21 | A model's controls in two zones: choices and the experiment's buttons above the stage, playback and view controls in one bar 8 px under it (`adapter.js` part 3). The buttons are the model's own, moved, not copied; a comment marks where each was, so `compare.js` reads text and presses buttons in the model's order. A word step or restart button ("Step", "Start", "Start again") shows the house sign and keeps its word as name, tooltip and text for the model. Reset joins the bar only when there is playback or a view control. 5.1's jar puzzles: the bar shares the stage's grid cell (a flexible fourth row takes what the stage needs), instead of a row under the readouts. The gap measure reads the block above on screen, not in the page's order (5.1's answer row comes before its message in the page, after it on screen: it was the false 142 px). Pilot on four models (`U2.BARS`) before the roll-out. |
| D22 | The two zones on every model (the pilot's list `U2.BARS` is gone). Play or Pause, step signs and restart take the house look in a model whether a bar holds them or not; a step or restart button with a word shows the house sign everywhere except in the model's own answer parts (an answer row, a pick, a task), which keep their words. Control rows after the stage move above it from every level between the stage and the model. Kept as they were, each allowed by the gate: 2.1's "Your model" picture keeps its caption look (it is the student's drawing, not a source note); 2.5's family predictor stacks each label over its control, at the control's left edge; Reset stays with the experiment's buttons when a model has no playback and no view control (no bar for one button). 4.3's Lewis builder in the Draw activity: its view controls no longer lie over the drawing's corner; the bar is under it and the drawing gives back the bar's height on short screens. Unit 10's own note rule (muted 13.5 px, no rule) gives way to the house note. Found in the roll-out's gate runs and settled: a button joins the bar only while the row it came from is shown (4.3's Lewis builder keeps its Draw step row hidden until the Share step); Play keeps its place in the bar while the model shows "Replay" on it (6's case); the bar takes the drawing's own left edge and width, not the padded box around it, and a drawing from edge to edge of the model gives the bar the frame's 16 px inset; a group of three or more parts may wrap, a label and one control never do (10.3's error buttons, 9.3's list); a row the layout empties goes back to its place; a tall picture beside its controls (`.tallpic`) keeps its bar in its own column, 8 px under it, and the two stick and leave the screen together. After B4, from the review of its pictures: the stage is the drawing a model's view controls came from when that is not the largest, kept in its own column (7.1's gas box: its bar was under the larger speed graph); a group left with only its label is hidden with it (11.2's "Step"); the restart's line icon keeps its line inside an activity (it showed as a black shape in 6.1's bench). |
| D23 | The answer-leak scan (`leaks.js`) presses a model's buttons, lists and sliders in the model's own order and rows, read from the marks the layout leaves and read again before each list (a model can draw its controls again). Pressed in the page's new order, the scan reached other states and the gate found two new coincidences and lost one listed match; the lists stay as they were and the scan no longer depends on the layout. |
| D24 | Item C. A mask's note names the task where that fits on one line of the readout ("Solve Four baths, task 1 first", "Solve Read the diagram, case 1 first"); otherwise it stays "Solve the mission first" and the name is its tooltip. `convert.py` writes the name from the guard's `closes` and the lesson's missions and stops the build when the missions have no such task. A number task's message that a hold leaves as a bare "Not yet." takes the page's own line for a wrong number with no hint of its own ("Check which quantities to compare, then try again."), which says nothing about the answer. |
| D25 | A model's own markup that shares a class name with a part of the lesson UI keeps its published look: the lesson UI's class rules are fenced out of every model, except the kit model components the lesson UI restyles on purpose (`convert.py` `MODEL_KEEP`). 6.1 and 6.2's balance bench draws its equation cards as `div.term`, the kit's glossary-term class; the kit's own `.term` rule matches them the same way on the published page, so `.term` stays kept. |
| D26 | Merging the session branch: a built page in conflict takes either side and is then rebuilt from the merged sources, never merged by hand; a gate file both sides changed keeps both sides' checks; a decision number both sides used keeps this branch's row and gives the session branch's the next free number, with every reference to it following. |
| D27 | One mechanism keeps the lesson UI's class rules out of models: the build fence (D25). A hand-written `:where(:not(.sim *))` stays on three rules only, where the fence does not reach: `.read .sim` (30 of the models' own 3D views carry the kept class `.sim`), `.back` (Unit 6's case file, the 3D labels) and `.casecard p` with `.casecard p b` (4.5's note and message, in a case card with no `[data-sim]`). The other 18 went; with them 6.1's ten bench terms take the published page's help cursor (D25). |
| D28 | A step or restart button whose label the text names keeps its words: the label occurs in the model's own strings (every state's instruction and message, read from the model's code, not the first screen alone), its note, or the reading or mission text around it. A one-word label counts after press, click, tap, hit, use, choose, select or pick, or in quotes; a longer label counts wherever it stands as words of a sentence. The gate fails a named button that shows the sign, with a negative test. |
| D29 | A step-through model with no Play: its forward step is the bar's filled primary with its words ("Next step"), in Play's place: previous (quiet sign), the forward step (filled, words), the counter, restart at the right end. |
| D30 | Undo and restart are history controls: both at the right end of the bar under the stage, undo first and in words (1.3's factor chain: the bar directly under the stage, above the factor tiles). Superseded in part by D35: a model with no playback gets no bar, so 1.3's undo stays where the model put it, in words, and its restart sits at the right end of that row (D31). |
| D31 | Restart sits at the right end of its row, in a bar or not, in a model with a stage or without one (a sorter): it goes last in the row that holds the model's other controls, with a mark, and takes the row's free room. |
| D32 | Setup rows: a one-button row directly under another control row joins it; a wrapping row leaves no action button alone on its last line when the part before it can go down with it (2.3's "Show the average" goes down with "Read a peak"; a column too narrow for the two, 6's case 3 at 1024 x 768, leaves no choice and is not a fault). A row in a slot it shares with another part (one grid cell, the model shows one at a time) stays where it is (2.4's mystery pick over its readouts). |
| D33 | The height rule: a reading model that fitted the screen under the top bar at 1024 x 768 or 1366 x 657 still fits. A stage beside one column keeps the side-by-side layout, the bar under the stage in the stage's column (`.ui2side`, 4.4); a model past the screen by at most the bar's row and 24 px gives the height back from its stage, its width kept, or its shape kept inside the frame's inset when its drawing cannot take a shorter box (`.ui2cap`); a model with no stage keeps the kit's 10 px steps where 12 px would push it past (`.ui2tight`, 3.1, 7.5). Gate: `heights.js`, with a negative test. Superseded by D37 (the rule), D35 (no side layout and no rows moved without a bar) and D38 (10 px steps, `.ui2tight` gone). |
| D34 | 4.3's name lab: "New compound" shares one grid cell with the step controls by the model's design (one shows at a time), so the row starts at the setup zone's left edge instead of the button moving. The N2 box over the dashed "nitrogen" slot after "Your turn" is the published page's own and stays. |
| D35 | A bar under the stage only for playback or step buttons (Play, previous, next) in a model with no step segments: view controls or a restart alone never take a row. With a bar, undo, restart and the view controls join it at its right end; without one they stay where the model put them, a restart at the right end of its row. The bar is a trial at each window size: when it makes the model more than 8 px taller, it comes down there and the controls stay where the model put them. Rows after the stage move above it only in a model with a bar. The side layout (`.ui2side`) is used only with a bar. |
| D36 | Stepping is one control: the step segments, then previous, Play, next, in that order, held together (`.ui2tri`), so a row too wide for one line wraps the three as one piece (4.5's ice lattice at 1024 x 768). The row goes directly under the stage, 8 px down and as wide as the drawing (`.ui2steps`), when it fits the stage's width on one line and the model grows by 8 px or less; otherwise it stays where the model put it, above the stage. Never a second row for stepping; a bar only for playback without step segments (8.1, 5.2). Step segments with no back, Play or forward (5.1's silicon sphere) are a choice and stay where the model put them. 5.1's jar puzzles keep the published grid, the view row under the other column, listed in the gap gate's `GAPS` with that reason (no bar holds view controls alone). |
| D37 | The height rule (replaces D33): no reading, activity or case model more than 8 px taller than at bd5da6e (the pages the teacher saw) at 1024 x 768 and 1366 x 657, folds opened, the larger of first show and after one press of Play. Exceptions by name in `heights-exceptions.json`, each with its window size and reason: 4.2's third tile model at 1024 x 768 (at bd5da6e it had two states, and the gate measured the one the cap had latched narrow) and 10.2's heat bench at 1366 x 657 (the house note takes a third line). Gate: `cardh.js`, with a negative test (a passing model made 12 px taller must fail). |
| D38 | Inside a model the parts keep the kit's 10 px step (the first row's top, the readouts, the message, the note); a note right under a control row sits 8 px under it, as a row under a row (Unit 5's bag scene). The 12 px steps and `.ui2tight` went. A label and its segments may wrap, the segments under the label on one line, rather than the segments wrapping their own buttons beside it (6.5's equation row). |
| D39 | A model in a fold (an honors box) gets no height cap and no side layout: it is drawn while the fold is shut, at a size it never shows at, and draws again only on screen. Unit 5's jar grid keeps the bar's cell only when it has a bar; Unit 11's picture counts the bar's row with the controls above it when it has one. A bar taken down gives back the room a sticky stage kept for it. |
| D40 | 4.4's domain model at 1024 x 768, first paint: the faint pill outline around the lower N-H bond and the grey dot labelled 2 are the model's own Count step animation (its second electron domain ring, drawn as it fades in). The same frame shows at bd5da6e, at 517b899 and now; the pictures differ only by the moment of capture. No change. |
| D41 | A drawing in a section (`figure.dfig`, 62 in Units 1 to 8) had no rule of its own: it kept the browser's 40 px side margins, so it sat set in from the key boxes and models, with its caption in body type against the card's edge. Now one card on the column (`kit.css`): the drawing inside, the caption under it in the caption style of the other pictures. The hub's tiles take each unit's picture, badge, TEKS line and question from the published front page and end in one row (what the unit holds, the way in). The line under a title on the hub and the unit pages runs to the edge of the tiles before it wraps. |
| D6 | Book view with page turn: dropped, as in Units 9 to 11. |
| D7 | Case file: one page per unit. |
| D8 | Unit 2: last; stop before it and report the cost per irregular lesson measured on Units 1 and 4. |
| D9 | Shared script files: everything inline, one file per page. Page sizes reported. |
| D10 | Pictures: drawings stay, marked pending, every slot in `image-manifest.json`. Tiles of Units 1 to 7 reuse the photos of the live unit pages unchanged; Unit 8 uses its drawn placeholders. Nothing from the web. |
| D12 | Display defects without text change are fixed; content issues are listed; no content is changed. |

## Open for the teacher

| # | Open choice | Where it stands |
|---|---|---|
| D8 | Unit 2 | Started on the teacher's word, relayed by the parent session: in preview (C7), phase 1 only. Nothing live changes. |
| O1 | 3.1's table navigator at 1366 x 657 | Resolved in the polish round (item 2 below): the clue and the message are one strip right above the table, at every screen size. |
| O2 | Model parts on the model's left edge | Resolved in the polish round (item 3 below): one rule per part kind, 89 models to 0, and `check.js` now fails a model part outside its card's content box. |

## A1. Baseline

- `build.sh` now defaults to the kit at commit `2c2b37c` instead of the branch name.
- Units 9, 10 and 11 rebuilt with it: the pages are byte-identical to the ones committed at `e9ad43f` (the branch tip
  then only differed in Unit 8 sources).
- Audit: Unit 9 3,353 text blocks, Unit 10 2,949, Unit 11 2,323; 0 missing. Frames: 17 pages, all three ways, no error.
- `check.js` at 1366 x 657: 14 of 14 lessons pass.

## A2. Extraction harness

- `build.sh` takes a published unit (`"published": true` in `units/<N>/unit.json`, Units 1 to 7; source ref default
  `HEAD`). `prep.py` then puts all 74 published reading and missions pages and the kit at `2c2b37c` in a scratch site,
  checks that the kit rebuilds 74 of 74 byte for byte, runs `kit.py import N`, imports the unit's case file into
  `casefile/casefile.json` (parts equal to a unit or lesson file are named after it), and stops unless every page the
  imported source builds, case file included, equals the published page byte for byte. The kit is patched only in the
  scratch copy: the page reader accepts `case7` as a lesson code, and a case file may name its own code (Unit 2 uses
  `case`). No kit build runs for a published unit: its published pages are the kit-built pages.
- Unit 8: `units/8/unit.json` takes `tools/pages-kit/src/unit8` from the kit branch (source ref given separately from
  the kit pin). The pinned kit's own, older Unit 8 source is left out of the scratch copy.
- `dump.js` tolerates activity tabs (`"mount": true`), the 2.1 model builder (`"build": true`), the 2.1 missions page
  without a tab order (the controller's default order is recorded, `orderDefault`), units without a wrong-path module
  (`"slip": null`), and dumps the case file under `"case"`. Script errors on a published page are reported.
- Results: roundtrip byte-identical for every unit, Unit 1 13 of 13 pages, Unit 2 11 of 11, Unit 3 9 of 9, Unit 4 11 of
  11, Unit 5 11 of 11, Unit 6 13 of 13, Unit 7 13 of 13 (each with its case file). Unit 8 at `4a72ae8` of
  `origin/claude/cool-dijkstra-7gok8j`, built with the kit at `2c2b37c`: its 13 pages equal the pages committed on that
  branch byte for byte.
- Dumped counts against section 5 of the plan (lessons, activities, standard cases, number tasks): equal for all eight
  units. Unit 1 6, 5, 57, 38; Unit 2 5, 5, 65, 56; Unit 3 4, 4, 42, 45; Unit 4 5, 5, 60, 60; Unit 5 5, 2, 65, 80 (14 in
  scientific notation); Unit 6 6, 3, 75, 61; Unit 7 6, 7, 43, 41; Unit 8 6, 0, 85, 58. Every unit has a case file of an
  activity, six evidence files and an activity.
- Regression: Units 9 to 11 rebuild unchanged; audit, frames and `check.js` (14 of 14) pass.

## A3. Shared reading blocks and data shapes

- Drawings are copied as written: before a reading is parsed every `<svg>` is kept aside and put back unchanged
  (`convert.py`, `keep_svgs`/`restore`), everywhere, also inside the simpler-language text. The audit now checks every
  drawing of the source is on the page byte for byte.
- New shared block types, asked after a unit's own `blocks.py`: figures in sections (`figure.fig`, `.fig.wide`,
  `.stm`), equation lines (`p.eqn`, `p.u6eq`, `p.u7eq`, `p.eqline`, the lesson's class kept), a model with a label and no
  prompt, a model with neither. A table keeps its own class. Openers whose drawing is a `figure.fig.wide` (4.3 to 4.5).
- Worked examples with two or more answer fields: one task with a part per field, checked in turn; only the last
  part's right answer shows the worked answer, as the kit's reader shows it once every field is right. A worked example
  without a worked answer (6.3) is allowed. The label of the step that holds the answer field or the worked answer
  ("Result", "Check", "Meaning") is kept and shown; Units 9 to 11 had lost it too (6 labels per lesson, now shown).
- Missions: a case may have a list of number tasks; the wrong-path marker of Unit 7 (`span.gslip`) is read like Unit 9's
  (`span.sslip`); the "name the idea" task takes the tab's own set (`picks`, 18 tabs) when the case has none; optional tab
  fields; the kit controller's own wording where a lesson gives none (a number task without a hint, a pick without its
  own wrong message). The review's link to the case file. Units 1 to 8 (`"legacy": true`) also load the lesson's reading
  stylesheet.
- Glossary guard: a vocabulary term with no glossary entry is left out and reported (6.1 and 6.2 list a term
  "undefined"; the published page shows a button reading "undefined").
- Audit learned: every answer field of a worked example (parts), the field's label, the worked answer's presence, lists
  of number tasks with their why and hint, the tab fields, terms without an entry (reported as a source defect).
- Results: Unit 8 6 of 6 lessons, 3,796 text blocks, 0 missing. Unit 3 4 of 4, 2,653 text blocks, 0 missing. Unit 7 6 of
  6, 2,832 text blocks, 0 missing.

## A4. Activity host

- A missions tab with its own activity runs the lesson's own code unchanged: the page loads the lesson's item bank and
  missions data word for word (they hold the activity's `mount`), names the kit's lesson code first
  (`window.U2LESSON`), so the kit's store reads and writes the keys the published pages use, and mounts the activity
  into a host with the kit's api (`store`, `reveal`, `done(n)`, `next()`). Progress is kept under the kit's own key
  (`cdone`).
- Styles: the activity's stylesheets (the kit's components, its missions styles minus the component kit the readings
  share, the unit's and the lesson's) are scoped to the host (`cssscope.py`); the lesson UI's class rules are fenced out
  of it with `:where(:not(.acthost *))`, which adds no specificity, so they keep their order; `act.css` gives the
  activity's buttons and boxes the lesson UI's look and 44 px rows. Models inside an activity take the new model look
  from `kit.css`, as in the reading.
- The audit's code check: every code file the lesson's recipe names (kit modules, the unit's files, the models; with an
  activity also its item bank and missions data) must be in the page word for word; the sha256 of each is recorded. An
  activity's data is made by that code, so its text is covered by it; its title, subtitle and brief are compared as text.
- `check.js` learned activities: it draws, its model controls respond, a stray answer in every answer box gets a message,
  and where its own code names the answers (Unit 7's tasks) they are entered; solving is reported, and a solved activity
  must mark its mission done. Three Unit 7 activities (7.3 syringe, 7.4 bath, 7.6 tube) accept answers only after the
  model is set; that is left to the comparison test. A model with no control at all (7.6's vapor-pressure table) is
  reported as static instead of failing; a model with its own buttons outside a control row (7.1's sorter) is pressed.
- `kit.css`: number boxes inside models get the 44 px row (7.5's calculator had four 21 px boxes).
- Regression: Units 9 to 11 rebuilt; articles and kit code unchanged; LIVE gains the answer-step labels; audit, frames
  and `check.js` 14 of 14 pass.

## A5. Wrong paths, notation and the feedback comparison test

- Scientific-notation mission answers (Unit 5, 14 tasks): the prompt's `span.sciq` asks for the kit's notation box; the
  task's own tolerance decides right or wrong, as the kit's engine does, and `data-rel` the kit's notation slips. Units 1
  to 8 get all four of the kit's notation messages (divided, multiplied, ×10, wrong power), as their published pages give
  them; Units 9 to 11 keep the two about the power of ten (their earlier decision). After a right answer the value in
  scientific notation follows, as the kit writes it (now on every unit; Units 9 to 11 had left it out).
- Every wrong list is carried and audited: named wrong paths of worked examples (`data-slips`) and missions (`sslip`,
  `gslip`), and the wrong values the lessons' own tests use (`data-wrong`, the missions' `wrong` lists), kept as `vals`.
- `compare.js`, the feedback comparison test: the published page and the new page side by side, the same input in both,
  verdict and message compared (the verdict word in front, "Not yet." or a check mark, is each design's own). Entered:
  every worked-example field (each named wrong path, each listed wrong value, a stray value, the answer; one field at a
  time, the others right), every option of every check, every number task of every case (the same values), every option
  of every pick and Decide task; for an activity, the text it draws first, a stray value and its own answers in each answer
  box, or its buttons in turn, and the text at the end. `Math.random` is seeded alike on both pages. Each input starts
  from the message the page wrote at load.
- Not counted, by design: a hint waits for a request or a second wrong try; a right first part of a two-field worked
  example opens the second part (only the verdict is compared there); the new boxes accept thousands separators.
- Results, differences between published and new page: Unit 3 0 (4 lessons), Unit 5 0 (5), Unit 7 0 (6, 7 activities),
  Unit 8 0 (6, against the pages built from its source), Unit 9 0, Unit 10 0, Unit 11 0. Unit 7 alone: 282
  worked-example inputs, 210 check options, 235 number-task inputs, 133 pick and 129 Decide options.
- Found on the way, in the published Unit 9 pages (kit source, not in the new pages): the Unit 9 reading hook leaves an
  earlier wrong path's message on screen when a later wrong answer matches none. The new pages show the right message.

## A6. Case file page

- One page per unit (`casefile.html`, decision D7), built from the case file the kit imported and the data read from the
  published case file. Its three parts (Briefing, Evidence files, Recommendation) are a row of steps across the page, each
  with its count, as in the 7.5 mock; the briefing and the recommendation run their own code through the activity host,
  the six evidence files are cases. Its code is its own recipe's, word for word.
- Found and fixed on the way: the lessons' and case files' own code mounts the models it puts in a case's evidence by
  watching the published missions body (`#mbody`); the new pages of Units 1 to 8 now give their missions area that id, so
  that code runs as published (Unit 7's case file models, 4.4's 3D molecules, Unit 8's evidence models). The comparison
  test now also counts the drawings in each case's evidence, old against new.
- Fixed: the case file's own pick explanations begin with "Correct."; the new page showed "Correct. Correct.".
- Audit: `audit_case`, the case file's missions against the published one, its text, its code against its recipe.
  `check.js`, `frames.js` and `compare.js` learned the case file page.

## A7. Unit page

- `live_tiles.py` takes each unit's tiles from its live unit page: each picture unchanged (51 photos of Units 1 to 7 from
  `origin/main` at `804b004`; Unit 8's 8 drawn bands from its kit branch at `4a72ae8`), symbols, lines, titles, questions,
  and the slide decks the live page links (14: 4.1 to 4.5, 5.1 to 5.5, 6.1 to 6.4; "Slides unavailable" elsewhere). From
  a preview page a deck link reaches the live deck (`../../unit4/slides-4-1.html`).
- The blueprint tile first and the case file tile last, each with one way in, as on the live unit pages. The blueprint link
  reaches the live blueprint; Unit 8, not on the site, copies its blueprint next to its pages unchanged (`"copy"`).
- The unit page also takes the theme chosen on the published pages (`u2:theme`).

## A8. Saved work

- On every load a page of Units 1 to 8 merges the published pages' keys into its own and never deletes them: checks
  answered right, agree-or-disagree answers before and after (revealed when all after-answers are there), each case's tasks
  solved (a first try that was wrong counts one try), the mission last open, the theme. Activities read their own old keys
  through the kit's store. `carry.js` answers on the published pages, opens the new page in the same browser storage, and
  checks each item and that every old key is still there unchanged: 7.5 8 of 8, the Unit 7 case file 5 of 5.

## Phase A review

- Clean rebuild of Units 9 to 11: build, audit and frames pass; `check.js` passes on all 14 lessons at 1366 x 657 light and
  at 1024 x 768 dark.
- Trial builds of Units 3, 5, 7 and 8 (not committed; they become the B and C steps): audit 0 missing on every lesson and
  case file; comparison with the published pages 0 differences on 24 pages (Unit 3 4 lessons and case file, Unit 5 5 and
  case file, Unit 7 6 and case file, Unit 8 6 and case file).
- Inventory against section 5: equal for all eight units (see A2).
- Screenshots read: lesson 7.5 at 1024 x 768, every reading section and every mission, light and dark; the Unit 7 case file
  and unit page; lesson 9.3. Found and fixed: a lesson UI rule (`.facts b`) reached into an activity (the fence now covers
  any rule that names a class); doubled "Correct."; models in case evidence not drawn (above).
- New review tools: `leaks.js` (answers shown by models, first sort for decision D5), `labels.js` (canvas label sizes,
  published against new), `shots.js` (screenshots of every part of a page).
- Not verified: real devices, Safari, Firefox, printing; touch and drag in the activities (only mouse events are driven).

## B1. Pilot: lesson 7.5 in preview

- `mockups/unit7/lesson-7-5.html` (1,075,120 bytes), built by `build.sh 7` from the published pages at HEAD.
- Audit: 527 text blocks, 0 missing; 18 answer sets, 8 mission keys; 1 drawing as written; 15 code files word for word
  (missions.js `adfb57394999`, the launch activity's code).
- Comparison with the published pages: 0 differences (59 worked-example inputs, 36 check options, 54 number-task inputs,
  24 pick and 24 Decide options, the launch activity over 10 steps).
- `check.js` at 768 x 1024, 1024 x 768, 1180 x 820, 1366 x 657, 1920 x 950 and 2560 x 1300, light and dark: 12 of 12 pass;
  no overflow, no tap target under 40 px. Frames: all three ways. Saved work: 8 of 8.
- Canvas labels: at every size two models draw subscript digits under 11 px (`stoichSim` 9.8 px, `vdwSim` 9.1 px), the same
  size as on the published page. Every other label is 13 px or more.
- Side by side with the mock: same reading frame, rail, opener and models. Differences: the mock's case file tab (D7: one
  page per unit instead); the mock's rendered photos (D10: drawings kept, marked pending); the mock's redesigned launch
  mission (the new page runs the activity's own code). To come closer without touching that code, Unit 7's task-list
  activities now show the tasks solved and the next one only (`units/7/unit.css`), as the mock does.
- Answers shown by models (D5): `units/7/answers-shown.md`. 7.5: 5 matches, read as 4 give-aways and 1 coincidence: the
  reading's ideal-gas calculator opens on the launch values (1767 L, 74.74 mol: launch tasks 1 and 2), and the reading's
  balloon model, not locked as the mission's is, shows the volume factor and the width at 15 km (tasks 3 and 4).
- Decided in the teacher's place: activities with a list of tasks show one task at a time by a style rule only.

## B2. Unit 7 in preview: six lessons, case file, unit page

- `mockups/unit7/`, built by `build.sh 7` from the published pages at HEAD: lesson pages 1,025,234 to 1,075,717 bytes
  (7.1 1,025,234; 7.2 1,038,681; 7.3 1,033,700; 7.4 1,034,352; 7.5 1,075,717; 7.6 1,054,242), case file 1,028,327, unit
  page 328,788, image manifest 16,993. In the repository: 7,636,034 bytes.
- Audit, every page against its published page: 0 missing. 7.1 481 text blocks, 7.2 531, 7.3 454, 7.4 413, 7.5 527,
  7.6 426, case file 190. 14 or 15 code files per lesson word for word, each activity's code by hash (7.1 `0d9a37ef8c82`,
  7.2 `1d0cc9e53ab2`, 7.3 `64004bebeb56`, 7.4 `ac02bfb1110f`, 7.5 `adfb57394999`, 7.6 `8e2669c53148`); the case file 12
  code files (`common.js` `5f4eccb8e258`). Drawings as written: 14.
- Source notes (no change): in 7.6 five slip markers (cases m-1, m-2, a-1, a-2, a-3) carry their answer rounded to six
  digits, the task the full value. Same on the published page; the difference is far inside the tolerance.
- Comparison with the published pages: 0 differences on all 7 pages. 282 worked-example inputs, 210 check options, 337
  number-task inputs, 163 pick and 147 Decide options, 6 drawings in case evidence, 9 activities over 170 steps.
- `check.js`, 9 runs per page (6 sizes light, 768, 1366 and 2560 dark): 63 of 63 pass. No overflow, no tap target under
  40 px. Frames: 8 of 8 pages load without a script error in all three ways. Saved work: 8 of 8 on each lesson, 5 of 5 on
  the case file.
- Changed in `check.js` (it asserts less, said here): Unit 7's task lists now show the next task only once the one before
  is solved, so a task that waits for a model reading (7.3's syringe, 7.4's bath, 7.6's tube) hides the tasks after it. A
  known answer that does not solve its task now ends that activity's run; the tasks after it are no longer entered by
  `check.js`. A missing box after every earlier task was solved still fails. `compare.js` still drives every activity
  with its model's buttons, old against new.
- Not covered by `check.js`: the case file's two activities show no answer box to it (0 entered); `compare.js` drives them
  over 80 steps with 0 differences.
- Canvas labels under 11 px: 7.5 `stoichSim` 9.8 px and `vdwSim` 9.1 px, 7.6 `airSim` 9.8 px and `mixBox` 9.8 px, all
  subscript digits, each the same size as on the published page. Every other label 11 px or more.
- Screenshots read (168, `shots.js`): every reading section and mission of 7.1 to 7.6 at 1024 x 768 light and dark, the case
  file's three parts light and dark, the unit page at 768 and 1366 light and dark. Activities draw and fit; the one-task
  rule reads well. Found: in 7.3 and 7.4 the reading's two tables side by side on the published page stack in the new
  reading column (both whole, nothing cut; not a defect, left as is). No display defect found.
- Hub: Unit 7 added (`hub.py`); its card counts the case file. Lead names the sources by unit.
- Answers shown by models (D5): `units/7/answers-shown.md`, all six lessons. 21 matches: 15 give-aways, 1 read off by
  design, 5 coincidences. Two give-aways are in the activities themselves: 7.3's and 7.4's own tables work out P × V and V/T
  as each reading is recorded. The other 13: a reading model shows what a mission hides or asks for (7.2 barometer, gauge
  and can; 7.3 chip bag; 7.5 calculator and balloon; 7.6 tube). Nothing changed.
- Decided in the teacher's place: one task at a time in Unit 7's task-list activities (style only, from B1); 7.3 and 7.4
  tables stack.
- Not verified: real devices, Safari, Firefox, printing, touch and drag.

## C1. Unit 8 in preview (phase 1 only: no cut-over)

- Source: `origin/claude/cool-dijkstra-7gok8j` at `4a72ae8` (fetched again before the build; still the tip), kit code at
  `2c2b37c`. Built by `build.sh 8 origin/claude/cool-dijkstra-7gok8j`. The kit builds the branch's pages in a scratch copy;
  they are the "published" side of every comparison. To be rebuilt from the newest tip before the final report (D3).
- `mockups/unit8/`: lesson pages 363,406 to 969,593 bytes (8.1 969,593; 8.2 372,935; 8.3 395,754; 8.4 363,406; 8.5
  955,682; 8.6 370,292; 8.1 and 8.5 carry the kit's 3D library for their molecule models), case file 997,659, unit page
  107,331, the blueprint copied as it is 94,269, image manifest 16,698. In the repository: 4,643,619 bytes.
- Audit: 0 missing on every page. 8.1 621 text blocks, 8.2 646, 8.3 644, 8.4 584, 8.5 647, 8.6 654, case file 208 (13 code
  files word for word, `case.js` `3eb6302579b9`). Drawings as written: 7.
- Comparison with the kit-built pages: 0 differences on all 7 pages. 282 worked-example inputs, 288 check options, 430
  number-task inputs, 285 pick and 273 Decide options, 20 drawings in case evidence, the case file's 2 activities over 40
  steps.
- `check.js`, 9 runs per page: 63 of 63 pass. No overflow, no tap target under 40 px. Frames: 8 of 8 pages in all three
  ways. Saved work: 8 of 8 on each lesson, 5 of 5 on the case file.
- Found and fixed in `carry.js` (the test, not the page): it found a published agree-or-disagree row by the text before
  the statement's first tag, and missed rows whose statement has a formula (8.2 "CaCl₂", 8.6 two rows): the source writes
  Unicode subscripts, the page draws sub elements. It now compares the statement's whole text with sub- and superscript
  characters read as plain. 8.2 and 8.6 went from 6 of 8 to 8 of 8; the importer itself was right.
- Canvas labels under 11 px, each the same size or larger on the new page than on the kit-built page (in brackets): 8.2 `condLog` 7.7 px
  (6.3), 8.3 `curveChart` and `curveTool` 8.8 px (7), `o2Chart` and `pondSim` 8.1 px (6.3), 8.4 `teaGlasses` 9 px (9,
  "SIMULATION, not data"), 8.5 `soapScum` 8 px (6.3) and `wellPlate` 8.8 px (7), 8.6 `dilutionBench` 9.5 px (7.7) and
  `dilutionIons` 7.5 px (6.3). Mostly subscript digits and charges. Reported, not changed (the models' own code).
- Screenshots read (184): every reading section and mission of 8.1 to 8.6 at 1024 x 768 light, missions light and dark, the
  case file's three parts light and dark, the unit page at 768 and 1366 light and dark. No display defect found. 8.5's soap
  model draws its "scum: a solid" label under moving particles in some frames, as the model does on the kit-built page.
- Answers shown by models (D5): `units/8/answers-shown.md`. 8 matches, all coincidences.
- Hub: Unit 8 added.
- Decided in the teacher's place: none new for Unit 8.

## Generator: worked examples whose task is a model (found in the Unit 6 trial)

- The trial build of Unit 6 stopped at its own gate: 6.2's source has 10 models, the page had 6. Worked examples 2, 3, 4
  and 7 of 6.2 have no steps and no answer fields; their task is the lesson's own coefficient boxes (`U2.balIn`, with its
  own Check and message), and 6.2's we2 has a hint line after it. The new page had dropped the boxes. No other lesson of
  Units 1 to 8 has such an example.
- `convert.py`: such an example becomes kind `model`, keeping the model's settings as written and the lines after it
  (with their own class); each is a card of its own, as on the published page (two of them share the label "3 · On your
  own", which as tabs would read twice). `app.js` mounts the model there. The source count now includes these models.
- `audit.py`: compares each such model's settings with the source, and counts them with the page's models.
- `compare.js`: the same entries on both pages (blank, all 1, all 2, a 0, a letter, the answer found by the published
  page's own judge, the answer doubled, the answer with one box off), the model's Check, its verdict, message and whole
  text compared. 6.2 trial: 34 worked-example inputs, 0 differences.
- `check.js`: answers such an example blank (a message must show) and right (it must be accepted); opens a worked example's
  tab before pressing a model inside it.
- Regression: Units 9 to 11, 7 and 8 rebuilt; audit and frames pass on all; `check.js` 14 of 14 on Units 9 to 11 at 1366 x
  657. Every rebuilt page differs from the version tested before only by the four new `app.js` lines, which run only for
  these examples, so the Unit 7 and Unit 8 results above stand.

## Review items from the parent session (done before Unit 6's commit)

The parent's reviews of phase A, B1, B2 and C1 asked for these in the shared host, check.js and frames.js. Each, with what
was done:

1. One task at a time in activities: done in B1 for Unit 7's task lists (style only); now with the refinements below.
2. Play, Pause, Reset and Start over as icons on models in case evidence and in activities. The Unit 7 case file's gas box
   (file 1) has one button holding both words, Play and Pause, one hidden (`.gbrp`), so the adapter, which looks at a
   button's whole text ("PlayPause"), passed it by. `adapter.js` now gives such a button the icon of the word it shows,
   and that word as its name and tooltip whenever the model switches; its text still reads both words, as the model wrote
   them. `app.js` runs the icon pass over a case's evidence and over an activity whenever they draw (it ran once, at
   mount, for activities). `check.js` fails any Play, Pause, Reset or Start over that is text, anywhere a model or an
   activity has buttons (reading, evidence, activities), and checks each icon's name, tooltip and 40 px size. "Step" keeps
   its text (no icon every student reads the same way).
   Control rows: a slider's group is one row, label, slider and value, wherever the model sits; two groups share a row
   where both fit (`kit.css`). In the 8.3 mission the curve tool's rows were label, slider and value on three lines; now
   one line each. Reading models with sliders (Units 7 to 11) are unchanged where there was room (compared before and
   after on 9.3, 10.1, 10.2, 11.3 and 8.6).
3. The case file's briefing and recommendation in check.js: both are now driven to the end. The briefing's button to the
   first evidence file; Check my plan empty, which must say what is missing; then the claim, evidence and limits the case's
   own check accepts, which must be accepted. After the reload the recommendation must show the same choices again, and
   both parts must still count done. Units 6, 7 and 8 share this (`UI2CASE` in check.js); each unit's `drive.js` names its
   accepted plan.
4. `frames.js` tells a unit page from the hub by the page itself (lesson tiles, unit cards, the case file's body class),
   not by its folder. A unit page built into a scratch folder now passes as a unit page.
   a. Enter in an activity's answer box presses that task's own Check (the nearest Check around the box; a box in a form is
   left to its form). The published activities do not submit on Enter. `check.js` sends each task list's first answer
   with Enter.
   b. A solved task folds to its title line with the student's answer and a check mark (generated text, so the activity's
   text is unchanged) and opens again from its title (a button, Enter or Space); the task solved last stays open with its
   explanation; a task that appears is brought into view. Side by side, the model column stays in view under the top bar;
   where it is taller than the window it scrolls in its own frame. Chosen over "sticky only where it fits": 7.3's model
   column with its two readings tables is 832 px at 1366 x 657 and 1014 px at 1024 x 768, so it would never have stuck
   there. At 1366 x 657 the syringe, its Record button and its drawing now stay beside the open task by task 4; the tables
   are a short scroll inside the model. In one column (900 px and narrower: 768 x 1024) the activity's own order holds.
   Settings per unit in `units/<N>/unit.js` (`window.UI2ACT`); Unit 7 names its task lists and the two columns of its
   cards.
   c. Unit 7's task rows read like the standard cases: a 54 px box without spin arrows, the filled Check, the same feedback
   block (`units/7/unit.css`).
   Per-activity drivers: `units/<N>/drive.js`, loaded by check.js only. Every task appears in turn and is accepted, for all
   nine Unit 7 activities (7.1's sorter by its own key; 7.3 records each syringe reading a task needs; 7.4 the baths; 7.6
   sets temperature and levels; 7.2, 7.4's night and 7.5 from their own answers; the case file's two parts), Unit 6's five
   and Unit 8's two. check.js no longer ends a run at the first task its known answer does not solve.
   Not done from the host: other units' activities have their own markup; the fold and the model column need a unit's
   settings, given so far for Unit 7 only. Units 1, 3, 4 and 5 will get theirs as they are built.
- Also fixed here: in the dark theme a dropdown inside an activity showed its arrow tiled across the box (6.1's balancing
  bench); the activity host's field rule reset the background's repeat. `compare.js` reads an icon button by its word (the
  published page shows the word) and leaves a 3D view's scale bar out of an activity's text: the bar picks its length from
  the size the model is drawn at (100 pm against 200 pm after zooming in the Unit 6 briefing), so it no longer asserts that
  bar's text; the bar itself is still there.

- Changes to pages already reviewed (all rebuilt): Units 7 to 11 carry the new `app.js` (activity host, icon passes),
  `adapter.js` (the Play and Pause pair), `kit.css` (slider rows, the dark dropdown) and `act.css` (fold, model column).
  Unit 7 also gets `units/7/unit.js` (its settings) and new task-row styles. What a student sees changes in Unit 7's
  activities (fold, model column, task rows, Enter), Unit 7's and 8's case evidence (Play as an icon, slider rows) and
  nowhere in Units 9 to 11 (their sliders already sat on one row).
- Re-tested after the changes: Units 9 to 11 rebuilt, audit and frames pass, `check.js` 14 of 14. Units 7 and 8 rebuilt
  (Unit 8 again from `4a72ae8`) and their whole batteries run again: 78 of 78 each (`check.js` 63 of 63 with every
  activity driven to its end, comparison 0 differences on all 7 pages each, saved work, frames).

## C2. Unit 6 in preview (phase 1 only: no cut-over)

- `mockups/unit6/`, built by `build.sh 6` from the published pages at HEAD: lesson pages 952,655 to 1,021,594 bytes (6.1
  1,017,146; 6.2 992,174; 6.3 1,021,594; 6.4 952,655; 6.5 953,471; 6.6 961,758), case file 966,886, unit page 301,455, image
  manifest 16,456. In the repository: 7,183,595 bytes.
- Found by the gates and fixed in the generator:
  - 6.2's worked examples 2, 3, 4 and 7 are the lesson's own coefficient boxes (C1 entry above).
  - 6.4 we10: the published "In scientific notation" line ends with the field's own unit ("CO₂ molecules", its
    `data-unit`), the new page used the visible unit ("molecules"). The kit uses only `data-unit`; the new page now does
    the same, and the audit compares it. Units 5 and 9 have such fields too; their two units are equal, so nothing changes
    there.
  - 6.3 section r8: a table inside a figure (the sorting table) was 7 px wider than the column at 768 px. A table in a
    figure now scrolls inside its card, as every other table does (3.1, 5.4, 5.5, 6.2 and 6.3 have one).
- Audit: 0 missing. 6.1 565 text blocks, 6.2 544, 6.3 679, 6.4 567, 6.5 498, 6.6 554, case file 161 (11 code files,
  `common.js` `00fb65df7953`). Activities' code word for word.
- Comparison with the published pages: 0 differences on all 7 pages. 130 worked-example inputs (6.2's balancing boxes
  among them), 211 check options, 320 number-task inputs, 239 pick and 243 Decide options, 3 drawings in case evidence, 5
  activities over 200 steps.
- `check.js`, 9 runs per page: 63 of 63. No overflow, no tap target under 40 px. The five activities worked to their end:
  6.1 and 6.2's benches six equations each (Check before balancing says what is off, then the coefficients the page's own
  judge accepts, raised with +), 6.3's sorter 15 equations, the case file's two parts, the recommendation kept after a
  reload. Frames 8 of 8. Saved work 8 of 8 per lesson, 5 of 5 on the case file.
- Canvas labels under 11 px, each larger than on the published page (in brackets): 6.5 `balloons` 8 px (7), `batches` 9 px
  (7), `lrBars` 10.5 px (7.7), 6.6 `hofmann` 8.9 px (5.2). Element symbols and subscripts.
- Screenshots read (166): every reading section and mission at 1024 x 768 light, missions light and dark, the case file's
  three parts in both, the unit page at 768 and 1366 in both. Found: the tiled dropdown arrow in the dark theme (fixed,
  above). Slides open for 6.1 to 6.4 and are marked unavailable for 6.5 and 6.6, as on the live unit page.
- Content notes (no change): 6.1 and 6.2 list a vocabulary term "undefined", which the published pages show as a button
  reading "undefined"; it has no glossary entry and is left out of the new vocabulary lists (reported in phase A).
- Answers shown by models (D5): `units/6/answers-shown.md`. 4 matches: 1 read off by design (6.4's coefficient 18, which
  the case's own equation shows), 3 coincidences.
- Hub: Unit 6 added.
- Decided in the teacher's place: the model column stays in view and scrolls in its own frame (b above); 6.2's balancing
  examples are cards of their own.

## Generator changes found while building Units 5, 3, 1 and 4

Each was found by a gate or the review, fixed in the shared generator or the unit's own folder, and every unit was
rebuilt with it. None changes any text, answer, tolerance, unit or feedback line.

- Text after a worked example's answer field (4.1 we5, "Both are nonmetals.", found by the audit): `convert.py` keeps it
  as the step's closing line, `app.js` draws it after the field (`.task .npost`, `kit.css`), the audit counts it.
- Unit 1's worked examples with a required number of significant figures (16 answer fields in 1.4, 1.5 and 1.6, found
  by the comparison on 1.4): on the published page the unit's own code (`U2.U1`, its `sigWatch`) refuses a right value
  with the wrong figures, after the kit's value check, with the matching message of the kit's `U2.meas` ("Your value is
  right, but it has more digits than the measurements support. ..."). The new page took 24.63 where the published page
  wants 24.6. `convert.py` now keeps the field's `data-sig` and `data-text` (and `data-alt`, `data-altkind`, `data-early`,
  which no field uses yet); `app.js` judges a right value's figures with the same `U2.meas.judge` call and shows the same
  message; the audit compares those attributes and now fails on any answer-field attribute the page does not read, which
  would have caught this at the first build; `compare.js` enters the value with all its digits, one figure too many and
  the rounded answer as written, and reads the published page's message wherever the unit's code puts it (it read the
  kit's hidden message and took the refusal for a right answer); `check.js` enters the value with all its digits first
  (it must be refused with that message), then the rounded answer. 1.4 to 1.6: 0 differences over 68 worked-example
  inputs.
- 1.5's key box has two paragraphs in one (found by the audit's count): `convert.py` reads each one. 1.6's sentence
  starters (a label and a numbered list, found as an unknown block) are a card of their own, `units/1/blocks.py`; 4.2's
  name-parts box likewise, `units/4/blocks.py`.
- The page's own mission chips and case path answer only clicks outside an activity and a case's evidence (found by
  `check.js` on Unit 1's case file: its instrument buttons carry `data-m="bal"` and `"cyl"`, and the page took them for
  mission chips; the script error "reading 'act'").
- A model button that starts as a word without an icon and is set to Play or Pause later gets the icon then (found by
  `check.js` on Unit 4's case file: "Freeze" reads "Pause" while the ice grows), and its own word, name and tooltip back
  when the model sets them (`adapter.js`).
- The lesson UI's top-bar rule matched any `.bar`, and Unit 1's own models draw a `div.bar` (the sorter in 1.1 to 1.4,
  1.1's safety scene, 1.3's factor chain): each of those rows was sticky, 56 px tall and above the model, so its readouts
  ran over the message under it (found reading the 1.1 screenshots). `ui.css` now styles `header.bar` only. A scan of every
  page of Units 1 and 3 to 11 found no other model with a `.bar`.
- Tap targets in two Unit 1 models (`units/1/unit.css`): 1.1's safety scene spots were 26 px circles; each is now a 40 px
  button with the same circle drawn inside, so the drawing is covered no more than before. The Safety Data Sheet's 16
  section buttons were 27 px tall; now 40 px. Unit 4's "Reset view" over a 3D model was 24 px tall; now 40 px
  (`units/4/unit.css`).
- The numbered set and puzzle pickers of Units 3 and 5 (`.rdots`, 41 x 39 px) are at least 40 px square (`act.css`; found
  in the review of the tap-target list).
- 3.1's table navigator: up to 1500 px its brief sits above the periodic table, which takes the card's width; each element
  is at least 40 px tall and no taller (`units/3/unit.css`). Before: 21 x 23 px at 1024 x 768 (25 x 23 px on the published
  page).
- `check.js`: a unit may list script errors the published page raises the same way (`units/<N>/known-errors.json`); they
  are counted in the report line, not failed. It no longer asserts that 5.1 raises no "reading 'matrixWorldAutoUpdate'"
  error; every other error still fails. Drivers for Units 5, 3, 1 and 4 (`units/<N>/drive.js`).
- `carry.js` (the test): an agree-or-disagree statement with a minus sign (5.3: "−") is matched with the published row
  written with "-". 5.3 went from 6 of 8 to 8 of 8; the importer was right.
- `leaks.js` (the scan for D5): a shown number matches when the answer would be accepted and the two are one number to the
  coarser of their precisions, so 39.098 matches an answer written 39.1 (the first rule missed it, 3.1 o-m2); the first
  sort counts the digits the two share. Units 5 to 8 scanned again: one new match (8.6 mo-3, a coincidence), every other
  match as before.

Changes to pages already reviewed (Units 6 to 11, all rebuilt): the `app.js` click rule and significant-figure lines, the
`adapter.js` button rule, the `ui.css` top-bar selector, the `kit.css` line for text after an answer field, and the
`act.css` picker size (pages with an activity only). Every rebuilt page differs from the tested one only by those lines.
What a student sees changes nowhere in Units 6 to 11: no page there has text after an answer field, a picker, a field with
required figures, a model with its own `.bar`, or a button that turns into Play or Pause. After the last rebuild,
`check.js` at 1366 x 657 on all 41 pages of Units 5 to 11: 41 of 41. Repository bytes after the rebuild: Unit 6
7,198,762; Unit 7 7,727,882; Unit 8 4,707,848; Unit 9 1,680,472; Unit 10 1,618,023; Unit 11 1,462,118.

## C3. Unit 5 in preview (phase 1 only: no cut-over)

- `mockups/unit5/`, built by `build.sh 5` from the published pages at HEAD: lesson pages 868,413 to 964,282 bytes (5.1
  964,282; 5.2 881,278; 5.3 944,087; 5.4 878,567; 5.5 868,413), case file 892,648, unit page 265,417, image manifest
  13,436. In the repository: 5,708,128 bytes.
- Audit: 0 missing. 5.1 577 text blocks, 5.2 575, 5.3 558, 5.4 675, 5.5 640, case file 168 (7 code files, `common.js`
  `11051b84d6cf`). The two activities' code word for word (`missions.js` 5.1 `e5dc255becc2`, 5.3 `51c4b0429418`).
- Comparison with the published pages: 0 differences on all 6 pages. 131 worked-example inputs, 198 check options, 368
  number-task inputs (the 14 scientific-notation answers among them), 190 pick and 213 Decide options, 2 drawings in case
  evidence, the case file's 2 activities over 80 steps and 5.3's trainer over 40. 5.1's jar puzzles are compared in their
  first state only (the comparison's generic driver does not place dots); `check.js` works them to the end.
- `check.js`, 9 runs per page: 54 of 54. 5.1's jar puzzles 6 of 6 (dots, the readouts, the estimate, Check, then the
  explanation, a wrong choice first), 5.3's calculation trainer 4 of 4 (a wrong step first), the case file's briefing and
  recommendation, kept after a reload. No overflow. Tap targets under 40 px: the pickers above (fixed). 5.1's jar puzzles
  raise "Cannot read properties of null (reading 'matrixWorldAutoUpdate')" from three.js as a puzzle's 3D view is
  replaced; the published missions page raises it the same way, 12 times through the six puzzles. Listed in
  `units/5/known-errors.json`, not fixed (the activity's own code). Frames 7 of 7.
- Saved work: 8 of 8 per lesson, 5 of 5 on the case file (5.3 after the `carry.js` fix above).
- Canvas labels under 11 px, each as large as or larger than on the published page (in brackets): 5.1 `moleScale` 8.1 px
  (8), `particleCounter` 7.7 px (7.7), 5.2 `amuToGram` 8.1 px (8). Exponents.
- Screenshots read (144): every reading section and mission at 1024 x 768 light, missions light and dark, the case file's
  three parts in both, the unit page at 768 and 1366 in both. No display defect found beyond the pickers. The jar puzzle's
  model column is narrow beside its tasks at 1024 x 768, as on the published page; usable. Slides open for 5.1 to 5.5.
- Answers shown by models (D5): `units/5/answers-shown.md`. 10 matches: 8 give-aways (five on 5.4's percent bar), 2
  coincidences.
- Hub: Unit 5 added.
- Decided in the teacher's place: 5.1's console error stays (it is the published activity's own, and fixing it would
  change its code).

## Generator changes found after C3 (in the review of Units 1 and 4)

- Activities lost the published look of the kit's checks (found reading the Unit 1 screenshots): to let models inside an
  activity take the new look, `convert.py` left out every kit-missions rule the reading kit shares, and that also took the
  rules of checks, check sets, timeline cards, mass tables and the model builder, which nothing else styles. Unit 1's
  activity questions (1.1 to 1.5) lost `.check .opts .btn{white-space:normal}`: long answer choices ran past their cards
  and were cut off. Now only the components kit.css and ui.css restyle give way (models, switches, readouts, messages,
  terms; `cssscope.drop(..., only)`); the rest keep their published rules inside the host. A scan of every activity of
  Units 1 and 3 to 8 finds these components in Unit 1's five activities only.
- 4.4's domain model drew its picture 179 px wide in a 774 px column, labels 8.9 px against 11.5 px on the published page
  (found by `labels.js`): `app.js` gave it the "picture beside its controls" layout from its first picture, which sits
  inside the model's own side-by-side wrapper, so the layout's picture column stayed empty. Only a picture that is the
  model's direct child now sets that layout; the domain model keeps its own (picture 500 px, labels 11.5 px). A scan of
  every page found no other model affected.

- 4.5's deformation and conductivity models drew their labels at 6.8 px against 10.1 and 7.3 px on the published page
  (found by `labels.js`), and 4.2's ion tiles sat in a 325 px column: each picks its picture's shape from its width, and
  each was drawn once at page load, its section hidden, where it measures no width, draws its narrow shape, and so got the
  picture column, which then kept it narrow (kit.css also sizes a picture from that shape). `app.js` now takes the shape a
  model gives its picture when it is made, then only a change of that picture's shape drawn on screen; a shape drawn
  while hidden is marked stale and the box keeps the last shape that counted (`kit.css`, `.ui2stale`) until the picture
  first comes into view and the model draws there (without this, a model below the fold showed a 963 px tall box with its
  hidden-state drawing stretched, until scrolled to). These models now
  draw at the column's width, as on the published page (labels 10.5, 7.3 and 8 px; published 10.1, 7.3 and 8). Every
  reading model of Units 1 and 3 to 11 (494 on screen) was scrolled into view before and after: 42 change, all in Unit 4
  and all of this kind (4.1's ion transfer, 4.2's ion tiles, 4.3's Lewis builder, 4.5's phase model, boiling-point plot,
  ice lattice, conductivity and deformation), each now 700 to 742 px wide instead of 308 to 325; no model of another unit
  changes.

Changes to pages already reviewed (Units 5 to 11, all rebuilt): the restored kit component rules in the styles of pages
with an activity (no activity outside Unit 1 draws those components, so nothing there looks different), and the `app.js`
lines for a picture beside its controls (they change no page outside Unit 4). After the last rebuild (Unit 8 again from
`4a72ae8`, still the tip of its branch): `check.js` at 1366 x 657 on all 59 pages of Units 1 and 3 to 11, 59 of 59.
Repository bytes: Unit 5 5,733,462; Unit 6 7,230,783; Unit 7 7,774,915; Unit 8 4,724,857; Unit 9 1,689,111; Unit 10
1,626,662; Unit 11 1,469,074.

## C4. Unit 3 in preview (phase 1 only: no cut-over)

- `mockups/unit3/`, built by `build.sh 3` from the published pages at HEAD: lesson pages 482,672 to 573,514 bytes (3.1
  573,514; 3.2 482,672; 3.3 502,253; 3.4 517,425), case file 272,004, unit page 259,580, image manifest 12,182. In the
  repository: 2,619,630 bytes.
- No irregular lesson: all four convert with the shared converter.
- Audit: 0 missing. 3.1 756 text blocks, 3.2 634, 3.3 584, 3.4 679, case file 160 (4 code files, `part.js`
  `eb4cbe52bebc`). The four activities' code word for word (`missions.js` 3.1 `f1f78404b9c8`, 3.2 `ee3a76dc57ca`, 3.3
  `858773e71609`, 3.4 `94e0043d54f1`).
- Comparison with the published pages: 0 differences on all 5 pages. 84 worked-example inputs, 166 check options, 100
  number-task inputs, 131 pick and 144 Decide options, the four activities over 40 steps each and the case file's two over
  40.
- `check.js`, 9 runs per page: 45 of 45. Activities worked to their end: 3.1's table navigator 10 of 10 (a wrong element
  first), 3.2's ranking 8 of 8 (tiles clicked by name), 3.3's mystery halogen 6 of 6, 3.4's family profiles 6 of 6, the
  case file's briefing and recommendation, kept after a reload. No overflow.
- Tap targets: the set pickers and 3.1's table navigator fixed (generator entries above). Left as they are: the periodic
  table explorer in the readings of 3.1 to 3.4 has 37 px elements at 768 px wide (40 px from 1024 px); its 18 columns
  fill the screen's width, and larger elements would need sideways scrolling.
- The battery ran on the build before the last generator change (the tall-picture rule, which changes no Unit 3
  model). On the final build: `check.js` at 1366 x 657 5 of 5 pages, frames all pass.
- Saved work: 8 of 8 per lesson, 5 of 5 on the case file. Frames 6 of 6.
- Canvas labels under 11 px, each the same size as on the published page: 3.2 `atomModel` and `trendPlot` 10.5 px, 3.3
  `ionCost` 10 px and `waterReact` 10.5 px, 3.4 `stateFinder` 10.5 px.
- Screenshots read (130, and the table navigator again after its fix): every reading section and mission at 1024 x 768
  light, missions light and dark, the case file's three parts in both, the unit page at 768 and 1366 in both. Found and
  fixed: the navigator's small table, the pickers. Slides are marked unavailable for every Unit 3 lesson, as on the live
  unit page (no deck).
- Answers shown by models (D5): `units/3/answers-shown.md`. 14 matches: 1 give-away (3.1's potassium mass, 39.098 u, on
  the periodic table the case asks the student to calculate from the isotopes), 13 coincidences (atomic numbers on the
  tables). The match rule was widened here (generator entries above).
- Hub: Unit 3 added.
- Decided in the teacher's place: the table navigator's brief goes above the table up to 1500 px wide.

## C5. Unit 1 in preview (phase 1 only: no cut-over)

- `mockups/unit1/`, built by `build.sh 1` from the published pages at HEAD: lesson pages 902,299 to 1,008,067 bytes (1.1
  981,749; 1.2 1,008,067; 1.3 972,145; 1.4 975,121; 1.5 974,606; 1.6 902,299), case file 934,472, unit page 303,184,
  image manifest 15,613. In the repository: 7,067,256 bytes.
- Irregular lessons (the plan's section 8): 1.5's key box with two paragraphs in one, 1.6's sentence starters
  (`units/1/blocks.py`); and, found by the comparison, the significant figures 1.4 to 1.6 require on 16 worked-example
  answers (generator entry after C3 above). The models' own `.bar` rows and the activity checks' lost styles were also
  Unit 1's (same entries).
- Audit: 0 missing. 1.1 515 text blocks, 1.2 498, 1.3 509, 1.4 467, 1.5 522, 1.6 591, case file 164 (10 code files,
  `common.js` `fd6064065cb4`). The five activities' code word for word (`missions.js` 1.1 `83e7d3552fc1`, 1.2
  `572c0b88671c`, 1.3 `a783eff77571`, 1.4 `2307089ce905`, 1.5 `8c93a7bc4cde`).
- Comparison with the published pages: 0 differences on all 7 pages. 78 worked-example inputs (the value with all its
  digits, one figure too many and the rounded answer on each field with required figures), 210 check options, 185
  number-task inputs, 197 pick and 189 Decide options, 7 drawings in case evidence, the five activities over 40 steps
  each and the case file's two over 80.
- `check.js`, 9 runs per page: 63 of 63. Activities worked to their end: 1.1's Safety Data Sheet hunt 6 of 6, 1.2's
  separation lab 4 of 4 (Magnet, Filter, Distill with its own buttons, then the questions), 1.3's orbiter file 4 of 4 (the
  conversion built factor by factor, a factor that does not cancel undone), 1.4's bench notebook 4 of 4, 1.5's graph lab
  4 of 4; each question's choices in turn until it is solved, a wrong choice giving a message; the case file's briefing
  and recommendation, kept after a reload. 9 worked answers with too many figures refused
  with the unit's message (1.4 4, 1.5 5). No overflow; no tap target under 40 px after the fixes above.
- The battery ran on the build before the last generator change (the tall-picture rule, which changes no Unit 1
  model). On the final build: `check.js` at 1366 x 657 7 of 7 pages, frames all pass.
- Saved work: 8 of 8 per lesson, 5 of 5 on the case file. Frames 8 of 8.
- Canvas labels: only 1.3's factor chain draws text on a canvas; none under 11 px. The separation lab's drawing (SVG) in
  1.2's activity has 9 px labels at 1024 x 768 (7.7 px on the published page).
- Screenshots read (166, and the activities again after the style fix): every reading section and mission at 1024 x 768
  light, missions light and dark, the case file's three parts in both, the unit page at 768 and 1366 in both. Found and
  fixed: the models' sticky rows (1.1 to 1.4), the activity choices cut off (1.1 to 1.5), the small scene spots and
  sheet sections (1.1). Slides are marked unavailable for every Unit 1 lesson, as on the live unit page (no deck).
- Display issue of the published page, not changed (the model's own drawing): in 1.3's orbiter activity the factor
  chain, drawn narrow, cuts the first letter of "Have: 25.0 lbf·s" with its outline; the published page also cuts its
  instruction line.
- Answers shown by models (D5): `units/1/answers-shown.md`. 8 matches: 3 give-aways (1.5's "Name the metal", whose
  answers are the reference densities the models show), 5 coincidences.
- Hub: Unit 1 added.
- Decided in the teacher's place: the safety scene's spots keep their 26 px circles inside 40 px buttons (enlarging the
  circles would cover more of the drawing).

## C6. Unit 4 in preview (phase 1 only: no cut-over)

- `mockups/unit4/`, built by `build.sh 4` from the published pages at HEAD: lesson pages 503,204 to 772,475 bytes (4.1
  503,204; 4.2 503,350; 4.3 557,732; 4.4 609,056; 4.5 772,475), case file 551,148, unit page 266,911, image manifest
  15,235. In the repository: 3,779,111 bytes.
- Irregular lessons (the plan's section 8): 4.1's worked example 5 with text after its answer field, 4.2's name-parts
  box (`units/4/blocks.py`); and the case file's "Freeze" button that reads "Pause" while the ice grows (generator entries
  above). The plan's other Unit 4 items (openers with another figure type, wide figures, two-field worked examples, tabs
  with their own choice sets) were covered by the shared converter of phase A.
- Audit: 0 missing. 4.1 613 text blocks, 4.2 653, 4.3 679, 4.4 641, 4.5 634, case file 168 (22 code files, `part.js`
  `92c11c9b064c`). The five activities' code word for word (`missions.js` 4.1 `c6d60a472572`, 4.2 `0ff3c1146575`, 4.3
  `3a4deb6b4fe5`, 4.4 `2d7d9e8fafef`, 4.5 `c0d681a6ae92`).
- Comparison with the published pages: 0 differences on all 6 pages. 82 worked-example inputs, 225 check options, 128
  number-task inputs, 266 pick and 198 Decide options, 34 drawings in case evidence, the five activities over 40 steps
  each and the case file's two over 40.
- `check.js`, 9 runs per page: 54 of 54 on the final build. Activities worked to their end:
  4.1's partner puzzles 6 of 6, 4.2's formula builder 6 of 6, 4.3's Lewis structures 6 of 6 (bonds and lone pairs placed
  with the builder's own buttons), 4.4's wedge drawings 5 of 5, 4.5's boiling-point ranking 5 of 5, the case file's
  briefing and recommendation, kept after a reload. No overflow.
- Tap targets: "Reset view" over a 3D model fixed. Left as they are: the Lewis builder in 4.3's reading places bonds and
  lone pairs by tapping spots around each atom, 12 to 35 px, sized by its drawing; larger spots would overlap their
  neighbours.
- Display fixes in `units/4/unit.css`: the 3D "Reset view" at 40 px; 4.4's wedge model's View switch in its own row (at
  44 px it covered the drawing's "the page" label). Generator fixes found here: 4.4's domain model and the tall-picture
  rule (entries above).
- Saved work: 8 of 8 per lesson, 5 of 5 on the case file. Frames 7 of 7.
- Canvas labels under 11 px (published page in brackets): 4.1 `bondExplorer` 10.5 px (10.5), `ionTransfer` 7.6 px (7.6), `metalSea` 10.4 px
  (6.6); 4.2 `ionTiles` 8 px (8); 4.5 `boilingPlot` 8.3 px (8.3), `conductivity` 7.3 px (7.3), `deformation` 10.5 px
  (10.1), `phaseModel` 9.6 px (9.6). None smaller than on the published page, after the fixes of 4.4 and 4.5 above (4.4's
  domain model was 8.9 px against 11.5, 4.5's deformation 6.8 against 10.1). Mostly charges and subscripts.
- Screenshots read (158, and the fixed models again): every reading section and mission at 1024 x 768 light, missions
  light and dark, the case file's three parts in both, the unit page at 768 and 1366 in both. Slides open for 4.1 to 4.5.
- Answers shown by models (D5): `units/4/answers-shown.md`. 11 matches: 5 give-aways (four electronegativity differences
  on 4.1's bond explorer, N₂'s valence count on 4.3's Lewis builder), 6 coincidences.
- Hub: Unit 4 added.
- Decided in the teacher's place: the wedge model's View switch moves under its drawing.

## D8. The real cost per irregular lesson, measured on Units 1 and 4 (stop before Unit 2)

The plan's irregular items in Units 1 and 4, each named by the audit at the first build:

| Lesson | Item | Fix | Time |
|---|---|---|---|
| 1.5 | key box with two paragraphs in one | `convert.py`, 4 lines | about 2 min |
| 1.6 | sentence starters (one-off block) | `units/1/blocks.py`, 16 lines | about 2 min |
| 4.1 | text after an answer field | `convert.py`, `app.js`, `kit.css`, about 6 lines | about 1 min |
| 4.2 | name-parts box (one-off block) | `units/4/blocks.py`, 16 lines | about 1.5 min |

What the plan did not foresee, found later, each followed by a rebuild of all ten units (about 30 min) and a regression
run (10 to 20 min):

- 1.4 to 1.6, required significant figures on 16 worked-example answers (the unit's own check): found by the comparison
  in the full battery, not by the audit; about 30 lines over five files.
- Unit 1 models with their own `.bar`, and activity checks without their styles: found only by reading screenshots.
- Unit 1's case file `data-m` buttons and Unit 4's Freeze and Pause button: found by `check.js`.
- Unit 4 models drawn narrow (4.4's wrapper, then the shape drawn while hidden): found by the label comparison; three
  rounds to get right, each checked by a scan of all 494 reading models.
- Display fixes in `units/1/unit.css` and `units/4/unit.css`: screenshots and the tap-target list.
- Activity drivers for check.js: Unit 1 37 lines (five activities and the case file), Unit 4 64 lines.

Machine time per unit: a build about 3 min (the kit check, 74 of 74, included), a full battery 35 to 40 min. Units 1 and 4
took seven full rebuilds between them; Units 5 to 8 took one or two each.

Reading for Unit 2: its blocks (one review spread in four lessons, 12 sub-headings, observation, postulate and law lists,
a quotation, a check pair, a pigment swatch: about 30 blocks of about 8 kinds) should cost minutes each, as on Units 1
and 4. The cost lies elsewhere. 2.1's older missions format (no tab order, a model-builder tab, a naming shorthand)
changes `dump.js` and `app.js`, the shared code of every unit, and the review layout of four lessons needs a design
choice. Units 1 and 4 showed that the expensive defects are those no gate names until the comparison or a person reads
the screenshots, and each costs a full rebuild and regression of every unit. Unit 2 is not started: it waits for the
teacher's decision (D8).

## Review of `compare.js` from the parent session: five actions

Answered by number. Every comparison below runs the final `compare.js` (sha256 a747817933197b41...) on the final build of
every unit; nothing outside `mockups/` changed since e9ad43f, and the kit check says 74 of 74 at every published-unit
build.

1. **Deterministic for scenes that play.** The cause of "Step 0 of 3" against "Step 1 of 3" on the Unit 6 case file's
   briefing: its 3D scene (U2.anim3d) moves 1.5 s per step and repaints its Play label and its step buttons only when the
   move ends, so the text alone stood still for most of a move and the old wait (text unchanged over three reads 80 ms
   apart) ended inside it; the next press then landed on a different button on each page. Every read of an activity now
   waits until its text and its buttons (each one's name and whether it is enabled) are unchanged over three reads 80 ms
   apart and nothing in it plays: no control showing Pause, no 3D scene between two steps (the scene's own `busy`). At
   most 30 s, then the read is taken as it is and counted. No text is dropped from the comparison; each press now also
   records which button it pressed and the buttons it chose from, so a press that lands differently is named. Two driver
   fixes found on the way: the published case file docks the briefing's button to the first evidence file into its
   header's pager, so the briefing's driver looks for it there when it is not in the activity; and in 6.3 the published
   page's docked mission header sits inside `#mbody` before the activity with a Finish of its own (the mission's, which
   moves on to the next tab), so a driver's button lookup skips the docked header, as every text read already did. The
   end of a driver now counts the activity's calls to the host's `next()` on each page (its `mount` api is wrapped) and
   compares them; an activity that is not mounted again after the reload is a difference.
2. **The proof.** Unit 6 case file: 10 runs, 10 clean (0 differences, 83 activity steps each, 234 to 238 s each). Pages
   whose published missions page or case file has a control that plays (a Pause label in its code; 23 of 45): 3 runs
   each, all 69 clean: 4.1 to 4.5 and the Unit 4 case file, 6.1 to 6.6, 7.1 to 7.6 and the Unit 7 case file, 8.1, 8.5 and
   the Unit 8 case file (6.4 to 6.6, 8.1 and 8.5 have the scene code but no activity). Reads that did not settle: 0 in
   all 105 runs. The runs went three at a time, so the wait also held under load. Machine time 8,333 s.
3. **WebGL.** `compare.js` now starts the browser with the flags of `check.js`. In this container WebGL also worked
   without them; the sentence seen ("The interactive 3D view is not available on this device") is in every 3D view's
   markup, hidden while WebGL works, and the compared text read it on both pages alike. It stays in the text. With
   WebGL, the 7 3D views in activities draw in 3D on both pages (flat drawing shown: 0 and 0). `UI2_FLAT=1` starts the
   browser with WebGL off; one such run per case file, all 7 clean. The counts change only for the case files with a 3D
   view in an activity (Units 1, 5, 6 and 7): the flat drawing is shown on 1 of 1 on both pages instead of 0. Every
   other count (options, numbers, activity steps) is the same as with WebGL.
4. **Zoom buttons.** They were 39 x 44 px: the 3D view's own rule (`.v3 .ctl .v3z`, 2.4em) comes later in the page than
   the lesson UI's, at the same weight. `kit.css` now gives every control button a width of at least 44 px and names the
   Zoom buttons once more; they measure 44 x 44 at 768 px (light), 1366 px (dark) and 2560 px (light) wide. The rounding: the target
   check measured height only and printed it rounded (39.6 printed as 40 while failing). `check.js` now measures width
   and height, each unrounded against 40 px, and prints width x height cut to a tenth of a pixel. Nothing it asserted
   before is dropped. The width check found five more buttons, now 44 px wide (display only, the models' code
   unchanged): 1.1's sorter cards (34.5 px; their numbers centred), 3.2's element picker (37.7), 3.4's prediction card
   (34.8), 4.2's add and remove tile buttons (33), 6.5's fewer and more buttons (27). Left as they are, as listed
   before: the periodic table explorer in the readings of 3.1 to 3.4 (37 px elements at 768 px wide, C4) and 4.3's
   Lewis builder spots (C6). `check.js` on every page of Units 1 and 3 to 11: 59 of 59 at 1366 x 657 and 59 of 59 at
   768 x 1024, no overflow.
5. **Drivers in `compare.js`.** After the first pass, an activity with a driver in `units/<N>/drive.js` is worked again
   from a fresh start on both pages (reloaded, nothing saved): each step's verdict and the activity's text at that step
   are compared, then its end. Task lists are worked as `check.js` works them. 40 activities on 45 pages, 242 driven
   steps compared:
   - Unit 1: 1.1 sds 8 steps, 1.2 lab 6, 1.3 lab 6, 1.4 lab 4, 1.5 graph 5, case file brief 1 (moves on) and rec 2.
   - Unit 3: 3.1 nav 11, 3.2 rank 9, 3.3 halogens 11, 3.4 family 18, case file brief 1 and rec 2.
   - Unit 4: 4.1 partner 16, 4.2 build 7, 4.3 draw 7, 4.4 draw 6, 4.5 rank 6, case file brief 1 and rec 2.
   - Unit 5: 5.1 jars 7, 5.3 calc 5, case file brief 1 and rec 2.
   - Unit 6: 6.1 bench 12, 6.2 balance 12, 6.3 sort 35, case file brief 1 and rec 2.
   - Unit 7: 7.1 sort 18; task lists 7.3 syr, 7.4 bath, 7.6 tube 4 steps each; case file brief 1 and rec 2.
   - Unit 8: case file brief 1 and rec 2 (Unit 8's lessons have no activity).
   Without a driver, three Unit 7 activities: 7.2 baro, 7.4 night, 7.5 launch. Each is compared by its answer boxes (4,
   4 and 5): a stray value, then each task's own answer from its data (the answers `check.js` enters for them). None is
   compared in its first state only.

Not asserted any more: `compare.js` fails no longer on a script error the unit lists in `known-errors.json` (the list
`check.js` reads; one entry, 5.1's jar puzzles, whose 3D view the unit's own code replaces while a frame is due). It
reports how many each page raised: in 5.1's run the published page 7 and the new page 6. Every other script error still
fails the run.

Totals, every page of Units 1 and 3 to 8 (run 1, WebGL): 45 pages, 0 differences. 1,069 worked-example inputs, 1,508
check options, 1,868 number-task inputs, 1,471 pick and 1,407 Decide options, 72 drawings in case evidence, 40 activities
over 1,493 steps (242 of them driven). By unit: Unit 1 0 differences (312 activity steps), Unit 3 0 (252), Unit 4 0 (285),
Unit 5 0 (136), Unit 6 0 (262), Unit 7 0 (203), Unit 8 0 (43).

Repo bytes per unit after this change: Unit 1 7,071,392; Unit 3 2,623,482; Unit 4 3,782,492; Unit 5 5,735,660; Unit 6
7,235,855; Unit 7 7,777,427; Unit 8 4,727,369; Unit 9 1,690,995; Unit 10 1,628,546; Unit 11 1,470,644. Unit 8 is built
from 4a72ae8, still the newest tip of its branch.

Unit 2 is still not started: it waits for the teacher's decision (D8).

## Review of a18a0f5 from the parent session: items A to E

Answered by letter. The teacher's decision on D8: Unit 2 waits until Unit 1 and the comparison tool are fixed; it is not
started.

**A. The source column stays in view beside its tasks.** The cause: the published page draws every mission view inside
its docked frame (`main#m.docked`; missions.js `render()` always ends with `dock()`), and 33 of the activities' own rules
hang on that class: the sticky source column (`.docked .case>.ev`), the rows of choices, the paddings, the 1 : 1.45 column
split. The new host had no such frame, so none of them applied. Now, a general rule of the activity host for every unit:

- `cssscope.py` scopes a selector that starts with the published frame (`.docked .case`) to the host itself
  (`.acthost.docked .case`), and the host carries the class. The frame in its other states (`.docked.flat`,
  `.docked.stuck`, `.mwrap.docked`: the published header and margins) still matches nothing.
- `app.js` (actHost): the host keeps in view the column it marks: by default the case card's source column (`.case>.ev`)
  beside its tasks (`.case>.tasks`); a unit's own settings may name others (Unit 7 keeps its model, in `.tasks`). A source
  taller than the window scrolls in its own frame, under the top bar. The published sticky offsets (its bar's height plus
  its docked header's, `--barh` and `--mhh`) take the new top bar.
- `act.css`: the card keeps its top edge and corners (there is no header strip in it here), and only the marked column
  sticks.

The new gate, `inview.js`, on every page of Units 1 and 3 to 11 at 1366 x 657 and 1024 x 768: with the last task fully on
screen, at least half of the source column's content, or the whole space under the top bar when the content is taller,
must be visible. The page is tried at seven scroll positions from the end of the tasks at the window's bottom edge to
the last task just under the bar, and at the two that bring the whole source into view where they fall between; the
best counts. Before: the pages at 044c5c5. Published: the same gate on the published missions page (its sticky header
counted as a bar; for Unit 7 it measures the published `.ev`, the text and tasks, which is the column that sticks there).
Pixels of the source visible, of its content:

| Activity | Screen | Before (new page) | After (new page) | Published |
|---|---|---|---|---|
| 1.1 sds | 1366x657 | 0 of 754 (need 377) FAIL | 577 of 741 (need 371) | 528 of 720 (need 360) |
| 1.2 lab | 1366x657 | 203 of 553 (need 277) FAIL | 549 of 549 (need 274) | 528 of 565 (need 282) |
| 1.3 lab | 1366x657 | 437 of 857 (need 428) | 577 of 910 (need 455) | 528 of 842 (need 421) |
| 1.4 lab | 1366x657 | 0 of 422 (need 211) FAIL | 421 of 421 (need 211) | 404 of 404 (need 202) |
| 1.5 graph | 1366x657 | 75 of 622 (need 311) FAIL | 551 of 551 (need 276) | 528 of 580 (need 290) |
| 3.2 rank | 1366x657 | 518 of 518 (need 259) | 518 of 518 (need 259) | 499 of 499 (need 250) |
| 3.3 halogens | 1366x657 | 346 of 346 (need 173) | 360 of 360 (need 180) | 328 of 328 (need 164) |
| 3.4 family | 1366x657 | 494 of 494 (need 247) | 469 of 469 (need 235) | 476 of 476 (need 238) |
| 4.1 partner | 1366x657 | 589 of 628 (need 314) | 577 of 602 (need 301) | 528 of 593 (need 296) |
| 4.2 build | 1366x657 | 601 of 627 (need 313) | 577 of 603 (need 302) | 528 of 584 (need 292) |
| 4.3 draw | 1366x657 | 586 of 586 (need 293) | 561 of 561 (need 280) | 516 of 516 (need 258) |
| 4.4 draw | 1366x657 | 601 of 652 (need 326) | 577 of 626 (need 313) | 528 of 578 (need 289) |
| 4.5 rank | 1366x657 | 390 of 431 (need 216) | 432 of 432 (need 216) | 440 of 440 (need 220) |
| 5.1 jars | 1366x657 | 190 of 320 (need 160) | 294 of 294 (need 147) | 301 of 301 (need 150) |
| 5.3 calc | 1366x657 | 320 of 320 (need 160) | 294 of 294 (need 147) | 302 of 302 (need 151) |
| 6.1 bench | 1366x657 | 308 of 308 (need 154) | 283 of 283 (need 141) | 290 of 290 (need 145) |
| 6.2 balance | 1366x657 | 255 of 255 (need 128) | 230 of 230 (need 115) | 237 of 237 (need 119) |
| 6.3 sort | 1366x657 | 305 of 305 (need 153) | 306 of 306 (need 153) | 314 of 314 (need 157) |
| 7.1 sort | 1366x657 | 566 of 566 (need 283) | 536 of 536 (need 268) | 237 of 237 (need 119) |
| 7.2 baro | 1366x657 | 577 of 649 (need 325) | 577 of 676 (need 338) | 524 of 818 (need 409) |
| 7.3 syr | 1366x657 | 577 of 832 (need 416) | 577 of 845 (need 423) | 528 of 870 (need 435) |
| 7.4 bath | 1366x657 | 577 of 787 (need 394) | 577 of 827 (need 414) | 528 of 844 (need 422) |
| 7.4 night | 1366x657 | 577 of 701 (need 351) | 577 of 741 (need 371) | 524 of 897 (need 448) |
| 7.5 launch | 1366x657 | 577 of 767 (need 384) | 577 of 732 (need 366) | 524 of 965 (need 483) |
| 7.6 tube | 1366x657 | 577 of 1165 (need 577) | 577 of 1210 (need 577) | 490 of 949 (need 475) |
| 1.1 sds | 1024x768 | 0 of 829 (need 415) FAIL | 688 of 919 (need 460) | 564 of 921 (need 460) |
| 1.2 lab | 1024x768 | 325 of 585 (need 292) | 553 of 553 (need 276) | 539 of 540 (need 270) |
| 1.3 lab | 1024x768 | 659 of 968 (need 484) | 688 of 962 (need 481) | 544 of 889 (need 444) |
| 1.4 lab | 1024x768 | 28 of 459 (need 230) FAIL | 459 of 459 (need 229) | 472 of 472 (need 236) |
| 1.5 graph | 1024x768 | 104 of 552 (need 276) FAIL | 576 of 576 (need 288) | 546 of 590 (need 295) |
| 3.2 rank | 1024x768 | 556 of 556 (need 278) | 554 of 554 (need 277) | 568 of 568 (need 284) |
| 3.3 halogens | 1024x768 | 385 of 385 (need 193) | 439 of 439 (need 219) | 452 of 452 (need 226) |
| 3.4 family | 1024x768 | 556 of 556 (need 278) | 580 of 580 (need 290) | 566 of 593 (need 297) |
| 4.1 partner | 1024x768 | 712 of 776 (need 388) | 688 of 730 (need 365) | 593 of 661 (need 331) |
| 4.2 build | 1024x768 | 615 of 615 (need 308) | 591 of 591 (need 296) | 546 of 602 (need 301) |
| 4.3 draw | 1024x768 | 700 of 700 (need 350) | 674 of 674 (need 337) | 546 of 667 (need 333) |
| 4.4 draw | 1024x768 | 673 of 673 (need 337) | 648 of 648 (need 324) | 546 of 599 (need 300) |
| 4.5 rank | 1024x768 | 470 of 470 (need 235) | 466 of 466 (need 233) | 479 of 480 (need 240) |
| 5.1 jars | 1024x768 | 207 of 346 (need 173) | 386 of 386 (need 193) | 399 of 399 (need 200) |
| 5.3 calc | 1024x768 | 320 of 320 (need 160) | 333 of 333 (need 167) | 347 of 347 (need 173) |
| 6.1 bench | 1024x768 | 308 of 308 (need 154) | 335 of 335 (need 168) | 342 of 342 (need 171) |
| 6.2 balance | 1024x768 | 255 of 255 (need 128) | 283 of 283 (need 141) | 290 of 290 (need 145) |
| 6.3 sort | 1024x768 | 332 of 332 (need 166) | 306 of 306 (need 153) | 314 of 314 (need 157) |
| 7.1 sort | 1024x768 | 688 of 707 (need 354) | 626 of 626 (need 313) | 308 of 308 (need 154) |
| 7.2 baro | 1024x768 | 671 of 671 (need 335) | 659 of 659 (need 329) | 544 of 968 (need 484) |
| 7.3 syr | 1024x768 | 688 of 1014 (need 507) | 688 of 782 (need 391) | 593 of 968 (need 484) |
| 7.4 bath | 1024x768 | 688 of 898 (need 449) | 688 of 763 (need 382) | 546 of 968 (need 484) |
| 7.4 night | 1024x768 | 688 of 713 (need 357) | 678 of 678 (need 339) | 546 of 1047 (need 522) |
| 7.5 launch | 1024x768 | 688 of 831 (need 416) | 688 of 814 (need 407) | 546 of 1142 (need 522) |
| 7.6 tube | 1024x768 | 688 of 1269 (need 635) | 688 of 1216 (need 608) | 544 of 1126 (need 520) |

50 activity screens measured: 7 failed before, 0 fail now. Not measured: the case files' briefings and recommendations
(flat views without a source column, as published) and 3.1's table navigator, whose brief sits above the table up to
1500 px wide (decided at C4, so the table's tiles are 40 px tall; side by side they were 21 x 23 px, 25 x 23 px published).
With the table's last row on screen, its clue and its message are both visible at 1024 x 768, 1180 x 820 and 1366 x 900;
at 1366 x 657 the clue is and the message is not (as before). A sticky brief was tried there: it keeps the message in
view but hides the clue under it, so it was not kept. Going back to the published side-by-side layout with smaller tiles
is the other way; that is the teacher's call.

**B. Unit 1's choices as published.** The same frame rules: on a screen 901 px wide or more each question's choices sit in
one row (each at least 9em, long ones wrap inside their button), below that in a grid of 11em columns. 1.1's task column
at 1366 x 657 is 845 px tall (1,617 before, 823 published).

**C. 3.1's empty band.** It was the navigator's own message box: 3.5 lines kept free under the brief while empty, so the
table does not move when a message appears. With the brief above the table it read as a band about 100 px tall. The box
now sits beside the brief (`units/3/unit.css`, 641 to 1500 px wide), the same size: the brief strip is 190 px tall
instead of 251, and the table still does not move when a message appears (its top at 486 px before and after a wrong
click, 1024 x 768).

**D. 1.4's "Mark the digits" legend.** Fixed (`units/1/unit.css`): it starts 16 px in, where the model's other parts start.
Not cheap beyond it: a scan of every reading model finds the same thing in 81 models on 33 pages of Units 1 and 3 to 8
(66 different models; none in Units 9 to 11): a part the kit's new model frame does not inset sits on the model's left
edge while the model's other parts are 16 px in. The kit's action row `.acts` 25 times, Unit 7's legend `.u7leg` 10,
1.x's card strip 5, 3.x's table legend 4, then single parts. The frame has no side padding and only the parts kit.css
restyles carry their own inset; some parts are inset by their unit's own rules, so one rule for all would double those.
A general fix is one rule per part kind in kit.css, checked by the scan and a screenshot of each model: about one
rebuild and a review of 66 models. Left for the teacher's decision.

**E. Unit 1's tiles.** The tiles of a row now share its rows (`index.css`, CSS subgrid): picture, badge, lesson line, title,
question, focus line, footer. Titles start at one height in each row: 197 px from the tile's top in the first row of the
Unit 1 page and 181 px in the others at 1366 px wide (before: 161, 197, 161 in the first row, 161, 181, 181 in the
second). A planned lesson's note (Unit 9) sits on the footer row, so `frames.js`'s rule that the footers of a row line
up passes on every unit page.

Found on the way: 5.3's calculator mission had keypad keys 31.3 px wide at 1024 x 768 (37.9 px once the published column
split came back); its keypad column is now at least 250 px, keys 40.1 px (`units/5/unit.css`). The sweeps had not run
at 1024 x 768 before; they do now. 1.1's Safety Data Sheet buttons break words at 1024 px ("Identificati / on"), as on
the published page; left as published.

Checks on the final build: kit check 74 of 74 at every published-unit build; audit passed and frames pass on all ten
units; `check.js` 59 of 59 at 1366 x 657, 1024 x 768 and 768 x 1024, no overflow, narrow targets only those listed before
(4.3's Lewis spots; 3.x's periodic table at 768 px); `compare.js` on every page of Units 1 and 3 to 8 once: 45 pages,
0 differences, the same counts as at 044c5c5 (Unit 5's after its keypad rule). Screenshots read, light and dark: 1.1, 1.5,
3.1, 3.2, 4.1, 5.1, 5.3, 6.1 and 7.3's activities, 1.4's model, Unit 1's unit page. Nothing outside `mockups/` changed.

Repo bytes per unit: Unit 1 7,082,159; Unit 3 2,635,771; Unit 4 3,790,761; Unit 5 5,745,758; Unit 6 7,243,389; Unit 7
7,786,976; Unit 8 4,732,855; Unit 9 1,694,548; Unit 10 1,632,099; Unit 11 1,473,572. Unit 8 is built from 4a72ae8, still
the newest tip of its branch.

## Review of 044c5c5 from the parent session: items F to H

Answered by letter.

**F. Step buttons.** A stepper's row showed three triangles: step back, step forward and Play, the last two the same
sign. `adapter.js` now gives a step button the step sign of media players, a triangle against a bar (previous step, next
step), and keeps the plain triangle for Play alone. A step button is a model's plain triangle (U+25C0 or U+25B6) with a
name of its own ("Previous step", "Next step", "Step back", "Step forward"); its name and tooltip stay the model's, and
its textContent still reads and writes the model's triangle, so the models' code, `compare.js` and the published text
are unchanged. The models make these buttons with `U2.btn` before they name them, so the sign is drawn once the model's
code has run (a microtask, before the next paint) and again by the pass after mounting; a model that makes its scene
again when another reaction is chosen (6.2, 6.3, 6.6) names its new buttons in that same run, so they get the sign too. Every stepper in every unit: the kit's 2D steppers (Unit 4's models and missions) and the
3D scenes (Units 6 and 8, the case files' briefings). `kit.css` sizes them as the other icon buttons, 44 px square
(inside an activity too). `check.js` now fails a named step button that shows a plain triangle (looked at again after
its own script has returned, as a student's click lets the page finish), or a step sign without its name and the model's
triangle as its text, or smaller than 40 px; it counts them in its summary. Its first run found the rebuilt scenes of 6.2,
6.3 and 6.6 still plain; fixed as above. Screenshots read:
4.4's domain counter (light and dark), the Unit 6 case file's briefing (dark), 8.1's dissolving salt. Not changed: in
4.5's conductivity model at 1024 px the controls wrap between Previous step and Next step, as they did before.

**G. The hub.** `hub.py` takes the hub's styles from `kit.css` and the unit pages, so after a change to either the
committed hub was stale. `build.sh` now writes the hub again from every built unit as its last step (when it writes to
the default folder); the README says so. After the full rebuild, running `hub.py` again changes nothing.

**H. `shots.js` and models below the fold.** A model drawn while its section was hidden redraws at its real size only
once it is on screen (the rule of C4, `.ui2stale`); a full-page picture does not scroll, so it showed such a model below
the fold as its narrow drawing stretched. `shots.js` now brings every shown model of a part on screen in turn and gives it
time to draw before the picture (a model inside a closed Honors box is not shown and is left alone), and writes the
models it had to redraw to `OUTDIR/stale.txt`, with any that stay stale (none do).

Pictures affected: the rule came in with C4 (f642b03), so the review pictures of Units 3, 1 and 4 (C4 to C6, every section
and mission at 1024 x 768) were taken with it; those of Units 5 to 8 and 9 to 11 before it. Run again with the fixed tool
on the pages as committed then (reading unchanged since), at 1024 x 768: 24 section pictures showed a model's stale
drawing, all in Unit 4, ten models: 4.1 `ionTransfer` (r2, r3), `metalSea` (r6), `bondExplorer` (r8); 4.2 `ionTiles` (r2,
r3, r5, r6, r8, r10); 4.3 `lewisBuilder` (r3, r5, r7, r9); 4.4 `domainModel` (r1, r3, r5, r8); 4.5 `phaseModel` (r1, r5),
`boilingPlot` (r2, r3), `iceLattice` (r6), `conductivity` (r7). None in Units 1 and 3, none in a mission or a case file.
At 1366 x 657 the set differs (4.5's hammer model, `deformation`, in r9 is one). Those ten models were pictured again,
each brought on screen first, and read: each draws sharp, at its own shape, labels clear. The review's statements about
them rested on stale pictures before; they rest on these now. The parent's 4.5 picture at 1366 x 657, taken again with
the fixed tool: the hammer model is sharp, "Copper, Cu" and its subtitle clear of the sodium chloride half.

Checks on the final build: kit check 74 of 74 at every published-unit build; audit passed and frames pass on all ten
units; the hub reproduces; `check.js` 59 of 59 at 1366 x 657, 1024 x 768 and 768 x 1024, no overflow, step buttons
checked on Units 4, 6 and 8 (none elsewhere), narrow targets only those listed before; `compare.js`: every page of Units 1
and 3 to 8 once on the build with the step signs (45 pages, 0 differences, the same counts as at 044c5c5), and the 20 pages
of Units 4, 6 and 8 again on the final build (0 differences); `inview.js` unchanged from items A to E (7 failing before, 0
now). Nothing outside `mockups/` changed.

Repo bytes per unit: Unit 1 7,097,186; Unit 3 2,646,608; Unit 4 3,803,693; Unit 5 5,758,690; Unit 6 7,258,416; Unit 7
7,802,003; Unit 8 4,747,882; Unit 9 1,705,385; Unit 10 1,642,936; Unit 11 1,482,314. Unit 8 is built from 4a72ae8, still
the newest tip of its branch.

## Follow-up to F (the parent's review of 9298d24)

`check.js` also fails a control row (the nearest `.grp`, `.ctl`, `.a3ctl` or `.seg` around a button) that shows the same
sign on two buttons with different names. A button's sign is its icon (Reset and Start over share one), or its one symbol
when its text has no letter or digit; a plain right-pointing triangle counts as Play's sign. On 4.4 as committed at
044c5c5 it fails five times ("Next step" and "Play" show the same sign); on the final pages no row fails it: 59 of 59
at 1366 x 657, 1024 x 768 and 768 x 1024. G and H were done in 4511f1a. The open choice of item A (3.1's navigator at
1366 x 657) is on the teacher's list at the top of this log, with D8 and item D. Only `check.js`, the README and this log
change here; the pages are those of 4511f1a.

## Answer leaks closed (branch `claude/ui2-polish-leaks`, item 1)

Branch `claude/ui2-polish-leaks`, started from `claude/tender-archimedes-rzerch` at `05a1df0`. The teacher's decision: every
mission question stays as it is (no mission replaced or renumbered), the reading's models must stop revealing answers,
and it must not happen again unnoticed. It replaces D5 (decisions D5 and D13 to D17 above). Unit 2 was out of scope; its list was added in the review round (below).

**How.** Display only, in the lesson page; no question, given, answer, tolerance, reading text or model code changes.
`guard.js` holds the match rule (moved out of `leaks.js`, which now loads it) and, in a page of a unit with
`units/<N>/guards.json`, the guards. A guard names a model of the reading, its readouts (by label, or a selector), the
task it gives away and that task's answer and tolerance. While the task is not solved in the student's saved progress
(a case's step, or an activity's solved list in the kit's store), a readout of that model showing a number that matches
the answer by the rule of `leaks.js` (the same quantity's answer would be accepted, and the two are one number to the
coarser precision) shows "Solve the mission first" in its place; a number the model draws into its canvas becomes "?".
A student who dials the mission's givens into a free model meets the same mask. Once the task is solved the readout and
the drawing show normally; the model works the same in every state. `convert.py` writes `guard.js` and the lesson's own
entries only into a lesson that has any, and stops the build when a guard's model or a held sentence is not on the page.
A page change is additive only: 17 lesson pages gain 2,244 lines, none is removed; every other page, the case files and
the hub rebuild byte for byte.

**The lists.** `leaks.js` now also reads the text a model draws into a canvas (it was blind to it) and brings each model
on screen before driving it. Units 9, 10 and 11 got their first lists; Units 1 and 3 to 8 were scanned again the same way.
Every match was classified by reading it, and each give-away was checked against the reading's own text with the models
left out, by the same match rule (`answers-shown.json`, written as `answers-shown.md` by `leaklist.py`, with a Closed
section and a Residual section in plain words).

| Unit | Matches | Give-away | Read off | Coincidence | Tasks given away | of them guarded | of them residual | Guards | Held sentences |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 27 | 15 | 0 | 12 | 3 | 0 | 3 | 0 | 0 |
| 2 | 61 | 21 | 0 | 40 | 12 | 1 | 11 | 1 | 0 |
| 3 | 46 | 3 | 0 | 43 | 1 | 0 | 1 | 0 | 0 |
| 4 | 41 | 13 | 0 | 28 | 5 | 2 | 3 | 2 | 0 |
| 5 | 26 | 17 | 0 | 9 | 8 | 6 | 2 | 6 | 0 |
| 6 | 21 | 0 | 5 | 16 | 0 | 0 | 0 | 0 | 0 |
| 7 | 46 | 32 | 0 | 14 | 16 | 7 | 9 | 7 | 0 |
| 8 | 32 | 0 | 1 | 31 | 0 | 0 | 0 | 0 | 0 |
| 9 | 30 | 17 | 0 | 13 | 8 | 5 | 3 | 5 | 0 |
| 10 | 27 | 16 | 0 | 11 | 9 | 4 | 5 | 4 | 0 |
| 11 | 33 | 15 | 0 | 18 | 7 | 3 | 4 | 3 | 13 |
| All | 390 | 149 | 6 | 235 | 69 | 28 | 41 | 28 | 13 |

Classes re-read and changed, each with its reason in the list: 7.4 activity task 2 (the tire at midnight), 7.5 activity
task 3 and 7.6 activity tasks 1 and 2 were "read off" by the scanner's first sort and are give-aways: the activity's own
model hides the value until the task is worked out, and the reading's copy shows it. 11.1 s-3 and 11.2 c-1 were first
sorted as coincidences (two-figure matches) and are give-aways. Two closures made first were undone by D13: 7.3 activity
task 2 (worked example 1 gives 1,953 kPa·mL) and 7.5 activity tasks 1 and 2 (worked example 4 gives 1,767 L and 74.7 mol;
the calculator's launch preset stays as published, so no preset is used anywhere now). Residual also lists, in plain
words, where a guarded value is one step from a number that stays on screen (for example 5.4's other element's percent,
9.4's [H₃O⁺] beside the masked pH, 10.5's heat per gram), 7.4's activity record table (D14), and 11.2's decay series,
whose spoken label (aria-label) still names Z = 91 for a screen reader.

**Unit 11's messages.** Re-counted on the built pages: 13 of the 48 cases have a wrong-answer message or hint that states
the key of a later step (the same count as before). Each is closed by holding that one sentence back (D16); none needed
a text change. The held sentence must appear word for word in the case or the kit's code, or the build stops.
`check.js` and `compare.js` read the message without the held sentence; `check.js` counts them (11.1 4, 11.2 5, 11.3 2,
11.4 3 sentence places at 1366 x 657, covering all 13).

**The gate.** `build.sh` runs `leaks.js --gate` after the frame check for every unit with `answers-shown.json`. It scans
each lesson twice with fresh storage, guards off and as a student first sees it, and fails when a match is not classified,
when a match closed by a guard is still on screen (canvas text included), when a closed entry has no guard in
`guards.json`, when a guard's answer or tolerance is not its task's, or when a listed match is no longer found (unless
found by hand, a state the sweep does not reach, or found "sometimes", a model in motion: 7.1's real-gas box and 7.5's
Avogadro box). Negative test on Unit 11, built into a scratch folder: guard `11.3-h3` removed from `guards.json`, the
build exits 1 with two failures ("the guard on halfCurve does not hold, 15.81 is shown by canvas text" and "listed as
closed by a guard on halfCurve, and guards.json has none"); restored, it exits 0 and its pages are identical to the
committed ones.

**Checks.** Every unit rebuilt (Units 1 and 3 to 11; Unit 7 three more times while its list was corrected): audit 0 MISSING on
every page; frames pass on every page of every unit; the answer-leak gate passes on all ten units (328 matches
classified, 45 closed matches checked on screen, 27 guards checked); after the rebuild only the 17 guarded or held lesson
pages differ from `05a1df0`, by additions only. `check.js` on all 59 pages (52 lessons, 7 case files) at 1366 x 657 and
1024 x 768: 118 of 118 pass. `inview.js` on the same pages and sizes: 118 of 118 pass. `compare.js` on the 17 touched
lessons and the case files of Units 4, 5 and 7 (Units 9 to 11 have no case-file page): 20 pages, 0 differences.
`guards-test.js` (new), fresh storage, light and dark at 1366 x 657 and 1024 x 768: 27 guards in 4 settings, 108 runs,
0 failures, each guarded model driven to its leaking state (canvas text read too), masked, then its task solved in the
missions as a student does and the readout and drawing shown again; 216 pictures. The masked state of each of the 27
guards was looked at by eye in one picture, and four more in the dark at 1024 x 768. Pictures: `review/polish/leaks-unit4.png`
to `leaks-unit11.png` (each guard masked, then solved, 1366 x 657) and `review/polish/leaks-dark-1024.png`.

Not verified: real tablets, Safari, Firefox. The hold's release after the revealed step: in the flow the later step
cannot be solved before the earlier one is passed, so a held sentence is never seen released; it is tested only as held.
A screen reader on 11.2's decay series (it still says Z).

## Polish round, item 2: 3.1's navigator, clue and message in one strip (O1)

With the table's last row on screen, the navigator's message was off screen at 1366 x 657 (under the top bar, in the
brief above the table) and at 768 x 1024 (below the window, under the table); the clue was on screen. Now the clue and
the message are one strip right above the table, clue on the left, message on the right, at every screen size
(`units/3/unit.css`). The activity writes its message into a box in its brief (901 px wide or more) or under the table
(narrower): `units/3/unit.js` (new) moves that box, once the activity is drawn, to just after the clue inside the
navigator, and the strip's grid puts the message in the same place either way. The activity's code and text are
unchanged; the message box keeps its own height, so the table does not move when a message appears. A long clue wraps
beside its count ("2 of 10"), not under it. The stacked layout and the 40 px tiles stay; the band beside the brief (item C)
is gone with the box. `inview.js` now also tries a table hunt on every new page: a wrong element clicked, the table's
last row at the window's bottom edge; the clue and the message must be fully on screen under the top bar and cover no
table cell. On the pages before this change it fails at 1366 x 657 and 768 x 1024 and passes at 1024 x 768.

Measured with the table's last row at the bottom edge, after a wrong click: clue and message on screen, 0 cells covered,
9 of 9 table rows on screen, at 768 x 1024, 1024 x 768, 1180 x 820, 1366 x 657, 1920 x 950 and 2560 x 1300 (before:
message off screen at 1366 x 657 and 768 x 1024).

**Checks.** Every unit rebuilt: audit 0 MISSING, frames pass, leak gate 0 failures on all ten; after the rebuild only
Unit 3's pages differ (3.1 to 3.4, the case file and the unit page carry `unit.css`, and every Unit 3 lesson and the case
file carry `unit.js`; on pages without the navigator it does nothing). `check.js` and `inview.js` on all 59 pages at
1366 x 657 and 1024 x 768: 118 of 118 pass. `compare.js` on Unit 3: 3.2, 3.3, 3.4 and the case file 0 differences; 3.1
14 differences, each the navigator's message read at its new place in the text, the same words (checked: the new text is
the old text with that one sentence moved, in all 14). Pictures: `review/polish/nav-before-1366x657.png`,
`nav-after-1366x657.png`, `nav-before-1024x768.png`, `nav-after-1024x768.png`, `nav-after-768x1024-solved.png` and
`nav-after-1366x657-dark-solved.png`.

Not verified: real tablets, Safari, Firefox; a phone width (under 641 px the strip is one column, not measured).

## Polish round, item 3: model parts on the model's card edge (O2), and 4.5's conductivity buttons

The new model frame (`kit.css`, `[data-sim].sim{padding:0 0 16px}`) has no side padding and insets the parts it restyles
(.ctl, .ros, .say, .simnote, a label) by 16 px. A part it does not restyle, or one a model's own rule sets back to 0, sat
on the card's edge; a table 100% wide sat on both edges. Now every such part is inset by 16 px on both sides, one rule per
part kind, and only inside a reading model's card (`.model`).

**The scan.** `check.js` now measures every reading model as its section first shows it (`edges`): a part is any text,
control, canvas, drawing or picture, or a box with a fill or a border; a part that sits outside the card's content box by
more than 2 px fails, with the model, the part and the side. A stage that spans the card from edge to edge and holds a
drawing at least half its width is not a part out of place (a picture panel set full width on purpose); a part clipped by
a scrolling or clipping box is measured as clipped. The summary line gives the number of models measured. On the 1.4
page built before this change the new `check.js` exits 1 with 6 edge failures (negative test).

**Counts.** Before, at 1366 x 657: 89 of 202 reading models in Units 1 and 3 to 8 had a part outside (235 parts), 73
different models on 33 pages; the same 89 at 1024 x 768. Units 9 to 11: 0 of 41. By unit (outside of measured): Unit 1
18 of 31, Unit 3 15 of 29, Unit 4 2 of 36, Unit 5 9 of 20, Unit 6 22 of 30, Unit 7 17 of 28, Unit 8 6 of 28. The first
count in the table above (81, 66 different) counted fewer kinds of part. After: 0 of 243 (all ten units) on all 52
lessons, at both sizes.

**The rules.** In `kit.css`, the kinds found in more than one unit (7 rules): the kit's action row, a model's source note,
the 3D scenes' side panel beside the view (its table; below 600 px, the scene's own breakpoint, it goes under the view
and is inset on both sides), play row and caption, and the 3D molecule viewers' color key (a div with no class). In each
unit's `unit.css`, the kinds of that unit only: Unit 1 14 rules, Unit 3 16, Unit 4 4, Unit 5 5, Unit 6 10, Unit 7 15,
Unit 8 3 (`units/8/unit.css` is new). Most set the side margins to 16 px; the tables 100% wide (3.3's halogen grid, 6.5's
limiting reagent tables, 7.5's molar volume table, 8.4's fair-test plan, 8.5's rules table) also get
`width:calc(100% - 32px)`, and 1.1's GHS chart, a grid with no frame of its own, gets 16 px of side padding instead. Two
rules carry more weight: 7.1's post sorter footer names the model's class too, because the model's own rule on it is
stronger than a plain one, and 7.6's air model's color key uses `!important`, because the model writes its margin on the
element itself.

**One inset, not two (found in the review).** The first set of rules inset whole boxes. Where such a box held a part the
frame already insets, that part moved in twice: 33 parts in 20 models on 13 pages sat 32 px from the card's edge, next
to parts at 16 px (the readouts in 1.1's safety scene, 1.1 to 1.4's card sorters, 1.3's factor chain, 1.4's glassware
bench bar, 4.4's domain panel, 5.3's calculator and 7.1's post sorter footer; the 3D view in the reaction scenes of 6.1
to 6.4 and 6.6 and in 6.3's beaker scene, and 6.1 and 6.2's balance bench view; the zoom row in 7.1 and 7.6's particle
boxes). The pictures did not show it at a glance; a second scan did: every part with no frame between it and the card,
on the page before and after, flagged when it sat at about 16 px before and moved 12 px or more further in. Now a box
inset this way drops the own side inset of the readouts or the zoom row it holds (one rule each in Units 1, 4 and 5, two
in Unit 7), and a row that holds a view with its own
inset has only its other side inset (the 3D scenes' side panel in `kit.css`, the balance bench's table in Unit 6). The
second scan now finds no part inset twice, at 1366 x 657 and 1024 x 768, except 3.1 to 3.4's table grid: the grid moved
as a whole, which is what brought its period numbers (9 px outside before) inside the card, and its tiles keep their
place in it. The same review found 7.1 and 7.6's particle box views and charts ending 48 px from the card's right edge,
above readouts that end at 16 px (32 px before this change): the unit sets their margin to 0 and the kit sizes them
32 px narrower than their column, for a margin on each side. One rule in `units/7/unit.css` lets them fill their column,
as in the published lesson; both sides now meet the readouts' edges (the panels are 27 to 29 px taller).

**What else moves.** Before each build, the rules were added to the built pages and every model measured again, with every
part's place compared. First set: 89 to 0 at both sizes, and no part moved other than the ones aimed at, except the
oxidation tool's empty action row (0 px tall, nothing on screen). Second set (one inset, not two): 0 outside before and
after at both sizes; the parts that moved are the readouts, zoom rows and views named above, and the 3D views and the
balance bench view are back at their width before this change (9 to 11 px taller than with the first set). No other rule
of the same or more weight sets these margins or paddings (checked rule by rule). In Units 9 to 11 the only rule that
matches is the source note's, already at 16 px from `kit.css`: 0 parts moved. In the case files no rule matches. With
the content 32 px narrower, a few rows wrap one item earlier: 7.1's post sorter buttons (4 and 1 become 3 and 2) and
7.5's path (the RT/P factor moves to the second row).

**4.5's conductivity buttons.** The wrap was not at 1024 px. Measured: at 1366 x 657 and 1180 x 820 the three step buttons split, Previous step at
the end of the sample row and the other two below it; at 1024 x 768, 768 x 1024 and 1920 x 950 they sat together. One rule
in `units/4/unit.css` gives the sample choices their own row, so the three step buttons sit together on the next one.
After: together at 1366 x 657, 1180 x 820 and 1024 x 768.

**Found in the review: 7.5's path cards.** The worked example's path card in `ui.css` (`.pc`, a flex column) has the same
class name as 7.5's path cards, so the "2" of "H2" in "moles of H2" and "liters of H2" stood on a line of its own over
the number, before and after the inset. One rule in `units/7/unit.css` makes the model's cards plain blocks again, as in
the published lesson. No other reading model uses that class (checked in all 52 lesson pages).

**Checks.** Every unit rebuilt for each set of rules (Unit 7 twice more, for its path cards and its panels): audit 0
MISSING, frames pass, leak gate 0 failures on all ten (Unit 7's count of matches as a student first sees the page varied
between runs, 32 to 35, from its moving particle models, D17). After the rebuild 70 built files differ from the commit
before: every lesson (52), case file (7) and unit page (10) and the hub, because `kit.css` is in every page and
`unit.css` in every page of its unit. Where no change is meant the page looks the same: in Units 9 to 11 the only rule
that matches is the source note's, which sets the margins `kit.css` already gives it (0 parts moved, measured), and no
rule matches in a case file, a unit page or the hub (no reading model there). `check.js` (with the edge scan) and
`inview.js` on all 59 pages at 1366 x 657 and 1024 x 768: 118 of 118 pass (Unit 7 again on its final pages: 14 of 14);
the edge scan measured 243 reading models at each size, 0 with a part outside. `compare.js` on every lesson and case
file of Units 1 and 3 to 8: 44 of 45 pages 0 differences; 3.1 14, each the navigator's message of item 2 read at its
new place (checked again: 14 of 14 are that one sentence moved).

**Review.** One picture per model and page changed by the first set (89, of 73 different models) at 1366 x 657, before
and after, all looked at; the 20 models the second set changed again, looked at again from the rebuilt pages. Pictures
in `review/polish/` (before | after): `edges-1-4-sorter-1366x1000.png`, `edges-3-3-halogrid-1366x1000.png`,
`edges-6-1-reaction-1366x1000.png`, `edges-6-4-stoichmap-1366x1000.png`, `edges-7-1-kmtbox-1366x1000.png`,
`edges-7-6-air-1366x1000.png`, `edges-8-5-rulestable-1366x1000.png` (1366 px wide, a taller window so the whole card is
in one picture), `cond-4-5-steps-1366x657.png` and `path-7-5-1366x657.png`.

Not verified: a model after a control is pressed (only the first view of each section is measured, by the edge scan and
the second scan alike), widths under 768 px (the 3D side panel's and the balance bench table's rules below 600 and 640 px
are not measured), the dark theme (margins only; not looked at), real tablets, Safari, Firefox.

## Polish round: the merge with the session branch, and the parent's review of items 1 to 3

**The merge.** `claude/tender-archimedes-rzerch` at `1c28b8b` (item 1 and the Unit 2 thread's four commits) is merged
into this branch (`eb56bc9`). Only this log conflicted (both sides added rows and sections); both are kept. Every unit was
rebuilt from the merged sources, Units 1 to 11 and the hub: against the merged index the only built change was item 3's
`kit.css` block in Unit 2's seven pages. On Unit 2 the only item 3 rule that matches is the source note's, which sets the
margins `kit.css` already gives it: 0 parts moved on its five lessons and 0 parts inset twice, measured at 1366 x 657.
Gates on the merge: audit 0 MISSING, frames pass, leak gate 0 failures (Unit 2 not yet gated), `check.js` and `inview.js`
on all 65 pages at 1366 x 657 and 1024 x 768: 130 of 130 pass; `compare.js` on Unit 2's five lessons and its case file:
0 differences.

**Unit 2's answer leaks.** Item 1's method on Unit 2: `units/2/answers-shown.json` and `guards.json`, and the list
rewritten from them as `answers-shown.md`, with its Closed and Residual sections. The scan now reads canvas text and
powers of ten, which the old prose list did not: 61 matches (16 before), 21 give-aways on 12 tasks, 40 coincidences, none
read off. Each give-away was checked against the reading's text with the models left out, by the match rule. The text
states 10 of the 12 values: 2.2's technetium-99m with its 56 neutrons; 2.3's 35.45, 0.801, 10.81 and 63.55 u, in its text
and quick checks; all five of 2.4's, in its table "Light across the spectrum". 2.1 m1-3's 1,836 is in the case's own
evidence (D18). One guard: 2.2's atom builder opens on helium-4 and showed "Mass in nucleus 99.97%", the answer of case
b-m1-3, which the reading's text gives only as "more than 99.9%"; it now shows "Solve the mission first" until the case
is solved. Two first sorts are corrected: 2.2 b-m3-2 and 2.3 m23-4 task 1, sorted as coincidences, are give-aways (both
residual). The gate is active for Unit 2: 61 matches with the guards off, 60 as a student first sees the page, 0
failures. Negative test: with the guard removed the build exits 1 with two failures ("the guard on atomBuilder does not
hold, 99.97 is shown by "Mass in nucleus"" and "listed as closed by a guard on atomBuilder, and guards.json has none");
restored, it passes and its pages are identical. `guards-test.js` on 2.2: the guard in 4 settings (light and dark,
1366 x 657 and 1024 x 768), 0 failures, masked and solved looked at by eye. The 2.2 page gains 132 lines, none removed.
`leaklist.py` now writes "1 guard", not "1 guards" (no other unit's list changes).

**Unit 7's list: one entry added.** In this round's rebuild Unit 7's gate found 7.3's piston box showing a volume of "92"
(percent of full) while its piston still moved after Play, against case t-2's 91.91 kPa. It is a coincidence of a model
in motion, listed as found "sometimes" (D17), as 7.1's and 7.5's are. The rebuilt list differs from the last one by that
entry only; the next build passed (0 failures).

**`compare.js` on 3.1 back to 0.** Item 2 moved 3.1's navigator feedback box (`#nside`) from the brief to beside the
clue, so the same sentences came at another place in the activity's text: 14 differences by design, which would hide
the next real one. Unit 3's driver data now declares the moved part (`window.UI2MOVED` in `units/3/drive.js`, with its
reason); `compare.js` reads the activity without it on both pages and the part's own text on its own, and its summary
line names it. Nothing changes for an activity without a declaration. 3.1: 0 differences, exit 0, its activity compared
over 51 steps (13 before: the button pass stopped at the first difference). Negative test: in a scratch copy of the new
page one word of copper's feedback sentence changed ("excellent" to "fine"): exit 1, 3 differences, each at that
sentence.

**The path card's rules, and 4.1's picker.** `ui.css`'s worked-example path card (`.pc`, its arrow `.pc+.pc::before`, its
text rules) applied to anything with the class `pc`, and the kit's element tiles are `button.pc`. Every tile of the tables
of 3.1 to 3.4 and 4.1 (reading and activities) had the arrow at its left, over the tile before it, and took the card's
line height (16.9 px) and no-wrap for its symbol; 7.5's path cards (`div.pc`) took the card's weight and line height for
their number (item 3 patched the "2" of H2). The nine rules are now scoped to `.pathrow>.pc`. No built page makes a
`.pathrow` (the lesson UI's path card is in the first mockup only), so nothing of the lesson UI's own changes; the 7.5
patch is gone. Measured on all 65 pages, every `.pc` element in the reading (with each "Choose from the table" opened) and
in each mission tab, computed styles before and after: 6 pages change and nothing else. On 3.1 to 3.4 and 4.1 every tile
loses the arrow and its symbol takes the kit's own 13 px line height; on 7.5 the path cards' numbers take the kit's own
bold and line height (cards 5.4 px taller). Tiles and cards now look as in the published lessons. 4.1's picker is a panel
laid over the whole model (D19): `check.js` lets it span the card, and its heading, table and note, 3 px outside the
inset before, keep 16 px (`units/4/unit.css`); its tiles are 0.6 px narrower.

**Two more checks in `check.js`.** (a) Each reading model is measured again after each press of its buttons, one at a
time, at most 10 (`pressEdges`; a press can open a panel or redraw the controls, so the buttons are read again after each
press, and a failure names the press). (b) No element inside a model or an activity may show a `::before` or `::after`
that a `ui.css` component rule gives it (`collide`): `ui.css` is read from its file, and each of its rules that gives a
pseudo-element a content is matched against the elements of each model (first view and after each press) and of each
mission and activity. Negative tests on 4.1 as built before this round, against that page's own `ui.css` (`UICSS=`): exit
1, with the picker's five parts 3 px outside "after "Choose from the table"" and `button.pc.nov` taking the
`.pc + .pc::before` of `ui.css`. The new page passes both.

**Checks.** Every unit rebuilt once for these changes (Units 1 to 11 and the hub; Unit 7 once more after its list entry):
audit 0 MISSING, frames pass, leak gate 0 failures on all eleven (Unit 2: 61 matches with the guards off, 60 as a student
first sees them). After the rebuild every page differs from `eb56bc9` by the nine scoped rules (`ui.css` is in every
page); Unit 4's and Unit 7's pages also by their `unit.css`, and 2.2 by its guard; nothing else. `check.js` (with the
press scan and the component check) and `inview.js` on all 65 pages at 1366 x 657 and 1024 x 768: 130 of 130 pass; at
each size 266 reading models measured as first shown and again after 1,785 presses, and 2,250 component checks of
models, missions and activities, 0 failures. `check.js` in the dark theme on 2.2, 3.2, 4.1 and 7.5 at 1366 x 657: 4 of 4
pass. `compare.js` on every lesson and case file of all eleven units (65 pages): 65 with 0 differences, every read
settled.

**Pictures** in `review/polish/` (before | after): `picker-4-1-1366x1000.png` (4.1's picker open), `tiles-3-2-1366x1000.png`
(3.2's table) and `path-7-5-pc-1366x1000.png` (7.5's path cards), 1366 px wide in a taller window so the whole card is in
one picture.

**Open.** The parent's two small follow-ups to item 1 (name the mission in "Solve the mission first"; a hint in place of
a bare "Not yet." on 11.2 r-1), and items 4 and 5.

Not verified: real tablets, Safari, Firefox; widths under 768 px; the press scan covers reading models (at most 10 presses
each), not models inside activities after their own presses; the dark theme by eye (`check.js` passes in the dark on the
four pages whose look changed).

## Polish round: class names the lesson UI shares with the lessons (the parent's review of 309fb38)

The parent found the `.pc` collision wider than 4.1 (3.1 to 3.4's periodic tables, 4.1's metal sea and bond explorer)
and asked for the whole class: list the lesson UI's class names (`ui.css`, `act.css`), check each against the class
names the lessons' own code and stylesheets use in every unit, report every overlap, scope or rename on our side, and
add a gate that no lesson-made element inside a model or an activity host matches a `ui.css` component selector.

**How the list was made.** (1) A text scan of the published (kit-built) pages of all eleven units (readings, missions,
case files): class attributes, class names set from script, and selectors in their stylesheets and scripts. 75 of our
229 class names appear there, 41 of them two or three letters long. (2) A scan in the page, on our 57 lesson pages as
built at 309fb38: every `ui.css` selector matched against the elements inside each model and activity host, as first
shown, after up to 10 presses of each reading model's buttons, and in each mission opened with up to 15 presses. The same
for `act.css` inside the activity hosts of all 65 pages, and for `ui.css` on the 8 case files. The page scan found four
class names the text scan missed, set from script (`.act`, `.ask`, `.fin`, `.path`), so the list below has 79 names.

**What matched.** Inside models, 32 `ui.css` selectors matched lesson elements. 20 of them are the kit's model
components the lesson UI restyles on purpose (the model itself, its controls row and groups, switches, buttons,
messages, notes, terms, icons, monospace text). 12 were collisions: `.box`, `.read .box`, `.path`, `.eq`, `.task`, `.ask`,
`.ans`, `.ans .btn`, `.fin`, `.act`, `.back`, and three rules of our own containers that reached the paragraphs of the
models inside them (`.honors p`, `.casecard p`, `.read article>div>p`). Inside activity hosts, 20 `act.css` rules matched,
all on purpose (the activity's buttons, inputs, choices, docked case frame, and our own `ui2` classes). On the case files
no `ui.css` rule matched inside a model or an activity.

**Fix (`cssscope.mfence`, `convert.py` `MODEL_KEEP`).** Rather than renaming a dozen rules one by one, the lesson UI's
class rules are fenced out of every model, the way they already were out of activities: a rule gets
`:where(:not([data-sim], [data-sim] *))` on its subject unless the subject is a kept kit component; a subject with no
class or id (`.honors p`) counts as the nearest compound on its left that names one; a kept subject's other compounds
get the guard (`.ans .btn`). `:where` adds no specificity, so nothing outside a model can change. Rules on bare elements
(`p`, `button`) are the page's base styles and still apply. Each page's stylesheet grows by about 14 KB. One part lost
the inset the collided rule had given it: 1.3's task line sat on the card edge, so Unit 1's `unit.css` keeps it 16 px in.

**Gate (`check.js`, `match`).** No element inside a model or an activity host may match a `ui.css` rule as the page
applies it, but those whose subject is a kept kit component (read from `convert.py`), and then none of the rule's other
classes may be matched inside the model. The page's rules are found by their selector with the fences taken off and by
their declarations (617 `ui.css` selectors that name a class or an id). `:hover`, `:focus` and `:active` are dropped. It
runs wherever `collide` runs: each reading model as first shown and after each press, each mission and each activity.
Negative tests on the pages as built at 309fb38: 6.4 exit 1, 5 failures (`.eq` twice, `.box`, `.read .box`, `.path`);
5.1 exit 1 (`div.ans` takes `.ans`, its button `.ans .btn`); 1.3 exit 1 (`p.eq`, `p.task`).

**What changed on the pages.** Computed styles of every element (36 properties, `::before` and `::after` content), in
the reading and in each mission, compared between 309fb38 and this build on all 65 pages: 53 pages identical; 12 differ,
all inside the models named above, plus the heights of the sections and cards holding them (1.3, 1.4, 5.1, 5.2, 5.3,
6.1 to 6.6, 8.1, and 4.3's choice after a press, which this comparison does not press). Compared by eye with the
published page: 1.3's factor chain, 1.4's ruler, 5.1's coin count, 5.2's molar mass builder and crystal, 5.3's calculator
trainer, and in Unit 6 the reaction, both sorters, the beakers, the stoichiometry map, the limiting reactant bars and the
yield lab: each now looks as published, in the lesson UI's fonts and controls. Not looked at: 8.1's water molecule (its
"back" axis label lost a 4 px bottom margin) and 4.3's chosen name after a press. 3.3's periodic table
after the `.pc` fix matches the published table: the same tiles, colours and legend, no arrows.

The overlap list. "Kept" is `MODEL_KEEP`; "fenced" is this round's fix; "no rule matched" means no `ui.css` or `act.css`
rule matched a lesson element of that class inside a model or an activity on our pages, in the states scanned (most of
these names are on the published page's own header, tabs and pager, which our pages do not carry over).

| Class | Ours in | Lesson pages using it (units) | Pages | On our pages |
|---|---|---|---|---|
| `.act` | ui.css | 4 | 1 | collided, found only in the page (the model sets the class from script): 4.3 nameLab's active choice took `.act` (a dashed callout); fenced |
| `.ag` | ui.css | all | 57 | no rule matched a lesson element with this class on our pages |
| `.ans` | ui.css | 5 | 1 | collided: 5.1 coinCount's answer row took `.ans`, its Check button `.ans .btn` (54 px); fenced |
| `.ask` | ui.css | 1 | 1 | collided, found only in the page (the model sets the class from script): 1.4 ruler's answer row took `.ask` (a callout on a warm ground); fenced |
| `.bad` | ui.css | all | 91 | no rule matched a lesson element with this class on our pages |
| `.bar` | ui.css, act.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.bd` | ui.css | 4 | 1 | no rule matched a lesson element with this class on our pages |
| `.box` | ui.css | 6 | 2 | collided: 6.4 stoichMap's map boxes took `.box` and `.read .box` (padding, 20 px margins); fenced |
| `.btn` | ui.css, act.css | all | 122 | matched on purpose: the kit's model buttons (kept); act.css's `.acthost .btn` restyles the activities' buttons on purpose |
| `.bx` | ui.css | 4 | 3 | no rule matched a lesson element with this class on our pages |
| `.cap` | ui.css | 8 | 1 | no rule matched a lesson element with this class on our pages |
| `.ctl` | ui.css | all | 122 | matched in models on purpose: a kit model component the lesson UI restyles (kept) |
| `.cur` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.do` | ui.css | all | 58 | no rule matched a lesson element with this class on our pages |
| `.dot` | ui.css | 2 | 1 | no rule matched a lesson element with this class on our pages |
| `.dq` | ui.css | all | 57 | no rule matched a lesson element with this class on our pages |
| `.dt` | ui.css | all | 117 | no rule matched a lesson element with this class on our pages |
| `.eq` | ui.css | 4, 6, 7, 8 | 32 | collided: the equations of 1.3 factorChain, 6.1 to 6.6 rxnAnim, typeSorter, classSorter, beakerAnim, stoichMap, lrBars, yieldLab took `.eq` (a 20 px monospace box on a grey ground); fenced |
| `.ev` | act.css | all | 65 | act.css matches it inside activities on purpose (the activity's own frame and buttons) |
| `.f` | ui.css | 1, 4, 6, 7 | 39 | no rule matched a lesson element with this class on our pages |
| `.fb` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.fin` | ui.css | 5 | 1 | collided, found only in the page (the model sets the class from script): 5.2 mmBuilder's formula row took `.fin` (26 px padding, centered); fenced |
| `.fr` | ui.css | 1, 4, 6 | 5 | no rule matched a lesson element with this class on our pages |
| `.grp` | ui.css | all | 122 | matched in models on purpose: a kit model component the lesson UI restyles (kept) |
| `.k` | ui.css | all | 64 | no rule matched a lesson element with this class on our pages |
| `.lab` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.n` | ui.css | all | 73 | no rule matched a lesson element with this class on our pages |
| `.nm` | ui.css | 2 | 2 | no rule matched a lesson element with this class on our pages |
| `.no` | ui.css | all | 122 | matched only as the state of the kit's message, `.say.no` (kept) |
| `.ok` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.on` | ui.css | all | 70 | no rule matched a lesson element with this class on our pages |
| `.pc` | ui.css | all | 66 | collided: the element tiles of 3.1 to 3.4 and 4.1 took the path card's rules and arrow; those rules were scoped to `.pathrow` (309fb38) |
| `.ref` | ui.css | 3 | 2 | no rule matched a lesson element with this class on our pages |
| `.res` | ui.css | 3 | 2 | no rule matched a lesson element with this class on our pages |
| `.ro` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.row` | ui.css | all | 65 | no rule matched a lesson element with this class on our pages |
| `.say` | ui.css | all | 122 | matched in models on purpose: a kit model component the lesson UI restyles (kept) |
| `.seg` | ui.css | all | 122 | matched in models on purpose: a kit model component the lesson UI restyles (kept) |
| `.sim` | ui.css | all | 122 | matched in models on purpose: a kit model component the lesson UI restyles (kept) |
| `.st` | ui.css | 1 | 2 | no rule matched a lesson element with this class on our pages |
| `.u` | ui.css | all | 73 | no rule matched a lesson element with this class on our pages |
| `.v` | ui.css | 1 | 2 | no rule matched a lesson element with this class on our pages |
| `.wb` | ui.css | 1, 2, 3, 4, 5, 6, 7, 8 | 8 | no rule matched a lesson element with this class on our pages |
| `.xs` | ui.css | 1, 2, 3, 4, 5, 6, 7, 8 | 8 | no rule matched a lesson element with this class on our pages |
| `.back` | ui.css, act.css | 1, 5, 6, 7, 8 | 55 | collided: the 3D models' "back" axis label (5.2 crystalView, 6.1 to 6.3 rxnAnim and beakerAnim, 8.1 waterMol) took `.back` (4 px margin); fenced. act.css's `.casepage .bar .back` matched nothing in an activity |
| `.brand` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.brief` | ui.css | 1, 2, 3, 4, 5, 6, 7, 8 | 8 | no rule matched a lesson element with this class on our pages |
| `.card` | ui.css | all | 65 | no rule matched a lesson element with this class on our pages |
| `.case` | act.css | all | 65 | act.css matches it inside activities on purpose (the activity's own frame and buttons) |
| `.diag` | ui.css | 2 | 1 | no rule matched a lesson element with this class on our pages |
| `.docked` | act.css | all | 65 | act.css matches it inside activities on purpose (the activity's own frame and buttons) |
| `.done` | ui.css | all | 59 | no rule matched a lesson element with this class on our pages |
| `.facts` | ui.css | 1, 2, 3, 4, 5, 6, 7, 8 | 8 | no rule matched a lesson element with this class on our pages |
| `.honors` | ui.css | all | 57 | our section; its rule `.honors p` reached the paragraphs of the models inside it (4.4 domainModel, 4.5 boilingPlot, 9.3 dilutionLadder); fenced. Their computed styles did not change: the models' own rules won |
| `.label` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.logo` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.meta` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.mhead` | ui.css | all | 65 | no rule matched a lesson element with this class on our pages |
| `.mono` | ui.css | all | 122 | matched in models on purpose: a kit model component the lesson UI restyles (kept) |
| `.objs` | ui.css | all | 57 | no rule matched a lesson element with this class on our pages |
| `.pager` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.path` | ui.css | 6 | 1 | collided, found only in the page (the model sets the class from script): 6.4 stoichMap's path took `.path` (flex row); fenced |
| `.primary` | act.css | all | 122 | act.css matches it inside activities on purpose (the activity's own frame and buttons) |
| `.prog` | ui.css | all | 57 | no rule matched a lesson element with this class on our pages |
| `.rdots` | act.css | 3, 4, 5 | 9 | act.css matches it inside activities on purpose (the activity's own frame and buttons) |
| `.review` | ui.css | all | 57 | no rule matched a lesson element with this class on our pages |
| `.rule` | ui.css | 1, 5, 6, 7, 8 | 5 | no rule matched a lesson element with this class on our pages |
| `.simnote` | ui.css | all | 122 | matched in models on purpose: a kit model component the lesson UI restyles (kept) |
| `.star` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.starters` | ui.css | all | 65 | no rule matched a lesson element with this class on our pages |
| `.steps` | act.css | all | 57 | no rule matched a lesson element with this class on our pages |
| `.sumup` | ui.css | all | 57 | no rule matched a lesson element with this class on our pages |
| `.tabs` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.task` | ui.css | all | 108 | collided: 1.3 factorChain's and 5.3 calcTrainer's task lines took `.task` (18 and 20 px padding); fenced, and 1.3's line kept inside the card by Unit 1's `unit.css` |
| `.tasks` | ui.css | all | 65 | no rule matched a lesson element with this class on our pages |
| `.term` | ui.css | all | 122 | matched on purpose (kept). 6.1 and 6.2's balance bench draws its equation cards as `div.term`, which the kit's own `.term` rule matches the same way on the published page; same look (D25) |
| `.tools` | ui.css | all | 122 | no rule matched a lesson element with this class on our pages |
| `.verdict` | ui.css | all | 57 | no rule matched a lesson element with this class on our pages |
| `.vocab` | ui.css | all | 57 | no rule matched a lesson element with this class on our pages |

**Pictures** in `review/polish/`: `table-3-3-1366x1000.png` (3.3's table coloured by electronegativity: published, before
the `.pc` fix, after), `picker-4-1-1366x1000.png` (4.1's picker, before and after, from the last round),
`fence-1-3-1-4-5-2-1366.png` and `fence-6-1-6-4-6-5-1366.png` (published, before and after for 1.3's factor chain, 1.4's
ruler, 5.2's molar mass builder, 6.1's reaction, 6.4's stoichiometry map and 6.5's limiting reactant bars).

**Checks.** Every unit rebuilt once for these changes (Units 1 to 11 and the hub), and Unit 1 once more for its
`unit.css`: audit 0 MISSING, frames 70 of 70 (file, srcdoc and sandbox), leak gate 0 failures on all eleven. `check.js`
and `inview.js` on all 65 pages at 1366 x 657 and 1024 x 768: 130 of 130 pass; at each size 266 reading models measured
as first shown and again after 1,785 presses, and 2,250 checks of models, missions and activities against the lesson
UI's own rules, 0 failures. That run found 616 `ui.css` selectors on each page, one short: the fence writes `.plate svg *`
as `*:where(...)`, which the browser prints without the `*`, so `match` did not recognize it. `check.js` now restores the
`*` before it compares, finds all 617, and was run again on all 130: 130 of 130 pass. `check.js` in the dark theme on 1.3,
5.2, 6.4 and 6.5 at 1366 x 657: 4 of 4 pass. `compare.js` on all 65 pages: 65 with 0 differences, every read settled.

**Open.** Items 4 and 5 (for a fresh thread), and the parent's two small follow-ups to item 1.

Not verified: real tablets, Safari, Firefox; widths under 768 px. The page scans and the gate cover the states they
reach (first view, up to 10 presses of each reading model, each mission opened, each activity as `check.js` works it), not
every state of every model. 8.1's water molecule and 4.3's chosen name were not looked at by eye, nor the dark theme.

## Generator changes found in Unit 2 (shared code)

Unit 2 started on the teacher's word, relayed by the parent session (D8). Branch `claude/ui2-migrate-unit-2`, from
`claude/tender-archimedes-rzerch` at `05a1df0`; kit still pinned to `2c2b37c`. Each change below is in the shared
generator or its check tools; each was shown to leave the other ten units' pages as they were, except where a page is
named.

2.1's older missions format (2.2 to 2.5 use the format of every other unit):

- Check ids without a unit prefix (`r2`, `r5b` in 2.1; `u31-r2` elsewhere). The page turns a check's choices by the
  check's number, read as `+id.split('-r')[1]`: NaN for 2.1, so every 2.1 check showed its right answer as A. `app.js`,
  `check.js` and `compare.js` now read the number after the last `-r` (`parseInt`). The 646 check ids of the other units
  read the same number as before. Pages changed: all 59 pages of Units 1 and 3 to 11, in the one `app.js` line inlined
  in each (nothing else on them changes).
- A model-builder tab (`build`, its five `targets`, no `mount`): `convert.py` and `audit.py` treat it as an activity
  (its data is in its code, compared word for word); its total is its number of models, and the audit asserts that
  total. Unit 2's own `unit.js` mounts it (units/2).
- A case names its model in short (`model`, `modelWhy`), read by the kit's controller as the pick `{ans, why}`:
  `convert.py` and `audit.py` read it the same way.
- The set of models to choose from: 2.1 has `window.MODELS` and no `window.PICKS`; the kit's controller makes the set
  from the models, with their icons. `dump.js` records that set (`MPICKS`) the same way, from the published page.
  `audit.py` now asserts, on every unit, that a "name the idea" task without its own options offers the tab's set, else
  the lesson's (an assertion added; it passes on every page).

Readings (`convert.py`):

- Figures drawn by the lesson's `setup.js` (`data-model`, `data-atom`, `data-fig`) keep their data attributes on the
  drawing area. A unit whose `unit.json` sets `"setup": true` (Unit 2 only) loads its lessons' `setup.js` word for word
  after the lesson's code; `audit.py` compares it as code.
- 2.4's answer fields written as a power of ten (`× 10<sup><input></sup>`) take the place of their `<sup>`.
- A review of one spread (2.1 to 2.4) or two (2.5 and every other unit): one Review section either way. A sum-up box
  without its note line (Unit 2) has no empty line.
- 2.3's opener is a periodic-table tile its setup code draws, not a drawing: the figure goes in as written, and the
  image manifest names the slot by its caption.
- The unit line, written by the kit as HTML (`Atomic Structure &amp; Theory`), is unescaped before the new page escapes
  it. The case file's title, written by the kit into a quoted script string (`The Sun\'s element`), is unescaped as the
  published page shows it. No other unit has an entity or an escape in either.

Check tools, and what each no longer asserts:

- `check.js`, missions: a task with no hint of its own is expected to give the page's default line ("Not yet. Check which
  quantities to compare, then try again."). Before, such a task always failed on an empty expected line (an assertion
  added). The case loop now lets the page's pending microtasks run (`await Promise.resolve()`, no timer) before it checks
  the nuclide symbols' labels, since Unit 2 labels the symbols a case draws with an observer. It no longer asserts that
  the labels exist in the same script turn as the drawing; it still asserts them before the browser paints.
- `compare.js`, activities: 2.1's builder is counted as mounted when it is drawn (`#mbody > .build`), since the
  published controller draws it without a `mount`. It no longer asserts that `mount()` was called for that tab; it
  asserts that the builder is on the page. No other unit has a builder.

The vocabulary list (found reading 2.5's review; a fidelity defect in six units):

- The published reading is a book: a long vocabulary list is split over its pages, and each part after the first is a
  copy of the list without its id. `dump.js` read the first part only (at 1366 x 900), so eleven pages showed a short
  list: 1.1 12 of 21 words, 1.2 2 of 22, 1.3 2 of 9, 1.4 6 of 8, 2.5 2 of 21, 3.1 4 of 23, 3.2 2 of 12, 4.1 9 of 24, 5.1
  14 of 17, 8.3 5 of 7, 11.1 14 of 15. It now reads every part, in order. `audit.py` asserts that the list holds every
  glossary term the published reading uses (each term button's word, sorted, without repeats, as the published code
  makes it); it passes on all 57 lesson pages of Units 1 to 11. Pages changed: those ten of Units 1, 3, 4, 5, 8 and 11,
  each in one line (the page's `window.LIVE` data, its `vocab` list); each list gains words and loses none. Every other
  page of Units 1 and 3 to 11 (49) is byte-identical. On Units 1, 3, 4, 5, 8 and 11, after the change: check.js at 1366
  x 657 on all 35 pages, 35 of 35; compare.js 0 differences on all 35; inview.js at 1366 x 657 and 1024 x 768, 35 of 35;
  frames and audit pass in every build (kit 74 of 74).

## C7. Unit 2 in preview (phase 1 only: no cut-over)

Started on the teacher's word, relayed by the parent session (D8).

- `mockups/unit2/`, built by `build.sh 2` from the published pages at HEAD: lesson pages 307,670 to 426,737 bytes (2.1
  356,274; 2.2 319,622; 2.3 307,670; 2.4 411,437; 2.5 426,737), case file 303,193, unit page 254,884, image manifest
  12,676. In the repository: 2,392,493 bytes.
- Irregular lessons (the plan's section 8): 2.1's older missions format and model builder, the readings' figures drawn
  by `setup.js`, 2.4's power-of-ten fields, the one-spread reviews and 2.3's opener tile (generator entries above). Unit
  2's own blocks in `units/2/blocks.py`: sub-headings inside a section (each spread that continues a section starts with
  one), 2.1's laws and postulates, the postulates of 2.3, the observation lists of 2.1 to 2.4 (each statement with its
  simpler version), Rutherford's words, 2.3's notebook task, 2.5's pigment samples, 2.4's calculator prompt, and the
  label lines that head the blocks after them. `units/2/unit.js`: the lesson's setup runs once, as the kit's reader runs
  it; 2.1's builder is mounted as an activity (its numbered models above it, as other missions' cases stand); the
  builder's progress is kept with the mission's; the nuclide symbols a case draws get the screen-reader labels of Unit
  11.
- Audit: 0 missing. 2.1 570 text blocks, 2.2 581, 2.3 503, 2.4 646, 2.5 646, case file 165 (8 code files, `sims.js`
  `99f772b03996`). Each lesson's `setup.js` and its activity's code word for word (`missions.js` 2.1 `b8908464d088`, 2.2
  `2580a9d4d8fb`, 2.3 `a2d0e6675086`, 2.4 `926526507e24`, 2.5 `9b29f9ec5acf`). Vocabulary: 27, 19, 12, 26 and 21 terms,
  each the published reading's full list.
- Comparison with the published pages: 0 differences on all 6 pages, and on the case file 5 more times. 62
  worked-example inputs, 206 check options, 126 number-task inputs, 339 pick and 213 Decide options, 12 drawings in case
  evidence, the five activities over 44 to 55 steps each and the case file's two over 43. Every activity is driven by
  `units/2/drive.js` to its end (none is compared by its answer boxes only): 2.1's model builder (five models, a wrong
  model and a wrong piece of evidence first), 2.2's atom builder (six atoms and ions built with its own buttons), 2.3's
  mix lab, 2.4's mystery lamps, 2.5's Lewis lab, the case file's briefing and recommendation. Two notes on the drivers:
  2.4's "Next lamp" button sits in the published page's docked header, so the driver finds it on the page as well as in
  the activity; 2.1's last model leaves its "Go to Models at work" button unpressed, since on the published page it
  opens the next tab itself and the comparison would leave the activity.
- `check.js`, 9 runs per page (6 sizes light; 768, 1366 and 2560 dark): 54 of 54. Activities worked to their end: 2.1's
  model builder 5 of 5, 2.2's atom builder 6 of 6, 2.3's mix lab 4 of 4, 2.4's mystery lamps 5 of 5, 2.5's Lewis lab 8
  of 8, the case file's briefing and recommendation; every mission case solved (2.1 7 and 7, 2.2 6 and 6, 2.3 6 and 6,
  2.4 6 and 7, 2.5 7 and 7, case file 6), kept after a reload. No overflow. Tap targets under 40 px: none, except 2.5's
  Lewis dots (below).
- Tap targets: fixed in `units/2/unit.css` (below). Left as they are: the Lewis builder's dots in 2.5 (23 x 23 px in the
  reading, 21 x 21 in the Lewis lab), sized by its drawing, as 4.3's Lewis builder spots.
- Display fixes in `units/2/unit.css` (no text or code changed):
  - the rules of three 2.1 models (mass table, model builder, timeline) that the published page takes from the kit's
    reading stylesheet, which no new page loads, copied unchanged inside the reading;
  - 2.1's model pictures 170 px tall (published 140 px in a narrower column; without the rule each filled the column,
    714 px square); the models as choices, icon beside name, at one size;
  - Unit 2's own model parts inset 16 px from the card's edge, as kit.css insets the kit's parts (they touched the
    edge); 2.5's Lewis builder grid inset as its element row, its side rows not inset twice, in the reading and the
    Lewis lab;
  - 2.2's atom builder and 2.3's mix lab, beside their parts from 901 px: the parts flush with the message and note, as
    published (the standard inset left them 16 px to the right);
  - 2.4's three spectra: each label above its strip, as published (the figure card does not carry `.fig.strips`);
  - tap targets of 40 px: the builder's choices (44 px, as the lesson UI's buttons), the mass table's Analyze buttons,
    the timeline's arrows and evidence choice, 2.2's isotope chips (37.7 px), 2.4's "Try" sources (26.6 px), 2.5's
    family predictor elements (29 px tall; only their height changes, their shape rule set aside);
  - pressed chips and main buttons styled as in the kit's control rows; the isotope jar's counts at the lesson's size;
    the builder's "Your model" caption as a caption.
- Saved work: 8 of 8 per lesson, 5 of 5 on the case file. Frames 6 of 6 (in the build).
- Canvas labels: 15 models draw text on a canvas; none under 11 px on the new page, each the same size as on the
  published page except 2.2's atom builder (14.4 px, published 7.7 px).
- `inview.js` at 1366 x 657 and 1024 x 768: 2.4's mystery lamps and 2.5's Lewis lab keep their source in view (2.4 178
  of 178 px at both sizes, 2.5 323 of 323 and 412 of 412); the other activities have no source column beside a task
  column.
- Screenshots read: 146 in all. On the final build every picture of the review set (every reading section and mission at
  1024 x 768 light, missions dark, the case file's three parts in both, the unit page at 768 and 1366 in both: 90
  pictures) was read there (45), or is pixel for pixel the same as one read on the build before (45). Found and fixed:
  2.2's atom builder and 2.3's mix lab parts, 2.4's flame test inset twice, 2.5's Lewis builder, 2.4's spectra, the case
  file's title ("The Sun\'s element"), the short vocabulary lists, and 2.5's family predictor elements, which the first
  40 px rule here had also widened over their neighbours (the lesson draws each at 1 : 0.72). The review layout as
  built: `units/2/review-2-1.jpg` (2.1, 1024 x 768).
- Display issues of the published page, not changed (the models' own drawing): the mass spectrometer's, the light
  calculator's, the stadium figure's and the mix lab's mass line labels overlap where their drawings put them; 2.5's
  small figure (`.fig.sm`, 112 px on the published page) is drawn at the column's width, keeping its shape.
- Shared designs seen here and in other units, not changed: figure captions flush with the card's edge (as in Units 1, 3
  and 4); the pager's "Section N of M" on two lines next to a long title (2.3, and 3.3, 4.3, 5.5, 8.6, 9.4, 9.5, 10.1,
  10.2); a worked example with two steps shows both at once.
- Answers shown by models (D5): `units/2/answers-shown.md`. 16 matches: 8 give-aways (2.1 one, 2.2 one, 2.3 four, 2.4
  two), 8 coincidences, none read off.
- Hub: Unit 2 added. Slides are marked unavailable for every Unit 2 lesson, as on the live unit page (no deck).
- Decided in the teacher's place:
  - the review: one Review section, its blocks in published order (one spread in 2.1 to 2.4, two in 2.5), in the review
    section design of the other units;
  - a spread that continues a section becomes its own section in the rail, headed by its sub-heading;
  - 2.1's builder: its numbered models above the activity, as the case buttons of other missions; its progress reads "N
    of 5 done";
  - 2.3's opener: the lesson's periodic-table tile in the opener's place, its caption naming the image slot;
  - the glossary part files load as code (word for word);
  - 2.4's power-of-ten answers as two parts of one field row;
  - nuclide symbols labelled with Unit 11's wording;
  - Unit 2's own model parts inset 16 px (item D's kind, for Unit 2 only); 2.1's model pictures 170 px tall;
  - the unit line keeps "&" ("Atomic Structure & Theory");
  - 2.5's family predictor elements 40 px tall; the atom builder's and mix lab's parts flush, as published; the Lewis
    builder's dots left as they are.
- Rounds: four full rebuilds of every other unit (of five allowed), each followed by a regression run. After the last
  shared change (the vocabulary list): check.js at 1366 x 657 on all 59 pages of Units 1 and 3 to 11, 59 of 59;
  compare.js (0 differences) and inview.js on the 35 pages of the six units whose pages changed.

## Controls round, item A: vertical gaps (branch `claude/ui2-controls`)

Branch `claude/ui2-controls`, started from `claude/ui2-polish-leaks` at `309fb38`. The teacher's note: too much vertical
gap, seen in 3.1's "Ten elements to find" (46 px between the brief and the task card).

**The measure.** Every pair of consecutive visible blocks inside an activity host (and the models in it), a reading
model's card, a mission case card and its tasks, and each case file part: the space between what is seen of the two (a
box with a fill, a border or a shadow, a control or a drawing; else its text and its children's), the block above being
the sibling that ends nearest above and overlaps across (in the page's order or not: a grid can place a later part
above). Rows (flex rows), tables (grids of three or more
columns) and inline items sharing a line are not stacks. Each reading model as its section first shows it, each mission
tab as it first opens, each case; 65 pages at 1366 x 657, 1024 x 768 and 768 x 1024.

**Before: 1,148 gaps over 24 px, 68 kinds** (383, 386 and 379 at the three sizes; three more were the scan's own false
readings, fixed in the scan). By cause, with what was done:

| Cause | Gaps | Kinds | Fix |
|---|---|---|---|
| A case card's last block, then "How to work these cases" (a 44 px row with its line centred, plus the block's margin) | 858 | 19 | the block before it keeps no bottom margin; the line sits about 16 px under it (`ui.css`) |
| A rule of the lesson UI's own components matching a model's class of the same name (`.read .sim`, `.box`, `.tasks` margins of 20 px on a model's own nested parts; `.task`, `.fin`, `.ans`, `.path`, `.term`, `.back`, `.ask`, `.honors p`, `.casecard p`) | 150 | 17 | those rules scoped out of models with `:where(:not(.sim *))`, which adds no weight (`ui.css`, 21 rules) |
| A case file part's last block, then its Sources line | 48 | 2 | the docked frame's last block keeps no bottom margin; the Sources line 6 px under it (`act.css`) |
| A case's text, then a model the lesson's own code draws there (the model's first part kept its own top inset) | 36 | 10 | the model's first part (its second when the first is an empty row, Unit 5's case file viewer; the first row inside it, Unit 7's) keeps no top inset (`kit.css`); Unit 4's box model took the case file part picker's 14 px grid margins (`.casepage .steps`), now kept to the picker (`act.css`) |
| An equation set in its own box at the end of a paragraph (its bottom margin plus the paragraph's) | 12 | 4 | the paragraph's margin only (`kit.css`) |
| A docked activity's brief stacked over its task card (3.1 at 1366 and 1024: 46 px; 5.3, 6.1, 6.2, 6.3, 7.1 at 768) | 7 | 6 | the brief's last block and the task card's first keep no margin of their own; 3.1's brief keeps no bottom padding from 901 px (`act.css`, `units/3/unit.css`) |
| Unit 8's case file briefing: the plant diagram's own top margin added to the grid's row gap | 3 | 2 | margin dropped (`units/8/unit.css`) |
| Room kept on purpose (left, see D20) | 26 | 8 | listed in `check.js` (`GAPS`) |
| 5.1's jar puzzle: the view controls in the stage's grid column, under the readouts | 8 | 2 | left for item B (the transport bar puts them under the stage); listed in `GAPS` until then |

Room kept on purpose, left (D20): 1.1's card sorter (each card keeps the height of the longest statement); 5.3's
calculation trainer (its task line keeps the height of the longest task, its key strip two lines); 5.5's measuring
model (the result line under the table stays empty until a run); 6.2 and 6.3's type sorter (the pattern line stays empty
until a pick); 6.3's oxidation numbers (its panels share one place, the tallest sets its height); 8.6's reason line
(kept two lines high); 4.4's drawing task (Check sits at the foot of the drawing). Section breaks in the reading: the
reading's own spacing between its sections, headings and paragraphs is outside the measure (no model, activity or case
holds it) and is unchanged; inside the measured places no deliberate section break was found over 24 px.

**After: 0 gaps over 24 px outside the list**, at the three sizes; the gaps the list keeps are counted in `check.js`'s
summary line.

**Gate.** `check.js` measures it (`gaps`): each reading model as its section first shows it, each mission tab as it first
opens, each case card; it fails a gap over 24 px that is not in `GAPS`, naming the place and the two blocks. `GAPS=0`
drops the list. Negative tests: 3.1 as built before this round fails with 14 (the activity's 46 px, its case cards'
"How to work these cases"); the new 5.5 with `GAPS=0` fails with 1 (`div.tbl` to `p.say`, 52 px).

**Pictures** (`review/polish/`, before | after): `gaps-3-1-activity-1366x657.png`, `gaps-3-1-activity-1024x768.png`
(3.1's activity head), `gaps-6-1-activity-768x1024.png` (6.1's balancing bench, stacked), `gaps-8-casefile-brief-1366x657.png`
(Unit 8's case file briefing), `gaps-2-1-case-1366x657.png` (a mission case card with "How to work these cases").

**One side effect, fixed.** Scoping the lesson UI's `.task` rule out of models took 1.3's conversion chain's task line off
the 20 px side padding it had borrowed; `check.js` (edges) caught its value 15 px outside the card. It now has the house
inset, 16 px each side and 12 px above (`units/1/unit.css`).

**Gates, item A** (every unit and the hub rebuilt, then unit 1 again for the fix; `git status` clean after the rebuild):
audit 0 MISSING on every unit; frames load in all three ways; leak gate 0 failures; `check.js` 130 runs (65 pages at
1366 x 657 and 1024 x 768), 128 passed and 2 failed (1.3 above), both passing after the fix; `inview.js` 130 runs, 0
failed; `compare.js` 65 lessons and case files, 0 differences; `guards-test.js` 7 units, 0 failed.

## Controls round, item B pilot: two zones on four models

The teacher's note: a model's controls are too stacked up and not elegantly placed. Pilot on four models before the
roll-out (`U2.BARS` in `adapter.js` names them): 4.5's conductivity tester (playback: previous step, Play, next step),
8.1's salt dissolving (a 3D view with playback, the step count, restart "Start", zoom and Reset view), 2.3's mass
spectrometer (only segmented choices and one action, no playback; its controls sat under the stage) and 5.1's jar
puzzles in the mission activity (a kit model in an activity; its view controls sat in the stage's column under the
readouts and the message, about 170 px below the stage).

**What changed.** `adapter.js` part 3: the stage is the model's largest drawing (100 px tall or more, not in a control
row) and the box around it that holds nothing else; playback and view controls move into a bar after it, which takes the
stage's left edge and width, 8 px under it (a ResizeObserver keeps it fitted; a model laid out while hidden is laid out
when it gets its size); control rows after the stage move above it, in their order; a row left empty is hidden. A body
observer lays a model out again when a part is added to it or taken from it (a model that draws its controls again).
`kit.css`: the bar (Play filled, 44 px square; the others quiet, 44 px; the step count quiet text; restart and the view's
controls at the right end), the setup zone (groups 12 px apart, a label 8 px from its control, a label never alone at a
line's end), the rhythm (setup rows 12 px under the prompt and 8 apart, readouts and message 12 px apart) and the house
note (a source note or caption: font, size, left rule and the sunk fill of the reading's notes, in activities too; 8.1's
caption was a serif 14.4 px). `units/5/unit.css`: 5.1's grid. `check.js`: the `controls` gate; the step-sign check
accepts a word step button (its word stays its text); the same-sign rule counts Start, Start again and Restart as
Reset's sign. `compare.js`: reads moved parts at their marks, presses buttons in the model's order.

**Keyboard order.** The parts are moved in the page, so the order of Tab is the order on screen: setup rows, stage, bar.
5.1's grid places the bar in the stage's cell, right after the stage in the page too.

**Gate.** `check.js` (`controls`), on each model the bar is for: as first shown and after each press in the reading, in
an activity as it opens, once it is worked and after each press of its own buttons, in a case before and after its
models are pressed. Negative test: 4.5 as built before this change fails with 35 (Play 81 x 44 px in four models,
playback not in a bar under the stage, 4.5's case model's control row under its stage). A model inside an activity sits
in the activity's task list, so the gate and the adapter leave out only the answer parts inside the model, not the model
itself: an activity's model buttons are measured too.

**Gates, pilot build.** Every unit and the hub rebuilt, `git status` clean apart from the change. audit 0 MISSING,
frames ok, leak gates ok on every unit with guards. check.js 130 runs, 0 failed (the controls gate ran on 55 model views
at each size: 8 on 2.3 with 5 after a press in an activity's model, 11 on 4.5, 27 on 5.1 with 3 after a press in the
activity's model, 9 on 8.1). inview.js 130 runs, 0 failed. compare.js 65 runs, 0 differences. guards-test.js 7 units, 0 failed.

**Pictures** (`review/polish/`, before | after, 1366 x 657 and 1024 x 768): `controls-pilot-4-5-conductivity-*.png`,
`controls-pilot-8-1-salt-*.png`, `controls-pilot-2-3-massspec-*.png`, `controls-pilot-5-1-jars-activity-*.png`.


## Controls round, item B roll-out and item C (round B4)

**What changed after the pilot.** `adapter.js` part 3 lays out every model (the pilot's list is gone): control rows
after the stage move above it from every level between the stage and the model; Play or Pause, step signs and restart
take the house look in a bar or not; a word step or restart button shows the house sign outside the model's answer
parts; a button joins the bar only while its row is shown; Play keeps its place while it reads "Replay"; the bar takes
the drawing's edges, with the frame's 16 px inset for a drawing from edge to edge; a tall picture beside its controls
keeps its bar in its own column and the two stick together; a row the bar empties goes back to its place (D22).
`kit.css`: the house buttons, notes and messages for every model; a group of three or more parts may wrap, a label and
one control never do; the note follows the message with 12 px. `check.js`: the controls gate runs on every model (the
rules: Play or Pause 44 px square, filled, icon centred; step, restart and zoom 44 px, quiet, the house sign; note and
message in the house style; one bar 8 px under the stage at its left edge, in media order, one line, no control row
under the stage; a label on the line of its control or set over it). `leaks.js` presses in the model's own order (D23).
Item C (D24): `convert.py` names each guard's task, `guard.js` shows it, `guards-test.js` checks it.

**Families, controls gate before and after** (the gate's own copy on every model as first shown and after presses in
the reading, in activities and in cases; before = the item A pages, after = round B4; the same gate copy for both):

| Family (control pattern) | Models (reading, activity, case) | Failing before | Failing after 1366 x 657 | After 1024 x 768 | After 768 x 1024 | After, dark, 1366 |
|---|---|---|---|---|---|---|
| Playback | 21 (17, 1, 3) | 21 | 0 | 0 | 0 | 0 |
| 3D view | 54 (39, 7, 8) | 54 | 0 | 0 | 0 | 0 |
| View controls | 26 (13, 7, 6) | 24 | 0 | 0 | 0 | 0 |
| Step-through | 23 (20, 3, 0) | 20 | 0 | 0 | 0 | 0 |
| Choices and actions | 119 (109, 6, 4) | 32 | 0 | 0 | 0 | 0 |
| Actions only | 25 (16, 6, 3) | 9 | 0 | 0 | 0 | 0 |
| All | 268 | 160 | 0 | 0 | 0 | 0 |

What failed before, in models (a model can fail several ways): a control row under the stage 100, a playback or view
control not in a bar under the stage 88, a step, restart or zoom button with a word 60 and not 44 px 60, the note's
style 52, Play's size 26, icon 21 and fill 11, a step button filled 1. Page errors: 0 before, 0 after.

**Keyboard order.** The parts move in the page, so Tab follows the screen: setup rows, stage, bar, readouts. Scan of
343 model views (reading, activities, cases) for a control later in Tab order that sits above an earlier one or to its
left on the same line: the layout adds none and removes four (4.3's Draw activity: "Clear" now comes after the bond
buttons it sits under). Left as they were, inside the model's own drawing and the same before and after: the periodic
table's cells in 3.1 (three views), the Lewis builders' dot and bond spots (2.5, 4.3), the safety scene's spots (1.1),
the halogen grid (3.3).

**Negative test** (`CTLNEG=1`). 8.1 and 5.2: 10 of 10 faults that apply caught (their first bar model has no label
row). 4.5: 10 of 11; the missed one, a control row put after the bar, lands in the controls' column of 4.5's tall
picture, beside the picture, where it is a setup row and not a fault. The next round puts that fault row under the
stage in that layout too.

**Gates, round B4.** Every unit and the hub rebuilt; `git status` shows only the change. audit 0 MISSING, frames ok,
leak gates 0 failures on all 11 units. check.js 130 runs, 0 failed (the controls gate on 1489 model views at each size,
203 of them after a press in an activity's model). inview.js 130 runs, 0 failed. compare.js 65 runs, 0 differences.
guards-test.js 7 units, 0 failed. Before the rebuild the same gates ran on a scratch conversion (round four was the
cost guard's last); there they found the tall-picture bar (4.2, 4.5), fixed before B4.

**Item C.** 28 guards: 8 name their task in the note ("Solve Four baths, task 1 first", "Solve Read the diagram, case 1
first"), 18 keep "Solve the mission first" with the name as the tooltip, 1 keeps its own "?" with the tooltip (11.2,
case 1), 1 masks a canvas label only and has no note (11.3, case 3). A bare "Not yet.": one, 11.2's number task, now
shows the page's line "Check which quantities to compare, then try again."; none is left bare.

**Found in the review of the pictures after B4 (fixed in the final round, below):** 7.1's gas box
and speed graph: the bar went under the larger graph, while its zoom and Reset view act on the 3D box; the restart's
line icon inside an activity (6.1's balancing bench) showed as a black shape, as the page's copy of ui.css leaves out
an activity's parts; 11.2's step-through left its "Step" label alone above the stage (the only such label on the 65
pages). The gate missed the last two; the next round adds a rule and a negative test for each.

**Pictures** (`review/polish/`): one per family, before | after at 1366 x 657: `controls-family-playback-5-2-amutogram.png`,
`controls-family-step-through-6-5-lrbars.png`, `controls-family-choices-actions-10-4-diagram.png`,
`controls-family-actions-only-1-5-massplot.png` (3D view and view controls follow with the fixes above); light | dark,
one model per unit: `controls-theme-*.png` (9 units; 7.1 and 11.2 follow with their fixes).

**Not verified.** Real tablets, Safari and Firefox. The 48 px size on a touch screen (the CSS has it; no touch device
was emulated). The gates ran at 1366 x 657 and 1024 x 768; the controls scan also at 768 x 1024; 1180 x 820,
1920 x 950 and 2560 x 1300 were not measured in this round.

## Controls round at 517b899: the merge, the review of B4 and of b4553f3, the height rule

This section records the pages at `517b899`. The next section, after the parent's review of those pages, changes the
height rule (D37), the bar (D35), stepping (D36) and the spacing (D38); where the two differ, the next section holds.

**Merge.** `claude/tender-archimedes-rzerch` at `bd5da6e` is merged (`05722c6`; fetched again before this report, still
`bd5da6e`). Conflicts and how they were settled (D26): the built pages took this branch's copy and were rebuilt from the
merged sources; `check.js` keeps both sides' checks; the session branch's decision D20 (the class fence) became D25.

**One fence mechanism** (D27). The build fence (`cssscope.mfence`) keeps every lesson-UI class rule out of `[data-sim]`.
Of the 21 hand-written `:where(:not(.sim *))` in `ui.css`, 18 went; three stay, each where the fence does not reach,
measured on the 65 pages by what each rule would hit without its guard: `.read .sim` (30 of the models' own 3D views
carry the kept class `.sim`), `.back` (2: Unit 6's case file, the 3D labels) and `.casecard p`, `.casecard p b` (2 and 2:
4.5's note and message in a case card with no `[data-sim]`). Every other removed guard hits nothing, except `.term`:
10 of 6.1's bench cards, where the published page shows the help cursor that the preview's guard had taken away (D25).
`ui.css` now differs from `309fb38` only in those three rules and item A's `.casecard>:has(+details.how)`.

**Fixes from the pictures after B4.** 7.1's gas box: the stage is the drawing the view controls came from when it is not
the largest. 11.2's "Step" label: a group left with only its label is hidden with it. 6.1's bench: the restart's line icon
keeps its line inside an activity (`kit.css`). 10.1's blocks: the kit pulls two icon buttons together by 10 px, which in
the bar put the restart 2 px over Play and off the bar's right end; in the bar each part keeps the 8 px gap and the end
group its place (`kit.css`). The gate has a rule and a fault for each.

**Review of b4553f3.**

1. *Buttons the text names keep their words* (D28). The adapter and the gate each read the model's own strings from
   its code (every state's instruction and message, comments left out, a button's own markup left out, one model's
   code only), its note, and the reading or mission text around it. Buttons kept as words because of it: 2, in 4
   views: 1.2's separator "Start again" ("Choose Start again to try another order", one of its messages; in the
   reading, the activity and its worked view) and 8.6's flask "Start again" (the reading: "Start again and step
   through"). Gate: "shows the sign, not its word, which the text names", with a fault.
2. *Step-through models without Play* (D29): "Next step" is the filled primary in words, in Play's place, in 10 models
   (11 reading views; 5.5's empirical finder shows twice): 11.2 decay series, 5.3 conversion map, 5.4 crucible, 5.5 empirical finder (two), 6.4 gallon scale and stoichiometry
   map, 6.5 limiting-reagent bars, 6.6 yield lab, 8.6 flask. The 4.x step models and 5.2 have Play and keep the sign.
3. *1.3's factor chain* (D30): undo and restart in a bar directly under the stage, above the factor tiles, at its right
   end; undo in words. 6.5's balloons has its own undo ("Undo the last batch"); the gate's history rule passes on it.
4. *Restart at the right end of its row* (D31), in a bar or not, now also in models with no drawing (the sorters of 3.1,
   3.4, 5.5, 6.2, 6.3, 6.4).

**Review of 10:58.**

1. *The height rule* (D33). Measured by `heights.js` on every reading model (270 at each size; the item A pages before,
   these pages after), at first show and after one press of Play, against the screen under the top bar (712 px at
   1024 x 768, 601 px at 1366 x 657). The rule: a model that fitted that screen before must still fit; a model that grows by more than 24 px is listed. When a model
   is taller than the screen by no more than its bar plus 24 px, its drawing is capped to fit (by height first, else in
   proportion, never below 100 px, never more than 40 % smaller; a cap that pushes the drawing out of its frame is undone).
   A model with no drawing first takes a 10 px rhythm instead of 12 px when that is all it lacks (`.ui2tight`).
   Result: **0 models stop fitting** at either size. Models that fit: 181 before, 207 after at 1024 x 768; 121 before,
   144 after at 1366 x 657.

   | Family (1024 x 768) | Models | Fit before | Fit after | No longer fit | Grow > 24 px | Shrink > 24 px | Largest growth |
   |---|---|---|---|---|---|---|---|
   | choices and actions | 129 | 97 | 102 | 0 | 0 | 3 | +21 (9.1 protonPass) |
   | 3D view | 44 | 20 | 33 | 0 | 2 | 24 | +54 (5.5 formulaFamily) |
   | playback | 35 | 20 | 21 | 0 | 23 | 0 | +63 (10.1 u10Blocks, second) |
   | step-through | 22 | 15 | 19 | 0 | 1 | 3 | +58 (6.5 balloons) |
   | view controls | 19 | 8 | 11 | 0 | 6 | 0 | +56 (4.1 molView) |
   | actions only | 17 | 17 | 17 | 0 | 0 | 0 | +4 (1.4 tareBalance) |
   | no family (6.2 balIn) | 4 | 4 | 4 | 0 | 0 | 0 | 0 |

   | Family (1366 x 657) | Models | Fit before | Fit after | No longer fit | Grow > 24 px | Shrink > 24 px | Largest growth |
   |---|---|---|---|---|---|---|---|
   | choices and actions | 129 | 58 | 68 | 0 | 1 | 0 | +33 (10.2 u10Bench) |
   | 3D view | 44 | 13 | 24 | 0 | 2 | 23 | +54 (5.5 formulaFamily) |
   | playback | 35 | 12 | 13 | 0 | 24 | 0 | +63 (10.1 u10Blocks) |
   | step-through | 22 | 15 | 16 | 0 | 1 | 1 | +58 (6.5 balloons) |
   | view controls | 19 | 3 | 3 | 0 | 10 | 0 | +56 (4.1 molView) |
   | actions only | 17 | 16 | 16 | 0 | 0 | 0 | +4 (1.4 tareBalance) |
   | no family (6.2 balIn) | 4 | 4 | 4 | 0 | 0 | 0 | 0 |

   Growing by more than 24 px: 32 models at 1024 x 768 (15 fit before and still fit; 17 did not fit before either),
   38 at 1366 x 657 (7 fit and still fit; 31 did not fit before). The growth is the bar (about 56 px) on a model that
   had its controls beside or inside the drawing. At 1024 x 768: 6.5 balloons +58, 4.1 bondExplorer +58,
   4.5 deformation +58, 8.1 dissolveCompare +56, 4.4 domainModel +53, 5.5 formulaFamily +54, 4.2 ionTiles +54,
   4.1 ionTransfer +56, 4.3 lewisBuilder +56, molView in 4.1 to 4.4 +56, 4.5 phaseModel +56, 1.5 twoCans +42,
   10.1 u10Blocks +32 and +63, 10.3 u10Cup +32, 10.4 u10Curve +63. At 1366 x 657 the same, and also 4.1 metalSea +58,
   molView in 5.2, 6.1, 6.4 and 6.6 +54, 10.2 u10Bench +33, 4.2 ionTiles +40.

   The cited 4.5 figure ("about 690 to 930 px" at 1024 x 768) is not reproduced by this per-model measure: at
   1024 x 768, 4.5's phaseModel goes from 842 to 898 px (it did not fit before), deformation 618 to 676 (fits),
   conductivity 840 to 845, the boiling plots 737 to 743. The 690 to 930 reading is probably a section or a different
   state of the model; the gate measures each reading model at first show and after one press of Play. 4.4's
   domainModel, the case that needed a new layout (bar beside the drawing, in the drawing's column, `.ui2side`):
   600 to 600 px at 1366 x 657, 640 to 642 at 1024 x 768.
2. *2.3's mass spectrum at 1366 x 657*: "Show the average" no longer wraps alone; it goes down with "Read a peak" (line
   one: the element; line two: Read a peak, Show the average). Rule (D32): a wrapping row leaves no action button alone
   on its last line when the part before it can go down with it; a one-button row under another control row joins it.
   Gate: two rules, two faults.
3. *The bar's left edge equals the stage's left edge*: the gate's `edge` rule, on every model with a bar. `check.js` checks it at 1366 x 657 and 1024 x 768 (130 runs, 0 failed) and at 768 x 1024 (65 runs, 0 failed), 2434 model views at each size; within 2 px. The fault "bar off the left edge" is caught.
4. *4.3's name lab after "Your turn"* (D34): the published page shows the same N2 box over the dashed "nitrogen" slot
   (pictured with the book turned to the page), so it stays. "New compound" shares one grid cell with the step
   controls by the model's design; the row now starts at the setup zone's left edge (`units/4/unit.css`).
5. *Merge*: above.

**Found on the way, fixed.** 2.4's flame test: the layout lifted the mystery pick out of the slot it shares with the
readouts (one grid cell), which showed it before the mystery salt was chosen and made the model 65 px taller; a row in a
shared cell now stays (D32), and the gate allows it. 4.4: the cap's write to the picture's style woke a shape the model
had drawn while hidden (narrow, under 480 px), which the kit's width cap by the screen height then held; `app.js` now
counts a style write as the model's change of shape only when the shape changed. 1.1 and 1.3: a figure from edge to
edge that keeps its shape under the cap comes inside the frame's 16 px inset, never part way.

**Gates, final round** (every unit and the hub rebuilt; rebuild round 2 of this fix set). All 11 units build; audit 0 MISSING in each; every page loads in the three frame modes; the leak gate 0
failures in each unit; the rebuild's output is the committed pages (`git status` shows nothing else). `check.js`: 130
runs (65 pages at 1366 x 657 and 1024 x 768), 0 failed, 2434 model views at each size; at 768 x 1024, 65 runs, 0 failed.
`inview.js`: 130 runs, 0 failed. `compare.js`: 65 lesson and case files, 0 differences. `guards-test.js`: 7 units with
guards, 0 failed. Leaks: 11 units, 0 failures. Rebuild rounds in this fix set: 2 (`adc6bd2`, then this commit's
pages), both green. The session branch was fetched again before this report: still `bd5da6e`, already merged.

**Negative tests.** Controls gate (`CTLNEG=1`), 21 faults: all 21 caught, run on 4.5, 5.2, 6.6 and 8.1 at 1366 x 657 (18 of 18, 19 of 19, 20 of 20 and 19 of 19 that apply on each page), 0 missed. Height gate (`HNEG=1`): 94 negative tests (52 at 1024 x 768, 42 at 1366 x 657; one per page where a model fits), each a block that makes the model taller than the screen, all 94 caught.

**Keyboard order.** `kbscan` over 343 views counts pairs of controls that Tab reaches out of reading order. Item A pages: 11 views
with any, B4: 10, these pages: 10. This round changes one count only: 1.1's safety scene, 6 pairs to 5. 4.3's draw
activity went from 4 to 0 in B4. The 10 left are inside the models' own drawings, where the order follows the drawing:
1.1 safety scene, 2.5 Lewis builder (reading and activity), 3.1 periodic table and table hunt (two readings, the
activity), 3.3 halogen grid, 4.3 Lewis builder (three readings).

**Pictures** (`review/polish/`, before | after; the held B4 ones and this round's): 
- `controls-fix-6-5-lrbars-next-step.png`: 6.5's limiting-reagent bars, "Next step" as the primary in Play's place.
- `controls-fix-1-3-factorchain-history.png`: 1.3's factor chain, undo and restart at the right end of the bar under
  the stage, above the tiles.
- `controls-fix-2-3-massspec-setup-row.png`: 2.3's mass spectrum at 1366 x 657, "Read a peak" and "Show the average"
  on one line.
- `controls-fix-4-3-namelab-your-turn.png`: 4.3's name lab after "Your turn"; "New compound" at the setup zone's left
  edge; the N2 box over "nitrogen" as on the published page.
- `controls-fix-6-2-typesorter-restart.png`: a sorter with no drawing, restart at the right end of its row.
- `controls-height-4-4-domainmodel-side.png`: 4.4's domain model, bar beside the drawing (`.ui2side`).
- `controls-height-10-1-u10blocks-cap.png`: 10.1's blocks at 1024 x 768, drawing capped so the model fits.
- `controls-height-2-4-flametest-slot.png`: 2.4's flame test at 1024 x 768 after "Mystery salt"; the mystery row stays
  in its slot under the stage.
- Held from B4: `controls-family-3d-view-7-1-kmtbox.png`, `controls-family-view-controls-6-1-bench-activity.png`,
  `controls-theme-7-1-kmtbox.png`, `controls-theme-11-2-decayseries.png`, `controls-fix-11-2-decayseries-label.png`.

**Not verified.** Real tablets, Safari and Firefox. The 48 px size on a touch screen (the CSS has it; no touch device
was emulated). 1180 x 820, 1920 x 950 and 2560 x 1300 were not measured. The height rule covers reading models; models
in activities and cases sit under their task text and were not measured against the screen. The family scan of the
controls gate (B4's table) was not run again; `check.js` runs the same gate on every model at both sizes. A model with
no drawing (4.3's name lab is HTML) gets no bar, and the gate's bar rules skip it.

## Controls round: the review of 517b899 (heights against bd5da6e, bars, stepping)

**What the review asked.** (a) No reading, activity or case model more than 8 px taller than at `bd5da6e` (the pages the
teacher saw) at 1024 x 768 and 1366 x 657, folds opened; exceptions only by name, with the reason; a gate with a negative
test; totals before and after. (b) No row spent on a bar that holds only view controls or only a restart; a bar under the
stage only with playback or step buttons. (c) Stepping is one control: the step segments, then previous, Play, next, in
one row, directly under the stage when that row fits the stage's width on one line, else above as at `bd5da6e`; never two
rows; a separate bar only for playback without step segments (8.1, 5.2). (d) Named buttons: none left. (e) 4.4's domain
model at first paint. (f) 4.5's deformation, +58: the bar.

**The height gate** (`cardh.js`, D37). The parent's measure, extended: the Read tab, each reading part opened from the
rail (a fold that holds a model opened too), each activity and each case of each mission; the height of each model's
`.card.model` (else its own box) once it has drawn on screen and again after one press of its Play, the larger counting;
against the same measure of the `bd5da6e` pages. It reproduces the parent's figures on `517b899` (4.4's domain model 688
to 742 px, 4.5's deformation 694 to 752 px at 1024 x 768). More than 8 px taller fails unless `heights-exceptions.json`
names the model, its page, window size and reason. Its negative test (`HControls gate (`CTLNEG=1`), 26 faults: all caught, 0 missed: 4.5 at 1366 x 657 (22 of 22) and at
1024 x 768 (22 of 22, both step row faults among them), 5.2 (20 of 20), 6.6 (21 of 21), 7.1 (19 of 19), 8.1 (21 of 21),
the faults whose part a page lacks reported as not applicable. A run on 4.2 at 1024 x 768 could not start: the test
starts from a model with a bar and 4.2 has none, which the harness reports as a miss; 4.5 at 1024 x 768 took its place.
Height gate (`HNEG=1`): 115 negative tests (57 at 1024 x 768, 58 at 1366 x 657, one per page where a model passes),
each a model made 12 px taller, all caught.=1`): on every page, the first model that
passes is made 12 px taller and must fail.

**Where the height came from, and the fix for each.**

1. *The bar* (44 px and 8) on models whose controls sat above, beside or inside the drawing: the parent's list (molView in
   ten views, the 4.x step models, formulaFamily, balloons, the Unit 10 models, twoCans, dissolveCompare), +54 to +63.
   Now (D35) a bar holds playback or step buttons only, in a model with no step segments, and it is a trial at each window
   size: when it makes the model more than 8 px taller, it comes down and the controls stay where the model put them.
   View controls and a restart alone never get a row; rows move above the stage only with a bar.
2. *Stepping* (D36): the 4.x models keep stepping in their own row, back, Play and forward right after the segments,
   held together. The row goes under the stage, 8 px down and as wide as the drawing, where it fits on one line:
   at 1024 x 768, 14 reading models (4.1's ion transfer x2 and metal sea, 4.2's ion tiles x5, 4.3's Lewis builder x3, 4.5's phase model x2 and deformation); at 1366 x 657, 10 (4.1's metal sea, 4.2's ion tiles x5, 4.3's Lewis builder x3, 4.5's deformation). It stays above where it does not: 4.4's domain model x5 and 4.5's ice lattice at both sizes, 4.3's name lab (no drawing), and at 1366 x 657 also 4.1's ion transfer x2 and 4.5's phase model x2, whose stage is narrower there.
3. *The 12 px steps* (up to +10 on a model with many parts: 1.1's aquarium bench +9, 1.2's sea bench +10): the kit's
   10 px again (D38); a note right under a control row sits 8 px under it (Unit 5's bag scene, +10 before).
4. *Models in folds* (4.4's last domain model, 4.5's last boiling plot, 9.3's dilution ladder) were capped while unseen
   at a size they never show at: no cap and no side layout in a fold (D39).
5. *Found by the gate*: 6.5's equation row (its label beside the segments made them wrap, +17; D38), 5.1's jar grid (a
   cell kept for a bar that no longer exists, +9; D39), 11.2's decay series (its picture took the room the step row left,
   +21; D39), a bar taken down that left its room under a sticky stage (D39).

**Totals** (every model of the 65 pages; `cardh.js` against `bd5da6e`):

| Window | Models | Sum at bd5da6e | Sum now | Net | More than 8 px taller | Named exceptions | Taller by 1 to 8 px | Same | Shorter |
|---|---|---|---|---|---|---|---|---|---|
| 1024 x 768 | 347 | 235,851 px | 231,205 px | -4,646 px | 0 | 1 | 18 | 60 | 268 |
| 1366 x 657 | 347 | 225,600 px | 220,795 px | -4,805 px | 0 | 1 | 20 | 57 | 269 |

By kind at 1024 x 768: 270 reading models, net -3,239 px; 30 activity models, -212 px; 47 case models, -1,195 px. At
1366 x 657: -2,682, -256 and -1,867 px. The largest growths left, besides the two exceptions: Unit 5's bag scene +8 (both
sizes), 10.3's dissolving cup +7, several Unit 10 models +5 (their house note). The largest shrinks are Unit 4's case
models (up to -196 px: at bd5da6e the step segments stood in a narrow column beside the drawing; the picture of case 3
is checked complete).

The parent counted 48 models more than 8 px taller at 1024 x 768 and 55 at 1366 x 657 on `517b899`. Now: 0 at either size, besides the two named exceptions.
Named exceptions (D37), two, each at one window size:
- 4.2's third tile model (`read r3 ionTiles`) at 1024 x 768, 497 to 605 px: at `bd5da6e` the height cap squeezed its
  picture under 480 px, the model switched to its narrow layout (picture beside the controls) and stayed there. Now it
  shows its wide layout, like the same model in parts 2, 5, 6, 8 and 10 of the page (576 to 652 px then and now), and
  fits the screen under the top bar.
- 10.2's heat bench (`read r3 u10Bench`) at 1366 x 657, 706 to 732 px: the source note takes the house note (14.5 px,
  the left rule and the fill), as the review of B4 asked; its long text goes from two lines to three (+28). At 1024 x 768
  it passes (+6).

**(b) Bars** (reading models, 270 at each size, all reading parts shown at once): 35 bars at each size, every one with playback or step buttons (0 with view controls or a restart alone): Unit 6 and
8's reaction and beaker animations, Unit 7's gas boxes, the step-through models with "Next step" (5.3, 5.4, 6.4, 6.5,
6.6, 8.6), 4.5's conductivity, 5.1's mole scale, 5.2's amu to gram. 7 models with playback keep it in place because the
bar would make them more than 8 px taller (4.1's bond explorer x2, 8.1's dissolve compare, 10.1's blocks x2, 10.3's cup,
10.4's curve). 5.5's empirical finder has no drawing, so no bar. 202 models have no playback.

**(c) Stepping.** One row, one order (step segments, then previous, Play, next), held together (`.ui2tri`). Under the stage
(`.ui2steps`, 8 px down, the drawing's width) at 1024 x 768, 14 reading models (4.1's ion transfer x2 and metal sea, 4.2's ion tiles x5, 4.3's Lewis builder x3, 4.5's phase model x2 and deformation); at 1366 x 657, 10 (4.1's metal sea, 4.2's ion tiles x5, 4.3's Lewis builder x3, 4.5's deformation). Above the stage, where the row does not fit the stage's width
on one line: 4.4's domain model x5 and 4.5's ice lattice at both sizes, 4.3's name lab (no drawing), and at 1366 x 657 also 4.1's ion transfer x2 and 4.5's phase model x2, whose stage is narrower there. 4.5's ice lattice at 1024 x 768: its row is 3 px too wide for one line; previous, Play and
next now wrap as one piece under the segments (at bd5da6e Play stood alone on the second line). Gate: `stepone` (the
three right after the segments, in order, on one line), `stepsfit` (a row that fits is under the stage unless the trial
kept it above), `steps8` and `stepsedge` (8 px under the stage, at its left edge), with two new faults. Step segments
with no previous, Play or next (5.1's silicon sphere; 8.6's "Step 2 takes" volume choice) are a choice and stay where
the model put them

**(d) Named buttons**: 0 left (the gate's rule and its fault are unchanged).

**(e) 4.4's domain model at first paint** (D40): the faint pill outline around the lower N-H bond and the grey dot
labelled 2 are the model's own Count step animation, its second electron-domain ring fading in. `bd5da6e`, `517b899` and
these pages all show it at 1024 x 768; the pictures differ only by the moment of capture
(`review/polish/controls-4-4-domainmodel-count-ring.png`: bd5da6e | 517b899 | now).

**(f) 4.5's deformation**: no bar now (step segments); 694 to 690 px at 1024 x 768 (its step row under the stage), 703 to 677 px at 1366 x 657.

**Gates** (round 4: every unit and the hub rebuilt). All 11 units build; audit 0 MISSING in each; every page loads in the
three frame modes; the leak gate 0 failures in each unit; after the rebuild, `git status` shows this round's source
changes and the rebuilt pages, all in this commit. `check.js`: 130 runs (65 pages at 1366 x 657 and 1024 x 768), 0
failed, 2434 model views at each size; at 768 x 1024, 65 runs, 0 failed. `inview.js`: 130 runs, 0 failed. `compare.js`:
65 lesson and case files, 0 differences. `guards-test.js`: 7 units with guards, 0 failed. Height gate (`cardh.js`): 130
runs, 0 failed, 347 models at each size. The session branch was fetched again before the round: still `bd5da6e`,
already merged.

**Negative tests.** Controls gate (`CTLNEG=1`), 26 faults: all caught, 0 missed: 4.5 at 1366 x 657 (22 of 22) and at
1024 x 768 (22 of 22, both step row faults among them), 5.2 (20 of 20), 6.6 (21 of 21), 7.1 (19 of 19), 8.1 (21 of 21),
the faults whose part a page lacks reported as not applicable. A run on 4.2 at 1024 x 768 could not start: the test
starts from a model with a bar and 4.2 has none, which the harness reports as a miss; 4.5 at 1024 x 768 took its place.
Height gate (`HNEG=1`): 115 negative tests (57 at 1024 x 768, 58 at 1366 x 657, one per page where a model passes),
each a model made 12 px taller, all caught.

**Keyboard order.** `kbscan` over 343 views: 11 views with a pair of controls that Tab reaches out of reading order (`517b899`: 10).
The new one is 4.3's draw activity, 4 pairs: its "Clear" row comes after the drawing in the page, and the model's own CSS
shows it above. At `517b899` the row was moved above the stage, which fixed the order; rows now move only in a model with
a bar (D35), so it is back to its count at `bd5da6e` (4). Open: moving a row above the stage when that costs no height
would fix it again; not done here, as it would take a fifth rebuild round. The other 10 are inside the models' own
drawings, as before.

**Rounds** (the cost guard: four full rebuild rounds per item): round 1 `adc6bd2`, green; round 2 `517b899`, green; round 3
stopped during Unit 1's build at the reviewer's request, before any gate ran; round 4, these pages: green, every gate below. Before round 4
the changed sources were tried on scratch pages (check.js on all 65 pages at both sizes; `cardh.js` on Units 4, 10 and
11 and on the models that failed), which found and fixed 5.1's silicon sphere and 8.6's volume choice (step segments
with no stepping buttons, a choice, D36) and 5.1's jar grid (D36).

**Pictures** (`review/polish/`, before | after: `bd5da6e` | now): 
- `controls-steps-4-2-iontiles-under-stage.png` (1024 x 768): the step row under the stage, segments then previous,
  Play, next.
- `controls-steps-4-5-deformation-under-stage.png` (1366 x 657).
- `controls-steps-4-5-icelattice-one-piece.png` (1024 x 768): too wide for one line; previous, Play and next wrap
  together.
- `controls-steps-4-4-domainmodel-above.png` (1366 x 657): wider than the stage, the row stays above it.
- `controls-height-4-2-iontiles-exception.png` (1024 x 768): `bd5da6e` as the part opens (609 px, its wide state) and
  now (605 px); the gate's 497 px is `bd5da6e`'s other, latched narrow state.
- `controls-height-10-2-u10bench-note.png` (1366 x 657): the house note on three lines.
- `controls-height-10-1-u10blocks-in-place.png` (1024 x 768): the bar's trial failed; playback where the model put it.
- `controls-bars-4-1-molview-view-row.png` (1366 x 657): view controls in the model's own row, no bar.
- `controls-bars-8-1-saltdissolve-playback.png` (1366 x 657): playback without step segments, in a bar.
- `controls-family-3d-view-7-1-kmtbox.png` (1366 x 657): the gas box's bar, playback and view controls.
- `controls-fix-6-5-lrbars-next-step.png` (1024 x 768): the equation's label over its segments; "Next step" in the bar.
- `controls-fix-11-2-decayseries-picture.png` (1366 x 657): the picture keeps room for the bar on screen.
- `controls-fix-1-3-factorchain-history.png` (1366 x 657): no playback, no bar; undo where the model put it, restart at
  the right end of its row.
- `controls-fix-5-1-jars-published-grid.png` (1366 x 657): the jar puzzle in the published grid.
- `controls-height-2-4-flametest-slot.png` (1024 x 768, after "Mystery salt").
- `controls-4-4-domainmodel-count-ring.png`: `bd5da6e` | `517b899` | now.
Removed, their layouts gone: `controls-height-4-4-domainmodel-side.png`, `controls-height-10-1-u10blocks-cap.png`,
`controls-family-view-controls-6-1-bench-activity.png`. Held from `517b899` (taken before this round): 2.3's setup row,
4.3's name lab, 6.2's sorter, 11.2's label and theme, 7.1's theme.

**Not verified.** Real tablets, Safari and Firefox. The 48 px size on a touch screen (the CSS has it; no touch device was
emulated). 1180 x 820, 1920 x 950 and 2560 x 1300 were not measured; the height gate runs at 1024 x 768 and 1366 x 657,
`check.js` also at 768 x 1024. The bar's trial and the step row's trial decide by window size, so a window resized
between sizes is laid out again on resize, measured only at the gate's sizes.

## Cut-over: the new lesson UI is the site (2026-12-23)

On the teacher's word, all eleven units at once.

- **Backup.** `v1/` is a byte-for-byte copy of the site as published at commit `c3e8ac3`: front page, icons, `assets/`, and
  `unit1/` to `unit7/` whole (158 files; every local link in it resolves inside it). It is served at `/v1/` and linked
  from the foot of the front page. A git tag could not be pushed from the session (the remote refuses tags), so the
  commit id is the record: `c3e8ac3`.
- **Pages.** `build.sh` now writes to `unit<N>/` at the root and `hub.py` writes `index.html` at the root. Replaced:
  `index.html`, and `index.html` and `casefile.html` in `unit1/` to `unit7/`. Added: `lesson-<N>-<M>.html` in every unit,
  and `unit8/` to `unit11/`. Not touched: every `reading-*.html`, `missions-*.html`, `slides-*.html`, `blueprint.html`,
  `old-slides/`, `assets/` (phase 1 of the plan: tools read the earlier pages from disk).
- **Source of Units 1 to 7.** Pinned to `c3e8ac3` (`V1` in `build.sh`), since the unit pages and case files at HEAD are now
  built pages.
- **Links.** Decks and blueprints are next to the pages (`slides-4-1.html`, `blueprint.html`). Decks linked: the ones the
  earlier unit pages linked (Units 4, 5 and 6, 16 decks). The 21 decks of Units 1, 2, 3 and 7 exist but were not linked
  before and are not linked now. Each unit page's top bar leads to the front page.
- **Page heads.** The preview's `noindex` gives way to a description, the site's icons and the sharing card.
- **Previews.** `mockups/unit<N>/` removed; `mockups/index.html` forwards to the front page.
- **Checked.** Every built page equals its preview except the head and the deck and blueprint paths (77 pages). Link
  crawl from the front page: 223 pages, 1447 local links, none missing; from `v1/index.html`: 112 pages, none missing.
  Every new page loaded from a local server with no script error and no failed request.
- **Left for later (phase 2).** The earlier reading and missions pages still open at their old addresses in the old look.
  Turning them into forwarding pages needs the slide-deck checks and the pages kit pointed at `v1/` first.
