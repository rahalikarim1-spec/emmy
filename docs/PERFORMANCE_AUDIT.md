# Performance Audit (V4)

Tool: Lighthouse 12 (lab, `scripts/lh-run.mjs`), production build on localhost, 3 runs per route, **median** reported, simulated mobile throttling (Lighthouse default) and desktop preset. **Lab data on a shared sandbox VM: it is not field data (no CrUX), and run-to-run variance is several points.** Treat differences under about +/-4 performance points or +/-500 ms LCP as noise.

The "before" figures are V3 (mobile only): the V3 server was replaced by the V4 build before its desktop pass finished, so **no V3 desktop baseline exists**. The V3 mobile run overlapped other CPU work (screenshots), which inflates its TBT. Lighthouse ran on the build *before* the last four small fixes (card label, heading, sticky bar, badge colour; no network/bundle impact expected, not re-measured).

## Mobile, median of 3 (V3 -> V4)
| Route | Perf | LCP ms | CLS | TBT ms | Total KB | Requests |
|---|---|---|---|---|---|---|
| Home `/` | 84 -> 90 | 4351 -> 3466 | 0.005 -> 0.005 | 194 -> 64 | 689 -> 693 | 52 |
| Destination `/bangkok` | 93 -> 90 | 3084 -> 3456 | 0.001 | 62 -> 58 | 561 -> 565 | 52 |
| Category | 91 -> 92 | 3401 -> 3312 | 0.037 | 75 -> 66 | 550 -> 554 | 47 |
| Product | 94 -> 92 | 2865 -> 3159 | 0.007 | 60 -> 62 | 495 -> 498 | 42 |
| Search `/experiences?destination=phuket` | 91 -> 90 | 3369 -> 3376 | 0.003 | 65 -> 84 | 478 -> 482 | 41 |
| Guide | 90 -> 91 | 3461 -> 3420 | 0.002 | 72 -> 64 | 524 -> 527 | 41 |
| Booking | 97 -> 93 | 2408 -> 3072 | 0 | 58 -> 62 | 400 -> 404 | 38 |

## Desktop, median of 3 (V4 only)
Home 99 (LCP 915 ms, CLS 0.015), destination 99 (834), category 100 (732), product 100 (796), search 100 (738), guide 100 (736), booking 100 (684). TBT 0-6 ms everywhere.

## Interpretation
- Payload is essentially unchanged (+3-4 KB per page): the V4 decor images are lazy and appear only on empty states and `lg:` CTA, JS grew by about 1.5 KB. No regression attributable to V4 is demonstrable; the mobile LCP movements (-0.9 s home, +0.3 to +0.7 s others) are inside the noise band and I do not claim an improvement or a regression.
- **Real, persistent finding (PF-1):** mobile LCP is 2.9-3.5 s on every route under simulated 4G/slow-CPU, above the 2.5 s "good" threshold. The LCP element was not extracted per route in this run (hypothesis: hero photo on home, first card or gallery image elsewhere); there is no field data. Candidate fixes (hypotheses): preload and correctly size the hero image (`sizes`, `fetchPriority="high"`), reduce hero JPEG/WebP bytes, confirm no web font blocks text (`font-display: swap`; fonts are 70-109 KB self-hosted). Effort S-M. Open.
- PF-2: one render-blocking CSS file on mobile (about one stylesheet). Next.js standard; inlining critical CSS is not trivial. Low.
- PF-3: Lighthouse SEO 69 is entirely the intentional `noindex` of the staging build; expected to be 100-ish only with indexing on. Not a defect.
- Fonts 70-109 KB (Playfair Display + Poppins self-hosted), JS about 180-200 KB transferred, images 68-370 KB.

Not measured: field Core Web Vitals, real-device throttling, CDN/edge behaviour (Vercel), image optimisation on the production host.
