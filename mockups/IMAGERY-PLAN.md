# Imagery plan: photorealistic, model-built, enforced

Scope: reading pages, missions and case files. Slide decks are out of scope and keep their own drawing rules (workshop/RULES.md, section 8).

Status: a plan. Nothing here is wired into the site yet. The mock (`lesson-ui-mock.html`) carries 16 rendered images and 7 marked image slots.

## 1. End state

A lesson cannot be published unless all of these hold.

1. Every picture of a real object or place is a photorealistic render.
2. Every render was built by the language model from a scene script kept in the repo. No file comes from the web, a stock library or a camera.
3. Every picture has a manifest entry that says what it must show and what it must not show.
4. An automated check passes. It fails the build on a missing entry, a missing file, a flat drawing in an object slot, or an answer value in a picture.
5. The teacher has approved each picture once.

Everything below works backwards from that list.

## 2. What must be photorealistic

| Content | Form | Reason |
|---|---|---|
| Objects and places: balloon, sky, cylinders, glassware, reef, lab bench | Path-traced render | The rule |
| Stepped models with a few fixed states (balloon at eight heights, cylinder in three places) | One rendered frame per state, all at one camera and one scale | Looks real, loads as images, runs on any Chromebook |
| Continuous models (particles in a box, piston) | Real-time 3D with physical materials, lit to match the stills | Cannot be pre-rendered |
| Graphs, tables, equations, reaction paths | Diagram | Abstractions, not objects |
| Rings, scale bars, labels over a picture | Vector overlay drawn by the page | Stays sharp, stays editable, keeps numbers out of the pixels |

A picture slot is typed `object` or `diagram` in the manifest. That type is what the check enforces.

## 3. The manifest

One file per lesson: `assets/img/u<U>/<L>/manifest.json`. One entry per picture or frame set.

| Field | Meaning |
|---|---|
| `id` | Stable key, for example `u75-balloon` |
| `page`, `slot` | Where it appears: reading section, mission, case file card |
| `kind` | `object` or `diagram` |
| `subject`, `shot` | What is shown, camera position, time of day |
| `must_show` | Features the picture has to make visible |
| `must_not_show` | Answer values and any text not given in the lesson |
| `givens` | The only numbers the scene script may print on labels or dials |
| `scale` | Pixels per meter and the anchor point, when sizes are compared |
| `frames` | For a frame set: the state list and the file per state |
| `size`, `budget_kb` | Pixel size and the file size limit |
| `alt` | Alt text, a full sentence |
| `method` | `path-traced` or `real-time` |
| `script`, `script_sha` | Scene script path and its hash |
| `file_sha` | Hash of each image file |
| `source` | Always `generated` |
| `review` | `pending` or `approved`, with the date |

## 4. How the model builds an image

1. **Brief.** Write the manifest entry first, from the lesson text. The entry is the specification.
2. **Scene script.** The model writes a Blender Python script: geometry, physical materials, a physical sky or studio light, camera. Shared pieces live in a small library (sky by altitude, glass, brushed metal, rubber, water, labels).
3. **Render.** Cycles on the CPU, denoised, saved as linear EXR.
4. **Develop.** One shared script applies exposure, a filmic curve, slight bloom and grain, then writes WebP. One script for all images keeps the look consistent.
5. **Self-check.** The model looks at the result against `must_show` and `must_not_show`, fixes the script, and renders again.
6. **Register.** Hashes and sizes go into the manifest with `review: pending`.
7. **Approve.** The teacher looks at a contact sheet and approves or sends notes.

Measured in this session, on 4 CPU cores with no GPU:

- 16 frames at 1520 x 760, 80 samples: about 2 minutes each.
- File sizes 11 to 61 KB, 345 KB for all 16.
- The balloon frames share one camera, 63.33 px per meter, so sizes compare honestly.

Second path, for pictures that scene code cannot do well (people, animals, a living reef): an image-generation model, under tighter rules. No text in the image, no measured quantity in the image, used only for scene-setting pictures, and always reviewed by the teacher. This path was not tested here because this environment has no image model.

## 5. Enforcement

One new verification suite, `imagery`, beside the existing slide suites. It runs before every publish and fails the build.

