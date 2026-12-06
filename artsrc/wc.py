"""Procedural watercolor painting toolkit for the Modular Worlds book.

Style target: loose hand-painted watercolor (layered transparent washes, granulating
pigment, darkened wet edges, white paper showing between shapes, wobbly ink lines),
inspired by Roberto Forero's M6 Mojadito illustrations.
"""
import math, os, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter

# Fonts: set MW_FONTS to a folder holding Roboto-*.ttf and PermanentMarker-Regular.ttf (works in any container).
_F = os.environ.get('MW_FONTS')
ROBOTO = _F.rstrip('/') + '/' if _F else '/usr/local/lib/python3.13/dist-packages/font_roboto/files/'
MARKER = ROBOTO + 'PermanentMarker-Regular.ttf' if _F else '/home/claude/mathceo-video-engine/fonts/PermanentMarker-Regular.ttf'


# False = the v1/v2 look: a white paper halo around every reserved shape
TIGHT_RESERVE = True

# Resolution scale: scenes are written in logical pixels (e.g. 1600 x 800); MW_SCALE=2 paints the same
# picture on a canvas twice as big (3200 x 1600), with every coordinate, width, blur and noise size scaled,
# so the result is a sharper copy of the same painting, not a different one. Default 1 = unchanged.
SCALE = int(os.environ.get('MW_SCALE', '1'))


_PHYS = None   # physical canvas shape of the latest Painting (for gf)


def gf(m, sigma, *a, **k):
    """gaussian_filter for scene code: sigma in logical px, scaled when the array is a physical-size canvas."""
    m = np.asarray(m, np.float32)
    if SCALE != 1 and _PHYS is not None and m.shape[:2] == _PHYS:
        sigma = tuple(s * SCALE for s in sigma) if isinstance(sigma, (tuple, list)) else sigma * SCALE
    return gaussian_filter(m, sigma, *a, **k)


def hexc(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])


