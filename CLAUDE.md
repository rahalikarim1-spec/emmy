# CLAUDE.md: Get & Go (GETNGO)

Read this first, then `PROJECT_CONTEXT.md`, `PROJECT_STATUS.md`, `DESIGN_SYSTEM.md`, `SEO_ARCHITECTURE.md`.

## BRAND DECISION (final, do not reverse)
- **Current approved brand: Get & Go.** Digital identifier: **GETNGO**. Meaning: *Get your experience, book it easily, and go enjoy your adventure.*
- **Previous brand "Sawasdee Thai Trip" (sawasdeethaitrip.com) is DISCONTINUED.** Its logo assets, slogan ("Say Hello to Your Next Adventure."), tagline ("Discover. Book. Experience.") and contact addresses are deprecated. Never restore them.
- Tagline: **Discover. Book. Go.** Secondary positioning: *Your Gateway to Unforgettable Experiences.*
- **Final domain: PENDING CONFIRMATION.** `getngo.com` is only a proposal (not purchased/verified). The public URL comes only from `NEXT_PUBLIC_SITE_URL` (fallback `http://localhost:3000`); never hard-code a domain. All brand strings live in `src/lib/site.ts` (`site.name`, `site.tagline`, ...).
- Palette, fonts (Playfair Display + Poppins), architecture, SEO structure/slugs, booking/admin/contact behaviour are unchanged by the rebrand. Indexing stays disabled; no real payments.
- Brand assets: `public/images/brand/` (prepared from the approved artwork by `scripts/prep-logo.py`).

## What this is
Tourism booking prototype (Phase 1) for the Get & Go brand (domain pending). Next.js 16 App Router, TypeScript, Tailwind v4, typed mock data. English only. **No real payments, no live suppliers, no real contact details.**

## Rules that must not be broken
1. **Do not rebuild from scratch.** Extend. Preserve brand, routes, components, SEO structure.
2. **Do not change the approved palette/fonts** (brand name is Get & Go, see above): Royal Purple `#6A1B9A`, Deep Violet `#3B0D5C`, Champagne Gold `#EBC166`, Soft White `#FAF8FF`; Playfair Display + Poppins
3. **Never fabricate**: reviews, ratings, booking counts, "bestseller" claims, discounts, availability, testimonials, phone numbers, LINE IDs, emails, addresses, licence numbers, photo licences, partner URLs. Demo data is flagged `isDemo: true`.
4. **Supplier cost and `supplierId` are private.** Pages and client components only ever receive `PublicProduct` (`src/lib/types.ts`). Only `/admin` (server components) sees `TourismProduct`. Run `node e2e/admin.cjs` (check A10) after touching data flow.
5. **Admin has no authentication.** It is 404 unless `ADMIN_PREVIEW=true`, and in production builds also needs `ADMIN_DEMO_IN_PRODUCTION=true` (never on a public host). Every admin page AND server action calls `assertAdmin()`.
6. **Pages never import `src/data/*` directly**; go through `src/lib/repositories` (the swap point for Supabase/PostgreSQL). Exception: admin demo store and static config.
7. One canonical URL per product: `/experiences/[slug]`. Destination/category pages reference the same records.
8. Don't publish empty landing pages; categories appear only when they have active products.
9. Structured data only for visible, accurate content. No `AggregateRating`, no `Offer` on demo products.
10. Report test results honestly. Don't claim untested behaviour passes.

11. **Header/logo must stay size-stable on scroll** (see DESIGN_SYSTEM.md). Verify with `node e2e/header.cjs`.
12. **All buttons come from `src/components/ui/Button.tsx`** (violet = discovery, gold = booking; hero primary CTA is gold). No `.btn*` CSS, no `rounded-full` CTAs, no gradients/glow. Product cards have one action: "View experience".
13. **No generated/placeholder imagery.** Only the hero photo, brand assets and UI icons. Empty slots use `Photo` + `bg-surface-muted`. Never add stock/AI images.


## Commands
```bash
npm run dev            # dev server
npm run build && npm start
npm run typecheck
npm run gen:images     # regenerate SVG scene placeholders
python3 scripts/prep-logo.py   # regenerate brand logo assets from public/images/brand/getngo-logo-source.png
npm run gen:manifest   # regenerate docs/IMAGE_MANIFEST.md from src/data/image-manifest.ts
npm run validate:images  # image references resolve; no generated scenes
node e2e/v2-audit.cjs   # no legacy pill/gradient/glow buttons; only brand+hero imagery; no broken image requests
npm run audit:seo      # BASE=http://localhost:3102 (server without admin flags)
```
E2E (Playwright is preinstalled globally; use `NODE_PATH=$(npm root -g)`): see `docs/QA_REPORT.md` for the exact server matrix (ports 3100 owner-admin, 3101 sales-admin, 3102 plain).

## Gotchas learned
- `ALLOW_INDEXING` must be set at **build and runtime** (static pages bake it in; dynamic pages read it live).
- Kill servers with `pkill -f next-server` (not only `next start`), or you will test a stale build.
- Dynamic route `[destination]` coexists with static top-level routes (static wins). `dynamicParams=false` makes unknown slugs 404.
- Demo checkouts/favorites/currency live in browser `localStorage` (`getngo:*` keys; formerly `stt:*`).
- Admin edits go to `.data/demo-admin.json` (gitignored) and do NOT affect public pages.
