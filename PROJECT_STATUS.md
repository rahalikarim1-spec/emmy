# Project status (updated 2026-12-07)

**UI/UX V2 (branch `feature/getngo-uiux-v2`, local only, not pushed):** global flat button system (`ui/Button`), one-action product cards, generated imagery removed (empty neutral frames), social/structured-data image fallback, refined typography, contact widget and hero. See `DESIGN_SYSTEM.md` and `docs/QA_REPORT.md`.


**Brand: Get & Go (GETNGO)**, migrated from the discontinued "Sawasdee Thai Trip" on `feature/getngo-rebranding` (local commits, not pushed). Final domain pending. Indexing disabled. No real payments. Architecture, routes and slugs unchanged.


## Done
- Homepage (11 sections), header/drawer/bottom nav, contact widget, footer, currency selector (indicative demo rates).
- Routes: destinations (5), 13 destination/category landings, categories (7 published), 13 demo products, 6 guides, utility + legal draft pages.
- Search/filter/sort with URL state; favorites; demo checkout / inquiry / affiliate flows; `/api/inquiries` (validate only); `/api/health`.
- Repository abstraction + public/private product split; payment provider contract (no providers).
- Technical SEO (metadata, canonical, JSON-LD, sitemap, robots, 404, indexing switch).
- Admin prototype: 11 modules, product create/edit/status/SKU/pricing/cost/margin/booking mode/affiliate/images/SEO/preview, demo storage, role matrix, gate.
- QA: 12 journeys, 7-width matrix, admin + leak scan, SEO crawl (see `docs/QA_REPORT.md`).
- Docs: this set + `docs/IMAGE_MANIFEST.md`.

## Not done / blocked on the owner
1. **Authentic supplier photography** (UI/UX V2 removed all generated illustrations; image slots are empty neutral containers; the AI-generated hero is the only photo-style image). See `docs/IMAGE_MANIFEST.md`.
2. Real contact channels (WhatsApp, LINE, emails), social links, business identity/address/licence, legal text (policies are drafts needing counsel).
3. Real supplier data, prices, partner/affiliate URLs, cancellation terms. Until `isDemo=false`, product pages are noindex.
4. Keyword research / difficulty validation of `src/config/keywords.ts`; GA4/GTM/Search Console tracking (not implemented).
5. Database (Supabase/PostgreSQL repository), persistent inquiries/bookings, transactional email.
6. Real authentication/authorization before the admin can exist in production; admin modules other than Products are read-only.
7. Payments (Stripe Thailand/Omise/PromptPay hosted checkout, webhooks, idempotency, refunds, audit log): intentionally inactive.
8. Live exchange rates; multilingual content (scaffold only); Hua Hin / Krabi activity depth (single/zero products in some categories).
9. Confirm provenance/licence of the supplied Get & Go logo artwork and have a designer review it; confirm the domain, then set `NEXT_PUBLIC_SITE_URL` + mailbox env vars. If the old domain was ever public, plan a 301 migration + Search Console (not activated). `docker build` verification on a machine with Docker. Cross-browser + real-device + Lighthouse testing. Rate limiting/spam protection for `/api/inquiries`.

## Suggested next steps (priority)
1. Source/commission supplier photography → fill the empty image slots. 2. Confirm business identity + contact channels. 3. Pick DB + implement repository + auth. 4. Real supplier/product data (flip `isDemo`). 5. GA4/GTM + consent. 6. Launch checklist: set `ALLOW_INDEXING=true` (build+runtime), submit sitemap.


## Visual production & Canva media integration (branch `feature/getngo-media-integration`, from V2 `16e90f5`)
- 27 provisional AI-generated images (Canva generate-image, 1600x1067 WebP, 52-202 KB) placed in all photographic containers: homepage editorial/category/destination/featured, 5 destinations, 7 active categories, 13 product covers (+5 second gallery images), 6 travel guides. 0 authentic/licensed assets. See `docs/IMAGE_MANIFEST.md` (registry, source classification, replacement checklist, missing-photo briefs).
- Registry `src/data/media.ts` (typed `MediaAsset`: source, licence, approval, production eligibility, focal point). `Photo` reads focal point and renders the "Illustrative image" label; `ProductGallery` has arrows/keyboard/swipe/thumbnails, single-image layout, no duplicates.
- Illustrative images are excluded from OG and JSON-LD; footer discloses AI imagery; hero/logo/brand assets untouched; indexing disabled.
- Canva connector: cannot search Canva stock; own designs are unrelated documents (not used); generate-image result previews are 200 px, so full-resolution files were obtained by wrapping each image in a design and exporting JPG (needs `export-download.canva.com` allowed).
