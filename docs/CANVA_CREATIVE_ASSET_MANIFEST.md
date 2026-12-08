# Canva Creative Asset Manifest (V4)

Branch `feature/getngo-v4-creative-seo`. These are **decorative brand accents**, not product photography. None replaces any of the 27 registered photos in `src/data/media.ts`.

## Raster miniatures (`public/images/decor/`)
| File | Size (px / KB) | Used in | Placement rule |
|---|---|---|---|
| `suitcase.webp` | 323x480 / 26 | Favorites empty state | centred above heading, 96 px high |
| `compass.webp` | 404x480 / 34 | My bookings empty state | same |
| `pin.webp` | 335x480 / 17 | Search "no results" empty state | same |
| `island.webp` | 377x480 / 45 | Homepage closing CTA, left edge, `lg:` and up only | absolute, never over text/buttons |
| `longtail.webp` | 480x259 / 29 | Homepage closing CTA, right edge, `lg:` and up only | same |

## Generation method (reproducible)
1. Canva MCP `generate-image` (AI, clay-3D miniature on a plain background, brand palette: violet / gold / teal accents).
2. Canva MCP `remove-background` (returns genuine RGBA).
3. Wrapped in a Canva design and exported with `export-design` as PNG with `transparent_background: true` for full resolution.
4. Local post-processing (Pillow): defringe, 1 px alpha erosion (compass and island had minor halo), crop to alpha bounds, resize to max 480 px, WebP q84.
Raw exports and prompt/job metadata are kept outside the repo (session scratchpad), not committed.

## Inline SVG / CSS set (`src/components/Decor.tsx`, no network requests)
`Ornament` (gold diamond divider), `RouteLine` (dashed route + pin), `TempleSilhouette` (generic prang, not a specific landmark), `Sprig` (botanical), `TicketMark`. All `aria-hidden`, colour via brand tokens or `currentColor`. These cover the requested temple, route line, botanical and ticket motifs without background-removal risk. A **passport** asset was not produced: three attempts risk inventing a national document design, so it was deliberately skipped.

## Licensing and provenance limits (important)
- Source: Canva AI image generation under the user's Canva account/terms. **No stock library item was used or purchased.** Canva cannot search its stock library through the available tool.
- Same status as the provisional photos: **prototype / presentation use, not a launch licence clearance**. Before launch the owner should confirm the Canva AI-content terms for commercial use, or replace with commissioned illustration.
- They are illustrations of generic objects. They make no claim about any supplier, product, place or availability, and are excluded from Open Graph and JSON-LD.
- Not registered in the photo registry on purpose (they are not photographs and never appear as content imagery). `e2e/v2-audit.cjs` allows `/images/decor/` explicitly so unregistered *photos* are still caught.

## Motion
Optional `float` prop (`.float-slow`, 6 s transform-only loop) exists but is **not enabled anywhere** (no continuous animation near CTAs). Empty-state objects use a single 300 ms `pop-in` on mount. All of it is disabled under `prefers-reduced-motion`.
