# The graphics card in KiCad, traced from the scans

A KiCad 9 board and two first schematics of the sample graphics card, made from the front and
back scans in this repository by the tools in
[boardscan](https://github.com/Cinderella-Man/boardscan) (`board2kicad.py`, `board2sch.py` and
the tools they combine; see its [docs/kicad.md](https://github.com/Cinderella-Man/boardscan/blob/main/docs/kicad.md)).
Made in one night, with no hand tracing; read the numbers below for how far it can be trusted.

| file | what it is |
|---|---|
| `graphics-card.kicad_pro`, `graphics-card.kicad_pcb` | The board: outline, holes and vias, every part found on both sides as a footprint from KiCad's library (named after its printed designator where it could be read), the copper seen on both outer layers, and nets joined from what touches. |
| `graphics-card.kicad_sch` | A first schematic of the whole card: every fitted part as a symbol, placed as on the board, each connected pin labelled with its net. KiCad joins pins with the same label. |
| `power-stage.kicad_sch` | The same for the GPU's power stage on the front, with the main power connections inferred from the circuit (see below). |
| `power_links.json` | Those inferred connections, each with the reason. |
| `power-stage.pdf`, `graphics-card-schematic.pdf` | The two schematics as PDFs, to look at without KiCad. |
| `board-front.jpg`, `board-back.jpg`, `power-stage.jpg` | Pictures of the board in KiCad's 3D view and of the power stage's schematic. |
| [graphics-card-with-scans.kicad_pcb](https://github.com/Cinderella-Man/boardscan-images/releases/download/graphics-card-kicad/graphics-card-with-scans.kicad_pcb) | The board with both scans embedded as reference images (layers `Scan.Front` and `Scan.Back`, the back mirrored into place), attached to the [release](https://github.com/Cinderella-Man/boardscan-images/releases/tag/graphics-card-kicad) because of its size. Open it to check anything against the photo. |

## How far it got

- **Parts: 1,379 footprints**, 895 fitted and 484 empty (marked DNP, because copper still runs
  to them). 1,363 come from KiCad's library and 16 are built from their measured pads; the six
  chokes' terminals, hidden under them, are approximate. On six crops held out from all tuning,
  90 % of the fitted parts are found and 90 % of what is found is right. 95 % of the front's
  printed designators and 90 % of the back's are read right.
- **Checked against the scans**: the pads land on bare metal (median score 0.958, quartiles
  0.90 and 0.99); all 15 polarised capacitors are the right way round; all 62 parts with a
  visible pin 1 have pad 1 on it.
- **Holes**: 37 mounting holes, 88 through-hole pins, 11 unsure; 5,430 vias (1,210 of them seen
  on both sides) and 1,473 more found by the copper tool.
- **Copper**: 10,852 track segments, 7.8 m on the front and 5.0 m on the back. Of 32 signal
  traces in hand-checked crops, 78 % are found whole and 13 % in part. Wide power copper shows
  only as its edges, and pours not at all.
- **Nets**: 29 seen nets join two or more pads, only 16 of them two fitted pins; plus 9 inferred
  power nets. Three joins look wrong (a two-pad resistor with both pads on one net); the board
  report lists them.
- **Schematics**: the whole card has 895 symbols and 123 net labels, the power stage 178 symbols
  and 96 labels. KiCad's own netlist of the whole-card schematic has exactly the board's nets
  between fitted pins.

![KiCad's 3D view of the front](board-front.jpg)

![The power stage's schematic](power-stage.jpg)

## What it isn't

- **Not the real netlist.** The card's solder mask is black, and under it a copper pour shows
  no tone or colour difference from bare laminate, so the planes that carry power can't be seen;
  a trace that goes under a part or into a via is lost. The nets here are only the pieces the
  outer layers show. The card has more layers inside, and the GPU's balls connect to the memory
  on those, out of sight.
- **The power stage's main connections are inferred, not measured**: each choke has one
  MDU1513 MOSFET and two MDU1511s beside it, the usual buck phase. They are named
  "(inferred)", for example `SW_L4 (inferred)`.
- **Parts whose label couldn't be read** are named by their kind and `_u` with a number
  (`C_u12`). Empty footprints are placed and marked DNP. The GPU is an outline only (its balls
  are hidden).
- To get the real nets: probing, with a meter or a probe on the CNC. boardscan's
  [docs/probing.md](https://github.com/Cinderella-Man/boardscan/blob/main/docs/probing.md) works
  out the test points, the touches and the time for this card.

Licensed like the rest of this repository, under CC BY 4.0. The footprints come from KiCad's
library, whose licence lets them be used in designs.
