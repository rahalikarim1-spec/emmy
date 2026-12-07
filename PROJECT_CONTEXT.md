# Project context

## Business
- **Brand:** **Get & Go** (digital identifier GETNGO). Tagline: *Discover. Book. Go.* Positioning: *Your Gateway to Unforgettable Experiences.* Meaning: get your experience, book it easily, go enjoy your adventure. Feels like a modern international travel-technology platform, not a traditional local agency.
- **Brand history:** the previous brand "Sawasdee Thai Trip" (sawasdeethaitrip.com, slogan "Say Hello to Your Next Adventure.") is **discontinued**; its assets are deprecated and must not be restored. Rebrand done on branch `feature/getngo-rebranding` (checkpoint tag `checkpoint-pre-getngo`).
- **Domain:** final domain **pending confirmation** (`getngo.com` is only a suggestion, not purchased). Public URL = `NEXT_PUBLIC_SITE_URL`. Proposed mailboxes info@, booking@, sales@, support@, partners@ are env-based and unset until the domain is confirmed.
- **UI/UX V2 (2026-12-07):** flat 8px-radius button system (violet = discovery, gold = booking), product cards with a single "View experience" action, all generated tourism illustrations removed (empty neutral image containers until real supplier photos). The hero is an AI-generated promotional visual, not an authenticated supplier photo.
- **B2B:** brand is prepared for future supplier partnerships (cruise, attraction, island tour, spa, restaurant, hotel, events, transport, local experiences). No supplier agreements, licences or authorisations exist or are claimed.
- **Proposition:** discover, compare and book activities and experiences across Thailand.
- **Audience:** international tourists visiting Thailand. Phase 1 language: English only (architecture ready for more; see `src/i18n`).
- **Benchmarks:** commercial usability of Klook / GetYourGuide / Viator, with an authentic Thai identity.
- **Owner persona:** digital marketing consultant (Google Ads, Meta Ads, SEO, CRO, GA4/GTM). Prefers direct, critical, strategic answers in English.
- **Hosting plan:** VPS in Singapore/Malaysia, behind Cloudflare, external object storage for images.

## Stack and architecture
Next.js 16 (App Router, RSC), React 19, TypeScript 5, Tailwind CSS v4, lucide-react, self-hosted fonts via `@fontsource`. `output: "standalone"`.

```
src/app            routes (see SEO_ARCHITECTURE.md)
src/components     UI (server by default; "use client" only for interactivity)
src/config         keywords.ts: centralised SEO keyword/intent/title mapping
src/data           typed seed data (destinations, categories, products, articles, suppliers, image manifest)
src/lib            site config, types, SEO helpers, formatters, client stores, payments contract
src/lib/repositories   CatalogRepository (public) + AdminRepository; mock implementation; THE swap point for a DB
src/lib/admin      demo store, guard, roles, server actions
src/i18n           dictionary scaffold (en only)
e2e/               Playwright suites; scripts/ generators + SEO audit
```

### Data model highlights (`src/lib/types.ts`)
`TourismProduct` (private) vs `PublicProduct` (strips `supplierCostTHB`, `supplierId`). Multi-category via `categoryIds`. `bookingMode`: `direct` (demo checkout), `on-request` (inquiry), `affiliate` (partner link, URL must be configured). Payment status is separate from supplier status. Related models exist for variants, availability, bookings, customers, payments, articles, inquiries (not all persisted yet).

### Booking flows (all demo, no money moves)
direct → `/booking` demo checkout → localStorage "My Bookings"; on-request → inquiry form → `/api/inquiries` (validates, does not store); affiliate → disclosure + partner link (disabled "not configured" until `affiliateUrl` set). Future payment contract: `src/lib/payments.ts` (Stripe Thailand, Omise, PromptPay via hosted checkout, verified webhooks, idempotency, server-side price validation, refunds, audit logs).

### Contact system
Env-driven (`NEXT_PUBLIC_WHATSAPP_NUMBER`, `_LINE_URL`, `_CONTACT_EMAIL`, `_BOOKING_EMAIL`, `_SITE_URL`). Unconfigured channels render a disabled "Demo: … not configured" row. Product pages feed context (product name) to the widget through `ContactProvider`.

### Indexing controls
`ALLOW_INDEXING` (build + runtime). Off: every page noindex and `robots.txt` disallows all. On: content pages indexable; utility pages, filtered search, demo products stay noindex; demo products are excluded from the sitemap.
