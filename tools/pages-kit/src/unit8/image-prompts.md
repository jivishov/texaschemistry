# Unit 8 hub images: prompts

Eight photographs for the Unit 8 home page (`unit8/index.html`), one per card, in this order: blueprint, 8.1 to 8.6, case file. They follow the Unit 7 set.

## How the page uses them

- Each image is stored at **640 × 240 px** (WebP, quality about 80) and embedded in the page.
- The card shows it as a band **92 px tall**, cropped with `object-fit: cover`, at **60% grayscale and 80% opacity**. Strong light and dark shapes survive that. Fine color detail does not.
- A 62 × 70 px lesson tile overlaps the **lower-left corner**. Keep the left fifth of the frame, bottom half, plain (table, wall, sky, water).
- The images are decorative (`alt=""`). The page's text carries the facts, so an image only has to set the scene.

## Shared style (paste before every prompt)

> Photorealistic photograph, wide 8:3 frame (generate at 1536 × 576 or larger). Cinematic warm light, golden hour or late-afternoon sun, shallow depth of field with soft bokeh. One hero object, sharp, placed in the center or right third. The lower-left corner is calm and plain. Rich contrast between light and shadow. No people, no hands, no faces. No text, numbers, labels, logos, brand names or readable screens anywhere in the image. Clean, uncluttered, editorial still life.

## Rules for every image

- Lab glassware looks real and correct: volumetric flasks have one etched ring and no printed numbers; nothing is overfilled.
- Nothing is shown being tasted or drunk in a lab setting. Sealed hand warmers only, never cut open.
- No maker, store or plant names; no packaging.
- No hazard scenes: no open flames near solvents, no water poured into acid.

## Prompts

### 0. Teacher blueprint (`0.webp`)

> A teacher's planning desk by a window at golden hour. Hero: a clear glass 250 mL volumetric flask filled exactly to its etched ring with a transparent pale-blue copper(II) sulfate solution, catching the sun so the blue glows. Beside it, slightly out of focus: an open lab notebook with blank ruled pages and a pencil, and a slim conductivity probe with a coiled black cable resting next to a small beaker of clear water. Warm wood desk, soft window light from the right.

### 1. Lesson 8.1, Water as a solvent (`1.webp`)

> A large chunk of natural rock salt (pale gray-pink translucent halite crystal with cubic edges) resting on a weathered wooden table next to a tall clear drinking glass of water. A few small salt crystals sit at the bottom of the glass, with faint wavy refraction streaks (schlieren) rising from them where the salt is dissolving. Low warm sun backlights the glass and the crystal so both glow. Background: soft green bokeh of an East Texas pine woodland.

### 2. Lesson 8.2, Electrolytes and nonelectrolytes (`2.webp`)

> A slim handheld water-conductivity probe standing in a clear plastic sample cup of river water, set on a flat limestone rock at the edge of a slow, wide Texas river at golden hour. The probe's cable trails off frame; no display or screen is visible. The river behind is soft bokeh with sparkling highlights and low cottonwood trees on the far bank. The water in the cup is perfectly clear.

### 3. Lesson 8.3, Saturation and solubility curves (`3.webp`)

> A still, small Central Texas stock pond at dawn in late summer, mist hanging over the flat water, a few circular ripples in the center of the surface where fish are rising to gulp air. A weathered windmill and dry golden grass on the far bank, live oaks in silhouette. Warm low sunrise light from behind the trees, the water surface glowing orange. Wide, calm, no animals visible above the water.

### 4. Lesson 8.4, How fast a solid dissolves (`4.webp`)

> Two clear glass pitchers of tea side by side on a kitchen counter in warm afternoon light. Left pitcher (center of frame): iced tea with ice cubes and a visible swirl of undissolved white sugar grains settled at the bottom. Right pitcher, slightly out of focus: hot amber tea with a faint wisp of steam, perfectly clear. A long-handled wooden spoon lies between them. Sunlight shines through the tea, making it glow deep amber.

Keep the left pitcher right of the frame's left fifth, so the tile does not cover the sugar.

### 5. Lesson 8.5, Solubility rules and precipitates (`5.webp`)

> Close-up of the inside of an old stainless-steel electric kettle, lid open, its bottom and heating plate coated with a thick, rough, chalky white mineral crust of limescale. Warm side light rakes across the crust and shows its texture. The kettle sits on a stone countertop; a soft out-of-focus window glows behind it.

### 6. Lesson 8.6, Molarity and dilution (`6.webp`)

> A clean lab bench by a window at golden hour. A row of four clear glass 100 mL volumetric flasks with stoppers, each filled exactly to its etched ring with a perfectly clear colorless solution, standing in a line that recedes from the center to the right. In front of them, lying flat on the bench, a glass volumetric pipet. A white tiled wall behind them, out of focus. Warm sunlight makes the glass sparkle and throws long shadows across the bench. The flasks carry no labels.

### 7. Case file, Scale at the desalination plant (`7.webp`)

> Inside a large, bright industrial water-treatment hall: long horizontal rows of white cylindrical pressure vessels (reverse-osmosis membrane housings) stacked on steel racks, with blue and gray pipes running along them, in strong perspective toward a tall open bay door. Through the door: a desert landscape with rugged brown mountains under a warm sunset sky. Clean concrete floor with light reflections. No signs, no labels, no logos, no people.

## After generating

1. Crop each image to 8:3 and resize to 640 × 240.
2. Save as WebP, quality about 80, named `0.webp` to `7.webp`.
3. Put them in `tools/pages-kit/src/unit8/hub/`. The hub step (step 5) embeds them the way `unit7/index.html` does.
4. Check each at 92 px tall in grayscale: the hero object should still read.
