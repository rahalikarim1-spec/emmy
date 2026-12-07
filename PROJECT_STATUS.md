# Project status (updated 2026-12-07)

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
1. **Production photography** (all images are SVG placeholders; no licences exist). See `docs/IMAGE_MANIFEST.md`.
2. Real contact channels (WhatsApp, LINE, emails), social links, business identity/address/licence, legal text (policies are drafts needing counsel).
3. Real supplier data, prices, partner/affiliate URLs, cancellation terms. Until `isDemo=false`, product pages are noindex.
4. Keyword research / difficulty validation of `src/config/keywords.ts`; GA4/GTM/Search Console tracking (not implemented).
5. Database (Supabase/PostgreSQL repository), persistent inquiries/bookings, transactional email.
6. Real authentication/authorization before the admin can exist in production; admin modules other than Products are read-only.
7. Payments (Stripe Thailand/Omise/PromptPay hosted checkout, webhooks, idempotency, refunds, audit log): intentionally inactive.
8. Live exchange rates; multilingual content (scaffold only); Hua Hin / Krabi activity depth (single/zero products in some categories).
9. Supply the final Get & Go logo artwork (current logo is a temporary generated wordmark) and have a designer review it; confirm the domain, then set `NEXT_PUBLIC_SITE_URL` + mailbox env vars. If the old domain was ever public, plan a 301 migration + Search Console (not activated). `docker build` verification on a machine with Docker. Cross-browser + real-device + Lighthouse testing. Rate limiting/spam protection for `/api/inquiries`.

## Suggested next steps (priority)
1. Source/commission photography → replace placeholders. 2. Confirm business identity + contact channels. 3. Pick DB + implement repository + auth. 4. Real supplier/product data (flip `isDemo`). 5. GA4/GTM + consent. 6. Launch checklist: set `ALLOW_INDEXING=true` (build+runtime), submit sitemap.
