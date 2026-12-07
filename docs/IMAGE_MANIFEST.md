# Image manifest (production photography)

Generated from `src/data/image-manifest.ts` by `npm run gen:manifest`. Do not edit by hand.

All images in the repository today are **generated SVG placeholders**, not photographs. No photo has been sourced.

**Licence status for every entry:** NOT SOURCED (do not publish until a licence or written permission is recorded)

## Brand assets (Get & Go)
Approved logo artwork supplied by the owner (concept image; provenance/licence to be confirmed by the owner). Prepared by `scripts/prep-logo.py` into `/public/images/brand/`. Source image kept as `getngo-logo-source.png` (2000×667, not served on pages). The Sawasdee Thai Trip logos are deleted/deprecated.

| File | Size | Use |
|---|---|---|
| getngo-logo-desktop.webp | 547×132 | header ≥1024px (full logo, 166×40 / 182×44) and mobile menu drawer |
| getngo-logo-mobile.webp | 452×96 | header <1024px, wordmark only (151×32) |
| getngo-logo-footer.webp | 597×144 | footer (232×56) |
| getngo-logo-mono-white.webp | 547×132 | monochrome white variant (not yet used) |
| getngo-icon.png | 512×512 | Organization logo, app icon (temple mark on violet tile) |
| getngo-apple-touch-icon.png / getngo-favicon-32.png | 180 / 32 | iOS icon / favicon |
| getngo-social.png | 1200×630 | default Open Graph / Twitter image |

## Delivery rules
- Own, commissioned, or properly licensed images only. Record licence + credit in this repo before publishing.
- Export AVIF/WebP plus JPEG fallback; sRGB; strip metadata; hero ≤ 250 KB at mobile crop, cards ≤ 120 KB.
- Keep subject inside the central 60% so 3:4, 4:3 and 16:9 crops all work.
- Alt text below is a draft: describe what is actually in the final photo.
- To swap: add file under `/public/images/photos/`, update the data file paths, serve via `next/image` (raster files are optimised automatically).

| ID | Size | Placeholder now | Target file | Usage | Draft alt text | Notes |
|---|---|---|---|---|---|---|
| `hero-wat-arun` | 2400×1350 | `/images/scenes/hero-wat-arun.svg` | `/images/photos/hero-wat-arun.jpg` | Homepage hero (LCP image) | Wat Arun temple glowing at sunset across the Chao Phraya River with a dinner cruise boat in the foreground | IMPLEMENTED with an owner-supplied image: /images/hero/thailand-hero-desktop.webp (1672×941) and thailand-hero-mobile.webp (753×941 crop of the same file). Provenance/licence NOT recorded: owner must confirm the image is cleared for commercial use before launch. |
| `dest-bangkok` | 1200×1600 | `/images/scenes/dest-bangkok.svg` | `/images/photos/dest-bangkok.jpg` | Destination card (3:4) and Bangkok page hero | Bangkok skyline and temples along the Chao Phraya River at dusk | Portrait crop must work at 62% viewport width on mobile. |
| `dest-pattaya` | 1200×1600 | `/images/scenes/dest-pattaya.svg` | `/images/photos/dest-pattaya.jpg` | Destination card, Pattaya hero | Pattaya coastline with clear water and boats near the beach | Daylight, blue water. |
| `dest-phuket` | 1200×1600 | `/images/scenes/dest-phuket.svg` | `/images/photos/dest-phuket.jpg` | Destination card, Phuket hero, final CTA background | Tropical islands and turquoise sea near Phuket with a longtail boat | Also used darkened behind text; avoid busy detail. |
| `dest-krabi` | 1200×1600 | `/images/scenes/dest-krabi.svg` | `/images/photos/dest-krabi.jpg` | Destination card, Krabi hero | Limestone cliffs rising from emerald water in Krabi | Distinct from Phuket image. |
| `dest-hua-hin` | 1200×1600 | `/images/scenes/dest-hua-hin.svg` | `/images/photos/dest-hua-hin.jpg` | Destination card, Hua Hin hero | Hua Hin beach at sunrise with fishing boats | - |
| `cruise` | 1600×1200 | `/images/scenes/cruise.svg` | `/images/photos/dinner-cruise.jpg` | Dinner cruise product cards/galleries, category hero | Illuminated dinner cruise boat on the Chao Phraya River at night | Must show the real boat if used for a specific operator listing. |
| `skyline` | 1600×1200 | `/images/scenes/skyline.svg` | `/images/photos/bangkok-skyline.jpg` | Attraction tickets (Skywalk), category hero | Bangkok skyline and observation tower at dusk | Do not use a branded building photo without permission. |
| `attractions` | 1600×1200 | `/images/scenes/sanctuary.svg` | `/images/photos/attraction-tickets.jpg` | Attraction Tickets category card/hero | Visitors at a major Thai attraction | People-friendly, daytime. |
| `island` | 1600×1200 | `/images/scenes/island.svg` | `/images/photos/island-tour.jpg` | Island tour products and category | Speedboat among limestone islands in turquoise water | - |
| `spa` | 1600×1200 | `/images/scenes/spa.svg` | `/images/photos/spa-wellness.jpg` | Spa & Wellness category/products | Traditional Thai spa treatment room with flowers and warm light | Respectful, no identifiable guests without release. |
| `culture` | 1600×1000 | `/images/scenes/guide-culture.svg` | `/images/photos/thai-culture.jpg` | Discover Thailand tile, culture articles | Ornate Thai temple architecture with carved gold details | - |
| `food` | 1600×1200 | `/images/scenes/cooking.svg` | `/images/photos/thai-food.jpg` | Food & Dining category, cooking class | Fresh Thai dishes prepared in a cooking class | - |
| `elephant` | 1600×1200 | `/images/scenes/elephant.svg` | `/images/photos/elephant-sanctuary.jpg` | Wildlife products | Elephants roaming freely at a sanctuary | Only show welfare-friendly settings (no riding). |
