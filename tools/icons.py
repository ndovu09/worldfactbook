from PIL import Image, ImageDraw
import sys
out = sys.argv[1]
def draw(size, pad_ratio, rounded):
    S = size * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if rounded:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill='#1a252f')
    else:
        d.rectangle([0, 0, S, S], fill='#1a252f')
    pad = int(S * pad_ratio); r0, r1 = pad, S - pad
    w = max(4, int(S * 0.028)); cx = S // 2
    d.ellipse([r0, r0, r1, r1], fill='#2980b9')
    col = '#dff0fb'
    d.ellipse([r0, r0, r1, r1], outline=col, width=w)
    rad = (r1 - r0) / 2
    for f in (0.55, 0.0):
        e = rad * f
        if f == 0:
            d.line([cx, r0, cx, r1], fill=col, width=w)
        else:
            d.ellipse([cx - e, r0, cx + e, r1], outline=col, width=w)
    for yf in (-0.5, 0, 0.5):
        y = cx + rad * yf
        half = (rad ** 2 - (rad * yf) ** 2) ** 0.5
        half -= w * 0.9; d.line([cx - half, y, cx + half, y], fill=col, width=w)
    # gold EU-style star badge
    import math
    bx, by, br = int(S * 0.76), int(S * 0.76), int(S * 0.13)
    if not rounded: bx, by, br = int(S * 0.70), int(S * 0.70), int(S * 0.10)
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rr = br if i % 2 == 0 else br * 0.45
        pts.append((bx + rr * math.cos(a), by + rr * math.sin(a)))
    d.polygon(pts, fill='#ffcc00')
    return im.resize((size, size), Image.LANCZOS)
draw(512, 0.14, True).save(f'{out}/icon-512.png')
draw(192, 0.14, True).save(f'{out}/icon-192.png')
draw(512, 0.24, False).save(f'{out}/icon-maskable-512.png')
a = draw(180, 0.16, False); a.save(f'{out}/apple-touch-icon.png')
draw(32, 0.10, True).save(f'{out}/favicon-32.png')
