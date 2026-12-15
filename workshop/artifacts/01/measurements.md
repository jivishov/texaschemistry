### Scenes: scale, spheres, sizes per key

| Scene | Scale (px/pm) | Why | Smallest sphere | Floor for 60 px | Box per key (w × h px) | Sphere diameters (px) |
|---|---|---|---|---|---|---|
| silver | 0.52 | largest that fits the wide room at every key (6.2's scene) | 68.6 | 0.455 | start 703 × 173; break 703 × 173; move 704 × 173; form 703 × 173 | Ag 150.8, N 73.8, O 68.6, Na 172.6, Cl 106.1 |
| vinegar | 0.968 | the deck's 0.968 (H at 60 px): full-width band at 6.1's placement | 60 | 0.968 | start 1146 × 441; break 1146 × 441; move 1151 × 451; form 1151 × 451 | O 127.8, C 147.1, C 141.3, H 60, Na 321.4 |
| copper | 0.68 | largest that fits 717 × 429 at every key | 179.5 | 0.227 | start 632 × 330; break 632 × 330; move 391 × 425; form 391 × 425 | Cu 179.5, Ag 197.2 |
| halogen | 0.48 | largest that fits the room with the chips (6.2's scene) | 97.9 | 0.294 | start 712 × 394; break 712 × 395; move 695 × 404; form 695 × 403 | Cl 97.9, K 194.9, Br 115.2 |
| mgo | 0.79 | largest that fits at every key (6.2's scene) | 104.3 | 0.455 | start 694 × 223; break 694 × 225; move 712 × 224; form 694 × 223 | Mg 222.8, O 104.3 |

### Per key: moves, smallest visible share, smallest particle gap

| Stage | Moves (pm, whole particles) | Turns | Smallest disc share / ink | Smallest gap (px) |
|---|---|---|---|---|
| silver/start | r0 (466.7, -250.7, 59.7); r1 (608.4, -291.4, 130.3); r2 (1031.8, -271.1, 245.6); r3 (540.2, -209, 178.5); p0 (275.7, -0.7, 59.7); p3 (270, 41, 97); p1 (926.7, -291.4, 186.4); p2 (1031.8, -271.1, 245.6) | none | 0.906 / 1 | 79.2 (1.3 O / 3.0 Cl) |
| silver/break | r0 (466.7, -250.7, 59.7); r1 (608.4, -291.4, 130.3); r2 (1031.8, -271.1, 245.6); r3 (540.2, -209, 178.5); p0 (275.7, -0.7, 59.7); p3 (270, 41, 97); p1 (926.7, -291.4, 186.4); p2 (1031.8, -271.1, 245.6) | none | 0.906 / 1 | 79.2 (1.3 O / 3.0 Cl) |
| silver/move | r0 (466.7, -250.7, 59.7); r1 (608.4, -291.4, 130.3); r2 (1031.8, -271.1, 245.6); r3 (540.2, -209, 178.5); p0 (275.7, -0.7, 59.7); p3 (270, 41, 97); p1 (926.7, -291.4, 186.4); p2 (1031.8, -271.1, 245.6) | none | 0.906 / 1 | 16.3 (0.0 Ag / 3.0 Cl) |
| silver/form | r0 (466.7, -250.7, 59.7); r1 (608.4, -291.4, 130.3); r2 (1031.8, -271.1, 245.6); r3 (540.2, -209, 178.5); p0 (275.7, -0.7, 59.7); p3 (270, 41, 97); p1 (926.7, -291.4, 186.4); p2 (1031.8, -271.1, 245.6) | none | 0.906 / 1 | 83.2 (3.0 Cl / 1.2 O) |
| vinegar/start | r0 (-35, 30, 0); r2 (150, 50, 0); p3 (150, 50, 0) | r0 [173.7,-42.7,8.1]; p0 [173.7,-42.7,8.1]; p1 [-14.2,0,0] | 0.788 / 1 | 42.6 (1.4 H / 2.0 Na) |
| vinegar/break | r0 (-35, 30, 0); r2 (150, 50, 0); p3 (150, 50, 0) | r0 [173.7,-42.7,8.1]; p0 [173.7,-42.7,8.1]; p1 [-14.2,0,0] | 0.855 / 1 | 16.4 (0.0 O / 0.7 H) |
| vinegar/move | r0 (-35, 30, 0); r2 (150, 50, 0); p3 (150, 50, 0) | r0 [173.7,-42.7,8.1]; p0 [173.7,-42.7,8.1]; p1 [-14.2,0,0] | 0.855 / 1 | 16.3 (0.7 H / 1.3 O) |
| vinegar/form | r0 (-35, 30, 0); r2 (150, 50, 0); p3 (150, 50, 0) | r0 [173.7,-42.7,8.1]; p0 [173.7,-42.7,8.1]; p1 [-14.2,0,0] | 0.855 / 1 | 85.7 (1.2 O / 2.0 Na) |
| copper/start | r1 (-65, 0, 0); r2 (65, 0, 0); p0 (0, 103, 0); p1 (5, 0, 0); p2 (-5, 0, 0) | none | 1 / 1 | 61.5 (0.0 Cu / 1.0 Ag) |
| copper/break | r1 (-65, 0, 0); r2 (65, 0, 0); p0 (0, 103, 0); p1 (5, 0, 0); p2 (-5, 0, 0) | none | 1 / 1 | 61.5 (0.0 Cu / 1.0 Ag) |
| copper/move | r1 (-65, 0, 0); r2 (65, 0, 0); p0 (0, 103, 0); p1 (5, 0, 0); p2 (-5, 0, 0) | none | 0.996 / 1 | 60.2 (2.0 Ag / 0.0 Cu) |
| copper/form | r1 (-65, 0, 0); r2 (65, 0, 0); p0 (0, 103, 0); p1 (5, 0, 0); p2 (-5, 0, 0) | none | 0.996 / 1 | 60.2 (2.0 Ag / 0.0 Cu) |
| halogen/start | r1 (291.5, -127, 48.4); r2 (465.9, -46.4, 90.5); r3 (663.6, -127, 188); r4 (838, -46.4, 230.1); p0 (291.5, -127, 48.4); p1 (448.9, -29, 83.1); p2 (663.6, -127, 188); p3 (821, -29, 222.7); r0 (849.3, 142.7, 85.8); p4 (233.8, 142.7, -22.7) | r0 [0,0,90]; p4 [0,0,90] | 0.985 / 1 | 63.7 (2.0 Br / 3.0 K) |
| halogen/break | r1 (291.5, -127, 48.4); r2 (465.9, -46.4, 90.5); r3 (663.6, -127, 188); r4 (838, -46.4, 230.1); p0 (291.5, -127, 48.4); p1 (448.9, -29, 83.1); p2 (663.6, -127, 188); p3 (821, -29, 222.7); r0 (849.3, 142.7, 85.8); p4 (233.8, 142.7, -22.7) | r0 [0,0,90]; p4 [0,0,90] | 1 / 1 | 16.4 (0.0 Cl / 0.1 Cl) |
| halogen/move | r1 (291.5, -127, 48.4); r2 (465.9, -46.4, 90.5); r3 (663.6, -127, 188); r4 (838, -46.4, 230.1); p0 (291.5, -127, 48.4); p1 (448.9, -29, 83.1); p2 (663.6, -127, 188); p3 (821, -29, 222.7); r0 (849.3, 142.7, 85.8); p4 (233.8, 142.7, -22.7) | r0 [0,0,90]; p4 [0,0,90] | 1 / 1 | 16.5 (2.0 Br / 4.0 Br) |
| halogen/form | r1 (291.5, -127, 48.4); r2 (465.9, -46.4, 90.5); r3 (663.6, -127, 188); r4 (838, -46.4, 230.1); p0 (291.5, -127, 48.4); p1 (448.9, -29, 83.1); p2 (663.6, -127, 188); p3 (821, -29, 222.7); r0 (849.3, 142.7, 85.8); p4 (233.8, 142.7, -22.7) | r0 [0,0,90]; p4 [0,0,90] | 0.976 / 1 | 82.5 (0.0 Cl / 3.0 K) |
| mgo/start | r0 (-43, 13.1, 0); r1 (43, -13.1, 0); p0 (-73, 73.1, 0); p1 (-84.5, 141.8, 0); p2 (73, -73.1, 0); p3 (91.2, 12.5, 0) | none | 0.947 / 1 | 76.7 (0.0 Mg / 2.1 O) |
| mgo/break | r0 (-43, 13.1, 0); r1 (43, -13.1, 0); p0 (-73, 73.1, 0); p1 (-84.5, 141.8, 0); p2 (73, -73.1, 0); p3 (91.2, 12.5, 0) | none | 1 / 1 | 16.1 (2.0 O / 2.1 O) |
| mgo/move | r0 (-43, 13.1, 0); r1 (43, -13.1, 0); p0 (-73, 73.1, 0); p1 (-84.5, 141.8, 0); p2 (73, -73.1, 0); p3 (91.2, 12.5, 0) | none | 1 / 1 | 16.4 (1.0 Mg / 2.1 O) |
| mgo/form | r0 (-43, 13.1, 0); r1 (43, -13.1, 0); p0 (-73, 73.1, 0); p1 (-84.5, 141.8, 0); p2 (73, -73.1, 0); p3 (91.2, 12.5, 0) | none | 0.998 / 1 | 62 (2.0 O / 2.1 O) |

### Motion: durations and peak speeds

| Stage | Segment | Atom | Path (px) | Planned ms | Measured ms | Peak (px/s) | Chip peak (px/s) | Overlap beyond the keys (px, at most 1) |
|---|---|---|---|---|---|---|---|---|
| silver/move | break → move | 3.0 Cl | 341 | 1200 | 1213 | 374.2 | - | 0 |
| vinegar/break | start → break | 0.7 H | 36.6 | 1000 | 1005 | 57.4 | - | 0 |
| vinegar/move | break → move | 0.7 H | 541.7 | 2400 | 2405 | 374.5 | - | 0 |
| vinegar/form | move → form | 0.7 H | 19.3 | 1000 | 1005 | 30.3 | - | 0 |
| copper/break | start → break | an e⁻ chip | 16.2 | 1000 | 1008 | 25.4 | 25.4 | - (chips only) |
| copper/move | break → move | 0.0 Cu | 232.9 | 1150 | 1165 | 318.1 | 367.6 | 0 |
| halogen/break | start → break | 0.0 Cl | 10.1 | 1000 | 1005 | 15.9 | - | 0 |
| halogen/move | break → move | 4.0 Br | 456.1 | 2000 | 2005 | 370.8 | 309.7 | -10.87 |
| halogen/form | move → form | 4.0 Br | 11.9 | 1000 | 1005 | 18.6 | - | 0 |
| mgo/break | start → break | 2.0 O | 13.9 | 1000 | 1013 | 21.8 | - | 0 |
| mgo/move | break → move | 2.1 O | 154.8 | 1000 | 1005 | 228 | 178.6 | -10.62 |
| mgo/form | move → form | 2.1 O | 10.1 | 1000 | 1013 | 15.9 | - | 0 |

### e⁻ chips and the H⁺ label at rest

| Stage | Mark | Width (px) | Clear of nearest sphere (px) | Nearest | Clear of nearest label (px) |
|---|---|---|---|---|---|
| vinegar/break | H⁺ | 41 | 13.1 | 0.7 H | 16.5 (H) |
| copper/break | e⁻ | 67 | 15.9 | 0.0 Cu | 77.4 (Cu) |
| copper/break | e⁻ | 67 | 16.5 | 0.0 Cu | 78 (Cu) |

### Named floor and waters

- vinegar start 0.7 H: measured disc 0.788, ink 1; floor 0.78 (6.1's named floor (brief 01c item 5 of 6.1), carried over by plan rule 5)
- water at vinegar form (1.3 1.4 0.7): mirror error 0 px, 0°

### Badge gaps (largest own/other ratio per scene)

- silver: 0.01
- vinegar: 0.1
- copper: 0.19
- halogen: 0.03
- mgo: 0.02

### Contrast

- light: 17 pairs, lowest "yes ✓" --ok on its fill 5.21:1
- light sphere symbols: 33 pairs, lowest Cu 3.19:1; Cu: Cu 3.19:1, Cu fog 0.06 5.73:1, Cu fog 0.12 6.15:1
- light sphere outlines on the panel: 33 pairs, lowest H fog 0.12 4.2:1; Cu: Cu 9.09:1, Cu fog 0.06 8.63:1, Cu fog 0.12 8.22:1
- light spheres on the panel (fill or outline): 33 pairs, lowest H fog 0.12 4.2:1; Cu: Cu 9.09:1, Cu fog 0.06 8.63:1, Cu fog 0.12 8.22:1
- light tokens: 7 pairs, lowest --dancer-c on the panel 1.24:1
- dark: 17 pairs, lowest count chip --e on its fill 5.48:1
- dark sphere symbols: 33 pairs, lowest Cu 3.19:1; Cu: Cu 3.19:1, Cu fog 0.06 3.5:1, Cu fog 0.12 3.86:1
- dark sphere outlines on the panel: 33 pairs, lowest Br fog 0.12 1.11:1; Cu: Cu 1.82:1, Cu fog 0.06 1.72:1, Cu fog 0.12 1.62:1
- dark spheres on the panel (fill or outline): 33 pairs, lowest C fog 0.12 2:1; Cu: Cu 5.23:1, Cu fog 0.06 4.76:1, Cu fog 0.12 4.31:1
- dark tokens: 7 pairs, lowest --dancer-d on the panel 1.89:1
