# Design system (approved: do not change the identity)

## Colour tokens (`src/app/globals.css`, Tailwind v4 `@theme`)
| Token | Hex | Use |
|---|---|---|
| `primary` Royal Purple | #6A1B9A | brand, headings, selected filters, secondary CTA outline |
| `primary-dark` Deep Violet | #3B0D5C | header, footer, dark sections, CTA text |
| `primary-light` | #9C4DCC | focus rings, accents |
| `gold` Champagne Gold | #EBC166 | primary CTA, icons, highlights |
| `gold-light` | #FFE39A | CTA gradient top, highlights on dark |
| `canvas` Soft White | #FAF8FF | page background |
| `surface` | #FFFFFF | cards/panels |
| `ink` / `muted` | #24152E / #716778 | text |
| `hairline` | #E8DFF0 | borders |
| `success`, `whatsapp`, `line` | #16834B, #25D366, #06C755 | status / channel brand colours |

## Typography
Playfair Display (headings, brand) + Poppins (UI/body). Responsive via `clamp()` in `:root`:
H1 `clamp(2.125rem,1.2rem+3.6vw,4rem)` (34→64px), H2 26→40px, H3 20→28px, body 15→17px. Hero accent word is italic Playfair in `gold`.

## Components and rules
- **Primary CTA** `.btn-gold`: gold gradient, deep-violet text. **Secondary** `.btn-outline` (purple on white) / `.btn-outline-light` (white on dark). Purple for brand/nav/footer; gold only for booking actions and highlights; product areas stay white.
- Min touch target 44px (`min-h-11`). Focus ring 3px `primary-light`. `prefers-reduced-motion` respected.
- Header sticky (fixed height, no scroll state), full nav ≥1280px (`xl`), drawer below. Mobile: bottom nav (Home/Explore/Favorites/Bookings/Help) replaced by a sticky booking bar on product pages; the contact FAB lifts above whichever bar is present (`ContactWidget` `bottom` calc with `env(safe-area-inset-bottom)`).
- Cards: `.card` (white, hairline border, soft purple shadow). Destination cards 3:4; product cards 4:3.
- Logo (**Get & Go**, approved artwork): gold Wat Arun/plane/lotus mark + white "Get" and gold "&Go" wordmark + tagline "DISCOVER. BOOK. GO.", for **dark (deep violet) surfaces only**. Prepared from the approved concept image by `scripts/prep-logo.py` (background removed via local-background estimation → transparent WebP; tight crops; original proportions, never stretched). Source kept at `public/images/brand/getngo-logo-source.png` (not used on pages). Assets in `public/images/brand/`: `getngo-logo-desktop.webp` (547×132, 40 KB; full logo, shown 166×40 at 1024–1535px and 182×44 at ≥1536px, also the drawer), `getngo-logo-mobile.webp` (452×96, 24 KB; **"Get&Go" wordmark only**, shown 151×32 below 1024px), `getngo-logo-footer.webp` (597×144, 45 KB; shown 232×56), `getngo-logo-mono-white.webp` (547×132, white monochrome), `getngo-icon.png` (512), `getngo-apple-touch-icon.png` (180), `getngo-favicon-32.png`, `getngo-social.png` (1200×630). Decision: the detailed mark and tagline are illegible at 32px, so mobile uses the wordmark crop of the same artwork; the tagline is decorative at header sizes (the hero eyebrow carries it as text). `Logo.tsx` renders a static `<picture>`/`<img>` with explicit attributes AND fixed CSS width+height at every breakpoint so a source swap cannot shift layout. **Never animate its size/scale and never switch its size on scroll.** The earlier generated wordmark and the Sawasdee Thai Trip logos are deleted/deprecated.
- Header: sticky, **fixed height** (64px mobile, 80px ≥1024px). It has NO scroll state: the previous "compact on scroll" resized the header and logo, which changed document height and created a scroll-position feedback loop (visible shaking). Do not reintroduce size changes tied to scroll. Full nav from 1280px; "My Bookings" text link from 1536px (always in drawer/bottom nav).
- Images: all current images are **generated SVG placeholders** (`data-placeholder="true"`). Production photography brief: `docs/IMAGE_MANIFEST.md`.
