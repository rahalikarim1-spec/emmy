# Commercial Launch Readiness (V4)

Status: **prototype, not launch-ready.** This lists what blocks going public; none of it was changed in V4 by design (safety rules: no domain, DNS, indexing, ads or live payments).

## Launch blockers
| # | Blocker | Owner | Dependency |
|---|---|---|---|
| L1 | Final domain not confirmed; `NEXT_PUBLIC_SITE_URL` must be set at build and runtime | Business | domain purchase (not done) |
| L2 | `ALLOW_INDEXING` still false (robots `Disallow: /`, `noindex, nofollow` on all 59 crawled pages). Must be true at build AND runtime | Business/SEO | L1 + content sign-off |
| L3 | All imagery is provisional AI (27 photos + 5 decor). Needs authentic/licensed supplier photography per `docs/IMAGE_MANIFEST.md` | Business/suppliers | supplier assets, licences |
| L4 | Product data is demo (`isDemo`): descriptions, prices, durations, inclusions, meeting points, cancellation terms need supplier-confirmed data. No `Offer`/`AggregateRating` until then | Suppliers | supplier contracts |
| L5 | No real payment gateway, no booking backend/DB (`DATA_SOURCE=mock`); admin has no authentication | Engineering | provider choice, Supabase/PostgreSQL swap in `src/lib/repositories` |
| L6 | No real contact details (WhatsApp, LINE, email, address, business registration/licence numbers) | Business | legal entity |
| L7 | Legal pages (terms, privacy, refunds, affiliate disclosure) are templates, need legal review (EU + Tunisia) | Legal | entity |
| L8 | No analytics/consent (see ANALYTICS_MEASUREMENT_PLAN.md) | Marketing | L1 |
| L9 | No real reviews/ratings. Never fabricate; collect post-trip once bookings exist | Business | live bookings |

## Supplier information checklist (per product, replaces any fabrication)
Legal operator name and licence (TAT licence for tour operators), exact meeting/pick-up points, duration, schedule and seasonality, inclusions/exclusions, minimum/maximum group size, age/health restrictions, languages, cancellation and weather policy, child pricing rules, net price + commission terms, real photos with licence, availability method (API/manual), emergency contact.

## Business decisions needed
Domain; commission/markup model; currencies actually supported; payment provider; languages beyond English (French is an obvious EU market candidate, hypothesis only); whether Tunisia-origin traffic is a target (affects payments/currency).

## Safe to do after blockers clear
Flip `ALLOW_INDEXING`, submit sitemap, validate structured data in Rich Results Test, run field-data (CrUX) monitoring, then paid acquisition tests.