| Gate | Fails when |
|---|---|
| Coverage | A picture slot on a page has no manifest entry, or an entry has no file |
| Object means render | A slot typed `object` contains inline SVG, canvas drawing or CSS art in place of a render |
| Provenance | `source` is not `generated`, an image `src` points outside the repo, or the scene script is missing |
| Integrity | A file hash or script hash differs from the manifest, so a hand edit or a swapped file is caught |
| No answers in pictures | A scene script prints a number that is not in `givens`, or a value from `must_not_show` appears in a label string |
| Scale | Frames of one set differ in camera or scale |
| Budget | A file is over `budget_kb` or under the minimum pixel size |
| Access | `alt` is missing or shorter than a sentence, or the "Rendered image" label is absent |
| Review | `review` is not `approved` at publish time |

Two gates need a short list kept by hand: the selectors that count as picture slots, and the diagram classes that are allowed to be SVG.

Text proposed for workshop/RULES.md, to be added only on the teacher's word:

> **Imagery (reading, missions, case files).** A picture of a real object or place is a photorealistic render built by the model from a scene script in the repo. Nothing is taken from the web. Each picture has a manifest entry stating what it must and must not show. No picture shows an answer. Frames that are compared share one scale. The imagery suite must pass and the teacher approves each picture before publish.

## 6. Review checklist for the teacher

- Does it look like a photograph of the thing, at a glance?
- Is the chemistry right: sizes, levels, colors, apparatus?
- Does it show everything in `must_show`?
- Could a student read an answer from it?
- Do compared frames look the same except for the quantity that changes?
- Does the alt text say what a student needs from the picture?

## 7. Order of work

Backwards from the end state, each step usable on its own.

1. Add the rule text to RULES.md.
2. Manifest schema and the `imagery` suite, in warn-only mode.
3. Scene library: sky, materials, labels, the develop script. Starts from `mockups/render/`.
4. Pilot on lesson 7.5: finish its 23 images (16 done, 7 case file stills left), write the manifest, get approval.
5. Switch the suite to fail mode for 7.5.
6. Real-time models: physical materials and matching light in the simulation kit, off inside slides.
7. Remaining Unit 7 lessons, then the other units, one lesson at a time. Each lesson enters fail mode when its manifest is complete.

## 8. Costs and limits

- **Time.** About 2 minutes per frame on 4 cores. A lesson of 20 to 25 images renders in under an hour. Writing and correcting scene scripts is the larger cost: expect two or three passes per new subject, less once the library exists.
- **Repo size.** About 20 to 60 KB per image, so roughly 0.5 to 1 MB per lesson.
- **Not convincing from scene code.** People, animals, living coral, food. Use the second path or leave them out.
- **Not a photograph.** Every image is labelled "Rendered image". The Earth under the balloon is a procedural coast, not a map of Texas.
- **Real-time models.** The 3D build the pages ship has no texture loader, so physical materials must be procedural or the build must grow. Performance on real Chromebooks and tablets is untested. The mock was only run on a software renderer.
- **Page builder.** The source that generates the reading and mission pages is not in this repo. The suite can check built pages, but slots are best declared where the pages are generated.

## 9. Decisions needed

- Approve the rule text for RULES.md, or change it.
- Allow the second path (an image model) for people and living things, or forbid it.
- Publish gate: block on `review: approved`, or allow `pending` with a visible "draft image" mark.

## 10. Status of the lesson openers

57 lessons have an opener illustration. Each falls in one of three groups. Scene scripts are in `mockups/render/scenes/`, the register is `mockups/render/shots.json`, and the placed pictures are in `mockups/ui2/units/<unit>/img/`.

**Rendered and in the lesson pages (27).** Each replaces its drawing, carries the drawing's description as alt text and the drawing's words as page labels, and is marked "Rendered image". Review status in each unit's `image-manifest.json` is `pending` until the teacher approves.

