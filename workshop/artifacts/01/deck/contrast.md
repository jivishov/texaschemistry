# Contrast measurements, deck 1.1

Two sources: the bench check (`scratch-check.js` on the final `sims.html`, every canvas text, chip, readout, sign and mark against its fill, both themes) and the deck audit (`chem.js` on `unit1/slides-1-1.html`, the role colours on the deck's cards and slide, both themes). Gates: text 4.5 : 1, marks 3 : 1; the fixed colours identical in both themes.

## The deck (chem.js)

| Pair | Light | Dark |
|---|---|---|
| --iv on --card | 5.58 | 8.76 |
| --iv on --card2 | 5.07 | 9.27 |
| --iv on --slide | 5.47 | 9.94 |
| --dv on --card | 6.79 | 7.48 |
| --dv on --card2 | 6.17 | 7.92 |
| --dv on --slide | 6.66 | 8.49 |
| --ink edge on --water | 12.13 | 12.32 |
| --ink edge on --cloud | 8.2 | 6.81 |
| --ink edge on --beam | 10.11 | 4 |
| --ink edge on --glass | 11.8 | 10.51 |
| --ink edge on --atomA | 11 | 4.9 |
| --ink edge on --atomB | 8 | 5.91 |
| --ink edge on --metal | 4.42 | 4.74 |
| the film edge #10201c on --film | 16.23 | 11.86 |
| --plant in --water | 4.21 | 4.73 |
| --ink edge in the clouded tank water | 10.28 | 9.55 |

Tokens (light / dark): --card #ffffff / #1a2623; --card2 #f1f5f2 / #16211e; --slide #fcfdfc / #111a18; --ink #1b302e / #e8f0ec; --iv #a35200 / #ffb25e; --dv #2b55b8 / #8fb3ff; --e #7a2fc0 / #cc99ff; --accent #0b5951 / #73c7b4; --water #e9f1f0 / #1f2d2c; --cloud #c3c8c4 / #4c534f; --beam #f3dc6a / #857428; --glass #e4eef2 / #263840; --atomA #ece4d2 / #6e6656; --atomB #b9c6d2 / #4e5c6a; --metal #8a929b / #626b68; --film #fbfbf4 / #d9d9cf; --plant #437f41 / #64a35f; --safe #1f7a4d / #1f7a4d; --warnY #f7c600 / #f7c600; --ghsred #d8231f / #d8231f; --panel #fefefe / #16201e; --tcloud #d8dfdc / #333e3c

## The bench (scratch-check.js), verbatim

```
  PASS  light theme: canvas texts, chips, readouts and signs 4.5:1 or more against their fills (lowest an --iv chip on its fill 4.58:1)
  PASS  light theme: marks 3:1 or more against the tints they cross (lowest the front plant --plant in the clouded tank water 3.56:1)
  PASS  dark theme: canvas texts, chips, readouts and signs 4.5:1 or more against their fills (lowest an equipment sign #ffffff on --safe 5.32:1)
  PASS  dark theme: marks 3:1 or more against the tints they cross (lowest the front plant --plant in the clouded tank water 3.67:1)
  PASS  the fixed colours are the same in both themes (--safe #1f7a4d, --warnY #f7c600, --ghsred #d8231f)
  contrast light: labels and readouts --ink on the panel 13.80; label lines and captions --muted on the panel 7.02; --iv on --card 5.58; --iv on --card2 5.07; --iv on --slide 5.47; --iv label line on the panel 5.53; --dv on --card 6.79; --dv on --card2 6.17; --dv on --slide 6.66; --dv label line on the panel 6.73; --e on --card 7.01; --e on --card2 6.37; --e on --slide 6.88; --accent on --card 8.20; --accent on --card2 7.45; --accent on --slide 8.04; an --iv chip on its fill 4.58; a --dv chip on its fill 5.48; an "=" chip --muted on its fill 5.75; an --ink chip on its fill 10.68; a neutral chip and the SDS panel --ink on --card2 12.65; the phone's "Battery" --muted on --card2 6.43; a readout slot --ink on --card 13.92; a lit SDS chip --card on --ink 13.92; a scene marker --ink on --card 13.92; the thermometer strip #10201c on #ffffff 16.86; an equipment sign #ffffff on --safe 5.32; a hazard sign #000000 on --warnY 13.03; "10 cm" and "500 mL" --ink in clear water 12.13; "10 cm" and "500 mL" --ink in the clouded water 8.20
  contrast light marks: outlines --ink on the panel 13.80; --ink edge on --water 12.13; --ink edge on --cloud 8.20; --ink edge on --beam 10.11; the film edge #10201c on --film 16.23; the water line on --water 3.76; plants --plant in --water 4.21; the front plant --plant in the clouded tank water 3.56; --ink edge in the clouded tank water 10.28; --ink edge on --glass 11.80; --ink edge on --atomA 11.00; --ink ring on --atomB 8.00; --ink edge on --batt 6.66; --ink edge on --metal 4.42; --ink edge on a closed box 7.62; --ink edge on a bar 6.01; the --dv leader on the panel 6.73; the dashed ring --ink on the panel 13.80
  contrast light fixed: safe #1f7a4d; warnY #f7c600; ghsred #d8231f
  contrast dark: labels and readouts --ink on the panel 14.38; label lines and captions --muted on the panel 8.23; --iv on --card 8.76; --iv on --card2 9.27; --iv on --slide 9.94; --iv label line on the panel 9.35; --dv on --card 7.48; --dv on --card2 7.92; --dv on --slide 8.49; --dv label line on the panel 7.99; --e on --card 7.11; --e on --card2 7.53; --e on --slide 8.08; --accent on --card 7.85; --accent on --card2 8.31; --accent on --slide 8.91; an --iv chip on its fill 6.47; a --dv chip on its fill 5.64; an "=" chip --muted on its fill 5.77; an --ink chip on its fill 8.99; a neutral chip and the SDS panel --ink on --card2 14.25; the phone's "Battery" --muted on --card2 8.16; a readout slot --ink on --card 13.46; a lit SDS chip --card on --ink 13.46; a scene marker --ink on --card 13.46; the thermometer strip #10201c on #ffffff 16.86; an equipment sign #ffffff on --safe 5.32; a hazard sign #000000 on --warnY 13.03; "10 cm" and "500 mL" --ink in clear water 12.32; "10 cm" and "500 mL" --ink in the clouded water 6.81
  contrast dark marks: outlines --ink on the panel 14.38; --ink edge on --water 12.32; --ink edge on --cloud 6.81; --ink edge on --beam 4.00; the film edge #10201c on --film 11.86; the water line on --water 5.44; plants --plant in --water 4.73; the front plant --plant in the clouded tank water 3.67; --ink edge in the clouded tank water 9.55; --ink edge on --glass 10.51; --ink edge on --atomA 4.90; --ink ring on --atomB 5.91; --ink edge on --batt 4.72; --ink edge on --metal 4.74; --ink edge on a closed box 5.38; --ink edge on a bar 4.00; the --dv leader on the panel 7.99; the dashed ring --ink on the panel 14.38
  contrast dark fixed: safe #1f7a4d; warnY #f7c600; ghsred #d8231f
```
