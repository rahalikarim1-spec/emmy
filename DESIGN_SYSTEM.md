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
- **Buttons (UI/UX V2)**: one component, `src/components/ui/Button.tsx` (`Button` + `buttonClass`), used by EVERY button/CTA including admin. Legacy `.btn*` CSS classes are deleted; never hard-code button styles or use `rounded-full` on CTAs.
  - Variants: `primary` (deep violet #3B0D5C, white text; discovery, e.g. "View experience", search), `booking` (flat champagne gold #EBC166, deep violet text; high-intent: Book now, Check availability, Continue to demo checkout, final CTA), `secondary` (neutral #F2EFF4 tint), `outline` (1px royal-purple border; `onDark` = white outline), `ghost`, `text` (link style, optional arrow), `icon` (44px square, always aria-label), `destructive`.
  - Sizes `sm` (40px, 44px below 1024px) / `md` (44) / `lg` (48) / `icon` (44x44). Radius 8px. Flat colours: no gradients, glow or button shadows. Weight medium (booking semibold). Sentence-case labels. Labels never wrap (`fullWidth` buttons balance-wrap instead). Props: `href` (renders Link/anchor; external auto-detected), `loading`, `disabled`/`aria-disabled`, `leadingIcon`, `trailingIcon`, `arrow`, `fullWidth` (true | "mobile"), `onDark`. Transitions are colour-only; reduced motion respected.
  - **Hero exception**: the hero primary CTA ("Explore experiences") is `booking` (gold) with an arrow, NOT violet, because the hero sits on a violet photo overlay. Secondary hero action is `outline onDark`.
  - **Product cards** have ONE action, `primary` "View experience" (price stays visible). Availability and booking live on the product page (`BookingPanel`, mobile `StickyBookingBar`).
  - Circular shapes only for genuinely circular utilities: favourite heart and the contact FAB. Remaining gradients are text-readability overlays on real photographs only (hero, future photo cards). Audit: `node e2e/v2-audit.cjs`.
- Min touch target 44px (`min-h-11`). Focus ring 3px `primary-light`. `prefers-reduced-motion` respected.
- Header sticky (fixed height, no scroll state), full nav ≥1280px (`xl`), drawer below. Mobile: bottom nav (Home/Explore/Favorites/Bookings/Help) replaced by a sticky booking bar on product pages; the contact FAB lifts above whichever bar is present (`ContactWidget` `bottom` calc with `env(safe-area-inset-bottom)`).
- Cards: `.card` (white, hairline border, soft purple shadow). Destination cards 3:4; product cards 4:3.
- Logo (**Get & Go**, approved artwork): gold Wat Arun/plane/lotus mark + white "Get" and gold "&Go" wordmark + tagline "DISCOVER. BOOK. GO.", for **dark (deep violet) surfaces only**. Prepared from the approved concept image by `scripts/prep-logo.py` (background removed via local-background estimation → transparent WebP; tight crops; original proportions, never stretched). Source kept at `public/images/brand/getngo-logo-source.png` (not used on pages). Assets in `public/images/brand/`: `getngo-logo-desktop.webp` (547×132, 40 KB; full logo, shown 166×40 at 1024–1535px and 182×44 at ≥1536px, also the drawer), `getngo-logo-mobile.webp` (452×96, 24 KB; **"Get&Go" wordmark only**, shown 151×32 below 1024px), `getngo-logo-footer.webp` (597×144, 45 KB; shown 232×56), `getngo-logo-mono-white.webp` (547×132, white monochrome), `getngo-icon.png` (512), `getngo-apple-touch-icon.png` (180), `getngo-favicon-32.png`, `getngo-social.png` (1200×630). Decision: the detailed mark and tagline are illegible at 32px, so mobile uses the wordmark crop of the same artwork; the tagline is decorative at header sizes (the hero eyebrow carries it as text). `Logo.tsx` renders a static `<picture>`/`<img>` with explicit attributes AND fixed CSS width+height at every breakpoint so a source swap cannot shift layout. **Never animate its size/scale and never switch its size on scroll.** The earlier generated wordmark and the Sawasdee Thai Trip logos are deleted/deprecated.
- Header: sticky, **fixed height** (64px mobile, 80px ≥1024px). It has NO scroll state: the previous "compact on scroll" resized the header and logo, which changed document height and created a scroll-position feedback loop (visible shaking). Do not reintroduce size changes tied to scroll. Full nav from 1280px; "My Bookings" text link from 1536px (always in drawer/bottom nav).
- Images: **all generated tourism illustrations were removed in V2** (recoverable from Git history before `feature/getngo-uiux-v2`). Only the AI-generated promotional hero visual (`public/images/hero/*`, NOT an authenticated supplier photograph), the Get & Go brand assets and UI icons remain. Image slots render empty neutral containers (`bg-surface-muted` #F2EFF4, aspect ratio kept: cards 4:3, gallery 16:10, destination 3:4) via `components/Photo.tsx`, which renders nothing without a `src`: no icon, skeleton, request or layout shift. No gallery controls/counters when a product has no photos. Never reuse the hero as a product image and never add stock/generated images; future images come from B2B suppliers. Brief: `docs/IMAGE_MANIFEST.md`.

## V4 additions (motion, decor, bottom nav)
- **Motion:** 150-350 ms, CSS `transform`/`opacity`/colour only, no JS animation libraries. Utilities in `globals.css`: `.card-lift` (hover-capable devices only), `.heart-pop`, `.pop-in`, `.float-slow` (opt-in, unused). Buttons: `active:scale-[0.98]`, arrow nudge. `prefers-reduced-motion` disables all of it. No continuous animation near CTAs.
- **Decor:** `src/components/Decor.tsx` + `public/images/decor/*.webp` (Canva-generated, transparent). Decorative only (`alt=""`, `aria-hidden`), never over text, prices or CTAs, `lg:`-only where beside copy. See `docs/CANVA_CREATIVE_ASSET_MANIFEST.md` (provisional, not launch-cleared).
- **Mobile header:** logo 122x26 (<sm), 56 px bar; geometry is fixed and independent of scroll.
- **Bottom nav:** Home / Explore / Favorites / Bookings / Help, duotone icons, per-tab accent (icon + active label), sliding indicator, badges only from real local data (favorites, demo bookings), hidden on `/experiences/[slug]` (sticky booking bar) and `/admin`. The contact FAB is hidden below `md` on `/booking` and `/contact`.
