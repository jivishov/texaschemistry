# Generated imagery for the lesson UI mock

Every picture in `mockups/lesson-ui-mock.html` is computed from a 3D scene built in these scripts and path traced with Blender Cycles. Nothing is taken from the web, and nothing is a photograph. The finished images are in `mockups/img/`.

Status: 16 of 23 images are rendered (the lesson opener and the 15 balloon frames). The seven case file stills are scripted in `cscene.py` but not rendered yet; the mock shows marked image slots for them. The production plan and its enforcement gates are in `mockups/IMAGERY-PLAN.md`.

## Rule the mock follows

- Anything that shows a real object or place is a physically based render. Graphs, tables and equations stay diagrams.
- Each picture is labelled "Rendered image" on the page.
- No picture shows an answer. Gauges and labels carry only values the text gives.

## Files

| File | Makes |
|---|---|
| `bscene.py` | The weather balloon: physical sky by altitude, curved Earth with coast, sea, cloud and haze, latex balloon with parachute and radiosonde. One frame per height. |
| `cscene.py` | The case file stills: dive cylinders on a boat deck, fill hose and gauge, cylinder rack, Nitrox band, the reef cap at 18 m, a lift bag. Labels and dial faces are drawn in the script. |
| `tone.py` | Develops the linear render like a camera: exposure, filmic curve, slight bloom, vignette, fine grain. Writes WebP. |
| `render_all.sh` | Renders all 23 images into `mockups/img/`: 16 balloon and opener frames, then the 7 case file stills. |

## Run

```
python -m pip install bpy pillow numpy
./render_all.sh
```

`bpy` is Blender as a Python module (5.3 here, Python 3.13). It renders on the CPU. The 16 rendered frames took about 2 minutes each on 4 cores at 80 samples, so all 23 should take roughly 45 minutes. `cscene.py` reads the Inter Bold font from `/usr/share/fonts/opentype/inter/`; change `FONT` if it lives elsewhere.

## Balloon frames: the scale is fixed

All balloon frames share one camera scale so sizes compare honestly.

- Frame: 1520 x 760 px, 12.0 m of height at the balloon, so 63.33 px per meter.
- Balloon center: (760, 323) px.
- `b0` to `b35`: the balloon at its true diameter for that height, from the U.S. Standard Atmosphere values the live model uses.
- `l5` to `l35`: the balloon at its launch size, 1.50 m, for the locked model. It keeps the answer out of the picture until the student has worked it out.

The page draws the diameter line, the launch-size ring and the 6 m and 8 m burst rings on top as vectors, using the same scale.

## Limits

- No people and no living reef. Scenes built in code do not render them convincingly. Those need an image model or a photographer.
- The Earth below the balloon is a procedural coast, not a map of Texas.
