"""Tidies the pack cut-outs (23.11.26 corrections):
  * sacks: the outline flares out and then steps in near the bottom, and a grey seam strip sits under the bag;
    the flare is tapered into the straight lower sides, the seam is trimmed and the bottom corners rounded.
  * PathOBlock spray: removes the plate-like base under the bottle.

    python3 setup/clean_cutouts.py      (reads/writes assets/img/products/*-cutout.png; originals are kept in setup/cutout-originals/)
"""
import os
import shutil
from PIL import Image

D = 'assets/img/products/'


def rows(a, W, H, thr=128):
    px = a.load(); out = []
    for y in range(H):
        l = next((x for x in range(W) if px[x, y] > thr), -1)
        r = next((x for x in range(W - 1, -1, -1) if px[x, y] > thr), -1)
        out.append((l, r))
    return out


def clip_row(a, y, lt, rt, W):
    """Zero alpha outside [lt, rt] with a one-pixel soft edge."""
    px = a.load()
    for x in range(W):
        if x < lt - 1 or x > rt + 1:
            px[x, y] = 0
        elif x < lt or x > rt:
            px[x, y] = px[x, y] // 2


def sack(name):
    im = Image.open(D + name).convert('RGBA'); W, H = im.size
    r, g, b, a = im.split()
    R = rows(a, W, H)
    # 1. the step: lower half, both sides jump inward
    ys = next(y for y in range(H // 2, H - 1) if R[y][0] >= 0 and R[y + 1][0] - R[y][0] > 5 and R[y][1] - R[y + 1][1] > 5) + 1
    L, Rr = R[ys]
    # narrowest row in the 150 px above the step = where the flare starts
    y0 = min(range(ys - 150, ys), key=lambda y: R[y][1] - R[y][0])
    for y in range(y0, ys):
        t = (y - y0) / (ys - y0)
        lt = R[y0][0] + (L - R[y0][0]) * t
        rt = R[y0][1] + (Rr - R[y0][1]) * t
        clip_row(a, y, round(lt), round(rt), W)
    for y in range(ys, H):  # faint hairlines left over at the step
        clip_row(a, y, L, Rr, W)
    # 2. the grey seam strip under the print: first row (well below the step) that is mostly colourless
    rgb = im.load()
    def grey_share(y):
        xs = range(L + 20, Rr - 20, 4)
        return sum(1 for x in xs if max(rgb[x, y][:3]) - min(rgb[x, y][:3]) < 18) / len(xs)
    ycut = next(y for y in range(ys + 60, H) if grey_share(y) > .7)
    px = a.load()
    for y in range(ycut, H):
        for x in range(W):
            px[x, y] = 0
    # 3. round the bottom corners and give the base a slight curve
    rad = 26
    for y in range(ycut - rad, ycut):
        dy = y - (ycut - rad)
        inset = rad - (rad * rad - dy * dy) ** .5
        clip_row(a, y, round(L + inset), round(Rr - inset), W)
    # stray pixels along the very top row
    for x in range(W):
        px[x, 0] = 0; px[x, 1] = 0 if R[1][1] - R[1][0] < 20 else px[x, 1]
    out = Image.merge('RGBA', (r, g, b, a))
    return out.crop(out.getbbox())


def spray(name):
    im = Image.open(D + name).convert('RGBA'); W, H = im.size
    r, g, b, a = im.split()
    R = rows(a, W, H)
    # bottle narrows toward its base; where the outline starts widening again is the plate
    yb = next(y for y in range(H * 3 // 4, H - 1) if R[y][1] >= 0 and R[y + 8][1] - R[y][1] > 6)
    px = a.load()
    # continue the bottle's inward curve for a few rows, then stop
    dl = (R[yb][0] - R[yb - 24][0]) / 24; dr = (R[yb - 24][1] - R[yb][1]) / 24
    end = yb + 6
    for y in range(yb, H):
        if y >= end:
            for x in range(W): px[x, y] = 0
        else:
            k = y - yb
            clip_row(a, y, round(R[yb][0] + dl * k * 1.6), round(R[yb][1] - dr * k * 1.6), W)
    out = Image.merge('RGBA', (r, g, b, a))
    return out.crop(out.getbbox())


if __name__ == '__main__':
    jobs = [(n, sack) for n in ('lamissure-sack-cutout.png', 'lamissure-plus-sack-cutout.png', 'immunance-sack-cutout.png',
                                'metasync-sack-cutout.png', 'nutra8-sack-cutout.png')] + [('pathoblock-spray-cutout.png', spray)]
    for n, fn in jobs:
        os.makedirs('setup/cutout-originals', exist_ok=True)
        orig = 'setup/cutout-originals/' + n
        if not os.path.exists(orig):
            shutil.copy(D + n, orig)
        shutil.copy(orig, D + n)  # always start from the untouched original
        fn(n).save(D + n, optimize=True)
        print('cleaned', n)
