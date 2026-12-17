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
cp ../boardscan-images/site/3d.html . && mkdir 3d && cp /path/to/board.glb 3d/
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
- `3d/board.glb`: about 480,000 triangles, both textures 8192 px wide. The model as built (JPEG
  textures, 33 MB) is compressed with [glTF Transform](https://gltf-transform.dev/) 4.5:

  ```bash
  gltf-transform webp board_full.glb tmp.glb --quality 80
  gltf-transform meshopt tmp.glb board.glb --level high --quantize-position 16 \
    --quantize-texcoord 16 --quantize-normal 10
  ```

  which gives 14 MB: about 2.4 MB of geometry, 5.0 MB (front) and 6.8 MB (back) of WebP. The page loads
  it with three.js 0.160's `GLTFLoader` and `MeshoptDecoder`.
- **Solids.** 86 recognised parts (capacitor cans, chokes, inductors, regulators, MOSFETs, memory
  and other chips, the back's tantalum capacitors) and two round spacers are real solids: the
  outline is where the part stands above half its own height in the height map (a circle for
  cans, a rounded rectangle otherwise), the height is its own, the top is the photo, the sides take
  the median colour of the top (metallic for the aluminium cans), and the height map under and
  around them is flattened. Everything else is the height map seen from each side, so connectors
  and low parts show the top photo stretched down their sides, and there are no undercuts.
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
