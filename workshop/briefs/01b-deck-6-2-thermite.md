# Brief 01b: Deck 6.2 fix round (slide 18's thermite scene: charge badges)

Step: 01b · Kind: fix · Lesson: 6.2 · Effort: high · Time box: about one hour, the items below only; no refactoring, no other change

## Goal
On slide 18, every charge badge of the thermite scene reads as its own ion's at every key (`thermite/start`, `break`, `move`, `form`; slide 18 frames 0 to 5). No badge sits between two other particles, and `BADGE_EXC` is empty. Everything else stays as built in 01a (deck md5 56cce258): stages, wording, frames, minutes, letters, the other scenes, slide 17, the equation stages.

## Why (review 01a, F5)
Badges alone could not do it, as your report showed. On the deck as it stands:
- Frames 0 and 1 (`start`): the lower Fe³⁺'s "3+" sits straight under its ion, on the line between the two neutral Al atoms and level with them. It still reads "Al 3+ Al".
- Frames 3 to 5 (`form`), and frame 2 (`move`): the lower Al³⁺'s "3+" sits under its ion, between the two neutral Fe atoms. On the frame whose caption says "two iron atoms", it reads as an iron charge. That is the misreading this slide must not invite.
- The five `BADGE_EXC` entries are all thermite badges.

## Read first
`workshop/reviews/01a-deck-6-2.md` (F5 and the rulings on your open questions); plan `workshop/plan/6-2.md` section 4, rule 4 and the `thermite` row (the reading's arrangement of Fe₂O₃, ions touching, the Al atoms below it, every move reported); your report 01a, item 4.

## Build
1. **Particle moves, thermite only.** You may move the two Al atoms at `start` and `break` (and their path to `move`) and the two Fe atoms at `move` and `form`: outward, lower, or both. You may also re-place badges anywhere in this scene.
   - The Fe₂O₃ unit at `start`/`break` and the Al₂O₃ unit at `move`/`form` keep the reading's arrangement and their touching ions (rule 4). Al³⁺ still takes each Fe³⁺ place at `form`.
   - The atom map, the tally, the scale (0.47 px per pm) and the radii stay. If the room cannot hold the spread at 0.47, report it with the numbers before you change the scale.
   - Every scene rule still holds at every key:
     - gaps of 12 px or more, and 60 px or more between separate particles at `start` and `form`;
     - 85% of every disc visible, and every symbol whole;
     - motion of 1.0 s or more per segment, at 400 px/s or less;
     - the regroup entry rule;
     - the scene inside its room on every frame (frames 3 to 5 share the panel with the equation and tally);
     - the overlap check at 0.
   - List every moved particle with its old and new position in pm and px.
2. **Assertions** in `scratch-check.js` and `chem.js`, for every thermite badge at every key:
   - (a) the one-third rule with no exception: `BADGE_EXC` empty;
   - (b) "not between": for every pair of other spheres in the scene, the segment joining their centers passes no closer to the badge's center than the badge's radius plus 12 px.
   - Run (b) on every other scene at every key too, and list its results there with the frames. Do not fix those; report them only.
   - Show (b) failing on the 01a build (the lower Fe³⁺ at `start`, the lower Al³⁺ at `form`), then passing.
3. **Bench.** Re-run `scratch-check.js` on the scratch deck, and the bench suite (light) with `--only walk,back,fonts,render3d,layout,zoom`, for the thermite stages at least. Every assertion must PASS, with overlap 0.
4. **Build and suite.**
   - Run `python3 tools/slides-kit/build.py 6 2`.
   - Then run `python3 tools/slides-kit/suite.py 6 2 --theme light --out <scratch>/kit-out-62b`, matrix off.
   - The result must be 16 of 17 PASS, with the same 14 xcheck lines failing and no others.
   - After `build.py --all`, the eight other decks must keep their md5s. Hash only the eight decks by name, not with a glob.

## Verify and artifacts
Under `workshop/artifacts/01b/`:
- the suite summary, with every audit's log and JSON;
- the scratch-check output, with the new assertions and the failing run on the 01a build;
- the thermite badge table before and after: each badge's own gap, its nearest other gap, its ratio, and the (b) clearance;
- the moved-particle list;
- full frames as JPEG of s18 f0 to f5;
- a contact sheet of slide 18 (JPEG, 800 KB or less).

No PNGs, no per-press folders.

## Constraints
- Files allowed to change:
  - `tools/slides-kit/parts/lessons/6-2/**`;
  - `unit6/slides-6-2.html`, by `build.py` only;
  - `workshop/reports/01b-deck-6-2-thermite.md`;
  - `workshop/artifacts/01b/**`.
- No shared part, audit, `build.py`, `suite.py`, registry, blueprint, other deck or other lesson's parts. Do not loosen a gate.
- No git state changes. Do not edit `workshop/status.md`, `log.md`, `briefs/`, `reviews/`, `plan/` or `lessons/`. Never open `unit6/old-slides/slides-6-2.html` or the other rejected decks.
- `<scratch>` is `/tmp/claude-0/s/109628809460/scratchpad/impl01`. Keep `<scratch>/progress.md` current.

## Report
Follow `workshop/templates/report.md` and write `workshop/reports/01b-deck-6-2-thermite.md`. Include:
- the moves;
- the badge table;
- the assertions with their failing and passing runs;
- the (b) results on the other scenes;
- the suite table with verdict lines;
- the deck's md5, size and line count;
- the eight other md5s;
- `git status --short`;
- deviations and open questions.

Then stop.
