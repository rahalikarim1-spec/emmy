# CRO and UX Audit (V4)

Journey: homepage > search/destination > category > product > availability > booking. Evidence: before/after screenshots (`docs/v4-screenshots/before|after`), `e2e/viewports.cjs`, `e2e/journeys.cjs` (12/12). **All CRO items are hypotheses to A/B test after launch; no uplift is claimed.** No fake urgency, scarcity, discounts or social proof were added. Booking model unchanged.

## Findings and what V4 did
| ID | Finding (measured unless noted) | Sev | Fix in V4 | Status |
|---|---|---|---|---|
| UX-1 | Mobile logo 150x32 dominated the header; header taller than needed | Med | logo 122x26 (-19% width), header 56 px mobile; geometry fixed, `header.cjs` ALL PASS | Fixed |
| UX-2 | Mobile hero: photo hidden behind text block, CTAs pushed down | High | photo anchored lower with a short gradient, tighter copy; both CTAs visible above the fold at 390x844 (before/after `mobile-home-fold.jpg`) | Fixed |
| UX-3 | Search selects were 32 px high targets (3 instances, pre-existing) | Med | `min-h-11` selects, hover/focus states, pending state on submit; viewports.cjs "touch targets <44px: []" | Fixed |
| UX-4 | Contact FAB overlapped the CTA on `/booking` and form on `/contact` (mobile) | High | FAB hidden below `md` on those two routes | Fixed |
| UX-5 | Bottom nav lacked state feedback and counts | Med | sliding active indicator, duotone icons, real-data badges (favorites, demo bookings); safe-area aware; hidden on PDP where the sticky booking bar owns the bottom | Fixed |
| UX-6 | Empty states (favorites, bookings, no results) were plain text | Low | Canva objects + clear next action; no false info | Fixed |
| UX-7 | No tactile feedback for hearts/buttons/cards | Low | 150-340 ms CSS-only motion, reduced-motion safe | Fixed |
| UX-8 | FAB still sits over the lower-right of the search panel on the 390 px home fold (see after screenshot; it overlays the select chevron) | Low | not changed (FAB must stay reachable); consider fading it until the user scrolls past the hero | Open |
| UX-9 | Sticky booking bar price wrapped to 3 lines and the button overflowed by 9 px at 296 px | Med | compact price below 340 px, no overflow measured | Fixed |
| CRO-H1 | Product page: surface cancellation/inclusion summary above the booking card | Hypothesis | needs supplier data | Open |
| CRO-H2 | Add "Ask our team" WhatsApp shortcut near price once a real number exists | Hypothesis | needs real contact | Open |
| CRO-H3 | Show a date-picker default on product pages to cut one step | Hypothesis | engineering S | Open |
| CRO-H4 | Booking step: persistent summary + total on mobile | Hypothesis | check on real device | Open |

Not measured: any behavioural data (no analytics, no users). Funnel numbers would need GA4 (see ANALYTICS_MEASUREMENT_PLAN.md).
