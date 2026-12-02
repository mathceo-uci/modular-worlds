# Modular Worlds art: style study (v2, December 2026)

The book's watercolors are painted in code (wc.py + patch.py + scenes*.py). Version 2 follows a style study of
Roberto Forero's watercolors, shared by him as a **study reference only**: nothing is copied, traced or used as texture.
The rules below are general observations, written in our own words.

## Four modes seen in the reference set
| Mode | Where we use it |
|---|---|
| **Patchwork towns**: buildings as a quilt of flat washes, edge to edge, few outlines | Harbors, villages, the archipelago |
| **Landmark towers**: domes and towers against a loud flat sky, patchwork below | Peaks, summits, clock towers |
| **Outlined tropics**: palms, birds, frogs, fish with darker brush outlines, saturated mountain bands | Island interiors, animals |
| **Line first, then wash**: pencil or ink outline, then color inside | The painting kit's line layouts |

## Rules (patchwork mode)
1. Each wall, roof or dome is its own flat wash. Blocks touch; a hairline of paper shows only now and then.
2. Edges come from color meeting color, not from black lines. A darker seam where two washes met is fine.
3. Few shapes: blocks, domes, cones, flame cypresses, round trees on a stick, toy bowl boats.
4. Windows are one dark dab or a tiny arch mark. Not every block gets one.
5. Frontal and stacked, taller in the middle. Ground and sea are horizontal strips.
6. Skies are soft wet-in-wet bands (pink, lavender, pale blue) with a few blooms. No hard stripes.
7. A sun or moon is one crisp flat disc of strong color on top of the sky. Small playful things may float.
8. Saturated complementary neighbors: magenta by green, ultramarine by orange, cadmium yellow everywhere.
   Never two equal colors side by side.
9. Stipple dots for fields and flowers.
10. Reserve (leave paper) under anything light that sits on a dark wash (boats on the sea), so colors stay clean.

## Code
- `patch.py`: block, dome, cone, dab, arch_mark, cypress, round_tree, soft_sky, disc, stipple, strip, bowl_boat.
- `scenes2.py`: repainted scenes (ch1b = Chapter 1 pilot). Old versions stay in scenes.py.

Credit line for the book: "Watercolor style developed with reference to the work of Roberto Forero, with his permission."
