# Zoomable viewer

The source of <https://cinderella-man.github.io/boardscan-images/>: one HTML page that shows both
sides of the card (v5) with [OpenSeadragon](https://openseadragon.github.io/),
with a switch between them. It runs entirely in the browser from static files. Each image is cut
into Deep Zoom tiles, so a visitor only downloads the part on screen at the detail they're
looking at.

## What's published

The site is served from the `gh-pages` branch, which holds:

```
index.html        this folder's index.html
preview.jpg       the repository's v5/front-preview.jpg (used for link previews)
preview-back.jpg  the repository's v5/back-preview.jpg
.nojekyll         tells GitHub Pages to serve the files as they are
tiles/front.dzi   the front's tile pyramid, tiles/front_files/<level>/<column>_<row>.webp
tiles/back.dzi    the back's, tiles/back_files/...
3d.html           this folder's 3d.html, the 3D view
3d/board.glb      the 3D model it shows (see below)
3d/board_4k.glb   the same with 4096 px textures, for phones
preview-3d.jpg    a render of the model (used for the 3D page's link previews)
```

The tiles aren't on `main`, so a clone of `main` stays small.

## Making the tiles

From the full images attached to the
[graphics-card-v5](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-v5) release, with
[libvips](https://www.libvips.org/) 8.15 or newer:

```bash
vips dzsave graphics-card-front-v5-full.jpg tiles/front \
  --tile-size 510 --overlap 1 --suffix ".webp[Q=80,effort=4]"
vips dzsave graphics-card-back-v5-full.jpg tiles/back \
  --tile-size 510 --overlap 1 --suffix ".webp[Q=80,effort=4]"
```

That gives 8,628 tiles (232 MB) for the front and 8,784 (314 MB) for the back, 512 × 512 px
with the overlap, in about 40 seconds each. At WebP quality 80 a full-resolution tile differs
from the original by a PSNR of about 37.6 dB (measured on front v2), which isn't visible at normal
viewing.

## Publishing

Build the branch in an empty folder outside the checkout, then push it:

```bash
mkdir pages && cd pages && git init -b gh-pages
cp ../boardscan-images/site/index.html .
cp ../boardscan-images/v5/front-preview.jpg preview.jpg
cp ../boardscan-images/v5/back-preview.jpg preview-back.jpg
cp ../boardscan-images/site/3d.html . && mkdir 3d && cp /path/to/board.glb /path/to/board_4k.glb 3d/
cp /path/to/preview-3d.jpg .
cp -r /path/to/tiles . && touch .nojekyll
git add . && git commit -m "Zoomable viewer"
git push -f https://github.com/Cinderella-Man/boardscan-images.git gh-pages
```

The branch is replaced with a single fresh commit each time, so old tiles don't pile up in the
history.
In the repository settings, Pages is set to deploy from the `gh-pages` branch, folder `/`.

## Viewer notes

- A click or tap on the picture hides everything drawn over it (the panels, the buttons, the
  scale bar and the navigator), and the next one brings it back; H does the same. On a phone the
  panels cover much of the picture. A click waits 0.3 s before it acts, so that a double click
  or double tap can still zoom, and a drag or a pinch doesn't count.
- `#side=…&x=…&y=…&w=…` in the address is the side (`front` or `back`) and the centre and width
  of the view in image pixels, so a link opens the same view. The link button copies it. Without
  a side the front opens.
- The scale bar uses 252.2 px per mm, measured on both scans from the PCIe fingers' 1.00 mm
  pitch. The camera calibration says 249.3; the stitched images come out about 1% larger,
  probably because merging a focus stack scales every photo to the lowest one, which is
  focused a little below the board.
- Each side's places list holds rectangles in image pixels; add more in `SIDES` in
  `index.html`.
- OpenSeadragon 4.1.0 needs `OpenSeadragon.setImageFormatsSupported({ webp: true })` before it
  accepts WebP tiles.
- To try it locally, serve the folder over HTTP (`python3 -m http.server`); browsers block
  tile requests from `file://` pages.

## The 3D view

`3d.html` shows both sides as one solid: the v5 scans as its colour, and its heights measured from
the raw focus stacks. Every camera position was shot as a stack of photos 0.4 mm apart in height,
each sharp in one thin slice, so the shot that is sharpest at a point tells how high that point
is (depth from focus). The heights come from two estimates combined: focus-stack's own depth map
(`--depthmap`) for the shapes, and, per pixel, the sharpest shot with a parabola through it and its
two neighbours for the level (focus-stack's fit over every shot reads up to 0.3 mm low in tall
stacks). Each photo's own offset and tilt are fitted out on the bare board (recognised parts kept out of that fit), the board itself is
flattened, and the result is a closed solid on the board outline: the top is 1.6 mm (assumed)
plus the front's heights, the bottom the back's. Packaged parts come out within about 0.1 mm of
their datasheet heights. The scripts are not in boardscan yet.

- It is opened with the **3** key in the zoomable viewer (there is no button for it), which passes
  the current view as `#side=…&x=…&y=…&w=…`; the 3D view looks at the same place from 35° off
  vertical, and **2** or Esc goes back to the photo at the place the 3D view looks at. Front and
  Back turn the card over (F and B), as the back was scanned.
- **Navigation.** Select Rotate or Pan to change what dragging with the left button or one finger
  does. The arrow keys, right-drag and two-finger drag pan in either mode. Scroll over a part to
  zoom towards it, pinch on a touchscreen, or use + and − or a middle-button drag to zoom around
  the centre. The wheel respects the browser's reduced-motion preference. Press 0 to see the
  whole card again.
- `3d/board.glb`: about 1,255,000 triangles, both photo textures 8192 px wide, occlusion 4096. The model as
  built (JPEG textures, 68 MB) is compressed with [glTF Transform](https://gltf-transform.dev/) 4.5:

  ```bash
  gltf-transform webp board_full.glb tmp.glb --quality 80
  gltf-transform meshopt tmp.glb board.glb --level high --quantize-position 16 \
    --quantize-texcoord 16 --quantize-normal 10
  ```

  which gives 18.2 MB. For phones the board is simplified to 450,000 triangles instead, and
  `gltf-transform resize --width 4096 --height 4096` comes first: 6.6 MB. The page loads it with
  three.js 0.160's `GLTFLoader` and `MeshoptDecoder`.
- **Resolution.** The heights come from focus-stack's depth maps of the full-size shots (6000 ×
  4000) for the shapes and from the half-size peak estimate for the level; they are composed at a
  quarter of the scans' full size (63 px per mm), smoothed edge-preservingly (a bilateral filter,
  6 px and 0.08 mm: the grain of the finer depth goes, the steps at part edges stay sharp),
  cleared of spikes (anything narrower than 0.3 mm standing over 0.25 mm above its surroundings:
  bright silkscreen edges read as fins at this resolution; not at the mounting holes, whose
  fittings are thin metal) and meshed on a 0.05 mm grid before simplifying.
- **Materials.** Besides the photo and the ambient occlusion, both sides carry a metal and
  roughness map: the gold fingers (the edge connector's pads, from the parts list, mapped onto the
  back with the side-to-side registration), copper by its colour (the rings), and solder as the
  bright grey parts of every pad and plated hole (white silkscreen has the same colour, but is
  not on pads) are metal. The solder mask is satin and the silkscreen matte. In Gloss mode the
  environment's diffuse light is kept low and its reflections full, so the metal glints and the
  shadows still show. The walls of the cut holes are plated copper.
- **Solids.** Every recognised part, 896 in all, is a real solid, and the height map under and
  around each is flattened (all of the 1 mm ring around it, so no low smear is left as a rim):
  - 806 chip resistors and capacitors (0402 to 2512): a box of the package's size at the part's
    centre and turn from the parts list (between its two pads), its measured height (the nominal
    one where the reading is implausible), metal end caps, white ceramic sides on resistors;
  - 87 cans, chokes, inductors, regulators, MOSFETs, memory and other chips, the crystal and two
    round spacers: the outline is where the part stands above half its own height (a circle for
    cans, a rounded rectangle otherwise; looked for over at least the size the package name gives,
    as an inductor's box in the parts list may be only its pads), the height its own (the
    crystal's lid reads 0.77 mm, so it gets the usual 1.1), metallic sides on the cans and the
    crystal;
  - the pin header J12 and the GPU package in steps: the height map in the part's area split into
    its levels (GPU substrate and die; J12 a hollow header whose thin walls, which read low, are
    built 0.7 mm thick from its outline up to its rim);
  - the power connector J10 as its housing (where it stands within 2.5 mm of its top, opened with
    a 1.6 mm square) and its three pins, which leave the housing's back and bend down to their
    pads: each a tinned bar at the height its strip reads, from inside the housing to the strip's
    end, and a leg from there to the board. The board in front of the housing, where the depth
    reads the housing's blurred side, is flat;
  - 10 through-hole solder joints on the back (of 69 plated holes, those carried across from the
    other side included; the rest read flat): shiny solder reads badly (a ragged crown around a
    pin that reads not at all), so each joint is a solid of revolution, a parabolic dome over 94%
    of the pad, up to 55% of the reading (0.25 to 1 mm), with the clipped pin to the reading's
    height, the pad's colour, metal.

  The top is the photo; the sides take the median colour of the top. Everything else is the
  height map seen from each side, so unrecognised parts show the top photo stretched down
  their sides.
- **Light.** The sun button cycles between Fixed, Photo and Gloss. Fixed is the default.
  Diffuse shading keeps highlights from moving with the camera. The main light casts soft
  shadows (a 4096 px shadow map over the card) and a second light illuminates the underside.
  Photo shows the scan colours alone. Gloss adds reflections from the room and the metal
  and roughness maps described above. Ambient occlusion is baked into the model (the
  glTF occlusion texture of both photo materials): for every point, the height map with every
  solid at its height is searched in 24 directions out to 7 mm for the steepest rise, and the
  light the horizon leaves is stored; three.js applies it to the ambient light. The board edge
  is the laminate's colour with the solder mask at top and bottom.
- **Phones.** On touch devices and small or weaker screens the page loads `3d/board_4k.glb`
  (the board simplified to 450,000 triangles, 4096 px textures, 6.6 MB) and uses a 2048 px shadow map and detail
  canvas. Without a keyboard, three quick taps on the zoomable viewer's scale bar open the 3D view
  at the same place (also hidden). While the model loads, `preview-3d.jpg` shows behind the
  progress.
- **Full detail.** The model's textures are 8192 px wide (about 40 px per mm). When the camera
  comes closer than that, the page fetches the tiles of `tiles/<side>.dzi` that are on screen, at
  the level the screen can show (up to the scans' 252.2 px per mm), draws them into one 4096 px
  canvas and blends it over the model's texture in the shader. The model's textures are cropped
  from the same squared scans, so the two line up exactly. The HD mark in the tools lights up
  while it is on.
- **Checked against an independent measurement:** on the back, `heightseams.py --overlaps`
  measures heights from how far neighbouring photos see a part shifted (geometry, not focus).
  Over 469 parts the focus-stack heights are a median 0.10 mm lower (0603 and 1206 capacitors
  agree within 0.04 mm, SOT-23 0.96 against 1.03 mm, tantalum 1.98 against 2.11 mm).

### Checking the 3D controls

With Node.js, Playwright and its Chromium browser installed, run `node tests/viewer-3d.cjs`
from the repository root. The test opens the working copy of `site/3d.html` in Chromium
with a device pixel ratio of 0.8. It loads the model from GitHub Pages and Three.js from
the same CDN as the viewer. It checks gradual zoom in both directions, the four arrow
keys, dragging in Pan mode and the lighting control.
