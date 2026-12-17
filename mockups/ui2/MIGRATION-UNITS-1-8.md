# Moving Units 1 to 8 to Lesson UI 2: evaluation and plan

Written 2026-12-17 on branch `claude/ui2-migration-plan` (started from `claude/tender-archimedes-rzerch` at `0005a48`).
Pages kit read at commit `2c2b37c` of `origin/claude/cool-dijkstra-7gok8j`. Nothing was migrated and nothing else in the
repo was changed. Every number below was measured on these commits with scratch scripts kept outside the repo
(section 15 says how). Where something was not checked, section 14 says so.

## 1. The answer in short

- **Go ahead, one unit at a time.** The central question has a good answer. Units 1 to 7 have no committed source
  other than the published HTML, but the pages kit already turns every published reading and missions page back into a
  structured source (`kit.py import`) and proves it: all 74 pages rebuild byte for byte from that source. The 8 case
  files rebuild byte for byte too, after a one-line change to one pattern. That source is the same format the Lesson UI 2
  generator already reads for Units 8 to 11. No new extractor has to be written.
- **The generator is close.** Unchanged, it converts none of the old lessons. With about 45 lines of generic changes in
  a scratch copy, it built 22 of the 37 old lessons and all 6 of Unit 8. On those pages the fidelity audit compared
  16,166 text blocks: Unit 8 lost nothing, and in Units 1 to 7 every reported loss was either a mission activity I skipped
  on purpose (129) or a shortcut of mine (14). The old models ran unchanged inside the new page.
