# Step 02 (1.2) progress

Brief: `workshop/briefs/02-final-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl02/` (subfolders per item).
Branch `claude/workshop-unit1-1-2`, started at aaef2cd9 (clean tree).

| Item | State | Last passing check | Commit |
|---|---|---|---|
| 0 reference md5s | done | `build.py --all` exit 0, 34 decks; `md5sum -c md5-merged.txt` 34 OK; 1.2 = 246e4ac5673ff6e13181698c3f071418; tree clean | 03f15b99 |
| 1 xcheck before the blueprint | done | walk light 193 of 193 at rest; xcheck 76 of 94, 18 FAIL; sorted PASS/FAIL lines = 01b's (diff empty) | e0e87b15 |
| 2 blueprint numbers | done | numstat 10 10; md5 1418df55…, 65,228 bytes; diff vs HEAD = ref/blueprint-expected-diff.txt (cmp equal); LF, UTF-8; xcheck 1.2 100 of 100, 1.1 120 of 120 (1.1 before: 120 of 120, by hand on the HEAD copy) | (this checkpoint) |
| 3 stale CSS comment | | | |
| 4 Slides links, unit.json | | | |
| 5 dark theme | | | |
| 6 final suite | | | |
| 7 zoom probe in the repo | | | |
| 8 fixes recheck | | | |
| 9 rebuild check, handoff, README | | | |

Next step: item 3, the stale CSS comment in `parts/lessons/1-2/css.css` lines 197 to 199, then `build.py 1 2`.
