Orchestrator's reference run for brief 02 (2026-12-24), on deck 1.1 a9933b963fbcb75008d6b201de9db305 (commit 708da17).
xcheck.js is main's own (base 1b1b50e, no "unit1" form); the 1.1 config is the registry entry with "form": "unit6" (R1).

blueprint-scratch-diff.txt
  diff of unit1/blueprint.html (md5 b57939b58ed3603d4ec29cb92029e962, 65,135 bytes, LF) against the scratch copy with the
  eleven edits of brief 02 item A6 (md5 d1bd3c1449a6ec64a8fe4f83df0d68c5, 65,188 bytes, LF): 11 lines changed.
dry-form-unit6-current-blueprint.txt, dry-form-unit6-scratch-blueprint.txt
  node audits/xcheck.js --dry for 1.1 with form "unit6": every item found on both; only the l11 numbers differ.
xcheck-11-form-unit6-current-blueprint.txt
  the full cross-check on today's blueprint: 92 of 116, 24 FAIL. Its PASS/FAIL lines equal artifacts/01/xcheck/xcheck-v1.log
  (form "unit1") line for line, so form "unit6" reads the Unit 1 blueprint exactly as the "unit1" form did.
xcheck-11-form-unit6-scratch-blueprint.txt
  the full cross-check on the scratch copy: 120 of 120.
