# Step 01a (fix 1.2) progress

Implementer: in-session agent, brief `workshop/briefs/01a-fix-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl01a/`.
Started 18:26 UTC. Time box 2.5 h (to about 20:56 UTC).

- State at checkpoint A (about 19:00 UTC): all seven items are in the parts; the repo deck rebuilt (md5 e7d726bb83d81b2038e3916a5acbd08b).
  Not yet run: the full suite, the probes (orphan12 extended, nowrap12, ck12b), rebuild27, the sheets and the report.
- Item 1 (13.8): done. css.css `.s13b:has(>#s13-thread.on)>#s13-w{display:none}`: on the thread frame the band holds only the
  thread line, so the tree takes the empty band; 13.7 pixel-identical, 13.9 differs by one anti-aliased pixel of the timer border.
  chem.js guard (d), ported from spill01.js: on the old deck it flags exactly s13 f8's two boxes (19 px); on the new deck none
  (236 checks PASS, chem on `<scratch>/d2.html`).
- Item 2 (slide 12's check): done in gen_slides.py; chem.js `OWN['own-12']` checks it as a bank item; the CUT entry from u12-s4 removed.
- Item 3 (dish B water): done in sims.html (2 iron atoms, pair 2 standing beside them, the water at (526, 49) turned 130°, the
  rust outline on modelB a hull grown 8 px); facts.js (2 Fe, key iron/oxygen/hydrogen, the water's place, joined to nothing, outside
  the outline); scratch-check.js one new assertion. Bench `<scratch>/bench1.html`: scratch-check PASS 475; bench suite 3 of 3
  (`<scratch>/bench1s`). Placement search: `<scratch>/dishb.js`, `dishb2.js`.
- Item 4 (slide 2's footer "Reading §1.2 opener"), item 5 (Q3 options; slide 24 and chem.js PN), item 6 (`.mission span` balanced),
  item 7 (#s14 in the bank-label rule): done in the parts; to verify with the probes.
- Checkpoint A pushed (4e21a347). Full suite `<scratch>/suiteA` on that deck: 21 of 23; xcheck the 18 of step 01 (same lines),
  and readability: slide 12 had 40 words at frame 8 (the brief's stem, options and answer line together). Fixed by the deck's own
  convention: the stem steps back on the answer frame (gen_slides.py, hide='s12-q'). Deck rebuilt: md5 e9ac2d9967868865b2498aede20dc71f.
- Probes on e7d726bb (slide 12 f8 differs only by the stem): orphan12x 0 of 1121 blocks (the old deck: 1, slide 26 "methods");
  nowrap12 no flag (193 frames, 813 zoom states, 3018 footer texts); ck12b all fit; bank12 slides 13 and 14 label row + one chip row;
  no ellipsis; rebuild27 27 of 27 same md5.
- Final (20:30 UTC): suite `<scratch>/suiteB` on e9ac2d99: 22 of 23, xcheck the same 18 lines; xc12 on its walk 100 of 100;
  chem PASS 236 (spill guard 807 box-frames, none); orphan12x 0 of 1120; nowrap12 no flag; ck12b 50 of 50; rebuild27 27 of 27.
  Sheets, bench sheet and frames in this folder; report `workshop/reports/01a-fix-1-2.md`. State: done, final commit next.
