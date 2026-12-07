# SEO architecture

## Routes (all implemented)
```
/                         homepage (11 sections)
/destinations             hub          /categories   hub          /travel-guide  hub
/[destination]            bangkok pattaya phuket krabi hua-hin
/[destination]/[segment]  landing pages from src/data/categories.ts `landingPlan`; 404 if no active products
  bangkok: dinner-cruises attractions tours food-and-dining spa-and-wellness
  pattaya: attractions island-tours activities | phuket: island-tours activities private-tours
  krabi: island-tours (activities has no product → not published) | hua-hin: activities
/categories/[slug]        only categories with active products (7 of 10 today)
/experiences              searchable catalogue (query params, noindex when filtered)
/experiences/[slug]       ONE canonical URL per product
/travel-guide/[slug]      6 articles
/about /contact /faq /favorites /my-bookings /booking  /privacy-policy /terms-and-conditions /refund-policy /affiliate-disclosure
/api/health /api/inquiries  /sitemap.xml /robots.txt  /admin/* (gated)
```
`tours` and `activities` segments both map to category `tours-activities`.

## Keyword mapping
`src/config/keywords.ts`: per page: primary keyword, supporting cluster, intent, title, description, H1, canonical. Product/article SEO lives on the records. Preliminary: validate with competitor + keyword-difficulty research. Don't add pages per minor keyword variant.

## Metadata rules (`src/lib/seo.ts`)
Unique title + description per page; brand suffix " | Get & Go" appended only if the title stays ≤60 chars (homepage: "Things to Do in Thailand | Tours & Activities | Get & Go"); canonical = absolute path without query; OG/Twitter set; noindex unless `ALLOW_INDEXING` and not forced (utility/filtered/demo).

## Structured data
Organization + WebSite (all pages), BreadcrumbList, ItemList (listings), TouristDestination, Product (no Offer while `isDemo`), Article, FAQPage. Never AggregateRating/Review.

## Internal linking (validated by `scripts/seo-audit.mjs`)
Home → destinations, categories, featured products, articles. Destinations → local landing pages, products, guides, nearby destinations. Landings → sibling landings (only those with products), parent, category hub, guides. Categories → matching landings, related categories, guides. Products → parent destination/category (breadcrumb), ≥2 related products (similar → complementary → nearby destinations → featured), guides. Articles → destinations, landings, categories, products. Descriptive anchors; standard `<a>` via `next/link`.

## Indexing
Staging default: all noindex + `Disallow: /`. Launch: set `ALLOW_INDEXING=true` at build+runtime. Demo products stay noindex and out of the sitemap until real (non-demo) data replaces them; this means **no product page will be indexable until `isDemo` is false**.


## Brand migration note
Brand changed from Sawasdee Thai Trip to Get & Go: only title suffixes, Organization/WebSite JSON-LD name, `og:site_name`, icons and manifest changed. URLs, slugs, keyword mapping and canonical product routes are unchanged. The site is noindex and the final domain is unconfirmed, so no redirects exist. If the old domain was ever indexed: plan 301 redirects page-to-page, add the new property in Search Console, update canonicals and sitemap, then use Change of Address. Do not activate before confirmation.

## Image handling in metadata (UI/UX V2)
Generated scene images are gone. Pages with no authentic photograph use the Get & Go brand image (`/images/brand/getngo-social.png`, 1200×630) as the default Open Graph/Twitter fallback; it is a brand card, not a product photo. Product `Product` JSON-LD and Article JSON-LD omit `image` when none exists; the Organization logo stays `/images/brand/getngo-icon.png`. Limitation: without real photos, pages are ineligible for image-based rich results; no placeholder image data is injected. Demo product pages remain noindex and outside the sitemap. URLs, slugs, canonicals, titles and keyword mapping are unchanged.
