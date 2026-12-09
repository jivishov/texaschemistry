# Review 02b: The teacher's remark on slide 18 (the scene ran backward before it started), and the same on slide 17

Step: 02b · Report: `reports/02b-fixes-6-1.md` (the in-session agent, high effort; one run with 02a) · Verdict: **accepted**.

All three items of brief 02b are met:
- **The cause.** The lesson gives every stage without a scene the form key (`key: 3`) in its parameters. The lesson's `regroup()` sent a Next from such a stage into a scene down the runtime's ordinary tween, which ran the key from 3 back to 0 in about 0.9 s.
- **The fix** is two lines in `regroup()` (`sims.html`), lesson parts only; the shared runtime is unchanged:
  - a scene stage entered from a stage that does not draw that scene draws its own key at once;
  - an earlier key of the same scene is also drawn at once, so a scene only runs forward.
- **The transition table** lists 41 transitions. Only s17 f5 → f6 and s18 f2 → f3 behave differently from step 02.
- **The timed assertion** passes on the deck and fails on the step 02 deck.
- **The handoff** has the one sentence.
- **Suite:** 23 of 23, shared with 02a.

## Verified by the orchestrator (not from the report)
1. **The code.** The two lines sit in the wrapped `set` before the fade branch, after the Back and instant paths, which are unchanged. Forward presses within a scene still build the regroup plan. A press to a stage without a scene still fades.
2. **Replayed in a browser by the orchestrator's own script** (Next by keyboard, shots of the animation at 0, 80, 160, 300, 500, 800, 1200 and 2000 ms; `rep.js` in the orchestrator's scratch), on the deck and on the step 02 deck:
   - **slide 18 f2 → f3:**
     - the deck shows 2 Mg + O₂ from 0 ms and holds it;
     - the step 02 deck shows the MgO ions at 0 to 160 ms, then runs back. That is the teacher's remark, reproduced;
   - **slide 17 f5 → f6:**
     - the deck shows 2 Na + 2 H₂O from 0 ms and holds it;
     - the step 02 deck runs back, as before.
   - On the deck, the shots differ only during the first 160 ms. In those shots the caption band below the animation fades in, as on every frame; the animation is still. From 300 ms the shots are byte-identical.
   - **Back s18 f4 → f3:** one image at every moment (a cut to the start key).
   - **Forward s18 f3 → f4 and s17 f6 → f7:** the regroup runs forward to form in three segments and ends at `mgo/form` and `sodium/form`.
3. **Chem, run by the orchestrator** (shared with review 02a item 5):
   - on the deck, the four entry rows read "0 px, 0 px, 0 px, 0 px, 0 px from the key; 0 runs of motion" for slides 6, 11, 17 and 18;
   - on the step 02 deck, slides 17 and 18 fail:
     - slide 17: "not drawn" at 0 ms, then 138.8 to 135.6 px off;
     - slide 18: "not drawn" at 0 ms, then 143.2 to 134.2 px off;
   - slides 6 and 11 pass on both decks, as the brief's reproduction found.
4. **Rebuild, deck diff and suite record:** as in review 02a items 2, 3 and 7.

## Deviations (report 02b)
1. **A cut, not a fade, into a scene:** accepted. The brief asked for the key "at once". The equation and tally of `sodium/start` and `mgo/start` now appear with the scene instead of fading in over 0.9 s. The caption band still fades as on every frame. Listed in `FINAL.md` as a judgment call.
2. **The backward guard is not reached by any Next:** accepted. It is the brief's "only forward" rule, for jumps.
3. **No bench row:** accepted. The check needs the deck's frame sequence, and it runs in `chem.js` on every suite.

## Open questions, decided
1. **Fades into stages without a scene stay.** They show no scene key, so the teacher's rule does not reach them.

## Findings
None.