| Lesson | Picture | Set |
|---|---|---|
| 1.1 | The class aquarium on Day 1 and Day 5, as two tanks side by side | bench |
| 1.2 | Two dishes after eight days: salt crust, rusted nail in seawater | bench |
| 1.3 | Mars Climate Orbiter and the limb of Mars, with its path as dashes | space |
| 1.4 | Burette, graduated cylinder and beaker holding the same water | bench |
| 1.5 | Two drinks cans in a tank, one sunk, one floating | bench |
| 2.4 | Four firework shells over a lake at night | outdoors, night |
| 2.5 | Sodium fizzing on water in a dish, a neon tube glowing | bench, dim |
| 4.1 | Sodium, a flask of chlorine, a pile of salt crystals | bench |
| 5.1 | A bag of nickels on a bank scale, one nickel beside it | bench |
| 5.2 | One mole each of five substances at true relative size | bench |
| 5.4 | One kilogram each of hematite and magnetite | bench |
| 6.1 | The same reaction on two balances, open cup and sealed jar | bench |
| 6.2 | A thermite weld on a rail at dusk: crucible, mold, the pour | outdoors, dusk |
| 6.3 | Three beakers: crystals on a wire, a settling solid, bubbles | bench |
| 6.5 | Four flasks with balloons sized from the hydrogen made | bench |
| 6.6 | Hofmann apparatus with 40 mL and 20 mL gas columns | bench |
| 7.2 | The can crush: a can steaming on a hot plate, the same can crushed in cold water | bench |
| 7.5 | One weather balloon at launch and near 30 km, to one scale, with its path and a height mark drawn in | outdoors, day |
| 7.6 | Hydrogen collected over water, levels matched | bench |
| 8.2 | Three liquids and their conductivity meters | bench |
| 8.3 | A stock pond at sunrise, fish at the surface in spreading rings | outdoors, sunrise |
| 8.4 | Iced tea with sugar on the bottom, hot tea steaming | bench |
| 8.5 | A bathtub's scum ring, and a cut-open water heater with a scaled element | two rooms, side by side |
| 8.6 | A stock solution and two dilutions in volumetric flasks | bench |
| 9.1 | Hydrogen chloride and ammonia vapors meeting in a hood | bench |
| 9.2 | Three labeled reagent bottles on a shelf | bench |
| 9.4 | Two acids of equal concentration and their pH meters | bench |

**Photographable, scene not written yet (6).** 7.3 (a bag of chips in Houston and at McDonald Observatory), 7.4 (a tire on a warm afternoon and a frosty dawn), 9.5 (a limed hay meadow), 10.1 (a house and its air conditioner), 10.4 (a runner's arm, a hand with a hand warmer) and 10.5 (a gas meter on a house, a propane tank). 7.3 and 10.5 are within reach of the parts the library has now (sky, ground, sheet-metal and film objects). 7.4, 9.5 and 10.1 need a car, a field of grass and a house; 10.4 needs skin and a hand. Scene code does not make those convincingly, so they need an image model or a camera, or they stay drawings.

**Stays a drawing (24).** Openers that are diagrams by nature: particle and atom models, the periodic table, orbital and Lewis drawings, graphs and conversion maps (1.6, 2.1 to 2.3, 3.2 to 3.4, 4.3 to 4.5, 5.5, 8.1, 9.3, 10.2, 11.1 to 11.4), and mixed figures where a photograph would lose the diagram half: 3.1 (gallium with Mendeleev's prediction), 4.2 (oxides with ion tiles), 5.3 (a diamond in two views with a scale bar), 6.4 (a fuel can beside three mass bars), 7.1 (a classroom with one molecule's zig-zag path) and 10.3 (a calorimeter cutaway). All 62 section figures inside the lessons of Units 1 to 8 are diagrams too and stay drawings.

**Redrawn in SVG (23).** Until a render exists, these openers show a redraw in place of the staged sketch: the same scene drawn again in code with gradients, shadows and more detail, with the sketch's description, frame and every one of its words (the build's audit checks all three). They carry no "Rendered image" mark, since they are drawings. Files: `mockups/ui2/units/<unit>/img/u<unit><lesson>-opener.svg`. The six photographable scenes above (7.3, 7.4, 9.5, 10.1, 10.4, 10.5) and six of the drawings (5.3, 6.4, 7.1, 8.1, 10.3, 11.3). A render placed later takes the redraw's place without any other change. In 10.3 the "heat in" arrow now points into the cold pack; the sketch had it pointing away. A second round added eleven more drawings: 1.6, 2.2, 3.2, 3.3, 3.4, 5.5, 9.3, 10.2, 11.1, 11.2, 11.4. Left as staged: 2.1, 3.1, 4.2, 4.3, 4.4, 4.5 (already shaded; the molecule models are built from measured geometry) and 2.3 (an HTML tile, not a drawing).

**A model's scene, rendered (1).** Lesson 1.1's safety scene ("Spot the safety equipment and the hazards") is a path-traced picture of a whole laboratory, `u11-lab`, in place of the model's sketch. It is the first picture that shows a room and a person. The person is a modeled figure; a convincing human face is beyond what is scripted here, and the figure is kept small in the frame for that reason.

What a rendered picture is and is not: it is a path-traced image of a scene built in code from the lesson's own numbers. It is not a photograph of the real event, and four of them say so in what they show: 1.1 puts two days side by side, 8.5 puts two rooms side by side, and 1.3 and 7.5 have a path line drawn in (7.5 also sets two moments 30 km apart in one view, as its drawing did).
