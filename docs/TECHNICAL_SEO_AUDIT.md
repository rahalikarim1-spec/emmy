# Technical SEO Audit (V4)

Method: production build with `ALLOW_INDEXING=false` served on :3102; own crawler (`/tmp` script, link-following from `/`, 59 internal pages), `scripts/seo-audit.mjs` (0 FAIL), curl header checks. **Measured on the staging build only.** Launch-state behaviour (`ALLOW_INDEXING=true`) is code-reviewed, not crawled in V4 (enabling it was out of scope); it must be re-crawled before launch.

## Staging state vs launch state (kept separate)
| Aspect | Staging (measured) | Launch (from code, to re-verify) |
|---|---|---|
| robots.txt | `User-agent: * / Disallow: /` | allow `/`; disallow `/admin /booking /checkout /account /my-bookings /favorites /api/`; Sitemap line |
| meta robots | `noindex, nofollow` on all 59 pages | `index,follow` for real products; demo products stay `noindex` |
| Sitemap | 42 URLs, built with `http://localhost:3000` base (env default) | uses `NEXT_PUBLIC_SITE_URL`; excludes demo products, utility and filtered URLs |
| Canonical | present on 59/59 | same |

## Route inventory (59 crawled)
home 1, destinations 5 + hub, destination-category 13, categories 8 (+index), products 13, guides 6 (+index), listing 1, utility/legal 11. 404 route returns a real 404 (`/nope` -> 404, custom page). Non-200 among crawled pages: **0**. Unknown destination/category slugs 404 (`dynamicParams=false`).

## Findings
| ID | Finding | Evidence | Severity | Impact | Effort | Status |
|---|---|---|---|---|---|---|
| TS-1 | Every page has exactly one H1 | crawl: 59/59 | none | n/a | n/a | OK |
| TS-2 | Every page has title, meta description, canonical | crawl: 0 missing | none | n/a | n/a | OK |
| TS-3 | Search/filter URLs canonicalise to `/experiences` (no indexable facet combos) | `/experiences?destination=phuket` canonical = `/experiences` | none | prevents duplicate facets | n/a | OK |
| TS-4 | Images without alt | 0 `<img>` without alt in crawled HTML | none | n/a | n/a | OK |
| TS-5 | 4 titles exceed ~60 rendered chars (`/phuket`, `/krabi`, `/hua-hin`, `/categories/spa-and-wellness`): "Things to Do in X: Island Tours & Activities \| Get & Go" | crawl (lengths are before decoding `&amp;`) | Low | possible SERP truncation; subjective | S | Open, recommend trimming the suffix on long titles |
| TS-6 | Sitemap host is `localhost` unless `NEXT_PUBLIC_SITE_URL` set at build | sitemap.xml | Launch blocker (config) | wrong URLs submitted | S | Open (L1) |
| TS-7 | Demo products `noindex` + excluded from sitemap but still crawlable internal links | seo-audit PASS | Info | by design until real data | n/a | Accepted |
| TS-8 | Crawlable `<a href>` links everywhere; server-rendered HTML contains full content (SSG/SSR) | crawl found all 59 via anchors only | none | n/a | n/a | OK |
| TS-9 | Pagination: none (13 products). `/experiences` is one page | n/a | Info | revisit at >40 products | n/a | n/a |
| TS-10 | Soft 404s | none found; empty filter result is client state on a noindex-canonicalised URL | none | n/a | n/a | OK |
| TS-11 | Redirects: none configured; trailing-slash/case variants not tested | not measured | Low | duplicate-URL risk is small on Next defaults | S | Open: test on real host |
| TS-12 | `X-Robots-Tag` header not used (meta robots only) | curl headers | Info | fine for HTML | n/a | Accepted |
| TS-13 | Orphans | none: min inlinks = 2 (`/hua-hin/activities`) | none | n/a | n/a | OK |
| TS-14 | Click depth <= 3 for all products (home > destination > dest-category/product) | crawl structure | none | n/a | n/a | OK |
| TS-15 | Broken internal links | 0 non-200 | none | n/a | n/a | OK |
| TS-16 | OG image falls back to `/images/brand/getngo-social.png`; illustrative AI images never used in OG/JSON-LD | code (`buildMetadata`) | none | n/a | n/a | OK |

## Structured data (Schema.org validity vs Google eligibility)
Present: Organization, WebSite, BreadcrumbList, ItemList, TouristDestination, Product (no `Offer` while demo), Article, FAQPage. Absent on purpose: `AggregateRating`, `Review`, `Offer`, address/phone, image for illustrative photos. Valid Schema.org usage is not the same as rich-result eligibility: **Product rich results require Offer/review/aggregateRating, so no product rich result is expected until real supplier data exists; FAQPage rich results are restricted by Google to authoritative government/health sites, so FAQ markup is harmless but should not be expected to show.** Not validated in Google's Rich Results Test (needs a public URL).

## Not measured in V4
Search Console data, crawl budget/log analysis, backlink profile, real keyword volumes/difficulty, field Core Web Vitals, hreflang (single-language site, none needed).
