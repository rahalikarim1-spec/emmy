#!/usr/bin/env python3
"""Generate Get & Go brand SVG assets (wordmark outlined from the self-hosted Playfair Display, so it never
depends on web-font loading and cannot reflow). Raster derivatives are produced by scripts/generate-brand.mjs.
Usage: python3 scripts/generate-brand.py   (needs: pip install fonttools brotli)"""
import os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(ROOT, "public/images/brand")
os.makedirs(OUT, exist_ok=True)
font = TTFont(os.path.join(ROOT, "node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2"))
font = instancer.instantiateVariableFont(font, {"wght": 700})
gs, cmap, upm = font.getGlyphSet(), font.getBestCmap(), font["head"].unitsPerEm

def outline(text, size, x0, y0):
    s, x, d = size / upm, x0, []
    for ch in text:
        g = cmap[ord(ch)]; pen = SVGPathPen(gs, ntos=lambda v: ("%.2f" % v).rstrip("0").rstrip("."))
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x, y0))); d.append(pen.getCommands()); x += gs[g].width * s
    return " ".join(d), x - x0

GOLD, GOLD_L, WHITE, INK = "#EBC166", "#FFE39A", "#FFFFFF", "#24152E"

def icon(col, accent, wave):
    # Gateway arch + central spire (Thai-inspired), drawn in a 64x64 box.
    return (f'<path d="M11 55V35Q11 15 32 7Q53 15 53 35V55" fill="none" stroke="{col}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M32 15L37 33H35V51H29V33H27Z" fill="{accent}"/>'
            f'<path d="M6 59Q19 52 32 59T58 59" fill="none" stroke="{wave}" stroke-width="3" stroke-linecap="round"/>')

def logo(name, col_get, col_amp, col_go, ic, size=44, gap=12, tight=False):
    isz = 48
    tx = isz + gap
    sp = size * 0.26
    base = 38
    d1, w1 = outline("Get", size, tx, base)
    d2, w2 = outline("&", size, tx + w1 + sp, base)
    d3, w3 = outline("Go", size, tx + w1 + sp + w2 + sp, base)
    W = round(tx + w1 + sp + w2 + sp + w3 + 1)
    H = 56
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="Get &amp; Go">'
           f'<g transform="translate(0 4) scale(.75)">{ic}</g>'
           f'<path d="{d1}" fill="{col_get}"/><path d="{d2}" fill="{col_amp}"/><path d="{d3}" fill="{col_go}"/></svg>')
    open(os.path.join(OUT, name), "w").write(svg)
    return W, H

print("horizontal", logo("getngo-logo-horizontal.svg", WHITE, GOLD, WHITE, icon(GOLD, GOLD_L, WHITE)))
print("compact", logo("getngo-logo-compact.svg", WHITE, GOLD, WHITE, icon(GOLD, GOLD_L, WHITE), size=48, gap=9))
print("mono-light", logo("getngo-logo-mono-white.svg", WHITE, WHITE, WHITE, icon(WHITE, WHITE, WHITE)))
print("mono-dark", logo("getngo-logo-mono-dark.svg", INK, INK, INK, icon(INK, INK, INK)))
print("on-light", logo("getngo-logo-on-light.svg", "#3B0D5C", "#C99A2E", "#3B0D5C", icon("#6A1B9A", "#C99A2E", "#6A1B9A")))
# Square brand icon (favicon / social / app icon): violet tile + gold gateway.
open(os.path.join(OUT, "getngo-icon.svg"), "w").write(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="14" fill="#3B0D5C"/>'
    f'<g transform="translate(8 8) scale(.75)">{icon(GOLD, GOLD_L, WHITE)}</g></svg>')
