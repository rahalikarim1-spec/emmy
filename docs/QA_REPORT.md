# QA report (Phase 1)

Date: 2026-12-03. Build: Next.js 16.5 production build (`next build` + `next start`), Chromium via Playwright. Everything below was actually run; items marked **NOT TESTED** were not.

## How to reproduce
```bash
npm run build
ADMIN_PREVIEW=true ADMIN_DEMO_IN_PRODUCTION=true npx next start -p 3100 &                      # owner admin
ADMIN_PREVIEW=true ADMIN_DEMO_IN_PRODUCTION=true ADMIN_PREVIEW_ROLE=sales npx next start -p 3101 &   # sales admin
npx next start -p 3102 &                                                                        # plain (admin off)
export NODE_PATH=$(npm root -g)
node e2e/journeys.cjs; node e2e/viewports.cjs; node e2e/admin.cjs; BASE=http://localhost:3102 node scripts/seo-audit.mjs
```

## 1. User journeys: 12/12 pass (3 consecutive runs)
| # | Journey | Result |
|---|---|---|
| 1 | Home → Bangkok → Dinner Cruises → product (URL, H1, breadcrumb trail) | Pass |
| 2 | Home → Phuket → Island Tours → Phi Phi product | Pass |
| 3 | Search → filters → sort (asc/desc) → product; filters persist in URL + reload; filtered URL is noindex | Pass |
| 4 | Product → date required (no navigation without it) → availability note → demo checkout → listed in My Bookings | Pass |
| 5 | Product → inquiry; invalid email rejected; valid email recorded | Pass |
| 6 | Affiliate product: button disabled "Partner link not configured", disclosure text + link | Pass for the unconfigured state. **NOT TESTED:** the configured-URL redirect (no real partner URL exists; code path `rel="sponsored noopener"` reviewed only) |
| 7 | Favorite add → /favorites → persists after reload → remove → empty state | Pass |
| 8 | Mobile drawer: open, expand Destinations/Categories, close via X, Escape, and on navigation | Pass |
| 9 | Contact panel: not auto-open; opens; closes via Escape and outside click | Pass |
| 10 | Unconfigured WhatsApp/LINE/Email show "Demo: … not configured", render no links, `aria-disabled`; form link carries product and prefills message | Pass |
| 10b | **Configured** channels (fake test values on a dev server, not committed): `wa.me` link with URL-encoded product message, LINE link, `mailto:` with subject/body, all `rel="noopener noreferrer"` | Pass (manual script, not in the suite) |
| 11 | 7 invalid routes (`/nope`, `/bangkok/spa`, `/hua-hin/dinner-cruises`, unknown product/article, unpublished category) → HTTP 404 + custom page + noindex | Pass |
| 12 | Empty results state, Reset filters → all 13 products, free-text miss | Pass |

## 2. Responsive matrix: 7 widths (360, 390, 430, 768, 1024, 1440, 1920) × 7 pages = 49 loads
- Horizontal overflow: **none** (after fix below). Console errors: none. Sticky header at top after scroll: all.
- Fixed-element overlap (contact FAB vs bottom nav vs booking bar/CTA): none. Bottom nav and booking bar never coexist.
- Destination carousel (≤430px): scrolls horizontally and the next card is partially visible.
- H1 size: 34px (360/390), 34.7 (430), 46.8 (768), 56 (1024), 64 (1440/1920).
- Touch targets <44px on touch widths (<1024): **only** the three search-panel `<select>` elements at ≥768px (32px high inside a taller label that is itself the tap target). Not changed.
- **NOT TESTED:** real devices, iOS safe-area rendering (code uses `env(safe-area-inset-bottom)`), Firefox/WebKit, screen readers, Lighthouse/CWV.

## 3. Defects found and fixed in this pass
1. 115px horizontal overflow at 1024px on every page (footer grid with a non-wrapping link). Fixed with `minmax(0,…)` columns.
2. Footer links, breadcrumbs, sort chips, product meta links, search selects were <44px on touch widths. Fixed.
3. Mobile menu had two buttons both named "Close menu" and a backdrop button hidden under the drawer. Backdrop now `aria-hidden`.
4. `/krabi/activities` was linked from landing pages but 404 (no products). Sibling links now require products.
5. Hua Hin product page had one related item. Related now falls back to nearby destinations, then featured.
6. 18 titles exceeded 65 chars (brand suffix). Suffix now only added when title stays ≤60.
7. **`ALLOW_INDEXING` was ignored at container runtime** for static pages and `robots.txt`. It is now documented and wired as build arg + runtime env (both needed).
8. Currency selector leaked into the mobile header (earlier pass).

## 4. Admin prototype: 10/10 checks pass
All 11 modules render; create product (SKU `HKT-ISL-002`, next one `-003`, multi-category, margin 20% → 25% after edit); validation (duplicate slug, non-https affiliate URL, no category, price 0, unsafe image reference); quick status change; preview shows public shape only; edits do not appear on the public site/sitemap; **real server-action ID posted to an admin-disabled server did not write** (HTTP 500 from `notFound()`; nothing stored); sales role sees no cost/margin and cannot edit name; **no `supplierCost`/`supplierId` in 20 live public responses (HTML + RSC), 19 client files, 289 prerendered public files**.
Caveat: the admin is a prototype with simulated roles; it must stay disabled in production until real auth exists.

