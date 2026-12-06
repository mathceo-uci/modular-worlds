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

## Second study pass (full-size views, Dec 2026)
Techniques seen up close, to add to the toolkit over time:
1. **Negative painting.** Light shapes (leaves, fish, butterflies) go down first; the dark background is painted
   AROUND them afterwards, so the subject is the paper/first wash and the background defines its edge.
2. **Overlaps show.** Where two transparent shapes cross (butterfly wings, fish), the overlap is visibly darker.
   Our Beer-Lambert wash already does this: let shapes overlap on purpose instead of avoiding it.
3. **Hard back-run edges in landscapes.** Field and hill bands are painted wet; where a wet band meets a damp one
   it leaves a ragged "cauliflower" line. Bands step down from pale violet mountains to saturated fields.
4. **Ringed trunks.** Palm trunks are reserved paper with short dark bands across them.
5. **Dark drips and vines** pulled down through a wet hot background (orange/red jungle).
6. **Soft ground, crisp subject.** Wet-in-wet blurry background, then a hard-edged bird or figure on top;
   dry-brush white flecks on feathers.
7. **Eyes**: one dark dot, sometimes with a paler ring around it.

## Figures (from the rabbit and town paintings): rules for our cast in book art
- Flat and frontal, or strict profile. Little foreshortening; a slightly stiff, charming stance.
- A thin dark pen contour over flat washes (unlike the outline-free buildings).
- White paper does the light: a white figure is shaded with grey on ONE side only.
- Faces: dot eyes, a small nose mark, a short mouth line. Hands are simple mitten shapes.
- Clothes are flat color with one pattern at most (stripes, dots).
- One prop tells the story (a sign with "2+1", a "?", a pocket watch, a worksheet with √3).
- Background: a soft vertical wet-in-wet bleed behind the figure.
- People in landscapes are tiny silhouettes (a boatman with a pole).

## Version 3: hand-painted, never geometric (Dec 2026)
All book art (9 openers, the map, 9 field-guide creatures) was repainted so that nothing reads as ruler-straight or compass-round.
- `organic.py`: `bend` (every outline wobbles slowly and unevenly), `wet_sky` (wet-in-wet blotches and blooms, no stripes),
  `wet_band` (fields, ground and sea with a wandering top edge and a faint back-run line), `hblock`/`hcone`/`hdome`
  (patchwork shapes cut by hand), `brush` (tapered painted strokes for poles and masts), `negative`, `banner`
  (torn lifted paper for lettering), `dry_lift` (sparkle on water), `Recorder` (silhouette of a busy group, to reserve it).
- `scenes3.py`: hand-built v3 scenes for ch1 (Mojadito), ch5 (Prime Peaks) and creature5 (Stone goats).
- `v3adapt.py`: runs the v1 scenes in scenes.py and creatures.py unchanged, with the primitives swapped for hand-painted ones,
  so their math stays exactly as it was.
- Lessons: reserve a busy group (a town) from the sky and hill washes; lift paint under a hull or sail before painting it;
  keep back-run lines faint (strong ones look like a topographic map); mountain flanks need smooth ridgelines (a sawtooth reads digital).
- Fonts and output: set `MW_FONTS` (folder with Roboto-*.ttf and PermanentMarker-Regular.ttf) and `MW_OUT`.
