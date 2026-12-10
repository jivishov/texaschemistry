# Thermite badges, before (01a build) and after (01b build)

Measured by tools/thermprobe.js on the scratch decks (badge discs as painted by the layout instrument; spheres by facts.js projection; edge-to-edge gaps; disc radius 31 px).
(a) passes when own gap <= nearest other gap / 3. (b) margin = least distance from the disc centre to any segment joining two spheres outside the badge's particle, minus the disc radius; passes at 12 px or more.
`break` has the positions of `start` and the same badges (fixPass runs on each key; the press start -> move passes through it; chem.js measures it on the deck frames).

| key | badge | 01a own gap px | 01a nearest other px | 01a ratio | 01a (b) margin px | 01b own gap px | 01b nearest other px | 01b ratio | 01b (b) margin px |
|---|---|---|---|---|---|---|---|---|---|
| start | Fe³⁺ (0.0) | 15 | 45.1 (3.0) | 0.333 | 32.8 (4.0–6.0) | 15 | 45.1 (3.0) | 0.333 | 23.6 (4.0–6.0) |
| start | Fe³⁺ (1.0) | 15 | 76 (5.0) | 0.197 | -13.3 (5.0–6.0) FAIL | 15 | 45.9 (6.0) | 0.327 | 13.3 (5.0–6.0) |
| start | O²⁻ (2.0) | 16 | 49.2 (0.0) | 0.325 | 35.3 (4.0–5.0) | 16 | 49.2 (0.0) | 0.325 | 18.6 (4.0–5.0) |
| start | O²⁻ (3.0) | 16 | 48.1 (0.0) | 0.333 | 34.8 (4.0–6.0) | 16 | 48.1 (0.0) | 0.333 | 17.2 (4.0–6.0) |
| start | O²⁻ (4.0) | 16 | 26.3 (0.0) | 0.608 FAIL | 88.3 (0.0–1.0) | 16 | 49 (0.0) | 0.327 | 111.1 (0.0–1.0) |
| move | Al³⁺ (5.0) | 14.2 | 41.7 (4.0) | 0.341 FAIL | 22.5 (1.0–4.0) | 14.3 | 46.4 (4.0) | 0.308 | 16.4 (1.0–4.0) |
| move | Al³⁺ (6.0) | 14.2 | 48.7 (1.0) | 0.292 | -0.7 (0.0–1.0) FAIL | 14.2 | 51.8 (1.0) | 0.274 | 15.4 (0.0–1.0) |
| move | O²⁻ (2.0) | 16 | 50.4 (5.0) | 0.317 | 31.5 (0.0–4.0) | 16 | 50.4 (5.0) | 0.317 | 20.2 (0.0–4.0) |
| move | O²⁻ (3.0) | 16 | 49.3 (5.0) | 0.325 | 31.4 (1.0–4.0) | 16 | 49.3 (5.0) | 0.325 | 19.5 (1.0–4.0) |
| move | O²⁻ (4.0) | 16 | 43.2 (5.0) | 0.370 FAIL | 100.1 (0.0–5.0) | 16 | 48.6 (5.0) | 0.329 | 105.4 (0.0–5.0) |
| form | Al³⁺ (5.0) | 14.2 | 32.8 (4.0) | 0.433 FAIL | 29 (1.0–4.0) | 14.1 | 43.3 (2.0) | 0.326 | 23.5 (0.0–4.0) |
| form | Al³⁺ (6.0) | 14.2 | 44.9 (1.0) | 0.316 | -21.7 (0.0–1.0) FAIL | 24.2 | 82.7 (1.0) | 0.293 | 12.1 (0.0–1.0) |
| form | O²⁻ (2.0) | 16 | 51.5 (5.0) | 0.311 | 29.8 (0.0–4.0) | 16 | 51.5 (5.0) | 0.311 | 18 (0.0–4.0) |
| form | O²⁻ (3.0) | 16 | 50.3 (5.0) | 0.318 | 29 (1.0–4.0) | 16 | 50.3 (5.0) | 0.318 | 16.5 (1.0–4.0) |
| form | O²⁻ (4.0) | 16 | 27.7 (5.0) | 0.578 FAIL | 84.6 (0.0–5.0) | 16 | 49.9 (5.0) | 0.321 | 106.8 (0.0–5.0) |

Before: (a) fails 5 (the five former BADGE_EXC entries), (b) fails 3. After: (a) fails 0, (b) fails 0; largest ratio 0.333, smallest (b) margin 12.1 px.

## Badge centres (scene frame of each build, px)

| key | badge | 01a at | 01b at |
|---|---|---|---|
| start | Fe³⁺ (0.0) | (455, 117.1) | (475.8, 129.6) |
| start | Fe³⁺ (1.0) | (357.1, 391.1) | (431.9, 389.1) |
| start | O²⁻ (2.0) | (218.1, 192.9) | (238.9, 205.4) |
| start | O²⁻ (3.0) | (496.2, 187) | (516.9, 199.5) |
| start | O²⁻ (4.0) | (279.1, 72.4) | (448.6, 52) |
| move | Al³⁺ (5.0) | (445.5, 104.4) | (468.9, 121.4) |
| move | Al³⁺ (6.0) | (383.5, 402.6) | (421, 409) |
| move | O²⁻ (2.0) | (221.7, 182.8) | (242.4, 195.3) |
| move | O²⁻ (3.0) | (492.6, 176.4) | (513.4, 188.9) |
| move | O²⁻ (4.0) | (279.1, 50.1) | (300.2, 55.8) |
| form | Al³⁺ (5.0) | (445.5, 111.7) | (282.9, 138.2) |
| form | Al³⁺ (6.0) | (383.5, 381.6) | (387.7, 407.2) |
| form | O²⁻ (2.0) | (222.5, 198.8) | (243.3, 211.4) |
| form | O²⁻ (3.0) | (491.8, 193.6) | (512.5, 206.1) |
| form | O²⁻ (4.0) | (279.1, 77.4) | (307.2, 57) |
