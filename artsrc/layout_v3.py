"""Line layouts for hand-painting the v3 art (Dec 2026).

layout.py records the v1 scene geometry, which no longer matches the v3 openers (ch1 and ch5 were
repainted by hand in scenes3.py; the others run through v3adapt.py with bent shapes). This module
re-runs the v3 scene instead, with every paint operation turned off, and keeps the OUTLINE of each
shape that would have received a real wash: what the painter sees in the finished picture.

Left out: skies, wet-in-wet blooms, mist, dry lifts, rain, stipple, soft shading glazes (they are
free painting, not drawing). Wet bands (hills, sea, fields) keep only their top edge. Shapes are
replayed in painting order, so a shape painted later hides the lines it covers.
Lettering becomes a dashed blue box with the words in small type, as in layout.py.

Usage (from artsrc/):  MW_FONTS=... python3 layout_v3.py ch1 ch5 ch0     -> kit/<name>_v3_lines.png
In code:               im = layout_v3.render('ch1', size=(3000, 1500), line=(195, 195, 195))
"""
import os, sys, math, random, inspect
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import binary_erosion
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
os.environ.setdefault('MW_SCALE', '2')
import wc
P = wc.Painting

SKIP = {'wet_sky', 'sky_v3', 'fill_v3', 'dry_lift', 'blotches', 'stipple', 'splatter', 'stars', 'rain', 'glints',
        'soft_sky', 'sky_bands', 'fill_strokes', 'balance_reserve_v3', 'balance_reserve'}
MIN_STRENGTH = 0.4           # glazes below this are shading inside a shape, not a new shape
CANVAS = None; TEXT = []; NLINES = [0]
EXTRA = {'ch1': [[(1354, 534), (1426, 534), (1416, 250), (1424, 232), (1390, 186), (1356, 232), (1364, 250)]]}  # lighthouse: its white drums are paper, never washed


def _skipping():
    return any(f.function in SKIP for f in inspect.stack()[2:14])


def _wash(self, mask, color, strength=0.8, *a, **k):
    if strength < MIN_STRENGTH or _skipping():
        return
    m = np.asarray(mask)
    if m.ndim != 2 or m.max() < 0.6:
        return
    e = m > 0.5
    w = max(1, wc.SCALE)
    inner = binary_erosion(e, iterations=w, border_value=1)
    c = np.array(CANVAS[0])
    c[inner] = 255          # a shape painted later hides the lines it covers
    c[e & ~inner] = 0       # and adds its own outline
    CANVAS[0] = Image.fromarray(c)


def _line(pts, closed=False):
    S = wc.SCALE
    pts = [(x * S, y * S) for x, y in pts]
    if len(pts) > 1:
        ImageDraw.Draw(CANVAS[0]).line(pts + (pts[:1] if closed else []), fill=0, width=max(1, S), joint='curve')
        NLINES[0] += 1


def _ink(self, pts, width=2.0, color='#1d2433', alpha=0.85, jitter=1.2, closed=False):
    """Same wobble as wc.Painting.ink, drawing the same numbers from the global random stream
    (the v1 scenes place later shapes from that stream), but only the line is kept."""
    pts = list(pts) + ([pts[0]] if closed else [])
    dense = []
    for i in range(len(pts) - 1):
        (x0, y0), (x1, y1) = pts[i], pts[i + 1]
        k = max(2, int(math.hypot(x1 - x0, y1 - y0) / 6))
        dense += [[x0 + (x1 - x0) * j / k, y0 + (y1 - y0) * j / k] for j in range(k)]
    dense.append(list(pts[-1]))
    ph = random.random() * 10
    for i, p in enumerate(dense):
        p[0] += math.sin(i * 0.37 + ph) * jitter + random.uniform(-0.4, 0.4)
        p[1] += math.cos(i * 0.29 + ph) * jitter + random.uniform(-0.4, 0.4)
    if not _skipping():
        _line([tuple(q) for q in dense])


def _text(self, xy, s, size=40, font=None, color=None, alpha=0.9, anchor='mm', angle=0):
    TEXT.append((xy, s, size, anchor, angle))


