# Get & Go V4 Master Audit

Branch `feature/getngo-v4-creative-seo`, built from V3 `06a6ffd`. Staging prototype: `ALLOW_INDEXING=false`, `ADMIN_PREVIEW=false`, `ADMIN_DEMO_IN_PRODUCTION=false`, `DATA_SOURCE=mock`, demo payments. Nothing pushed, merged, deployed, indexed or tracked.

## Executive summary
The V3 site was already technically clean: 59 internal pages crawl 200, one H1 and canonical each, filters canonicalise away, demo products are noindex and out of the sitemap, no supplier cost leaks (A10), no orphans. The real V4 problems were **mobile UX and polish**, not SEO: an oversized mobile logo, a hero where text buried the photo, a contact FAB covering form CTAs, 32 px select targets, bland empty states and a basic bottom nav. Those are fixed and verified. The honest bottom line is that the **launch blockers are business and data, not code** (domain, supplier-confirmed content, authentic imagery, payments backend, legal, analytics/consent). SEO upside cannot be estimated yet: there is no keyword data, no Search Console, no real products.

## Implemented in V4
| ID | Change | Evidence |
|---|---|---|
| V4-1 | Mobile logo -19% (150x32 > 122x26), 56 px mobile header, fixed geometry | header.cjs ALL PASS; screenshots |
| V4-2 | Mobile hero rebalance (photo anchored, shorter gradient, tighter copy, both CTAs above the fold at 390x844) | `before|after/mobile-home-fold.jpg` |
| V4-3 | Canva decorative set (5 transparent miniatures) + SVG set; used in 3 empty states and desktop closing CTA | CANVA_CREATIVE_ASSET_MANIFEST.md |
| V4-4 | Motion system (buttons, hearts, empty-state pop, bottom-nav indicator), reduced-motion safe | DESIGN_SYSTEM.md |
| V4-5 | Bottom nav redesign: Home/Explore/Favorites/Bookings/Help, duotone icons, accents, sliding indicator, real-data badges | `compact-component-bottomnav.jpg` |
| V4-6 | Search panel: icon consistency, 44 px select targets, hover/focus/pending feedback; filter logic untouched, no new indexable URLs | viewports.cjs |
| V4-7 | FAB hidden below `md` on /booking and /contact; sticky bar compact price at <340 px | screenshots, viewports.cjs |
| V4-8 | A11y: card accessible name (2.5.3), badge contrast, heading order on listings | ACCESSIBILITY_AUDIT.md, axe 0 violations |

## Prioritised open findings
| Priority | ID | Finding | Type | Dependency / next action |
|---|---|---|---|---|
| P0 | L1-L9 | Launch blockers (domain, indexing flag, authentic photos, supplier data, payments/backend, contact details, legal, analytics+consent, no real reviews) | Business/supplier | COMMERCIAL_LAUNCH_READINESS.md |
| P1 | PF-1 | Mobile lab LCP 2.9-3.5 s on all routes (> 2.5 s) | Engineering | preload/size hero image, per-route LCP element extraction; then re-measure and check CrUX after launch |
| P1 | AN-1/2 | No GA4/GTM/consent | Marketing | ANALYTICS_MEASUREMENT_PLAN.md |
| P2 | TS-6 | Sitemap/canonical host is `localhost` until `NEXT_PUBLIC_SITE_URL` is set at build | Config | final domain |
| P2 | A-9 | axe "needs review" (text over hero photo) | A11y | manual contrast check on real photo |
| P2 | Content | Product copy/prices/policies are demo; guides need author/date | Supplier/editorial | PAGE_BY_PAGE_CONTENT_AUDIT.md |
| P3 | TS-5 | 4 long titles | SEO | trim suffix, subjective |
| P3 | UX-8 | FAB overlays search select chevron on 390 px home fold | UX | fade FAB until after hero |
| P3 | Link | Hua Hin/Pattaya activity pages have 2-4 inlinks | SEO | add guides first (SEO_OPPORTUNITY_MAP.csv) |

## Separation of concerns
- **Business decisions:** domain, markup/commission, currencies, payment provider, target languages/markets (French is a hypothesis).
- **Supplier data:** see checklist in COMMERCIAL_LAUNCH_READINESS.md.
- **External SEO data needed (not invented here):** keyword volumes, difficulty, SERP review, competitor gap, backlinks, Search Console. SEO_OPPORTUNITY_MAP.csv is an unvalidated hypothesis list.
- **Final domain configuration:** `NEXT_PUBLIC_SITE_URL`, `ALLOW_INDEXING` at build+runtime, robots/sitemap re-crawl, Rich Results Test.

## Measured vs subjective
Measured: crawl counts, status codes, axe results, Lighthouse medians (lab), regression results, touch-target and overflow scans. Subjective/hypothesis: all CRO ideas, title trims, creative choices, SEO opportunity themes. No traffic, ranking or conversion forecasts are made.

## Creative decisions
Decor limited to empty states and desktop-only closing CTA (whitespace, never near prices/CTAs); mobile stays clean per brief. Passport asset skipped deliberately (risk of inventing a national document). Float animation implemented but left off. Accent colours added only to bottom-nav functional icons. Palette, fonts, logo, hero photo, 27 photos, button system and URLs untouched.

## Deliverables
V4_MASTER_AUDIT.md (this), TECHNICAL_SEO_AUDIT.md, PAGE_BY_PAGE_CONTENT_AUDIT.md, INTERNAL_LINKING_AUDIT.md, SEO_OPPORTUNITY_MAP.csv, CRO_AND_UX_AUDIT.md, PERFORMANCE_AUDIT.md, ACCESSIBILITY_AUDIT.md, CANVA_CREATIVE_ASSET_MANIFEST.md, ANALYTICS_MEASUREMENT_PLAN.md, COMMERCIAL_LAUNCH_READINESS.md, V4_QA_REPORT.md.
