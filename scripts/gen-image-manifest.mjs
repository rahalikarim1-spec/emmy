import { imageManifest, licence } from "../src/data/image-manifest.ts";
import { writeFileSync } from "node:fs";
const rows = imageManifest.map((i) => `| \`${i.id}\` | ${i.width}×${i.height} | \`${i.targetFile}\` | ${i.usage} | ${i.alt} | ${i.notes || "-"} |`);
writeFileSync("docs/IMAGE_MANIFEST.md", `# Image manifest (production photography)

Generated from \`src/data/image-manifest.ts\` by \`npm run gen:manifest\`. Do not edit by hand.

The generated SVG scene placeholders were **removed in UI/UX V2** (recoverable from Git history before `feature/getngo-uiux-v2`). Image slots now render empty neutral containers (`bg-surface-muted`, aspect ratio preserved) until authentic supplier photographs are added. The only imagery on the site is the AI-generated promotional hero visual (NOT an authenticated supplier photograph) and the Get & Go brand assets.

**Licence status for every entry:** ${licence}

## Brand assets (Get & Go)
Approved logo artwork supplied by the owner (concept image; provenance/licence to be confirmed by the owner). Prepared by \`scripts/prep-logo.py\` into \`/public/images/brand/\`. Source image kept as \`getngo-logo-source.png\` (2000×667, not served on pages). The Sawasdee Thai Trip logos are deleted/deprecated.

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
- To swap: add file under \`/public/images/photos/\`, update the data file paths, serve via \`next/image\` (raster files are optimised automatically).

| ID | Size | Target file | Usage | Draft alt text | Notes |
|---|---|---|---|---|---|
${rows.join("\n")}
`);
console.log("wrote docs/IMAGE_MANIFEST.md");
