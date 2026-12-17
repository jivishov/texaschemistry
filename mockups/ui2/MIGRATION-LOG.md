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
| D5 | Answers shown by models: carried over unchanged; a classified list per unit. No number changed, nothing locked. |
| D6 | Book view with page turn: dropped, as in Units 9 to 11. |
| D7 | Case file: one page per unit. |
| D8 | Unit 2: last; stop before it and report the cost per irregular lesson measured on Units 1 and 4. |
| D9 | Shared script files: everything inline, one file per page. Page sizes reported. |
| D10 | Pictures: drawings stay, marked pending, every slot in `image-manifest.json`. Tiles of Units 1 to 7 reuse the photos of the live unit pages unchanged; Unit 8 uses its drawn placeholders. Nothing from the web. |
| D12 | Display defects without text change are fixed; content issues are listed; no content is changed. |

## A1. Baseline

- `build.sh` now defaults to the kit at commit `2c2b37c` instead of the branch name.
- Units 9, 10 and 11 rebuilt with it: the pages are byte-identical to the ones committed at `e9ad43f` (the branch tip
  then only differed in Unit 8 sources).
- Audit: Unit 9 3,353 text blocks, Unit 10 2,949, Unit 11 2,323; 0 missing. Frames: 17 pages, all three ways, no error.
- `check.js` at 1366 x 657: 14 of 14 lessons pass.
