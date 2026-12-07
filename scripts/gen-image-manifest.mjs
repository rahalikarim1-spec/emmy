// Generates docs/IMAGE_MANIFEST.md from the media registry (src/data/media.ts). Run: npm run gen:manifest
import { MEDIA } from "../src/data/media.ts";
import { writeFileSync, statSync } from "node:fs";

const usage = (m) => {
  const id = m.id;
  if (id.endsWith("-cover")) return `Product card (listings, search, featured, related), product page gallery cover, ${/(bangkok-dinner-cruise|phi-phi|phuket-private|bangkok-thai-massage|bangkok-cooking|phuket-elephant|mahanakhon)/.test(id) ? "category card/hero and/or homepage editorial" : "category/destination context"}`;
  if (id.includes("-gallery-")) return "Product page gallery (supporting image)" + (id.startsWith("bangkok-dinner-cruise") ? "; travel guide card/hero (How to choose a Bangkok dinner cruise)" : "");
  if (id.startsWith("dest-")) return `Destination card, ${id.slice(5)} page hero` + (id === "dest-bangkok" ? ", homepage editorial" : "") + (id === "dest-krabi" ? ", travel guide card/hero (Phuket vs Krabi)" : "");
  if (id.startsWith("article-")) return "Travel guide card/hero (" + id.slice(8) + ")";
  return "";
};
const target = (m) => m.id.replace(/-(cover|gallery-\d+)$/, "").replace(/^(dest-|article-)/, "");
const brief = (m) => {
  const r = {
    "bangkok-dinner-cruise-cover": "Supplier photo of the actual cruise vessel at dusk on the Chao Phraya (exterior).",
    "chao-phraya-princess-cruise-cover": "Supplier photo of the Chao Phraya Princess dining deck and vessel.",
    "mahanakhon-skywalk-tickets-cover": "Licensed/supplier photo of the real Mahanakhon SkyWalk (permission from operator required: branded building).",
    "safari-world-bangkok-cover": "Supplier photo of Safari World (permission from operator required).",
    "sanctuary-of-truth-tickets-cover": "Licensed/supplier photo of the real Sanctuary of Truth, Pattaya.",
    "phuket-elephant-sanctuary-cover": "Supplier photos of the actual sanctuary, welfare-friendly (no riding).",
    "phuket-private-yacht-charter-cover": "Supplier photo of the actual charter yacht(s) offered.",
    "hua-hin-water-park-tickets-cover": "Supplier photo of the actual water park.",
  }[m.id];
  if (r) return r;
  if (m.id.startsWith("dest-")) return "Original or licensed photograph of the real destination (named landmark must be the real landmark).";
  if (m.id.startsWith("article-")) return "Original or licensed editorial photograph matching the article topic.";
  return "Supplier-approved photograph of the actual product/venue, or licensed stock that is clearly representative.";
};
const rows = MEDIA.map((m) => {
  const f = `public${m.url}`; const kb = Math.round(statSync(f).size / 1024);
  return { m, kb };
});
const totalKb = rows.reduce((a, r) => a + r.kb, 0);
const table = rows.map(({ m, kb }) => `| \`${m.id}\` | \`${m.url.split("/").pop()}\` | ${usage(m)} | ${target(m)} | ${m.source} | ${m.credit} | ${m.width}×${m.height} | ${kb} KB | ${m.alt} | ${m.licenceStatus} | ${m.usagePermission === "pending" ? "n/a: no supplier supplied imagery" : m.usagePermission} | provisional | yes, before commercial launch | ${m.productionEligible ? "yes" : "NO"} |`).join("\n");
const checklist = rows.map(({ m }) => `- [ ] \`${m.id}\` (${m.role}): ${brief(m)} Replace \`${m.url}\` (keep id/dimensions, update alt) → remove the AI/provisional source flag and the \`illustrative\` label once supplier-approved.`).join("\n");