## 5. SEO audit (crawl of 58 pages): all checks pass
Unique titles/descriptions; canonical = site URL + path; one H1 everywhere; breadcrumbs on all non-home pages; 13 products each with a unique canonical and no alternate URLs (404); every product links ≥2 related experiences; no orphan commercial pages (38 checked, each ≥2 in-content inbound links); 6 guides ≥2 inbound; no generic anchors; 163 JSON-LD blocks parse; no AggregateRating/Review/demo Offer; sitemap excludes demo products and utility URLs; staging robots disallow all; with `ALLOW_INDEXING=true` content pages index while utility/filtered/demo/404 stay noindex.
Remaining info items: `/terms-and-conditions` and `/affiliate-disclosure` descriptions <70 chars.

## 6. Other
- `tsc --noEmit` clean; production build succeeds (67+ static pages).
- Standalone output verified in the Dockerfile's layout (health 200, static asset 200). **NOT TESTED:** `docker build`/`compose up` (no Docker daemon in this environment).

## Rebrand regression (Sawasdee Thai Trip → Get & Go), 2026-12-07
Branch `feature/getngo-rebranding`, production build with `ALLOW_INDEXING=false`, servers 3100/3101/3102.
- `e2e/journeys.cjs`: 12/12 (J9/J10 expectations updated for the new widget copy: dialog name "Contact the Get & Go local team", heading "Need help planning your trip?").
- `e2e/admin.cjs`: 10/10 (A6 regex now ignores the site host shown in the SEO snippet; supplier-cost leak scan A9/A10 clean).
- `e2e/viewports.cjs`: no overflow, console errors, sticky/fixed/bottom-bar conflicts. Only known <44px targets: the three search-panel selects (pre-existing).
- `e2e/header.cjs`: ALL PASS at 296/360/390/430/768/1024/1280/1440/1920 (logo + header constant under repeated scrolling, CLS < 0.1, logo never a layout-shift source).
- `scripts/seo-audit.mjs` (SITE_URL=http://localhost:3000): 0 FAIL, 58 pages crawled, internal links resolve.
- Lint: not run, ESLint is not installed in this project (no lint script). TypeScript: `tsc --noEmit` clean.
- Docker build and a public preview remain unverified/unavailable.

## Final logo integration (approved Get & Go artwork), 2026-12-07
Header/logo geometry: header 64px (<1024) / 80px (≥1024); logo 151×32 (wordmark crop) <1024px, 166×40 at 1024–1535px, 182×44 ≥1536px.
- `e2e/header.cjs`: ALL PASS at 296/360/390/430/768/1024/1280/1440/1920 (no overlap/overflow, constant size under repeated scrolling, CLS<0.03, logo never a shift source).
- Journeys 12/12, admin 10/10, viewports clean (only the pre-existing search `<select>` 32px targets), SEO crawl 0 FAIL, `tsc` clean.
- Also fixed a pre-existing footer defect: the column headings (h2) rendered at 40px Playfair because the unlayered global `h2` rule beat the Tailwind utilities; now forced with `!` modifiers.

## UI/UX V2 (flat button system + imagery cleanup), 2026-12-07
Branch `feature/getngo-uiux-v2` from `c7675ee`. Production build, `ALLOW_INDEXING=false`, servers 3100/3101/3102.
- `tsc --noEmit` clean; production build OK. Lint: not run (no ESLint in the project).
- `e2e/journeys.cjs` 12/12 (expectations updated for sentence-case/CTA changes: "Search experiences", product-card link "View experience: …", "Contact form"). `e2e/admin.cjs` 10/10 (image fields stay optional; supplier-cost leak scan clean). `e2e/header.cjs` ALL PASS at 296–1920px. `e2e/viewports.cjs`: no overflow/console errors/fixed-element overlap; only known <44px targets are the three search-panel selects (pre-existing).
- `scripts/seo-audit.mjs` 0 FAIL (58 pages). `scripts/validate-images.mjs` PASS. New `e2e/v2-audit.cjs`: 2,366 button-like elements (9 widths × 18 pages) with no pill/gradient/glow styling, and only brand + hero images with zero broken image requests.
- Fixes found while testing: `viewports.cjs` was matching the old "Check Availability" casing; the FAB overlapped the sticky bar when its price wrapped (bar no longer reserves space; FAB offset raised to 6.5rem above the bar); a stray 404 scene reference on three listing pages (hero image props removed).
- Before/after screenshots: `docs/v2-screenshots/before` (c7675ee) and `/after`.
- Caveat: the v2-audit detectors were not run against the old build as a positive control.


## Visual production phase (feature/getngo-media-integration)
Production build `ALLOW_INDEXING=false`, servers 3100/3101/3102. tsc clean; journeys 12/12; admin 10/10 (A10 no supplier data leaks); header ALL PASS (CLS <= 0.0133); v2-audit PASS (buttons + only registered media images, no broken requests, 9 widths x 18 pages); viewports: no overflow/console errors/fixed overlaps (3 pre-existing search `<select>` 32px targets); SEO crawl 0 FAIL; validate:images PASS (27 registry assets). Screenshots: `docs/media-screenshots/` (JPEG, desktop 1440 + mobile 390, 20 pages each) and `contact-sheet.jpg`. Not run: Lighthouse, real-device swipe test, Docker build.
