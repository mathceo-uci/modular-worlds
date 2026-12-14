# Header strips for the revised prophecy cards (Dec 11 2026, after review). Output: frd1..12.png
import math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from frieze import *
from frieze_cards import crown, drop, bull, flask, pair

def magnifier(f, x, y=92, label='5'):
    f.ring(x-10, y-6, 52, 3.6, fill=False)
    f.ring(x-10, y-6, 44, 1.6, fill=False)
    f.line([(x+28, y+32), (x+70, y+74)], 9)
    f.text(x-10, y-4, label, 52)

def quill(f, x, y=100):
    # feather: vane outline around a curved spine, a few barb lines, nib at bottom left
    sp = lambda t: (x-60+120*t, y+60-130*t+30*t*t)
    spine = [sp(i/20) for i in range(21)]
    f.line(spine, 3.0)
    up, dn = [], []
    for i in range(4, 21):
        t = i/20; px, py = sp(t); w = 26*math.sin(math.pi*(t-0.15)/0.85)
        up.append((px-w*0.75, py-w*0.65)); dn.append((px+w*0.75, py+w*0.65))
    f.line(up + [spine[-1]] + dn[::-1], 3.0)
    for i in (7, 11, 15):
        px, py = sp(i/20); f.line([(px, py), (px-4, py-17)], 1.8); f.line([(px, py), (px+17, py+4)], 1.8)
    f.poly([(x-60, y+60), (x-76, y+86), (x-50, y+68)])

def build(n, out):
    f = F()
    q = (120, lambda x: f.question(x))
    plus = (50, lambda x: f.sym(x, '+'))
    times = (50, lambda x: f.sym(x, '×'))
    eq = (50, lambda x: f.sym(x, '='))
    Wm = (178, lambda x: f.water(x)); Am = (180, lambda x: f.amm(x))
    Pr = (270, lambda x: pair(f, x))
    gap = lambda w: (w, lambda x: None)
    if n == 1: items = [Wm, plus, Wm, plus, Wm, plus, Wm, plus, Wm, eq, q]
    if n == 2: items = [(130, lambda x: crown(f, x)), gap(20), Wm, times, Wm, eq, q]
    if n == 3:
        def qeq(x):
            f.sym(x, '=', 70); f.text(x, 28, '?', 46)
        items = [Wm, times, Wm, (60, qeq), Wm, times, Wm]
    if n == 4:
        items = [(150, lambda x: magnifier(f, x, label='5')), gap(10)]
        for num in ['9', '13', '17', '21']:
            items.append((110, lambda x, num=num: drop(f, x, 92, 1.0, num)))
        items.append((60, lambda x: f.sym(x, '…', 60)))
    if n == 5:
        items = []
        for num in ['13', '19', '31']: items.append((90, lambda x, num=num: f.text(x, 100, num, 52, SERR)))
        items.append((200, lambda x: bull(f, x, y=122, s=0.82)))
        for num in ['37', '43', '61']: items.append((90, lambda x, num=num: f.text(x, 100, num, 52, SERR)))
        items.append((50, lambda x: f.sym(x, '…', 60)))
    if n == 6: items = [Am, plus, Am, plus, Am, eq, q]
    if n == 7:
        items = [(150, lambda x: magnifier(f, x, label='3')), gap(10)]
        for num in ['13', '19', '25', '31', '37']:
            items.append((90, lambda x, num=num: f.text(x, 100, num, 52, SERR)))
        items.append((50, lambda x: f.sym(x, '…', 60)))
    if n in (8, 12):
        items = [(160, lambda x: quill(f, x)), gap(20), (Am if n == 8 else Pr), gap(10), q]
    if n == 9:
        def sqA(x):
            f.text(x-118, 96, '(', 150, SERR); f.amm(x); f.text(x+118, 96, ')', 150, SERR); f.text(x+150, 40, '2', 58)
        items = [(330, sqA), gap(30), (70, lambda x: f.sym(x, '→', 64)), Pr, (70, lambda x: f.text(x, 96, '?', 62))]
    if n == 10:
        items = [Pr, gap(20)]
        for num in ['13', '25', '37', '49']:
            items.append((90, lambda x, num=num: f.text(x, 100, num, 52, SERR)))
        items += [(50, lambda x: f.sym(x, '…', 60)), gap(10), q]
    if n == 14:  # Dec 12: Toro card now 'every ammonia number is prime or a square'
        items = []
        for num in ['13', '19', '25']: items.append((90, lambda x, num=num: f.text(x, 100, num, 52, SERR)))
        items.append((200, lambda x: bull(f, x, y=122, s=0.82)))
        for num in ['31', '37', '43']: items.append((90, lambda x, num=num: f.text(x, 100, num, 52, SERR)))
        items.append((50, lambda x: f.sym(x, '…', 60)))
    if n == 13:  # Dec 12: 'Somewhere in both Books there is a multiple of 35'
        items = [(170, lambda x: magnifier(f, x+6, label='35')), gap(20), Pr, gap(10), q]
    if n == 15:  # Dec 14: water card 2 'no two water numbers are multiples of each other'
        items = [Wm, times, (120, lambda x: f.question(x)), eq, Wm]
    if n == 11: items = [(120, lambda x: flask(f, x)), gap(10), Wm, times, Am, eq, q]
    L, R = layout(items); f.frame_ends(L, R); f.save(out)

if __name__ == '__main__':
    import json
    from PIL import Image
    here = os.path.dirname(os.path.abspath(__file__)); asp = {}
    for n in range(1, 13):
        p = f'{here}/frd{n}.png'; build(n, p)
        im = Image.open(p); bb = im.getbbox()
        im = im.crop((max(0, bb[0]-8), 0, min(im.width, bb[2]+8), im.height)); im.save(p); asp[n] = im.width/im.height
    json.dump(asp, open('/tmp/cards/asp_v3.json', 'w')); print(asp)
    sheet = Image.new('RGB', (W, H*12+11*20), 'white')
    for n in range(1, 13):
        im = Image.open(f'{here}/frd{n}.png'); bg = Image.new('RGBA', im.size, (255,255,255,255)); bg.alpha_composite(im)
        sheet.paste(bg.convert('RGB'), ((W-im.width)//2, (n-1)*(H+20)))
    sheet.save('/tmp/cards/frd_sheet.png')
