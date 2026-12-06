"""Spot illustrations inside the chapters (Dec 2026): about 40 small hand-painted watercolors that
break up the text. Style v3 (organic.py). Each picture shows one idea of its section, and the math in
it is exact (counts, labels, which marks are lit). Lettering is numbers only, so one image serves
the English and Spanish text. No crew or characters (until the college-age cast exists).

Usage:  MW_FONTS=/path/to/fonts python3 spots.py c0_pairs c1_book ...
        python3 spots.py ch0       (every picture of Chapter 0)
        python3 spots.py all
Writes art/spots/<name>.jpg (1200 x 600). Set MW_OUT to write elsewhere.
"""
import sys, importlib
import spotkit
for _c in range(9):
    try:
        importlib.import_module('spots_c%d' % _c)
    except ModuleNotFoundError as e:
        if e.name != 'spots_c%d' % _c:
            raise
REG = spotkit.REG
OUT = spotkit.OUT

if __name__ == '__main__':
    names = sys.argv[1:] or ['all']
    todo = []
    for n in names:
        if n == 'all':
            todo += list(REG)
        elif n.startswith('ch') and n[2:].isdigit():
            todo += [k for k in REG if k.startswith('c%s_' % n[2:])]
        else:
            todo.append(n)
    for n in todo:
        REG[n]()
        print('wrote', OUT + n + '.jpg')
