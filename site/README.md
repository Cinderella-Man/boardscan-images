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
