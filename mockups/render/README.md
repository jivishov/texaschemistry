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

## Lesson opener pictures (the studio set)

The opener of a lesson shows one thing: glassware on a bench, a mineral, a balance, or a place (a rail weld at dusk, a pond at sunrise, a fireworks show). Where that thing can be photographed, the drawing gives way to a render made here. Where the opener is a diagram (a particle model, a table, a graph, a cutaway), it stays a drawing.

| File | Makes |
|---|---|
| `studio.py` | The library every scene uses: the bench and the laboratory behind it, the lights, the camera, materials (glass, liquids, metals, powders, crystals, stone, cloth, rubber) and parts (beakers, flasks, bottles with printed labels, meters and balances with displays, stands, bubbles, vapor). |
| `scenes/u<unit><lesson>.py` | One scene per picture. Sizes, levels and amounts are computed from the lesson's own numbers, and the script says how in its first lines. |
| `shots.json` | The register: which scene makes each picture, how it is developed, and the labels the page draws over it. |
| `make.py` | Renders, develops and places the pictures in `mockups/ui2/units/<unit>/img/` as `<id>.webp` with `<id>.json` (size, script, label positions). |

```
python make.py                      # all pictures, 1520 x 760, about 6 minutes each on 4 cores
python make.py u52-opener           # one picture
python make.py --size 760 380 --spp 40 --out /tmp/look u52-opener    # a quick look, not placed
```

Then `bash mockups/ui2/build.sh <unit>` builds the lesson pages with the pictures in place.

### Rules the studio set follows

- **Words stay words.** A picture carries no caption text of its own that matters. Every word the drawing showed is drawn by the page as a label over the picture, at a point the scene script names (`anchor(...)`), so labels stay sharp, selectable and readable in both themes. Text that belongs to an object (a bottle's label, a display's reading) is printed in the scene from the same strings.
- **The audit enforces it.** `mockups/ui2/audit.py` accepts a picture in place of a drawing only when the picture's alt text is the drawing's own description and every word of the drawing is on a label. Otherwise the build fails.
- **Labels stay inside the picture.** A label hangs below its anchor, centered on it. In `shots.json` a label may carry `"up": true` (it sits above the anchor) and `"nudge": [dx, dy]` (percent of the picture's width and height). `mockups/ui2/photo.js` runs in every unit build and fails it when a label leaves the picture, covers another label or the "Rendered image" pill, at any of the six target screens. Prefer moving the anchor in the scene to nudging; a nudge is for a picture already rendered.
- **Amounts are real.** One mole of copper is a 1.92 cm cube, 24.6 mL stands 86.8 mm up a 25 mL cylinder, a balloon holding 0.060 mol of hydrogen is 14 cm across. A picture that could not be made true to the lesson's numbers is not made.
- **One body of liquid is one material.** A colored liquid's color is a volume. If its wetted wall and its free top are two materials, light leaving through the other one is never counted as having left, and everything beyond takes the liquid's color (gray crystals turned blue). `vessel()` and `tank()` use one material and pick the surface's refractive index per face.
- **Glass and liquid share one surface.** Where a liquid touches glass there is one surface, the liquid's, with the index ratio of glass to water. Two surfaces there show as a mirror band no real flask has.

### Limits of the studio set

- No people, no hands, no animals beyond a fish's mouth at a pond's surface, no cars, houses or fields of grass. Scenes that need them stay drawings for now.
- Out of doors the library has a physical sky with the sun (`outdoors`), a night sky over water (`night`), a pond (`pond`), gravel, rails, fire, sparks and firework shells. Trees are far-off masses, good only in the distance or in mist.
- A picture of two moments or two places (1.1, 8.5) is two sets in one frame, not two photographs. 7.5 sets two moments in one view to one scale, as its drawing did.
- Text on small objects (a meter's unit, a bottle's small print) is not always legible at page size. That is why the page labels repeat it.
- Captions written for the drawings still say "drawn" in a few lessons (1.4, 5.2). The lesson text was not changed.

## Limits

- No people and no living reef. Scenes built in code do not render them convincingly. Those need an image model or a photographer.
- The Earth below the balloon is a procedural coast, not a map of Texas.

## A room, not a bench: lesson 1.1's safety scene

`scenes/u11lab.py` builds a whole school laboratory (painted block wall, tile floor, a 2 m bench with
cabinets, a ceiling-hung safety shower, a wall extinguisher, a deck eyewash, a hot plate, bottles and beakers, a fume
hood, a backpack, a student) and looks down the aisle with a long lens, level, with the frame shifted down, so the
verticals stay parallel. The room is narrow (4.3 m across the frame) and the equipment is at the large end of real
sizes, each piece grown about the point where it stands or hangs (`grow`), because at a page width of 800 px a
bottle in a wider room is a dozen pixels across. It is registered in `shots.json` as `u11-lab` with its own size
(2300 x 1380). `make.py`
places it in `mockups/ui2/units/1/img/`; the page builder puts it into the model in place of the model's sketch
(`mockups/ui2/patches.py`, `_lab`), gives the model's frame the picture's shape and sets the eight numbered spots at
the anchors `s1` to `s8`.

    python make.py u11-lab                                   # about 25 minutes on 4 cores
    CROP=0.50,0.70,0.26,0.64 python make.py --size 3040 1824 --spp 48 --out /tmp/look u11-lab   # a close look at one part

The student is built from shaped surfaces (head, hair, goggles with strap, coat, sleeves, hands). It reads as a person at
the picture's size; it is not a likeness of anyone and not a photograph.