class Painting:
    def __init__(self, W, H, seed=1, paper='#fbf7ef'):
        self.W, self.H = W, H                      # logical size: what scene code uses for coordinates
        self.S = SCALE
        self.PW, self.PH = W * SCALE, H * SCALE    # physical canvas size
        self.shape = (self.PH, self.PW)
        global _PHYS
        _PHYS = self.shape
        self.rng = np.random.default_rng(seed)
        random.seed(seed)
        tex = self.noise(7, 7, 3) * 0.6 + self.noise(2.5, 2.5, 2) * 0.4
        self.paper_tex = tex
        ph = self.noise(9, 9, 3) * 0.55 + self.noise(3.5, 3.5, 2) * 0.45
        self.ph = (ph - ph.min()) / (ph.max() - ph.min())
        base = hexc(paper)
        self.c = np.ones((self.PH, self.PW, 3)) * base * (1 - 0.035 * tex[..., None])

    # ---------- scale helpers ----------
    def grid(self):
        """yy, xx in logical pixels, sampled at every physical pixel (use instead of np.mgrid[0:H, 0:W])."""
        yy, xx = np.mgrid[0:self.PH, 0:self.PW].astype(np.float32)
        return yy / self.S, xx / self.S

    def up(self, m):
        """A mask built at logical size (e.g. by hand with numpy) brought up to the physical canvas."""
        m = np.asarray(m, np.float32)
        if self.S == 1 or m.shape[:2] == self.shape:
            return m
        im = Image.fromarray(m.astype(np.float32), mode='F').resize((self.PW, self.PH), Image.BILINEAR)
        return np.asarray(im, np.float32)

    def _canvas(self):
        return Image.new('L', (self.PW, self.PH), 0)

    def _sp(self, pts):
        S = self.S
        return [(float(p[0]) * S, float(p[1]) * S) for p in pts]

    # ---------- noise ----------
    def noise(self, sx=60, sy=60, octaves=4, persist=0.55):
        """Fractal value noise in [0,1]; sx, sy = feature size in logical px (anisotropic allowed)."""
        W, H = self.PW, self.PH
        sx, sy = sx * self.S, sy * self.S
        out = np.zeros((H, W)); amp = 1; tot = 0
        for o in range(octaves):
            fx, fy = max(1.0, sx / 2 ** o), max(1.0, sy / 2 ** o)
            gw, gh = max(2, int(W / fx) + 2), max(2, int(H / fy) + 2)
            g = self.rng.random((gh, gw)).astype(np.float32)
            im = Image.fromarray((g * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
            out += amp * np.asarray(im, dtype=np.float32) / 255
            tot += amp; amp *= persist
        out /= tot
        out = (out - out.min()) / (out.max() - out.min() + 1e-9)
        return out

    # ---------- masks ----------
    def poly_mask(self, pts, blur=0):
        im = self._canvas()
        ImageDraw.Draw(im).polygon(self._sp(pts), fill=255)
        m = np.asarray(im, dtype=np.float32) / 255
        return gaussian_filter(m, blur * self.S) if blur else m

    def ellipse_mask(self, cx, cy, rx, ry):
        im = self._canvas(); S = self.S
        ImageDraw.Draw(im).ellipse([(cx - rx) * S, (cy - ry) * S, (cx + rx) * S, (cy + ry) * S], fill=255)
        return np.asarray(im, dtype=np.float32) / 255

    def rect_mask(self, x0, y0, x1, y1):
        m = np.zeros(self.shape, np.float32); S = self.S
        m[max(0, int(y0 * S)):max(0, int(y1 * S)), max(0, int(x0 * S)):max(0, int(x1 * S))] = 1
        return m

    def stroke_mask(self, pts, w0, w1=None, blur=0):
        """Tapered brush stroke along a polyline."""
        w1 = w0 if w1 is None else w1
        S = self.S
        pts = self._sp(pts); w0, w1 = w0 * S, w1 * S
        im = self._canvas(); d = ImageDraw.Draw(im)
        n = len(pts)
        for i in range(n - 1):
            t = i / max(1, n - 2)
            w = w0 + (w1 - w0) * t
            d.line([tuple(pts[i]), tuple(pts[i + 1])], fill=255, width=max(1, int(w)))
            r = w / 2
            d.ellipse([pts[i][0] - r, pts[i][1] - r, pts[i][0] + r, pts[i][1] + r], fill=255)
        m = np.asarray(im, dtype=np.float32) / 255
        return gaussian_filter(m, blur * S) if blur else m

    # ---------- painting ----------
    def wash(self, mask, color, strength=0.8, wobble=5, edge=0.5, gran=0.25, var=0.35, seed=None, rough=0.45, streak=None, reserve=None, halo=4, tooth=0.35, mix=None, pool=0.6, bloom=0):
        """One watercolor wash.
        mask: where the brush went; color: pigment (or mix=second pigment for wet-in-wet);
        edge: dried-edge darkening; pool: pigment pooling at the lower edge (gravity);
        tooth: paper peaks left white; gran: pigment settling in paper valleys; bloom: backruns."""
        if seed is not None:
            self.rng = np.random.default_rng(seed)
        col = hexc(color) if isinstance(color, str) else np.array(color)
        H, W = self.PH, self.PW; S = self.S
        mask = self.up(mask)
        m = gaussian_filter(mask, wobble * S) if wobble else mask
        n1 = self.noise(wobble * 6 + 20, wobble * 6 + 20, 3)
        m2 = np.clip((m + (n1 - 0.5) * rough - 0.5) * 5 + 0.5, 0, 1)
        if wobble == 0:
            m2 = m2 * (mask > 0.02)
        if reserve is not None:
            if TIGHT_RESERVE:
                # v3 (Dec 2026): keep paper exactly under the reserved shape, no white halo around it;
                # a little noise lets the wash creep a pixel or two in or out, like a real brush edge
                rv = gaussian_filter(self.up(reserve), min(halo, 1.2) * S)
                rv = np.clip((rv + (self.noise(30, 30, 2) - 0.5) * 0.18 - 0.5) * 8 + 0.5, 0, 1)
            else:
                rv = gaussian_filter(self.up(reserve), halo * S)
                rv = np.clip((rv + (self.noise(30, 30, 2) - 0.5) * 0.3 - 0.12) * 6, 0, 1)
            m2 = m2 * (1 - rv)
        inner = gaussian_filter(m2, 3.5 * S)
        rim = np.clip(m2 - inner, 0, 1) * edge * 3.0
        if pool:
            gy = np.gradient(gaussian_filter(m2, 2.5 * S), axis=0) * S
            rim = rim + np.clip(-gy, 0, None) * pool * 9.0
        nv = self.noise(streak[0], streak[1], 4) if streak else self.noise(90, 90, 4)
        dens = strength * m2 * (1 - var / 2 + var * nv) + rim * m2
        # granulation: pigment settles in the valleys of the paper
        dens = dens * (1 + gran * (0.5 - self.ph) * 2.2)
        # paper tooth: the highest peaks stay white, more where the wash is thin
        if tooth:
            thin = 1 - np.clip(dens, 0, 1)
            peak = np.clip((self.ph - (0.92 - tooth * 0.25 * (0.4 + thin))) * 12, 0, 1)
            dens = dens * (1 - peak * 0.85)
        if bloom:
            for _ in range(int(bloom)):
                ys, xs = np.nonzero(m2 > 0.8)
                if len(xs) == 0: break
                k = self.rng.integers(len(xs)); cx, cy = xs[k], ys[k]
                r = self.rng.uniform(18, 45) * S
                yy, xx = np.ogrid[0:H, 0:W]
                d = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / r
                d = d + (self.noise(14, 14, 3) - 0.5) * 0.6
                ring = np.exp(-((d - 1) ** 2) / 0.012) * 0.6
                dens = dens * np.where(d < 1, 0.55, 1.0) + ring * strength * m2
        dens = np.clip(dens, 0, 1.6)
        if mix is not None:
            c2 = hexc(mix) if isinstance(mix, str) else np.array(mix)
            t = self.noise(160, 120, 3)[..., None]
            t = np.clip((t - 0.5) * 2.2 + 0.5, 0, 1)
            col = col[None, None, :] * (1 - t) + c2[None, None, :] * t
        # Beer-Lambert layering: each glaze absorbs light multiplicatively, like real transparent pigment
        A = -np.log(np.clip(col, 0.03, 1.0))
        self.c = self.c * np.exp(-A * dens[..., None])

    def glaze(self, mask, color, strength=0.5):
        col = hexc(color)
        d = np.clip(self.up(mask) * strength, 0, 1)[..., None]
        self.c = self.c * (1 - d * (1 - col))

    def lift(self, mask, amount=0.7):
        paper = np.array([0.985, 0.97, 0.94])
        d = np.clip(self.up(mask) * amount, 0, 1)[..., None]
        self.c = self.c * (1 - d) + paper * d

    def light(self, mask, color, amount=0.8):
        """Add glowing light (screen blend), for fire, lanterns, windows."""
        col = hexc(color)
        d = np.clip(self.up(mask) * amount, 0, 1)[..., None]
        self.c = 1 - (1 - self.c) * (1 - d * col)

    def ink(self, pts, width=2.0, color='#1d2433', alpha=0.85, jitter=1.2, closed=False):
        """Wobbly hand-drawn ink line."""
        if closed:
            pts = list(pts) + [pts[0]]
        # densify and jitter
        dense = []
        for i in range(len(pts) - 1):
            (x0, y0), (x1, y1) = pts[i], pts[i + 1]
            L = math.hypot(x1 - x0, y1 - y0); k = max(2, int(L / 6))
            for j in range(k):
                t = j / k
                dense.append([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t])
        dense.append(list(pts[-1]))
        ph = random.random() * 10
        for i, p in enumerate(dense):
            p[0] += math.sin(i * 0.37 + ph) * jitter + random.uniform(-0.4, 0.4)
            p[1] += math.cos(i * 0.29 + ph) * jitter + random.uniform(-0.4, 0.4)
        S = 2 * self.S
        im = Image.new('L', (self.PW * 2, self.PH * 2), 0); d = ImageDraw.Draw(im)
        for i in range(len(dense) - 1):
            w = width * S * (0.7 + 0.6 * abs(math.sin(i * 0.11 + ph)))
            d.line([(dense[i][0] * S, dense[i][1] * S), (dense[i + 1][0] * S, dense[i + 1][1] * S)], fill=255, width=max(1, int(w)))
        m = np.asarray(im.resize((self.PW, self.PH), Image.LANCZOS), dtype=np.float32) / 255
        col = hexc(color)
        a = (m * alpha)[..., None]
        self.c = self.c * (1 - a) + col * a * (0.85 + 0.15 * self.c)

    def text(self, xy, s, size=40, font=MARKER, color='#1d2433', alpha=0.9, anchor='mm', angle=0):
        f = ImageFont.truetype(font, size * self.S)
        xy = (xy[0] * self.S, xy[1] * self.S)
        im = self._canvas(); d = ImageDraw.Draw(im)
        d.text(xy, s, font=f, fill=255, anchor=anchor)
        if angle:
            im = im.rotate(angle, center=xy, resample=Image.BICUBIC)
        m = np.asarray(im, dtype=np.float32) / 255
        col = hexc(color); a = (m * alpha)[..., None]
        self.c = self.c * (1 - a) + col * a

    def splatter(self, n, color, region=None, rmin=1, rmax=4, strength=0.6):
        x0, y0, x1, y1 = region or (0, 0, self.W, self.H)
        im = self._canvas(); d = ImageDraw.Draw(im); S = self.S
        for _ in range(n):
            x, y = random.uniform(x0, x1), random.uniform(y0, y1); r = random.uniform(rmin, rmax)
            d.ellipse([(x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S], fill=255)
        self.wash(np.asarray(im, dtype=np.float32) / 255, color, strength, wobble=0.8, edge=0.6, rough=0.2)

    def border(self, margin=0):
        """Ragged painted edge fading to paper, like a watercolor on a sheet."""
        if margin <= 0:
            return
        H, W = self.PH, self.PW
        yy, xx = np.mgrid[0:H, 0:W]
        dist = np.minimum.reduce([xx, yy, W - 1 - xx, H - 1 - yy]).astype(np.float32) / self.S
        n = self.noise(40, 40, 3)
        k = np.clip((dist - margin * (0.6 + 0.8 * n)) / 6, 0, 1)[..., None]
        paper = np.array([0.985, 0.97, 0.94])
        self.c = self.c * k + paper * (1 - k)

    def finish(self):
        from scipy.ndimage import map_coordinates
        H, W = self.PH, self.PW
        dx = (self.noise(220, 220, 2) - 0.5) * 3.0 * self.S; dy = (self.noise(220, 220, 2) - 0.5) * 3.0 * self.S
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        for ch in range(3):
            self.c[..., ch] = map_coordinates(self.c[..., ch], [yy + dy, xx + dx], order=1, mode='nearest')
        self.c = gaussian_filter(self.c, (0.55 * self.S, 0.55 * self.S, 0))
        shade = (self.ph - 0.5) * 0.035
        self.c = self.c * (1 + shade[..., None]) + self.rng.normal(0, 0.006, self.c.shape)

    def save(self, path, quality=88, finish=True):
        if finish:
            self.finish()
        im = Image.fromarray((np.clip(self.c, 0, 1) * 255).astype(np.uint8))
        if path.endswith('.jpg'):
            im.save(path, quality=quality, optimize=True, progressive=True)
        else:
            im.save(path)
        return im


def jag(x0, x1, y, amp, n, rng=random):
    """Jagged horizon polyline from x0 to x1 around height y."""
    pts = []
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        pts.append((x, y + rng.uniform(-amp, amp)))
    return pts
