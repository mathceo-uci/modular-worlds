"""Label check: find numbers and lettering that a later stroke, line, wash or lift paints over.

Every Painting.text call is recorded (its glyph pixels). After each later paint call
(wash, glaze, lift, light, ink, text, splatter) the glyph pixels it changed are counted.
A label is reported when more than MIN_COVER of its glyph pixels were changed by later paint.
Rule (Dec 2026, Andrés): numbers and labels are always painted LAST, on top; lines stop at the
badge edge. Run before committing any new or changed picture.

Usage:  MW_FONTS=/path/to/fonts python3 label_check.py spots all      (or spots c6_steps ch7 ...)
        MW_FONTS=/path/to/fonts python3 label_check.py banners all
        MW_FONTS=/path/to/fonts python3 label_check.py v3adapt all     (openers, map, creatures; slow)
        MW_FONTS=/path/to/fonts python3 label_check.py scenes3 all
Writes nothing to the book (pictures go to a temp folder). Exit code 1 when something is covered.
"""
import os, sys, tempfile
os.environ.setdefault('MW_OUT', tempfile.mkdtemp(prefix='labelcheck-'))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import wc

MIN_COVER = 0.01     # share of a label's glyph pixels changed by later paint
DIFF = 0.06          # colour change that counts as "painted over"

LABELS = []          # (painting id, string, glyph mask bool, bbox, covered-by list)
_orig = {}


def _record_text(self, xy, s, size=40, font=wc.MARKER, color='#1d2433', alpha=0.9, anchor='mm', angle=0):
    f = ImageFont.truetype(font, size * self.S)
    pxy = (xy[0] * self.S, xy[1] * self.S)
    im = self._canvas()
    ImageDraw.Draw(im).text(pxy, s, font=f, fill=255, anchor=anchor)
    if angle:
        im = im.rotate(angle, center=pxy, resample=Image.BICUBIC)
    m = np.asarray(im) > 128
    _guarded(self, 'text', _orig['text'], (xy, s, size, font, color, alpha, anchor, angle), {})
    if m.any():
        ys, xs = np.nonzero(m)
        LABELS.append([id(self), s, m, (ys.min(), ys.max() + 1, xs.min(), xs.max() + 1), {}, xy])


def _guarded(self, name, fn, a, k):
    mine = [L for L in LABELS if L[0] == id(self)]
    before = [self.c[y0:y1, x0:x1].copy() for (_, _, _, (y0, y1, x0, x1), _, _) in mine]
    out = fn(self, *a, **k)
    for L, b in zip(mine, before):
        y0, y1, x0, x1 = L[3]
        d = np.abs(self.c[y0:y1, x0:x1] - b).max(-1) > DIFF
        g = L[2][y0:y1, x0:x1]
        frac = (d & g).sum() / max(1, g.sum())
        if frac > 0.002:
            L[4][name] = L[4].get(name, 0) + frac
    return out


def _wrap(name):
    fn = getattr(wc.Painting, name)
    _orig[name] = fn

    def w(self, *a, **k):
        return _guarded(self, name, fn, a, k)
    setattr(wc.Painting, name, w)


for _n in ('wash', 'glaze', 'lift', 'light', 'ink', 'splatter'):
    _wrap(_n)
_orig['text'] = wc.Painting.text
wc.Painting.text = _record_text
# washes call one another (splatter -> wash); count each change once is not needed: we only flag.


def registry(module):
    """name -> zero-argument painter, for spots, banners, v3adapt (openers, map, creatures) and scenes3."""
    mod = __import__(module)
    if hasattr(mod, 'REG'):
        return dict(mod.REG)
    if hasattr(mod, 'SCENES'):
        return dict(mod.SCENES)
    if module == 'v3adapt':
        def job(name):
            def go():
                m, fn, w = mod.JOBS[name]
                m.OUT = os.environ['MW_OUT'].rstrip('/') + '/'
                mod.scenes.W, mod.scenes.H = (1600, 800) if m is mod.scenes else (1200, 800)
                getattr(m, fn)(**({'unlocked': 9} if name == 'map' else {}))
            return go
        return {n: job(n) for n in mod.JOBS}
    if module == 'scenes3':
        return {n: getattr(mod, n) for n in ('ch1', 'ch5', 'creature5')}
    raise SystemExit('no registry in ' + module)


def run(module, names):
    reg = registry(module)
    todo = []
    for n in names:
        if n == 'all':
            todo += list(reg)
        elif n.startswith('ch') and n[2:].isdigit() and n not in reg:
            todo += [k for k in reg if k.startswith('c%s_' % n[2:])]
        else:
            todo.append(n)
    bad = 0
    for n in todo:
        LABELS.clear()
        reg[n]()
        hits = [(L[1], L[5], L[4]) for L in LABELS if sum(L[4].values()) > MIN_COVER]
        if hits:
            bad += 1
            for s, xy, by in hits:
                tot = min(1, sum(by.values()))
                print('%-14s label %-18r at (%d, %d): %2.0f%% painted over by %s'
                      % (n, s, xy[0], xy[1], 100 * tot, ', '.join(sorted(by))))
        else:
            print('%-14s ok (%d labels)' % (n, len(LABELS)))
    return bad


if __name__ == '__main__':
    mod = sys.argv[1] if len(sys.argv) > 1 else 'spots'
    sys.exit(1 if run(mod, sys.argv[2:] or ['all']) else 0)