- **Route.** One source format (the kit's) and one generator (Lesson UI 2). Start where the generator is now, pinned to
  kit commit `2c2b37c`, and move it into the kit as its second output once the kit branch is on `main` (section 7).
- **Pilot: Unit 7, lesson 7.5 first.** The hand-built mock exists for 7.5, and Unit 7 carries every hard part: 7 custom
  mission activities, named wrong-path messages, 3D models, a case file and tasks that are meant to be read off a model.
- **Size: about 30 working sessions** (range 25 to 40), each one step with its own check, plus one review by you per unit
  and one round on real devices. The drivers are 31 custom mission activities, 8 case files and Unit 2.
- **Not worth it as it stands: Unit 2.** It is the oldest and least regular unit (86.5 % of its reading blocks are of
  known types, against 94 to 98 % elsewhere; four lessons use a different review layout; Lesson 2.1 uses an older
  missions format with a model-builder tab). It costs about as much as Units 3, 5 and 8 together. Do it last, and decide after
  Unit 4 whether it moves at all.
- **What you keep.** Every text, answer, tolerance, unit and feedback line, checked against the live pages. Slide decks
  are not touched and stay linked exactly as they are today (14 of 37 decks are linked on `main`).
- **Three biggest risks.** (1) Loss in parts the audit cannot see yet: the 31 custom activities, the case files and the
  named wrong-path messages. (2) Breaking the slide-deck checks and the kit's own byte check, both of which read the old
  page files from disk. (3) Answers that a model displays, one tab away from the mission that asks for them (75 candidate
  answers of 406 in Units 1 to 7).

## 2. The end state

Worked backwards from this:

1. Each lesson of Units 1 to 8 is one page, `unitN/lesson-N-M.html`, with Read and Missions tabs and a Slides link where
   the unit page links the deck today.
2. Each unit has one case file page in the new UI and one unit page (`unitN/index.html`) that links every lesson's
   Reading, Slides and Missions, the case file and the blueprint.
3. Every lesson page has passed the fidelity audit with zero losses against the live page it replaces, the feedback
   comparison test (same input, same message, old page against new) and the browser check at 768 x 1024, 1024 x 768,
   1280 x 720 and 1920 x 1080 in both themes.
4. Old addresses still open something sensible, and a student's saved answers on the old pages show up on the new page.
5. Pictures: drawings stay in place marked "photo render pending" until the imagery track replaces them (separate plan,
   `mockups/IMAGERY-PLAN.md`).
6. The kit's `check` still reports 74 of 74, and the slide-deck checks still pass.

## 3. Ordered steps

Each step can be confirmed before it starts and checked when it ends. A step's output is the next step's input. Sizes:
**S** under half a session, **M** about one session, **L** two or more. Phase A changes only the generator (nothing is
published); phases B and C publish one unit per cut-over commit.

| # | Step | Output (input of the next step) | How it is checked | Size and driver | Can run beside | Rollback |
|---|---|---|---|---|---|---|
| A1 | Baseline: take the generator with the `claude/ui2-fixes` changes, pin `build.sh` to kit commit `2c2b37c` instead of the branch name, rebuild Units 9 to 11 | Baseline generator commit | Audit passes for 9, 10, 11; `check.js` passes on all 14 lessons | S | nothing (it is the base) | Revert the commit |
| A2 | Extraction harness: `build.sh` takes a published unit. It runs `kit.py import N`, writes the case file source with the relaxed lesson-code pattern, stops unless the roundtrip is byte-identical, then runs `dump.js` on the published pages (tolerating activity tabs and units without a wrong-path module). For Unit 8 it takes the kit's own source at the pinned commit, as for Units 9 to 11 | Per unit: kit-format source and `data.json` | 74 of 74 pages and 8 of 8 case files byte-identical; dumped counts equal section 5 | S | A3 | Revert (generator only) |
| A3 | Shared reading blocks and data shapes: diagram figures (SVG copied as written), equation lines, models without a prompt or label, worked examples with two answer fields, openers with another figure type, case-level number-task lists, tab-level choice sets, optional tab fields, the link to the case file, the glossary guard | Converter that builds Unit 8 (6 of 6) and Unit 3 (4 of 4) | Audit: zero losses outside activity tabs; `check.js` at four sizes | M. 61 figures and 37 two-field worked examples drive it | A2, A7 | Revert |
| A4 | Activity host: a Missions tab type that runs the lesson's own activity code unchanged (`mount(el, api)`, with the old storage prefix so saved progress carries over) | Unit 7's activities run on the new page | Each activity mounts without a script error, its controls respond, its code is loaded byte-identical (hash); audit covers the activity's data | M for the host, then S per activity (31) | A7 | Revert |
| A5 | Wrong paths and notation: scientific-notation mission answers (14 in Unit 5), Unit 7's named messages, hint-only units; extend the audit to compare every `wrong` list; write the feedback comparison test | Test tool that enters every answer, listed wrong value and stray value on the old and the new page and compares the messages | The tool itself on 7.5 and 5.1 | M | A7, A8 | Revert |
| A6 | Case file page: brief and recommendation through the activity host, six evidence files through the case engine, styled after the mock; audit and browser check learn the page | Case file pages for Units 8 and 7 in preview | Audit zero losses; feedback test; four sizes | L. New page type and its design | A7 | Revert |
| A7 | Unit page: lesson tiles with Reading, Slides and Missions (Slides only where `main` links the deck today, else "Slides unavailable"), case file card, blueprint link, saved progress | `unitN/index.html` written by the generator | Every link resolves; slide links equal `main`'s | S to M | A3 to A6 | Revert |
| A8 | Saved-work import: on load, a lesson page merges the old keys into the new ones and never deletes them | Importer in `app.js` | Playwright answers questions on the old pages, opens the new page, compares | S | A5, A7 | Revert |
| B1 | Pilot lesson 7.5 in preview (`mockups/unit7/`), side by side with `mockups/lesson-ui-mock.html`; candidate list of answers shown by models for 7.5 | One verified lesson page | Audit, feedback test, `check.js` four sizes and two themes; your review on a tablet and a laptop | M | none | Delete the preview |
| B2 | Rest of Unit 7, its case file and unit page, in preview; `units/7/blocks.py` for its one-off block | Complete Unit 7 in preview | As B1 for every page; progress import test | M | none | Delete the preview |
| B3 | Cut-over of Unit 7 after your sign-off: lesson pages and unit page into `unit7/`; old `casefile.html` kept as `unit7/legacy/casefile.html`; old reading and missions files left byte-identical | Unit 7 live in the new UI | Live site check on two real devices; `kit.py check` still 74 of 74; slide checks pass | S | none | Revert one commit |
| C1 | Unit 8 (see decision D3) | Unit 8 live in the new UI | As B1 to B3 | S to M. Converts already; needs its case file | C2 to C6 | Revert |
| C2 | Unit 6 | Unit 6 live | As above | M. 2 lessons with structure fixes, 3 activities | C1, C3 to C6 | Revert |
| C3 | Unit 5 | Unit 5 live | As above | M. Scientific-notation answers, 2 activities | others | Revert |
| C4 | Unit 3 | Unit 3 live | As above | S to M. 4 of 4 convert; 4 activities | others | Revert |
| C5 | Unit 1 | Unit 1 live | As above | M. 5 activities (safety-sheet hunt, three labs, graph) | others | Revert |
| C6 | Unit 4 | Unit 4 live | As above | M to L. 3 openers with another figure type, 20 wide figures, 11 two-field worked examples, 10 tabs with their own choice sets, 5 activities | others | Revert |
| C7 | Unit 2 (see decision D8) | Unit 2 live, or a written decision to keep it | As above | L. Four lessons with one review spread, 12 sub-headings and 7 other one-off blocks, the 2.1 missions format | after C6 | Revert |
| D1 | Retire old addresses (decision D4): copy old reading and missions files to `unitN/legacy/`, point `kit.py` and the 21 slide-check files at the copies, then replace the old files with redirect pages | Old addresses forward to the new pages | `kit.py check` 74 of 74 from the copies; all slide checks pass; every old address lands on the right tab | M | none | Revert |

B1 starts only when A1 to A8 are done, and each C step only after B3. The imagery work (renders for openers and object
pictures) runs as its own track beside phases B and C, as `mockups/IMAGERY-PLAN.md` lays out (scene scripts in
`mockups/render/`, 16 renders for 7.5 in `mockups/img/`). That plan names one blocker, "the source that generates the
reading and mission pages is not in this repo"; this migration removes it, because the generator declares every picture
slot and already writes `image-manifest.json` per unit.

## 4. Decisions only you can make

| # | Decision | My recommendation |
|---|---|---|
| D1 | Route: new UI as a theme inside the pages kit, or a separate generator fed with extracted content | Both, in sequence: separate generator now, pinned to `2c2b37c`; one pipeline inside the kit once the kit is on `main`. Section 7. |
| D2 | Pilot unit | Unit 7, lesson 7.5 first. Fallback if you want the lowest risk: Unit 3 (smallest, converts 4 of 4, but has no 3D models and no named wrong paths, so it proves less). |
| D3 | Unit 8 is finished on the kit branch but not on `main`. Publish it in the old UI first, or hold it for the new UI | If your class reaches Unit 8 within about four weeks, publish it in the old UI as it is and move it right after the pilot. With the generic changes of step A3 it converts 6 of 6 with zero audit losses, so the second move is cheap. Otherwise hold it and publish it once, in the new UI. |
| D4 | Old addresses | Phase 1: old files stay as they are, unit pages link only the new pages. Phase 2 (step D1): redirect pages, at the end of the school year. |
| D5 | Answers that models display | Carry everything over unchanged. For each unit you get a classified list (meant to be read off the model, coincidence, give-away). For each give-away you choose: keep it, hide the value in the model until the task is solved (no text change), or change the numbers (a content change, as you did for three Unit 9 cases). |
| D6 | Book view with the page turn | Drop it, as in Units 9 to 11 (Sections or One page). Keeping it means a second reading layout to maintain. |
| D7 | Case file as a lesson tab (as in the mock) or as one page per unit (as today) | One page per unit. Each unit has one case file, and the unit page and the missions already point to it. |
| D8 | Unit 2 | Move it last. Decide after Unit 4, when the real cost per irregular lesson is known. Keeping it in the old UI leaves students with two looks in one course. |
| D9 | Shared code inline in every page (as today) or as cached shared files | Shared files for the kit's modules, at least three.js (about 540 KB per lesson page now). Pages load faster on tablets and Chromebooks; each page is then no longer a single standalone file. |
| D10 | Pictures during the move | Publish with the drawings and the "photo render pending" mark, as Units 9 to 11. Renders follow on their own track. Also: the 51 photos on the unit pages of Units 1 to 7 are embedded since the first publish and their origin is not recorded; confirm they were generated, or add them to the render list. |
| D11 | Cut-over timing | Never during the weeks your class works in that unit. Tell me which unit the class is on. |
| D12 | Pre-existing defects found on the way | Fix display defects without text change (Lessons 6.1 and 6.2 show a vocabulary button that reads "undefined"); list content issues for you and change nothing. |

## 5. Inventory

Measured on the published pages (identical on this branch, on `main` and on the kit branch, except Unit 6's unit page,
blueprint and two decks on `main`). "Pages" counts reading, missions, case file, unit page and blueprint, without slides.

| Unit | Lessons | Reading + missions pages | Case file (KB) | Model placements in readings (distinct) | Lessons with three.js | Custom mission activities | Standard cases | Number tasks | Figures in readings | Pages (MB) | Decks (linked on `main`) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 6 | 12 | 809 | 31 (23) | 6 | 5 | 57 | 38 | 9 | 11.4 | 6 (0) |
| 2 | 5 | 10 | 151 | 23 (22) | 0 | 5 | 65 | 56 | 19 | 2.0 | 5 (0) |
| 3 | 4 | 8 | 161 | 29 (13) | 0 | 4 | 42 | 45 | 7 | 2.1 | 4 (0) |
| 4 | 5 | 10 | 420 | 36 (13) | 0 | 5 | 60 | 60 | 25 | 4.3 | 5 (5) |
| 5 | 5 | 10 | 771 | 20 (16) | 5 | 2 | 65 | 80 (14 in scientific notation) | 11 | 9.2 | 5 (5) |
| 6 | 6 | 12 | 852 | 34 (16) | 6 | 3 | 75 | 61 | 13 | 11.8 | 6 (4) |
| 7 | 6 | 12 | 924 | 28 (25) | 6 | 7 | 43 | 41 | 14 | 12.5 | 6 (0) |
| **1 to 7** | **37** | **74** | 7 files | **201** | **23** | **31** | **407** | **381** | **98** | **53.3** | **37 (14)** |
| 8 (kit branch) | 6 | 12 | 889 | 28 (28) | 2 | 0 | 85 | 58 | 7 | 7.2 | 0 |

- **Models and their technology.** All models are the kit's JavaScript drawing into canvas or SVG. 23 lessons of Units
  1, 5, 6 and 7 (and 2 of Unit 8) also load three.js r184 (about 540 KB) with the kit's 3D viewer; Unit 6 adds key-framed
  3D scenes. Units 2 to 4 have no 3D.
- **Custom mission activities** are tabs that run the lesson's own code instead of the standard case flow:
  1.1 safety-sheet hunt, 1.2 to 1.4 labs, 1.5 graph; 2.1 model builder, 2.2 atoms, 2.3 mix, 2.4 mystery, 2.5 Lewis;
  3.1 navigation, 3.2 ranking, 3.3 halogens, 3.4 families; 4.1 partner, 4.2 build, 4.3 and 4.4 draw, 4.5 ranking;
  5.1 jars, 5.3 calculator; 6.1 bench, 6.2 balance, 6.3 sort; 7.1 sort, 7.2 barometer, 7.3 syringe, 7.4 bath and night,
  7.5 launch, 7.6 tube. Unit 8 has none.
- **Case files.** All eight have the same shape: a brief (activity), six evidence files (standard cases) and a written
  recommendation (activity).
- **Images.** Reading, missions and case file pages hold no raster images, only drawings (the opener drawing and the
  figures, inline SVG). The unit pages of Units 1 to 7 embed 51 WebP photos between them (6 to 8 each). Five openers
  put their drawing in a different figure type from the rest (2.2, 2.3, 4.3, 4.4, 4.5); 2.3's is not SVG.
- **Shared and one-off code.** Shared: the kit's 16 modules (880 KB, of which three.js is 528 KB), byte-identical on
  every page that uses them; reading controller, missions controller and styles are shared by all units. One-off: per
  unit a shared file and glossaries (11 to 121 KB), per lesson the models (`sims.js`, 33 to 163 KB per unit), the missions
  data (91 to 143 KB per unit) and the item bank and setup. Units 2 and 4 import with generic file names (`part.js`,
  `part-2.js`) because their code blocks lack the header comments the later units have; they rebuild byte for byte all
  the same.
- **Unit 8**: lessons, unit page and case file are done and reviewed on the kit branch (its handoff says so); it is not on
  `main`; it has no slide decks yet; its unit page uses drawn bands in place of photos. The kit branch is 48 commits
  ahead of `main` and 45 behind, and another session is working on it.

## 6. Source of truth and the extraction test

**Where the content lives.**

| Units | Structured source | Where |
|---|---|---|
| 1 to 7 | None committed. The original generator was never committed (the kit's README says so). The published HTML is the only source. | `unitN/*.html` on every branch |
| 1 to 7, derived | `kit.py import N DIR` writes each unit in the kit's source layout. `kit.py roundtrip` rebuilds all 74 pages from it: **74 of 74 byte-identical** (measured). The 8 case files are not covered by `import`, but `kit.py`'s page reader rebuilds **8 of 8 byte-identical** once its lesson-code pattern accepts `case7` as well as `75`. | Kit at `2c2b37c` |
| 8 | Kit source, committed | `tools/pages-kit/src/unit8/` on the kit branch (moving) |
| 9 to 11 | Kit source, staged | `origin/staging/unit-9`, `-10`, `-11` |

So the extraction question reduces to: can the generator read the imported sources of the old units? I ran it on all of
them.

**How regular the markup is.** The old reading bodies use the same spreads, sections, two-level paragraphs, worked
examples, checks, models, Honors boxes and key boxes as Units 8 to 11. Share of reading blocks the unchanged generator
already has a block type for:

| Unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Known block types | 96.3 % | 86.5 % | 98.2 % | 95.6 % | 97.4 % | 93.8 % | 94.9 % | 98.9 % | 100 % | 98.0 % | 97.4 % |

Units 1 to 7 together: 2,751 of 2,910 blocks (94.5 %). Units 10 and 11 needed their own small `blocks.py` for the rest,
which is the same situation.

**Test 1: the generator unchanged.** Lessons 1.1 to 1.6, 3.1 to 3.4 and 7.1 to 7.6: 0 of 16 converted. Causes: diagram
figures, equation lines, labelled models without a prompt line, worked examples with two answer fields, mission tabs
without a `pickLabel`, and tabs that run their own activity.

**Test 2: two rounds of generic changes** in a scratch copy (23 lines in `convert.py`, 19 in `audit.py`, 3 in `dump.js`):
figures and equation lines as pass-through blocks, models without prompt, first answer field only, optional tab fields,
number-task lists, activity tabs skipped and counted.

| Unit | Lessons built | Audit on the built lessons | Why the rest did not build |
|---|---|---|---|
| 1 | 4 of 6 | 1,989 text blocks; 15 losses, all in skipped activity tabs | 1.5 paragraph count, 1.6 review sentence starters |
| 2 | 0 of 5 | | 2.1 to 2.4 have one review spread, not two; 2.5 swatch list |
| 3 | 4 of 4 | 2,653 blocks; 12 in activity tabs, 7 from my shortcuts (second answer field, tab-level choices) | |
| 4 | 1 of 5 | 613 blocks; 3 in activity tabs, 4 from shortcuts | 4.2 name-parts block; 4.3 to 4.5 openers with another figure type |
| 5 | 4 of 5 | 2,450 blocks; 6 in activity tabs, 3 from shortcuts (5.5: zero) | 5.2 equation inside a plain paragraph |
| 6 | 4 of 6 | 2,184 blocks; 2 in activity tabs | 6.2 model count, 6.3 a worked example without a worked answer |
| 7 | 5 of 6 | 2,486 blocks; 91 in activity tabs | 7.1 postulate list |
| 8 | 6 of 6 | 3,791 blocks; **zero losses** | |

Totals: 22 of 37 old lessons and 6 of 6 of Unit 8 built. 16,166 text blocks compared, 143 losses reported, every one of
them either an activity tab I skipped (129) or a shortcut I took (14). This is the evidence that the audit works on
extracted units: it found exactly what was dropped. Every remaining failure is a one-off block of one unit, the same kind
of work Units 10 and 11 needed.

**What needs hand work:** the 31 activities (the code moves unchanged, but each must be looked at in the new layout), the
8 case file pages, Unit 2's structure, and about a dozen one-off blocks (section 8).

## 7. Route

| | (a) New UI as a theme inside the pages kit | (b) Separate generator fed with extracted content |
|---|---|---|
| What it means | Move the generator into `tools/pages-kit/`, add `kit.py build N` with a choice of look, commit Units 1 to 7 as kit sources (`src/unit1` to `src/unit7`) | Keep the generator in `mockups/ui2/` (or `tools/lesson-ui/`), run `kit.py import` on the fly from a pinned kit commit |
| Units 1 to 7 | Same input in both: the imported kit source | Same |
| Two builds | Ends: one source format, one pipeline. The old-look build stays only to guard the legacy files until they retire | Continues: the kit builds old-look pages, the generator builds new pages, and `prep.py` keeps patching the kit from outside (page names, module registration) |
| Moving kit branch | Blocked until the kit is on `main`; it is 48 commits ahead and 45 behind, and another session owns it | Not blocked. Pin `2c2b37c`. The kit's own rule (`check` must stay 74 of 74) forbids changes to the modules Units 1 to 7 use, so a pin is safe |
| Editing content later | Edit the kit source, rebuild | After a unit's cut-over, the old HTML is still the source though students no longer see it. Confusing |

**Recommendation: (b) now, (a) as the end state.** Phases A and B run with the separate generator pinned to
`2c2b37c` (change `build.sh`'s default from the branch name to the commit). At each unit's cut-over, commit that unit's
kit-format source next to the generator: from then on it is the source of truth for that unit, and the old HTML is frozen
legacy. When the kit reaches `main`, move the generator and the committed sources into `tools/pages-kit/` in one step
(route a), re-pin, and prove it with the roundtrip and the audits.

**The alternative I rejected: restyle the old pages in place** (a shared stylesheet and script added to each page, the
mock's "layer 1"). It is cheaper but gives no one-page lesson, no task-at-a-time missions and no tablet layout, leaves
the course with two different lesson structures, and still means editing all 74 published pages, which breaks the kit's
byte check and the slide checks the same way.

## 8. Gap analysis: what the generator cannot render yet

| Gap | Where | How many | Size |
|---|---|---|---|
| Diagram figures inside sections (SVG must be copied as written: the HTML parser lowercases SVG names such as `viewBox`) | All units; most in Unit 4 | 61 blocks | M (one block type, then styling at four sizes) |
| Equation lines (`p.eqn`, `p.u6eq`, `p.u7eq`, `p.eqline`, and one `span.eqn` inside a paragraph) | Units 2, 3, 5, 6, 7 | 48 | S |
| Model with a label but no prompt line, or with neither | Units 1, 2, 5, 7 | 8 | S |
| Worked example with two or more answer fields | Units 2, 3, 4, 5 | 37 (10, 13, 11, 3) | M (needs a small design: two tasks in one example) |
| Worked example without a worked answer | 6.3 | 1 | S |
| Opener whose drawing is in another figure type (2.3's is not SVG) | 2.2, 2.3, 4.3, 4.4, 4.5 | 5 | S |
| Unit 2 structure: one review spread instead of two, 12 `h3` sub-headings, observation, postulate and law lists, a quotation, a check pair, a pigment swatch | 2.1 to 2.5 | 4 lessons, about 30 blocks | L |
| Other one-off blocks: review sentence starters (1.6), name parts (4.2), postulate list (7.1); count differences in 1.5 and 6.2 | 5 lessons | 5 | S each |
| Custom mission activities (own code, `mount(el, api)` with `store`, `reveal`, `done`, `next`) | Units 1 to 7 | 31 tabs | M for the host, S each |
| Lesson 2.1's older missions format: no tab order, a model-builder tab, a model shorthand for the naming task | 2.1 | 1 lesson | M |
| Several number tasks in one case | Units 2 to 6 | 30 cases (14 in Unit 5) | S |
| A tab's own choice set for the naming task | Units 2, 3, 4 | 18 tabs (7, 1, 10) | S |
| Scientific-notation mission answers (the generator stops on them) | Unit 5 | 14 | S to M |
| Named wrong-path messages | Unit 7 (gas module); Units 1, 5, 6 have wrong-value lists that only their tests use (a wrong answer shows the hint); Units 2 to 4 hint only | Unit 7: 68 lists | S (the adapter already matched 16 messages in 7.5) |
| Case file page | 8 units | 8 | L once, S per unit |
| Unit page with Reading, Slides, Missions, case file and blueprint links | 8 units | 8 | S to M |
| Slides switch per deck (on `main` only 4.1 to 4.5, 5.1 to 5.5 and 6.1 to 6.4 are linked; commit `5829fb4` switched the rest off on purpose) | Units 1 to 7 | 37 decks, 14 linked | S |
| Book view with the page turn (`assets/book-turn.js`) | All old readings | | Decision D6 |
| Already present in the new UI: two language levels, glossary with Spanish, Listen, Print, agree or disagree before and after, contents, themes; new: teacher view with codes | | | none |

## 9. Models and simulations

- **How they are written.** Each lesson's `sims.js` registers functions on `window.U2` (`U2.balloonSim(el, opts)` and so
  on), built from the kit's helpers (`simkit`, `view3d`, `elements`, `chem`, `gas` and others). The page mounts every
  element with `data-sim`.
- **Do they run under the new adapter unchanged? Yes.** The generator loads the kit modules, the unit's shared code and
  the lesson's models unchanged, plus one adapter fix for readouts. On converted old lessons the browser check pressed
  every control of every model: 7.3 (at 1366 x 657 and 768 x 1024), 7.5 and 3.2 passed in full; 1.2, 5.1 and 6.4 passed
  except one model each (`separator`, `moleScale`, `gallonScale`) where the check found no control it knows. These three
  need a look, probably drag-only controls. No width overflow at the sizes tried.
- **What needs rework.** Styling, not code: inputs inside models are not yet restyled (7.5 has four answer inputs 21 px
  high, under the 40 px target); the icon buttons from `claude/ui2-fixes` apply to kit controls only. The 31 activities
  need the host (section 8). Activities that lock a value until a task is solved (the 7.5 balloon stays at launch size
  until Task 4) keep working through the host's `reveal`.
- **Models that show answers.** I loaded every reading model of Units 1 to 8, pressed each button, chose each option and
  moved each slider through its range, and compared every number shown with every mission number answer of the same
  lesson (answers that are whole numbers under 10 left out).

  | | Number answers | Equal to a value some reading model shows | Of those, with 3 or more significant digits |
  |---|---|---|---|
  | Units 1 to 7 | 406 | 75 | 48 |
  | Unit 8 | 58 | 17 | 8 |

  These are candidates, not verdicts. 13 of Unit 7's are activity tasks that ask the student to read the model on
  purpose (7.2, 7.4, 7.5, 7.6), and most of Unit 8's are reading solubility curves. Others may be give-aways or intended
  look-ups; only a reading of each task can tell. For example: 1.5 asks for the densities of iron (7.87) and copper (8.96), which the density models show; 4.1 asks for
  electronegativity differences 0.86, 1.78 and 1.33, which the bond explorer shows; 2.3 asks for average atomic masses
  35.45, 10.81 and 63.55, which the isotope jar shows; 6.5 asks for 0.06007 mol, which the limiting-reactant bars show.
  The scan does not read numbers drawn inside a canvas, and Units 1 to 6 keep some activity answers inside code, so the
  true count may be higher.

  **How the move handles it.** The text and numbers move unchanged (your rule). The leak is not new: today the reading is
  one browser tab away from the missions; in the new page it is one click away. For each unit the step produces the
  classified list; you decide per case (decision D5). A lock needs a small change in that model's code and no text change.

## 10. Addresses and saved work

**Inbound links found.**

| From | Links to old reading or missions pages |
|---|---|
| Unit pages `unit1` to `unit7/index.html` | 74 (one Reading and one Missions per lesson) |
| Each reading page (its closing line) | 37, to its own missions page |
| `unit4/blueprint.html` | 10. The other blueprints link only inside themselves and to the unit page |
| Missions pages | The Case file tab links `casefile.html`; the top bar links the unit page |
| Slide decks | None. Decks link only to their unit page |
| Root `index.html` | Only `unitN/index.html` |
| QR codes or printed links | None in the repo (searched for QR and "scan"). The site is `texaschemistry.app`. Links posted in a learning system or printed on handouts cannot be seen from here: tell me if they exist |

**Tools that read the old page files from disk.** `kit.py check`, `import` and `roundtrip` read all 74 pages. On `main`,
the slide-deck checks of 9 lessons (5.1 to 5.5, 6.1 to 6.4; 21 files under `tools/slides-kit/parts/lessons/`) parse
`unitN/reading-N-M.html` for glossary cognates, molecule data and safety lines. Replacing those files breaks both. That
is why phase 1 leaves them byte-identical.

**Plan.**

- Phase 1, at each unit's cut-over: new `lesson-N-M.html` pages and a new unit page; old `reading-N-M.html` and
  `missions-N-M.html` stay as they are, so bookmarks, the Unit 4 blueprint, the kit check and the slide checks keep
  working, and an old page's "Unit home" leads to the new unit page. The old `casefile.html` is copied to
  `unitN/legacy/casefile.html` and replaced by the new case file (no tool reads it; only the unit page and the missions'
  Case file tab link it).
- Phase 2 (step D1, decision D4): copy the old pages to `unitN/legacy/`, point `kit.py` and the 21 slide-check files at
  the copies, then replace each old file with a small redirect page (GitHub Pages has no server redirects):
  `reading-N-M.html` to `lesson-N-M.html`, `missions-N-M.html` to `lesson-N-M.html#mission` (the new page already opens
  Missions on that address). Update the 10 links in `unit4/blueprint.html` only with your approval.

**Saved work.** Both schemes live in the same browser storage of the same site, so the new page can read the old keys.

| | Old pages | New pages |
|---|---|---|
| Prefix | `u2:<lesson code>:` (`75` for 7.5); case file `u2:case7:` (Unit 2: `u2:case:`); theme `u2:theme` | `ui2:u<unit>-<lesson>:` (`ui2:u7-5:`); settings `ui2:pref:` |
| Reading | `chk` (check results by item), `ag` (agree or disagree, before and after), `simple`, `mode`, `pageAnchor` | `chk:<item>`, `agree`, `agree2`, `agShown`, `we:<example>`, `seen`, `sec` |
| Missions | `mprog` (per case: naming, decide and number tasks, with first-try flags), `mtab`, `cdone` (activity progress), `built` (2.1), and at least 15 activity keys (`u11hunt`, `u12lab`, `u61bench`, `u71sort`, `u73rec`, ...) | `mc:<case>` (per task: done, tries, value), `mk`, `caseI` |
| Settings | `u2:theme` | `ui2:pref:theme`, `fs`, `paged` |

The importer (step A8) merges old into new on every load and never deletes: a check answered right stays right, a case
task solved stays solved, first-try flags become the try count, theme carries over. Activities keep reading their own old
keys through the host, so their progress carries without conversion. Saved work stays per browser and per device, as
today.

## 11. Verification

- **Fidelity, per lesson.** The audit needs a source; for extracted units it is the imported kit source and the data read
  from the live pages. `roundtrip` proves that source rebuilds the live pages byte for byte, so the audit compares the new
  page with what students see today. Gate: zero losses.
- **What the audit must learn first:** activity tabs (their data, and a hash proving their code is loaded unchanged), case
  file pages, every `wrong` list and named message, and several number tasks per case.
- **Feedback comparison (new, step A5).** For every worked example, check and number task: enter the answer, each listed
  wrong value and a stray value on the old page and on the new page, and compare the message shown. This covers what a
  text audit cannot: that the same input gives the same verdict and words.
- **Browser check (`check.js`).** It answers every task wrong then right, presses every model control, measures width
  overflow and tap targets, reloads and checks saved answers. It must run at 768 x 1024, 1024 x 768, 1280 x 720 and
  1920 x 1080; it has no dark-theme run yet, so add one.
- **Kit and slides.** After each cut-over: `kit.py check` 74 of 74, and the slide checks of the affected unit.
- **Real devices (cannot be done here: only Chromium runs in this environment).** An iPad (Safari), an Android or other
  tablet, a school Chromebook (load time of pages near 1 MB with three.js, WebGL support), a 15-inch laptop at 150 %
  scaling, a large monitor. On each: touch and drag in every activity, Listen voices, printing, and whether saved work
  survives the school's browser profile.

## 12. Order and size

**Order:** pilot Unit 7, then 8, 6, 5, 3, 1, 4, 2.

- **7 first** because lesson 7.5 has the hand-built mock to compare against, Unit 7 carries every hard gap at once
  (7 activities, named wrong paths, 3D, case file, model-reading tasks), and 5 of its 6 lessons already convert.
- **8 next** because, with the step A3 changes, it converts 6 of 6 with zero losses and needs only its case file
  (and decision D3).
- **6 and 5** share Unit 7's generation of modules (`chem`, `sci`, 3D).
- **3** converts 4 of 4 and has no 3D.
- **1 and 4** have more activities and one-off blocks.
- **2 last** (decision D8).

**Size per unit, in sessions:** 7: 3 (pilot); 8: 1; 6: 2; 5: 2; 3: 1.5; 1: 2.5; 4: 3; 2: 4 to 5. Phase A: about 8
(A6 the largest). Phase D: 1. Leak lists: about 1 in total. **Total: about 30 sessions, range 25 to 40.** For reference,
Units 9 to 11 (14 lessons, with ready sources and no activities) took 21 commits over about 26 hours.

**In parallel:** A2 with A3; A7 and A8 beside A4 to A6 (they touch different code); after the pilot, units in separate
sessions, each in its own `units/<N>/` folder, as Units 10 and 11 were. A3, A4, A5 and A6 all change `convert.py` and
`app.js`, so they run one after another.

**Rollback:** phase A changes only the generator: revert. Each cut-over is one commit that adds pages and replaces the
unit page and case file; the old reading and missions files are never touched in phase 1, so reverting that commit
restores the unit exactly.

## 13. Risks, ranked

| # | Risk | What would trigger it | What to do |
|---|---|---|---|
| 1 | Loss of text or feedback in parts the audit does not cover yet | An activity, a case file brief or report, or a named wrong path renders differently while the audit passes | Steps A4 to A6 extend the audit, hash activity code, and add the feedback comparison test; no cut-over without it |
| 2 | Slide-deck checks or the kit's byte check break | Anyone edits or replaces an old reading or missions file | Phase 1 never touches them; phase 2 repoints the tools first |
| 3 | Answers shown by models are one click from the missions | Students find the value in the Read tab | Per-unit list and your decision per case (D5); locks need no text change |
| 4 | The kit branch moves under the migration | The other session changes `import`, the page reader or a module | Pin `2c2b37c`; the kit's 74-of-74 rule protects the modules; re-pin only with roundtrip and audits |
| 5 | Saved work lost or split | Importer bug, or a student works on both old and new pages | Merge on every load, never delete; test from real saved states |
| 6 | Pages slow on tablets and Chromebooks | Pages near 1 MB with three.js inline | Measure on devices; shared module files (D9) |
| 7 | Unit 2 costs more than it is worth | Its irregular markup | Last, with a decision point (D8) |
| 8 | Students see the look change in the middle of a unit | Cut-over while the unit is taught | Cut over between units (D11) |
| 9 | Conflicts with the generator work in flight | `claude/ui2-fixes` lands late or changes the same lines | Start A1 only after it lands |
| 10 | Defects carried over from the old pages | Old bugs such as the 6.1 and 6.2 "undefined" vocabulary button | Fix display defects without text change; list the rest (D12) |

## 14. What I did not check

- The `claude/ui2-fixes` changes: that branch was not on the remote when I looked. The plan assumes they land as
  described.
- Any real device, Safari or Firefox; performance; printing of the new pages.
- Any of the 31 activities or the 8 case file pages inside the new UI (the host does not exist yet).
- The three models with unrecognized controls (`separator`, `moleScale`, `gallonScale`).
- Lessons not converted in test 2 (all of Unit 2, 4.2 to 4.5, 1.5, 1.6, 5.2, 6.2, 6.3, 7.1) beyond the block profile.
- Numbers drawn inside canvases, and activity answers kept inside code, in the leak scan.
- Links outside the repo (learning system, printouts) and the origin of the unit-page photos.
- Whether the old content is correct. The plan moves it as it is.

## 15. How the numbers were measured

All scripts ran in a scratch folder outside the repo and are not committed. In order:

1. `git archive 2c2b37c` into a scratch folder; `kit.py check` (74 of 74), `kit.py import 1` to `7`, `kit.py roundtrip`
   (74 of 74); the case files through `kit.recipe` with the lesson-code pattern relaxed to `\w+` (8 of 8).
2. A block profiler that classifies every reading block of Units 1 to 11 the way `convert.py` does (section 6 table).
3. A Playwright dump of every old missions and reading page: tab kinds, cases, number tasks, scientific-notation answers,
   wrong-path modules, item banks, glossary sizes; and of the 8 case files.
4. A copy of `mockups/ui2/` with the generic changes of section 6, run lesson by lesson, then `audit.py` and `check.js`
   on the pages it built.
5. A Playwright scan that drives every reading model's controls and compares the numbers shown with the same lesson's
   mission answers (section 9).
6. `git grep` on `main` and the kit branch for links to old pages, for tools that read them, for QR codes, and for the
   storage keys in the kit modules and lesson code.