writeFileSync("docs/IMAGE_MANIFEST.md", `# Image manifest

Generated from \`src/data/media.ts\` (the registry) by \`npm run gen:manifest\`; the registry itself is produced by \`python3 scripts/build-media.py <raw_dir>\`. Do not edit by hand.

## Status summary
- **${MEDIA.length} registered photographic assets**, total ${totalKb} KB (WebP, 1600×1067, 3:2, quality 78, ${Math.min(...rows.map((r) => r.kb))}–${Math.max(...rows.map((r) => r.kb))} KB each). next/image serves responsive AVIF/WebP derivatives from these masters.
- **Authentic supplier / original / licensed assets: 0.** Every registered asset is **AI-generated promotional imagery** created with Canva's generate-image tool on 2026-12-07. Product covers/galleries are classified \`provisional-representative\`; destination/editorial images are classified \`ai-generated-promotional\`.
- **None is production-eligible** (\`productionEligible: false\`, approval \`prototype-only\`). The owner explicitly authorised provisional imagery for a presentation-ready prototype; this is not a commercial-launch authorisation.
- Representative product imagery is **never** presented as supplier photography: every product card, gallery, destination/category hero and homepage editorial tile that shows one carries a discreet "Illustrative image" label, product galleries add an explanatory note, and the footer discloses that images are illustrative AI-generated visuals.
- AI/illustrative images are excluded from Open Graph and JSON-LD (the brand social image is used instead).
- Approved homepage hero (owner-supplied; provenance/licence still to be confirmed by the owner): \`/images/hero/thailand-hero-desktop.webp\` (1672×941) and \`thailand-hero-mobile.webp\` (753×941).
- Canva library photography was **not** used: the connector cannot search Canva's stock library, and the account's existing designs contain only unrelated personal/business documents, which were deliberately not touched.

## Registry (every placed asset)
| Asset ID | File | Page / container usage | Product / destination | Source classification | Source info | Dimensions | Optimised size | Alt text | Licensing status | Supplier authorisation | Provisional / permanent | Replacement required | Production eligible |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
${table}

## Brand assets (Get & Go)
Approved logo artwork supplied by the owner (provenance/licence to be confirmed by the owner). Prepared by \`scripts/prep-logo.py\` into \`/public/images/brand/\`.

| File | Size | Use |
|---|---|---|
| getngo-logo-desktop.webp | 547×132 | header ≥1024px, mobile menu drawer |
| getngo-logo-mobile.webp | 452×96 | header <1024px |
| getngo-logo-footer.webp | 597×144 | footer |
| getngo-logo-mono-white.webp | 547×132 | monochrome variant (unused) |
| getngo-icon.png | 512×512 | Organization logo, app icon |
| getngo-apple-touch-icon.png / getngo-favicon-32.png | 180 / 32 | iOS icon / favicon |
| getngo-social.png | 1200×630 | default Open Graph / Twitter image |

## Containers intentionally left without a photograph
- Products/categories with no active catalogue items (events-and-shows, airport-transfers, accommodation) are not published, so they have no image slot.
- Product pages for items without a registered gallery image show a single cover (single-image layout: no arrows, thumbnails or counter). Only 5 of 13 products have a second image; no image is duplicated to fill a gallery.
- No video: \`videoUrl\` exists on the product type but is unused (no supplier video rights).
- Open Graph images: pages use the brand social image by design.

## Replacement checklist (provisional → production)
Replace each file in place (same id/dimensions: 3:2, ≥1600 px wide, WebP/JPEG, sRGB), then edit its row in \`scripts/build-media.py\`/\`src/data/media.ts\`: set \`source\` (supplier-approved | original | licensed-stock | licensed-canva), \`credit\`, \`sourceUrl\`/\`supplierRef\`, \`licenceStatus\`, \`usagePermission: granted\`, \`approval: approved\`, \`productionEligible: true\`, \`illustrative: false\`. Re-run \`npm run validate:images\`.

${checklist}

## Missing photography briefs (what real photography should be commissioned/sourced)
| Need | Placement | Size | Brief |
|---|---|---|---|
| Second/third gallery images for the 8 products with a single cover | Product page gallery | 1600×1067 (3:2) | Supplier-supplied interior/exterior/activity shots of the real product; 2–4 per product; no stock fillers |
| Real supplier covers | Product cards, PDP | 1600×1067 | Exact vessel/venue/guide photography with written permission |
| Destination hero set | Destination cards (3:4 crop) + page hero (wide) | 2000×1333 | Real, location-verifiable photography: Bangkok river/temples, Pattaya beachfront, Phuket beaches, Krabi karst/Railay, Hua Hin beach |
| Article editorial images | Travel guide cards/heroes | 1600×1067 | Original photography matching each article |
| Social/OG per page | Open Graph | 1200×630 | Optional: real photo + wordmark when licences exist |

## Delivery rules
- Own, commissioned, or properly licensed images only; record licence + credit in the registry before publishing.
- Subject in the central 60%: 3:4, 4:3, 16:9 and ~4:1 hero crops must all work (each asset has a \`focal\` object-position).
- Alt text describes the actual picture, without keyword stuffing; decorative uses (cards beside a text title, hero backdrops) use \`alt=""\`.
`);
console.log("wrote docs/IMAGE_MANIFEST.md");
