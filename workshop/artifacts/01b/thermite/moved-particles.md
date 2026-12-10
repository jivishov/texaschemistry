# Thermite scene (slide 18): moved particles, brief 01b item 1

Scale 0.47 px per pm, view yaw 10° pitch 14° (unchanged); radii unchanged (Al 113.7 px, Fe 124.1 px, O 62 px across).
pm = scene position (the reading's entry plus the instance move in `SCN.thermite.moves`, sims.html and facts.js).
px = one scene frame for both builds (the Fe₂O₃ unit's axis at x 355.4, the upper Fe³⁺ at `start` at y 177.3);
projection at z = 0: x_px = 355.4 + 0.46286·x_pm, y_px = 252.5 − (0.45604·y_pm + 0.01974·x_pm).
The deck places each build's scene in its room on its own: the 01a probe shows Al (5.0) at `start` at (193.7, 380.4), the 01b probe at (177.2, 354.7).

| atom | keys | instance move, old → new | pm old | pm new | Δ pm | px old | px new | Δ px |
|---|---|---|---|---|---|---|---|---|
| Al (5.0) | start, break | r5 [-593.2, -372] → [-625, -287] | (-353.2, -297) | (-385, -212) | -31.8, +85.0 | (191.9, 394.9) | (177.2, 356.8) | -14.7, -38.1 |
| Al (6.0) | start, break | r6 [113.2, -222] → [145, -137] | (353.2, -297) | (385, -212) | +31.8, +85.0 | (518.9, 381.0) | (533.6, 341.6) | +14.7, -39.4 |
| Fe (0.0) | move, form | p5 [-593.2, -372] → [-625, -325] | (-353.2, -297) | (-385, -250) | -31.8, +47.0 | (191.9, 394.9) | (177.2, 374.1) | -14.7, -20.8 |
| Fe (1.0) | move, form | p6 [113.2, -222] → [145, -175] | (353.2, -297) | (385, -250) | +31.8, +47.0 | (518.9, 381.0) | (533.6, 358.9) | +14.7, -22.1 |

Each move is outward (31.8 pm) and up (85 pm for Al, 47 pm for Fe): see the report's deviation 1 for why not lower.
No other particle moved. The Fe₂O₃ unit (start, break) and the Al₂O₃ unit (move, form) keep the reading's arrangement and touching ions;
each Al³⁺ takes an Fe³⁺ place at `form`. Regroup bends of the break → move segment re-tuned (sims.html `SCN.thermite.bends["1"]`):

old: {"0.0":[-35,-114,-87,-70],"1.0":[111,-98,169,-8],"2.0":[-154,-127,-202,-82],"3.0":[112,-126,13,-80],"4.0":[34,-15,0,0],"5.0":[96,20,35,27],"6.0":[-12,61,0,52]}
new: {"0.0":[-66,-148,-58,-36],"1.0":[73,-125,42,-67],"2.0":[-192,-86,-192,-133],"3.0":[142,-153,43,-42],"4.0":[0,-52,0,8],"5.0":[49,27,77,51],"6.0":[-8,65,-5,52]}

Scene box (union of the four keys, badges and regroup paths): 01a 512.6 × 426.8 px; 01b 490.3 × 423.1 px; room 717 × 429 (frames 0 to 3), 717 × 469 (frames 4 and 5).
Smallest gap between separate particles at start 64.6 px (Fe³⁺ 1.0 / Al 6.0), at form 69.5 px (Al³⁺ 6.0 / Fe 1.0).
