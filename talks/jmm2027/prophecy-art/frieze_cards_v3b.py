# Larger header strips (Dec 12 2026): same drawings as frieze_cards_v3, shorter end flourishes. Output: fre1..15.png
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import frieze
from PIL import Image
def compact_ends(s, left, right, y=101):
    s.line([(left-80, y), (left-34, y)], 3.6); s.dot(left-22, y, 6); s.sparkle(left-100, y, 18)
    s.line([(right+34, y), (right+80, y)], 3.6); s.dot(right+22, y, 6); s.sparkle(right+100, y, 18)
frieze.F.frame_ends = compact_ends
import frieze_cards_v3 as v3
here = os.path.dirname(os.path.abspath(__file__)); asp = {}
for n in range(1, 16):
    p = f'{here}/fre{n}.png'; v3.build(n, p)
    im = Image.open(p); bb = im.getbbox()
    im = im.crop((max(0, bb[0]-8), max(0, bb[1]-6), min(im.width, bb[2]+8), min(im.height, bb[3]+6))); im.save(p); asp[n] = im.width/im.height
os.makedirs('/tmp/cards', exist_ok=True); json.dump(asp, open('/tmp/cards/asp_v3b.json', 'w')); print({k: round(v, 2) for k, v in asp.items()})
