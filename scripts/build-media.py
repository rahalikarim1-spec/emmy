#!/usr/bin/env python3
"""Build optimised site imagery from raw Canva exports and emit src/data/media.ts.

Usage: python3 scripts/build-media.py <raw_dir>
Raw files (not committed) are looked up by the `src` names below. Output: public/images/media/<id>.webp (1600x1067, 3:2, q78).
All assets here are AI-generated promotional imagery made with Canva's generate-image tool (provisional, illustrative).
"""
import json, os, sys
from PIL import Image, ImageEnhance

RAW = sys.argv[1]
OUT = "public/images/media"
os.makedirs(OUT, exist_ok=True)
W, H = 1600, 1067

# id, source file, role, focal (x% y%), alt, illustrative(bool)
A = [
 ("bangkok-dinner-cruise-cover","b1-01.jpg","cover","50% 55%","Illuminated dinner cruise boat on a river at blue hour with the Bangkok skyline behind",True),
 ("chao-phraya-princess-cruise-cover","b1-02.jpg","cover","50% 50%","Candlelit dinner table on a river cruise deck with the Bangkok skyline at dusk",True),
 ("mahanakhon-skywalk-tickets-cover","b1-03.jpg","cover","50% 45%","Visitor on a glass-floored city observation deck at sunset",True),
 ("safari-world-bangkok-cover","b1-04.jpg","cover","55% 50%","Safari-style tour bus driving past giraffes in a drive-through wildlife park",True),
 ("bangkok-cooking-class-cover","b1-05.jpg","cover","50% 50%","Pad Thai cooking in a wok with fresh herbs and chillies at a Thai cooking class",True),
 ("bangkok-thai-massage-spa-package-cover","b1-06.jpg","cover","50% 55%","Calm Thai spa treatment room with a massage bed, towels and herbal compress",True),
 ("sanctuary-of-truth-tickets-cover","b1-07.jpg","cover","50% 45%","Ornate carved wooden Thai temple-style building on a rocky coastal headland",True),
 ("pattaya-coral-island-tour-cover","b1-08.jpg","cover","50% 55%","White sand island beach with turquoise water and a speedboat offshore",True),
 ("phi-phi-island-tour-cover","b1-09.jpg","cover","50% 50%","Speedboat crossing turquoise water between limestone islands",True),
 ("phuket-private-yacht-charter-cover","b1-10.jpg","cover","50% 55%","White private motor yacht anchored in a calm turquoise bay",True),
 ("phuket-elephant-sanctuary-cover","b2-01.jpg","cover","30% 50%","Elephant walking freely on green grass beside a river in a forest setting",True),
 ("krabi-4-islands-tour-cover","b2-02.jpg","cover","40% 55%","Longtail boats in clear turquoise water below limestone cliffs",True),
 ("hua-hin-water-park-tickets-cover","b2-03.jpg","cover","50% 50%","Family water park with slides, a lazy river and shallow pool surrounded by palm trees",True),
 ("dest-bangkok","b2-06.jpg","destination","50% 50%","Riverside temple spire at sunrise across the river with a longtail boat in Bangkok",True),
 ("dest-pattaya","b2-07.jpg","destination","50% 55%","Curved Pattaya beachfront at golden hour with boats on calm sea",True),
 ("dest-phuket","b2-04.jpg","destination","50% 55%","Phuket-style beach with white sand, turquoise sea and a longtail boat",True),
 ("dest-krabi","krabi-test.jpg","destination","45% 55%","Longtail boat in a turquoise lagoon beneath limestone cliffs at golden hour",True),
 ("dest-hua-hin","b2-05.jpg","destination","50% 50%","Quiet Hua Hin-style beach at sunrise with palms and gentle waves",True),
 ("article-bangkok-street-life","b3-01.jpg","editorial","50% 50%","Bangkok street food stall and tuk-tuk at dusk",True),
 ("article-first-trip","b2-08.jpg","editorial","50% 50%","Traveller overlooking a tropical bay with limestone islands from a viewpoint",True),
 ("article-family-bangkok","b2-09.jpg","editorial","50% 50%","Family walking beside a lotus pond in a Bangkok park with a golden temple roof",True),
 ("article-island-tours","b2-10.jpg","editorial","50% 55%","Wooden tour boat beside a small island with clear shallow reef water",True),
 ("bangkok-dinner-cruise-gallery-1","b4-01.jpg","gallery","50% 50%","Thai dishes and a cocktail on a river cruise table at night with a lit temple behind",True),
 ("phi-phi-island-tour-gallery-1","b4-02.jpg","gallery","50% 50%","Snorkellers in clear shallow water over coral beside a limestone island",True),
 ("phuket-elephant-sanctuary-gallery-1","b4-03.jpg","gallery","50% 50%","Caretaker offering fruit to an elephant at a forest sanctuary",True),
 ("bangkok-cooking-class-gallery-1","b4-04.jpg","gallery","50% 50%","Basket of fresh Thai herbs, chillies and limes beside a mortar and pestle",True),
 ("phuket-private-yacht-charter-gallery-1","b4-05.jpg","gallery","50% 50%","Yacht sun deck lounge with white cushions overlooking turquoise sea",True),
]

