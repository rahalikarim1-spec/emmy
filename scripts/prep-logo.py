#!/usr/bin/env python3
"""Prepare website-ready Get & Go logo assets from the approved artwork.
Source: public/images/brand/getngo-logo-source.png (approved concept image, purple cloud background).
The background is removed by estimating the local background colour (masked blur ignoring the bright logo),
then alpha = colour distance from that estimate. Crops (tight, no stretching):
  desktop/footer = full logo (icon + wordmark + tagline); mobile = "Get&Go" wordmark only; icon = temple mark.
Usage: python3 scripts/prep-logo.py   (needs numpy + Pillow)"""
import os, numpy as np
from PIL import Image, ImageFilter
R = os.path.join(os.path.dirname(__file__), "..", "public/images/brand"); S = os.path.join(R, "getngo-logo-source.png")
im = Image.open(S).convert("RGB"); a = np.asarray(im).astype(np.float32); H, W, _ = a.shape
lum = a @ np.array([.299, .587, .114], np.float32)
fgi = Image.fromarray(((lum > 115) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(21))
bgmask = (np.asarray(fgi) < 128).astype(np.float32)
K = 8; h8, w8 = H // K, W // K
down = lambda x: x[:h8*K, :w8*K].reshape(h8, K, w8, K, *x.shape[2:]).mean((1, 3))
def gblur(x, sig):
    r = int(3 * sig); k = np.exp(-0.5 * (np.arange(-r, r + 1) / sig) ** 2); k /= k.sum()
    for ax in (0, 1): x = np.apply_along_axis(lambda v: np.convolve(np.pad(v, r, mode="edge"), k, "valid"), ax, x)
    return x
bg8 = gblur(down(a * bgmask[..., None]), 6.0) / np.maximum(gblur(down(bgmask), 6.0)[..., None], 1e-3)
bg = np.asarray(Image.fromarray(bg8.clip(0, 255).astype(np.uint8)).resize((W, H), Image.BILINEAR)).astype(np.float32)
alpha = np.clip((np.sqrt(((a - bg) ** 2).sum(-1)) - 22) / (75 - 22), 0, 1)
F = np.clip(bg + (a - bg) / np.maximum(alpha[..., None], 0.05), 0, 255); F[alpha >= 0.999] = a[alpha >= 0.999]
rgba = Image.fromarray(np.dstack([F, alpha * 255]).astype(np.uint8), "RGBA")
x0, x1 = 100, 1900  # drop the cloud vignette at the far left/right
ys, xs = np.where(alpha[:, x0:x1] > 0.25)
box = (x0 + xs.min() - 6, ys.min() - 6, x0 + xs.max() + 7, ys.max() + 7)
full = rgba.crop(box); fa = alpha[box[1]:box[3], box[0]:box[2]]
cols = np.where(fa.max(0) > .25)[0]
# divider line (thin vertical gold rule) separates icon from wordmark: find the big gap column run right of the icon
gaps = np.where(np.diff(cols) > 8)[0]
print("full", full.size, "column gaps at", [(cols[g], cols[g+1]) for g in gaps])

def out_webp(img, h, name, q=90):
    w = round(img.width * h / img.height); r = img.resize((w, h), Image.LANCZOS)
    r.save(os.path.join(R, name), "WEBP", quality=q, alpha_quality=100, method=6)
    print(name, f"{w}x{h}", os.path.getsize(os.path.join(R, name)), "B")
# tight crops, original proportions
word = full.crop((733, 68, full.width, 287))          # "Get&Go" only (tagline + icon dropped): mobile
icon = full.crop((0, 0, 674, full.height))             # temple/plane/lotus mark
out_webp(full, 132, "getngo-logo-desktop.webp")        # shown 40-44px high (3x)
out_webp(word, 96, "getngo-logo-mobile.webp")          # shown 32px high (3x)
out_webp(full, 144, "getngo-logo-footer.webp")         # shown 64px high (2.25x)
mono = full.copy(); mono = Image.merge("RGBA", (*[Image.new("L", mono.size, 255)] * 3, mono.getchannel("A")))
out_webp(mono, 132, "getngo-logo-mono-white.webp")     # monochrome (white) variant for dark surfaces
def tile(size):
    t = Image.new("RGBA", (size, size), (59, 13, 92, 255)); pad = int(size * .12); inner = size - 2 * pad
    k = min(inner / icon.width, inner / icon.height); ic = icon.resize((round(icon.width * k), round(icon.height * k)), Image.LANCZOS)
    t.alpha_composite(ic, ((size - ic.width) // 2, (size - ic.height) // 2)); return t
for n, sz in (("getngo-icon.png", 512), ("getngo-apple-touch-icon.png", 180), ("getngo-favicon-32.png", 32)):
    tile(sz).save(os.path.join(R, n), optimize=True); print(n, f"{sz}x{sz}", os.path.getsize(os.path.join(R, n)), "B")
soc = Image.new("RGBA", (1200, 630), (59, 13, 92, 255)); lg = full.resize((900, round(full.height * 900 / full.width)), Image.LANCZOS)
soc.alpha_composite(lg, (150, (630 - lg.height) // 2)); soc.convert("RGB").save(os.path.join(R, "getngo-social.png"), optimize=True)
print("getngo-social.png 1200x630", os.path.getsize(os.path.join(R, "getngo-social.png")), "B")
print("aspect full", full.width / full.height, "wordmark", word.width / word.height)
