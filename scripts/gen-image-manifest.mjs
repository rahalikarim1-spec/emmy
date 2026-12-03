import { imageManifest, licence } from "../src/data/image-manifest.ts";
import { writeFileSync } from "node:fs";
const rows = imageManifest.map((i) => `| \`${i.id}\` | ${i.width}×${i.height} | \`${i.placeholder}\` | \`${i.targetFile}\` | ${i.usage} | ${i.alt} | ${i.notes || "-"} |`);
writeFileSync("docs/IMAGE_MANIFEST.md", `# Image manifest (production photography)

Generated from \`src/data/image-manifest.ts\` by \`npm run gen:manifest\`. Do not edit by hand.

All images in the repository today are **generated SVG placeholders**, not photographs. No photo has been sourced.

**Licence status for every entry:** ${licence}

## Delivery rules
- Own, commissioned, or properly licensed images only. Record licence + credit in this repo before publishing.
- Export AVIF/WebP plus JPEG fallback; sRGB; strip metadata; hero ≤ 250 KB at mobile crop, cards ≤ 120 KB.
- Keep subject inside the central 60% so 3:4, 4:3 and 16:9 crops all work.
- Alt text below is a draft: describe what is actually in the final photo.
- To swap: add file under \`/public/images/photos/\`, update the data file paths, serve via \`next/image\` (raster files are optimised automatically).

| ID | Size | Placeholder now | Target file | Usage | Draft alt text | Notes |
|---|---|---|---|---|---|---|
${rows.join("\n")}
`);
console.log("wrote docs/IMAGE_MANIFEST.md");
