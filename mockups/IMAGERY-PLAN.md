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