noop = lambda *a, **k: None
P.wash, P.ink, P.text = _wash, _ink, _text
for _m in ('glaze', 'lift', 'light', 'border', 'finish'):
    setattr(P, _m, noop)
P.save = lambda self, path, **k: path

import organic
_wet_band = organic.wet_band


def wet_band_top(p, top, y1, *a, **k):
    if not _skipping():
        _line([tuple(map(float, q)) for q in top])


organic.wet_band = wet_band_top
import scenes, scenes3, v3adapt   # noqa: E402  (v3adapt swaps the v1 primitives for hand-cut ones)
scenes3.wet_band = wet_band_top
for _mod in (scenes, v3adapt):
    if hasattr(_mod, 'wet_band'):
        _mod.wet_band = wet_band_top

V3 = {'ch1': scenes3.ch1, 'ch5': scenes3.ch5}


_CACHE = {}


def render(name, size=(3000, 1500), line=(150, 150, 150), out=None):
    """The scene's line layout at `size`, lines in color `line` (the scene is traced once and cached)."""
    global CANVAS
    if name not in _CACHE:
        _CACHE[name] = _trace(name)
    canvas, text = _CACHE[name]
    return _draw(canvas, text, size, line, out)


def _trace(name):
    global CANVAS
    TEXT.clear(); NLINES[0] = 0
    S = wc.SCALE
    CANVAS = [Image.new('L', (1600 * S, 800 * S), 255)]
    if name in V3:
        scenes.W, scenes.H = 1600, 800
        V3[name]()
    else:
        mod, fn, _ = v3adapt.JOBS[name]
        scenes.W, scenes.H = 1600, 800
        getattr(mod, fn)()
    for pts in EXTRA.get(name, []):
        _line(pts, closed=True)
    return CANVAS[0], list(TEXT)


def _draw(canvas, text, size, line, out):
    W, H = size
    # wash outlines: grey on white, resized to the page size
    im = canvas.resize((W, H), Image.LANCZOS)
    k = np.asarray(im).astype(np.float32) / 255.0
    rgb = np.stack([255 - (255 - c) * (1 - k) for c in line], -1).astype(np.uint8)
    im = Image.fromarray(rgb, 'RGB')
    d = ImageDraw.Draw(im)
    sx, sy = W / 1600, H / 800
    f = lambda q: (q[0] * sx, q[1] * sy)
    lw = max(2, int(1.1 * sx))
    # lettering areas: dashed box + tiny label of the words, in blue
    font = ImageFont.truetype(wc.ROBOTO + 'Roboto-Regular.ttf', int(9 * sx))
    for (x, y), s, size_, anchor, angle in text:
        w = 0.62 * size_ * len(s) * sx; h = size_ * 1.05 * sy; cx, cy = x * sx, y * sy
        if anchor == 'lm': cx += w / 2
        box = [(cx - w / 2, cy - h / 2), (cx + w / 2, cy - h / 2), (cx + w / 2, cy + h / 2), (cx - w / 2, cy + h / 2)]
        if angle:
            t = math.radians(-angle)
            box = [(cx + (px - cx) * math.cos(t) - (py - cy) * math.sin(t), cy + (px - cx) * math.sin(t) + (py - cy) * math.cos(t)) for px, py in box]
        d.polygon(box, fill='white')
        for i in range(4):
            (ax, ay), (bx, by) = box[i], box[(i + 1) % 4]; n = int(math.hypot(bx - ax, by - ay) / (6 * sx)) + 1
            for j in range(0, n, 2):
                t0, t1 = j / n, min(1, (j + 1) / n)
                d.line([(ax + (bx - ax) * t0, ay + (by - ay) * t0), (ax + (bx - ax) * t1, ay + (by - ay) * t1)], fill=(120, 160, 220), width=max(1, lw - 1))
        d.text((cx, cy), s, font=font, fill=(120, 160, 220), anchor='mm')
    if out:
        im.save(out)
    return im


if __name__ == '__main__':
    os.makedirs('kit', exist_ok=True)
    for n in sys.argv[1:]:
        render(n, out=f'kit/{n}_v3_lines.png'); print(n, NLINES[0], 'lines,', len(TEXT), 'labels')
