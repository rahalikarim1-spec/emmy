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
- Header sticky, compact on scroll, full nav ≥1280px (`xl`), drawer below. Mobile: bottom nav (Home/Explore/Favorites/Bookings/Help) replaced by a sticky booking bar on product pages; the contact FAB lifts above whichever bar is present (`ContactWidget` `bottom` calc with `env(safe-area-inset-bottom)`).
- Cards: `.card` (white, hairline border, soft purple shadow). Destination cards 3:4; product cards 4:3.
- Logo: SVG mark (temple-roof geometry + sunrise + river wave), `src/components/Logo.tsx`; files in `public/images/logo/` (horizontal, compact, favicon, white, mono). First pass: needs designer review.
- Images: all current images are **generated SVG placeholders** (`data-placeholder="true"`). Production photography brief: `docs/IMAGE_MANIFEST.md`.
