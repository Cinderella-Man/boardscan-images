# Zoomable viewer

The source of <https://cinderella-man.github.io/boardscan-images/>: one HTML page that shows the
full v2 scan with [OpenSeadragon](https://openseadragon.github.io/). It runs entirely in the
browser from static files. The image is cut into Deep Zoom tiles, so a visitor only downloads
the part on screen at the detail they're looking at.

## What's published

The site is served from the `gh-pages` branch, which holds:

```
index.html      this folder's index.html
preview.jpg     the repository's preview.jpg (used for link previews)
.nojekyll       tells GitHub Pages to serve the files as they are
tiles/card.dzi  the tile pyramid's description
tiles/card_files/<level>/<column>_<row>.webp
```

The tiles aren't on `main`, so a clone of `main` stays small.

## Making the tiles

From the full image attached to the
[graphics-card-back-v2](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-back-v2)
release, with [libvips](https://www.libvips.org/) 8.15 or newer:

```bash
vips dzsave graphics-card-back-v2-full.jpg tiles/card \
  --tile-size 510 --overlap 1 --suffix ".webp[Q=80,effort=4]"
```

That gives 8,283 tiles, 512 × 512 px with the overlap, 268 MB in all, in about 40 seconds with
28 threads. At WebP quality 80 a full-resolution tile differs from the original by a PSNR of
about 37.6 dB, which isn't visible at normal viewing.

## Publishing

Build the branch in an empty folder outside the checkout, then push it:

```bash
mkdir pages && cd pages && git init -b gh-pages
cp ../boardscan-images/site/index.html ../boardscan-images/preview.jpg .
cp -r /path/to/tiles . && touch .nojekyll
git add . && git commit -m "Zoomable viewer"
git push -f https://github.com/Cinderella-Man/boardscan-images.git gh-pages
```

The branch is replaced with a single fresh commit each time, so old tiles don't pile up in the
history.
In the repository settings, Pages is set to deploy from the `gh-pages` branch, folder `/`.

## Viewer notes

- `#x=…&y=…&w=…` in the address is the centre and width of the view in image pixels, so a link
  opens the same view. The link button copies it.
- The scale bar uses 249.3 px per mm, the camera calibration for this scan.
- The places list holds rectangles in image pixels; add more in `PLACES` in `index.html`.
- OpenSeadragon 4.1.0 needs `OpenSeadragon.setImageFormatsSupported({ webp: true })` before it
  accepts WebP tiles.
- To try it locally, serve the folder over HTTP (`python3 -m http.server`); browsers block
  tile requests from `file://` pages.
