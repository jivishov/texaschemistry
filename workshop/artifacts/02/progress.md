# Step 02 (1.2) progress

Brief: `workshop/briefs/02-final-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl02/` (subfolders per item).
Branch `claude/workshop-unit1-1-2`, started at aaef2cd9 (clean tree).

| Item | State | Last passing check | Commit |
|---|---|---|---|
| 0 reference md5s | done | `build.py --all` exit 0, 34 decks; `md5sum -c md5-merged.txt` 34 OK; 1.2 = 246e4ac5673ff6e13181698c3f071418; tree clean | 03f15b99 |
| 1 xcheck before the blueprint | done | walk light 193 of 193 at rest; xcheck 76 of 94, 18 FAIL; sorted PASS/FAIL lines = 01b's (diff empty) | e0e87b15 |
| 2 blueprint numbers | done | numstat 10 10; md5 1418df55…, 65,228 bytes; diff vs HEAD = ref/blueprint-expected-diff.txt (cmp equal); LF, UTF-8; xcheck 1.2 100 of 100, 1.1 120 of 120 (1.1 before: 120 of 120, by hand on the HEAD copy) | 35fe4b50 |
| 3 stale CSS comment | done | `build.py 1 2`: md5 7a25f0d10558a0a11cfa0a82c3cc5f5e, 336,379 bytes, 2,906 lines; deck-diff.txt shows only the two comment lines | e86415c9 |
| 4 Slides links, unit.json | done | unit.json parses; 3 files, 1 line each; Chromium 1280 × 800: both links open `unit1/slides-1-2.html#1.0`, slide 1 shown, 26 slides, no page error (`links/links-check.txt`) | (this checkpoint) |
| 5 dark theme | | | |
| 6 final suite | | | |
| 7 zoom probe in the repo | | | |
| 8 fixes recheck | | | |
| 9 rebuild check, handoff, README | | | |

Next step: item 5, the dark suite `suite.py 1 2 --theme dark --strict-gaps --small-screens-warn --out <scratch>/dark02` (run in background), then the sheets by eye and contrast.txt.
