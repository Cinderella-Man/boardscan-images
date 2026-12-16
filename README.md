# boardscan-images

Sample output from [boardscan](https://github.com/Cinderella-Man/boardscan): both sides of a
graphics card, photographed at about 4 µm per pixel with a Genmitsu 3030-PROVer MAX CNC and a
Canon EOS 200D.

![The front of the card](v5/front-preview.jpg)

![The back of the card](v5/back-preview.jpg)

**[Explore both sides in your browser](https://cinderella-man.github.io/boardscan-images/)**:
zoom from the whole card down to single pixels, without downloading the full images (482 and
563 MB). A click or tap on the picture hides everything over it, and another brings it back.
The viewer's source and how it's built are in [site/](site/).

## The card in KiCad (2026-12-16)

[kicad/](kicad/) has a KiCad 9 board and two first schematics traced from these two scans by
boardscan's tools, with no hand tracing: the outline, holes and vias, all 1,379 parts as library
footprints named after their printed designators, the copper seen on both outer layers, and the
nets that can be seen. The parts come out well (pads on bare metal with a median score of 0.96);
the nets are only small pieces, because copper pours don't show through black solder mask. The
board with both scans embedded is attached to the
[release](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-kicad).

![KiCad's 3D view of the board traced from the front](kicad/board-front.jpg)

## v5, both sides (2026-12-16)

One [release](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-v5)
with both sides.

| File | Size | What it is |
|---|---|---|
| [graphics-card-front-v5-full.jpg](https://github.com/Cinderella-Man/boardscan-images/releases/download/graphics-card-v5/graphics-card-front-v5-full.jpg) | 52,839 × 31,447 px, 482 MB | The component side at full resolution. |
| [graphics-card-back-v5-full.jpg](https://github.com/Cinderella-Man/boardscan-images/releases/download/graphics-card-v5/graphics-card-back-v5-full.jpg) | 52,961 × 31,637 px, 563 MB | The back at full resolution. |
| [v5/front-preview.jpg](v5/front-preview.jpg) | 3,000 × 1,785 px | A smaller copy of the front, with the bare bed around the card replaced by plain grey. The full images keep the bed. |
| [v5/back-preview.jpg](v5/back-preview.jpg) | 3,000 × 1,792 px | The same for the back. |

v4 with every photo's off-axis softness taken out: the same photos, placement, photo for every
pixel and seam blending.

- The lens is sharpest in the middle of its frame. Each photo gives the stitch about the middle
  half of its frame, and at the corners of that part fine detail kept only about 0.6 of the
  centre's contrast, less along the radius than around it. So the stitched scan went sharp and
  soft again in a grid of photo-sized cells, and a seam could show as a step in sharpness.
- The loss was measured on the scans' own overlaps (every spot two neighbouring photos share is
  the same board seen at two places in two frames), and each photo got it back before
  stitching, frequency by frequency, only where there was detail above the noise, so flat
  surfaces didn't get grainier. A correction fitted on one side evened out the other as well as
  its own did.
- In the stitched scans, detail 1,400 to 1,800 px from its photo's centre went from 0.77 to 1.00
  of the centre's on the front and from 0.80 to 1.03 on the back. Grain on the flattest
  surfaces changed by less than 5 %. The files are about 6 % larger for the finer detail.
- Still there: the few spots taken from far off-centre (about 2 % of the card, mostly tall parts
  kept whole) come out slightly over-sharpened, and the streaks on the bed along the left edge,
  outside the board, are a little stronger.

## v4, both sides (2026-12-16)

From here on both sides share one version number, in one
[release](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-v4).

| File | Size | What it is |
|---|---|---|
| [graphics-card-front-v4-full.jpg](https://github.com/Cinderella-Man/boardscan-images/releases/download/graphics-card-v4/graphics-card-front-v4-full.jpg) | 52,839 × 31,447 px, 454 MB | The component side at full resolution. |
| [graphics-card-back-v4-full.jpg](https://github.com/Cinderella-Man/boardscan-images/releases/download/graphics-card-v4/graphics-card-back-v4-full.jpg) | 52,961 × 31,637 px, 531 MB | The back at full resolution. |
| [v4/front-preview.jpg](v4/front-preview.jpg) | 3,000 × 1,785 px | A smaller copy of the front, with the bare bed around the card replaced by plain grey. The full images keep the bed. |
| [v4/back-preview.jpg](v4/back-preview.jpg) | 3,000 × 1,792 px | The same for the back. |

The same photos, the same placement and the same photo for every pixel as front v2 and back v3
below. What changed is the brightness across the seams:

- Each photo's brightness is evened out on its own, so where two photos met there was often a
  small step in tone. On flat surfaces (the bare bed, the large plain areas of the board) it
  showed as the rectangles of the photo grid. Now the broad brightness of neighbouring photos is
  blended across each seam over about 0.5 mm. The fine detail still comes from a single photo,
  so nothing doubles or blurs.
- Measured on flat surfaces on both sides of every seam (at a quarter of the size), the median
  step went from 3.3 to 1.4 grey levels out of 255 on the front, and from 3.2 to 1.4 on the back.
  Two points the same distance apart away from any seam differ by 1.0. Steps of 4 or more went
  from 43% to 19% of the seam spots on the front and from 41% to 18% on the back (8% and 10%
  away from seams).
- Still there: a faint band on the bed along the picture's left and right edges, where turning
  the picture square leaves strips narrower than the blend; and the largest plain patches fade
  into soft shading rather than vanishing.
- The seams run where they did, so what is said about tall parts under front v2 and back v3
  still holds. The 100% crops come from single positions and are the same.

## Front v2 (2026-12-16)

| File | Size | What it is |
|---|---|---|
| [graphics-card-front-v2-full.jpg](https://github.com/Cinderella-Man/boardscan-images/releases/download/graphics-card-front-v2/graphics-card-front-v2-full.jpg) | 52,839 × 31,447 px, 454 MB | The component side at full resolution, attached to the [release](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-front-v2). |

The same photos and the same placement as the first version below, with each pixel's photo
chosen again:

- Merging a stack makes whatever stands above the board about 1% larger per mm of height,
  around the middle of each photo (see below), so two neighbouring photos see a part about 1 mm
  tall some 30 px apart. This side is crowded with such parts: memory chips, MOSFETs, small
  transistors. The first version kept only parts taller than 2.5 mm whole; now every part from
  about 1 mm up comes whole from one photo, found in the same height map (224 of the 232; the
  graphics chip's 42 mm package is too big for one photo and keeps ordinary seams).
- Measured along every seam (the two photos phase-correlated every 0.4 mm), the spots where
  they disagree by 25 px or more went from 596 to 474, and by 50 px or more from 43 to 30.
- Turned by 1.07° so that the board's edges are square with the picture.
- The preview and the 100% crops under Front are the same for v2: the preview looks the same at
  its size, and the crops come from single positions.

## Front (2026-12-15)

| File | Size | What it is |
|---|---|---|
| [graphics-card-front-full.jpg](https://github.com/Cinderella-Man/boardscan-images/releases/download/graphics-card-front/graphics-card-front-full.jpg) | 52,841 × 31,447 px, 454 MB | The component side at full resolution, attached to the [release](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-front). |
| [front/preview.jpg](front/preview.jpg) | 3,000 × 1,785 px | A smaller copy, with the bare bed around the card replaced by plain grey. The full image keeps the bed. |
| [front/crops/gpu-marking-100pct.jpg](front/crops/gpu-marking-100pct.jpg) | 2,400 × 3,400 px | 100% crop of the graphics chip's markings, 9.6 × 13.6 mm of board. |
| [front/crops/choke-l5-100pct.jpg](front/crops/choke-l5-100pct.jpg) | 3,200 × 2,600 px | 100% crop of an R22 choke, which stands about 8.5 mm tall. 12.8 × 10.4 mm of board. |
| [front/crops/capacitor-1200uf-100pct.jpg](front/crops/capacitor-1200uf-100pct.jpg) | 2,600 × 2,600 px | 100% crop of a 1200 µF capacitor, 10.4 × 10.4 mm of board. |
| [front/crops/capacitor-330uf-100pct.jpg](front/crops/capacitor-330uf-100pct.jpg) | 2,600 × 2,600 px | 100% crop of a 330 µF capacitor, about 9 mm tall. 10.4 × 10.4 mm of board. |
| [front/crops/memory-chip-100pct.jpg](front/crops/memory-chip-100pct.jpg) | 3,400 × 2,800 px | 100% crop of a Samsung GDDR5 memory chip, 13.6 × 11.2 mm of board. |

How it was made:

- The same 200 × 111 mm of board as the back, in the same 16 × 14 grid of positions with 50%
  overlap, with the same camera, lens and light: f/8, ISO 100, 0.3 s.
- Parts on this side stand up to about 9.5 mm above the board: the power connector, with the
  330 µF capacitors at about 9 mm and the chokes at about 8.5 mm. Photos 0.4 mm apart from the
  board up to the tallest part, at every position, would have been 37 × 224 = 8,288 photos and
  more than 8 hours of shooting.
- So the camera first went up through the heights in live view at 120 positions, without taking
  photos, and measured how sharp each 1 mm patch of the picture was at each height. The height
  where a patch is sharpest is how high that part of the board is. From that height map, each
  position got only the heights it needs: 2,893 photos, 3 to 35 per position.
- At each position the photos were merged into one sharp photo with
  [focus-stack](https://github.com/PetteriAimonen/focus-stack), then finished like the back
  (see v2).
- Stitched with [openflexure-stitching](https://gitlab.com/openflexure/openflexure-stitching)
  0.3.1, then each pixel's photo chosen again. Merging a stack lines every photo up with the
  lowest one, and that makes whatever is high up about 1% larger per mm of height, around the
  middle of each photo. So two neighbouring photos see the top of an 8.5 mm choke up to 0.65 mm
  apart, and a seam across it breaks it. Instead, every part more than 2.5 mm tall comes whole
  from one photo, and the seams run on the board around it. 165 of the 169 such parts fit in one
  photo. Choke L6 doesn't: the neighbouring photo is moved to line up the choke's top, and the
  cut runs where the two agree. The power connector J10 keeps ordinary seams, because its legs
  slope down to the board and no single shift fits them.
- Turned by 1.07° so that the board's edges are square with the picture.
- The height map took 43.5 minutes, shooting 2 h 56 min, merging 60 minutes, the per-photo
  finishing about 90 minutes, stitching 8 minutes and choosing the seams 2 minutes. The crops
  come from single positions and have no seams.

## Back v3 (2026-12-15)

| File | Size | What it is |
|---|---|---|
| [graphics-card-back-v3-full.jpg](https://github.com/Cinderella-Man/boardscan-images/releases/download/graphics-card-back-v3/graphics-card-back-v3-full.jpg) | 52,961 × 31,637 px, 530 MB | The whole card at full resolution, attached to the [release](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-back-v3). |
| [preview.jpg](preview.jpg) | 3,000 × 1,792 px | A smaller copy, with the bare bed around the card replaced by plain grey. The full image keeps the bed. |

The same photos as v2, stitched again:

- Merging the stacks makes what is high up slightly larger around the middle of each photo (see
  the front), so in v2 a seam across one of the cooler screws or the 2 mm tantalum capacitors
  broke it by 40 to 60 px. This side has no height map, so the heights came from the photos
  themselves: for every two neighbouring photos, how far apart they see each spot of their
  overlap. Every part 0.8 mm or more above the board now comes whole from one photo; 2,041 of
  the 2,043 fit in one, and the other two are flat enough that their seams don't show.
- Turned by 1.2° so that the board's edges are square with the picture.
- The 100% crops under Back v2 come from single positions, so they are the same for v3.

## Back v2 (2026-12-15)

| File | Size | What it is |
|---|---|---|
| [graphics-card-back-v2-full.jpg](https://github.com/Cinderella-Man/boardscan-images/releases/download/graphics-card-back-v2/graphics-card-back-v2-full.jpg) | 52,329 × 30,543 px, 582 MB | The whole card at full resolution. It's attached to the [release](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-back-v2), because GitHub doesn't accept files over 100 MB in a repo. |
| [v2/preview.jpg](v2/preview.jpg) | 3,000 × 1,753 px | A smaller copy, with the bare bed around the card replaced by plain grey. The full image keeps the bed. |
| [crops/tantalum-capacitor-100pct.jpg](crops/tantalum-capacitor-100pct.jpg) | 2,000 × 1,600 px | 100% crop, 8 × 6.4 mm of board. |
| [crops/gpu-decoupling-caps-100pct.jpg](crops/gpu-decoupling-caps-100pct.jpg) | 2,400 × 1,600 px | 100% crop next to the GPU, 9.6 × 6.4 mm of board. |
| [crops/pcie-connector-100pct.jpg](crops/pcie-connector-100pct.jpg) | 2,600 × 3,200 px | 100% crop of the PCIe connector with its coupling capacitors, 10.4 × 12.8 mm of board. |

How it was made:

- 200 × 111 mm of board, found automatically, in a 16 × 14 grid of positions with 50%
  overlap, so that the stitch only uses the sharper central half of each photo.
- At each position, 10 photos 0.4 mm apart in height, merged into one sharp photo with
  [focus-stack](https://github.com/PetteriAimonen/focus-stack).
- Canon EOS 200D, EF-S 18-55 mm at 55 mm on extension tubes (about 1:1), f/8, ISO 100, 0.3 s,
  lit by a 100 W LED with a softbox. The camera was levelled to within about 1°.
- Then, per photo: brightness evened out with a correction fitted from the overlaps, white
  balance from the card's white print and the bare bed, dust specks on the solder mask removed
  automatically, colour fringes along white print reduced, and a light deconvolution. Fibres
  and larger grit are still there; nothing else was retouched. The tools are in boardscan.
- Stitched with [openflexure-stitching](https://gitlab.com/openflexure/openflexure-stitching)
  0.3.1, which takes each pixel from the nearest photo without blending. The crops come from
  single positions and have no seams.
- Shooting took about 2.5 hours, merging 40 minutes, the per-photo finishing about 70 minutes
  and stitching 8 minutes.

## Back v1 (2026-12-14)

| File | Size | What it is |
|---|---|---|
| [graphics-card-back-full.jpg](https://github.com/Cinderella-Man/boardscan-images/releases/download/graphics-card-back/graphics-card-back-full.jpg) | 55,632 × 27,984 px, 461 MB | The whole card at full resolution, attached to the [release](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-back). The tips of the PCIe fingers are cut off. |
| [v1/preview.jpg](v1/preview.jpg) | 3,000 × 1,509 px | A smaller copy of the full image. |
| [v1/crops/tantalum-capacitor-100pct.jpg](v1/crops/tantalum-capacitor-100pct.jpg) | 2,000 × 1,600 px | 100% crop, 8 × 6.4 mm of board. |
| [v1/crops/gpu-decoupling-caps-100pct.jpg](v1/crops/gpu-decoupling-caps-100pct.jpg) | 2,400 × 1,600 px | 100% crop next to the GPU, 9.6 × 6.4 mm of board. |

How it was made:

- 202 × 95 mm of board in a 13 × 10 grid of positions, with 30% overlap.
- At each position, four photos at +1.0, +1.75, +2.5 and +3.25 mm above the board's focus
  height, merged into one sharp photo with `align_image_stack` and `enfuse`.
- Canon EOS 200D, EF-S 18-55 mm at 55 mm on extension tubes (about 1:1), f/16, ISO 100,
  1.3 s, lit by a 100 W LED with a softbox.
- Stitched with openflexure-stitching 0.3.1, which used 229 of the 237 overlaps. It takes each
  pixel from the nearest photo, without blending, so a few tall parts show a small step where
  two photos meet. The crops come from single positions and have no seams.
- Shooting took about 45 minutes, merging 16 minutes and stitching 2 minutes.

## License

The images are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):
use them for anything, including commercially, as long as you credit
"Kamil Skowron, boardscan-images" and link back here. Full text in [LICENSE](LICENSE).
