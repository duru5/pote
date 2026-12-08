"""Draw the app icons: a cream tile with a pastel speech bubble and a serif 'P'.
Usage: python3 scripts/make_icons.py   (needs Pillow)"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'icons')
CREAM, ROSE, BLEU, INK = (251, 246, 238), (244, 194, 190), (196, 216, 240), (37, 48, 75)

def font(px):
    for f in ['/System/Library/Fonts/Supplemental/Didot.ttc', '/System/Library/Fonts/NewYork.ttf',
              '/System/Library/Fonts/Supplemental/Georgia Bold.ttf', '/System/Library/Fonts/Supplemental/Georgia.ttf']:
        if os.path.exists(f):
            try: return ImageFont.truetype(f, px)
            except Exception: pass
    return ImageFont.load_default()

def icon(size, maskable=False):
    S = size * 4
    im = Image.new('RGB', (S, S), CREAM)
    d = ImageDraw.Draw(im)
    k = 0.78 if maskable else 1.0
    def box(x0, y0, x1, y1):
        c = S / 2
        return [c + (x0 * S - c) * k, c + (y0 * S - c) * k, c + (x1 * S - c) * k, c + (y1 * S - c) * k]
    # back bubble (blue), front bubble (rose) with a tail
    d.rounded_rectangle(box(.30, .16, .86, .58), radius=int(S * .14 * k), fill=BLEU)
    d.rounded_rectangle(box(.14, .30, .72, .76), radius=int(S * .16 * k), fill=ROSE)
    t = box(.22, .70, .36, .88)
    d.polygon([(t[0], t[1]), (t[2], t[1]), (t[0] - S * .01, t[3])], fill=ROSE)
    # tricolore dots
    for i, col in enumerate([(124, 156, 214), (255, 255, 255), (232, 139, 151)]):
        b = box(.60 + i * .07, .23, .65 + i * .07, .28)
        d.ellipse(b, fill=col, outline=(220, 210, 196) if i == 1 else None, width=S // 200)
    f = font(int(S * .34 * k))
    b = box(.14, .30, .72, .76)
    cx, cy = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    d.text((cx, cy + S * .01), 'P', font=f, fill=INK, anchor='mm')
    return im.resize((size, size), Image.LANCZOS)

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    icon(180).save(os.path.join(OUT, 'apple-touch-icon.png'))
    icon(192).save(os.path.join(OUT, 'icon-192.png'))
    icon(512).save(os.path.join(OUT, 'icon-512.png'))
    icon(512, True).save(os.path.join(OUT, 'icon-512-maskable.png'))
    print('icons written to', OUT)
