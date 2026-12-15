# boardscan-images

Sample output from [boardscan](https://github.com/Cinderella-Man/boardscan): the back of a
graphics card, photographed at about 4 µm per pixel with a Genmitsu 3030-PROVer MAX CNC and a
Canon EOS 200D.

![Preview of the full scan](preview.jpg)

**[Explore the full scan in your browser](https://cinderella-man.github.io/boardscan-images/)**:
zoom from the whole card down to single pixels, without downloading the 582 MB file. The viewer's
source and how it's built are in [site/](site/).

## v2 (2026-12-15)

| File | Size | What it is |
|---|---|---|
| [graphics-card-back-v2-full.jpg](https://github.com/Cinderella-Man/boardscan-images/releases/download/graphics-card-back-v2/graphics-card-back-v2-full.jpg) | 52,329 × 30,543 px, 582 MB | The whole card at full resolution. It's attached to the [release](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-back-v2), because GitHub doesn't accept files over 100 MB in a repo. |
| [preview.jpg](preview.jpg) | 3,000 × 1,753 px | A smaller copy, with the bare bed around the card replaced by plain grey. The full image keeps the bed. |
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

## v1 (2026-12-14)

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