def find(name):
    for d in (RAW, os.path.join(RAW, "..", "dl")):
        p = os.path.join(d, name)
        if os.path.exists(p): return p
    return None

records = []
for id_, src, role, focal, alt, illus in A:
    p = find(src)
    if not p:
        print("SKIP (source missing):", id_, src); continue
    im = Image.open(p).convert("RGB")
    sw, sh = im.size
    fx = int(focal.split()[0].rstrip("%")) / 100; fy = int(focal.split()[1].rstrip("%")) / 100
    tw = min(sw, int(sh * W / H)); th = int(tw * H / W)
    x0 = max(0, min(sw - tw, int(fx * sw - tw / 2))); y0 = max(0, min(sh - th, int(fy * sh - th / 2)))
    im = im.crop((x0, y0, x0 + tw, y0 + th)).resize((W, H), Image.LANCZOS)
    im = ImageEnhance.Color(im).enhance(0.9)  # tame AI oversaturation; photos keep natural colour
    out = f"{OUT}/{id_}.webp"
    im.save(out, "WEBP", quality=78, method=6)
    records.append(dict(id=id_, role=role, focal=focal, alt=alt, illustrative=illus, bytes=os.path.getsize(out)))
    print(f"{id_}: {os.path.getsize(out)//1024} KB")

json.dump(records, open("scripts/media-built.json", "w"), indent=1)

# ---- emit src/data/media.ts ----
rows = []
for r in records:
    is_product = r["role"] in ("cover", "gallery")
    rows.append({
        "id": r["id"], "kind": "image", "url": f"/images/media/{r['id']}.webp", "role": r["role"], "alt": r["alt"],
        "width": W, "height": H, "focal": r["focal"],
        "source": "provisional-representative" if is_product else "ai-generated-promotional",
        "credit": "Generated with Canva generate-image (AI), 2026-12-07; not a photograph of a real place or supplier",
        "usagePermission": "pending", "licenceStatus": "ai-generated-no-third-party-rights-verified",
        "approval": "prototype-only", "productionEligible": False, "illustrative": True,
    })
ts = '''// GENERATED by scripts/build-media.py. Edit the script (or replace files + rows) rather than hand-editing.
// Every asset below is PROVISIONAL AI-generated imagery (Canva generate-image). None is supplier-approved or a photograph
// of a real venue/vessel; none is production-eligible. Replace each with supplier-approved or licensed photography before launch.
import type { MediaAsset } from "@/lib/types";

export const MEDIA: MediaAsset[] = ''' + json.dumps(rows, indent=2) + ''';

export const MEDIA_BY_URL: Record<string, MediaAsset> = Object.fromEntries(MEDIA.map((m) => [m.url, m]));
export const MEDIA_BY_ID: Record<string, MediaAsset> = Object.fromEntries(MEDIA.map((m) => [m.id, m]));
export const mediaUrl = (id: string): string | undefined => MEDIA_BY_ID[id]?.url;
/** Cover first, then gallery images (in registry order) for a product slug. Empty when no asset exists: the UI then shows a neutral empty frame. */
export const productImages = (slug: string): string[] => [
  ...MEDIA.filter((m) => m.id === `${slug}-cover`),
  ...MEDIA.filter((m) => m.id.startsWith(`${slug}-gallery-`)),
].map((m) => m.url);
'''
open("src/data/media.ts", "w").write(ts)
print("wrote src/data/media.ts with", len(rows), "assets")
