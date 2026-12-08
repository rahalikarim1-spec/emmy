# Internal Linking Audit (V4)

Measured with the link-following crawler on the staging build (59 pages, anchors with root-relative hrefs, query/hash stripped; navigation, footer and mobile nav included).

## Metrics
| Metric | Value |
|---|---|
| Pages crawled | 59 |
| Avg outgoing internal links / page | 30.5 |
| Avg incoming links / page | 30.5 (sitewide nav/footer make this high for utility pages) |
| Orphans | 0 |
| Minimum inlinks | 2 (`/hua-hin/activities`), then 4 (`/pattaya/activities`, `bangkok-thai-massage-spa-package`), 5 (`/phuket/activities`, `hua-hin-water-park-tickets`) |
| Guides inlinks | 8 to 29 (`how-to-plan-your-first-thailand-trip` 29 highest; `family-friendly-activities-in-bangkok` 8 lowest) |

**Before/after:** V4 did not change link structure (V3 already had destination > category > product hubs, guide cards with destination/category chips, breadcrumbs). The only V4 change touching links is the destination card `aria-label` (accessibility). No before/after link-count delta exists and none is claimed.

## Observations
1. Sitewide nav + footer put 25 links on every page; product and dest-category pages depend on hubs for equity, which is healthy for a 59-URL site.
2. Destination-category pages with few inlinks (`/hua-hin/activities` 2, `/pattaya/activities` 4) are linked only from their destination hub and the category hub. Recommendation: add them to relevant guide articles and to product pages' breadcrumb-adjacent "More in X" block. Effort S. Not implemented because the content they should be linked from does not exist yet (Hua Hin has no guide); inventing filler links would be thin.
3. `family-friendly-activities-in-bangkok` (8 inlinks) should be linked from Bangkok hub and the dinner-cruise category once supplier-confirmed child policies exist. Hypothesis, not data.
4. Anchor text is descriptive (card names, "Explore X"). No generic "click here" found.
