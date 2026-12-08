# V4 QA Report

Branch `feature/getngo-v4-creative-seo` (from V3 `06a6ffd`). Production build, `ALLOW_INDEXING=false`, `DATA_SOURCE=mock`, servers 3100 (owner admin) / 3101 (sales admin) / 3102 (plain). All results below are from the **final build**, unless stated.

| Check | Result |
|---|---|
| `tsc --noEmit` | clean |
| Production build | success |
| `e2e/journeys.cjs` | **12/12** (J1/J2 locators changed from "Explore things to do in X" to "Explore X" because the destination-card accessible name changed; navigation assertions unchanged. An intermediate run was 10/12 for exactly that reason) |
| `e2e/admin.cjs` | 10/10, **A10: no supplier data in public HTML/RSC/API/client bundles** (20 live responses, 20 client files, 289 prerendered files) |
| `e2e/header.cjs` | ALL PASS (stable while scrolling, CLS within the script threshold, no overflow, no logo shift) |
| `e2e/v2-audit.cjs` | PASS: 2430 button-like elements x 9 widths x 18 pages; only brand/hero/media/decor imagery; no broken image requests (script allowlist extended for `/images/decor/` only) |
| `e2e/viewports.cjs` (296/360/390/430/768/1024/1280/1440/1920) | no overflow, no console errors, no fixed-element overlaps, bottom nav + booking bar never together, **touch targets <44 px: none** (3 pre-existing select targets fixed) |
| `scripts/seo-audit.mjs` | 0 FAIL |
| `npm run validate:images` | PASS (27 registry photos; decor deliberately outside the photo registry) |
| axe-core 4 (WCAG 2.0/2.1/2.2 A+AA tags) | 0 violations, 12 routes x 2 viewports |
| Lighthouse 12 (3-run median) | see `PERFORMANCE_AUDIT.md` (pre-final-fix build) |
| Crawl | 59 internal pages, 0 non-200, 1 H1 each, 0 images without alt |

## Not run / limits
No Docker build; no real-device or screen-reader testing; no ESLint (project has none); Lighthouse not re-run after the last four tiny fixes; V3 desktop Lighthouse baseline unavailable; no Search Console, CrUX, Rich Results Test or `ALLOW_INDEXING=true` crawl (out of scope by safety rules).

## Screenshots
`docs/v4-screenshots/before` (V3) and `after` (V4): 111 JPEGs each, desktop 1440, mobile 390, compact 360x640, tiny 296x600; fold + full-page; components: header, search, footer, contact widget open, bottom nav, favorites filled/empty, empty search, booking. Contact sheet: `docs/v4-screenshots/contact-sheet-before-after.jpg`. Inspected visually: mobile home fold, bottom nav, favorites empty state, tiny PDP (sticky bar), homepage closing CTA (island + longtail), contact sheet.
