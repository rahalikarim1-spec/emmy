# Accessibility Audit, WCAG 2.2 AA (V4)

Automated: axe-core 4 (tags wcag2a, wcag2aa, wcag21a/aa, wcag22aa), Playwright, 12 routes x 2 viewports (390 and 1440). Manual/structural: keyboard-reachability in e2e journeys, focus-visible styles in `Button`, reduced-motion CSS, touch-target audit (viewports.cjs, 44 px). **This is not a full WCAG conformance claim**: no screen-reader, zoom/reflow, voice-control or real-device testing was done.

## Results
| ID | Finding | WCAG | Where | Status |
|---|---|---|---|---|
| A-1 | Accessible name of destination card ("Explore things to do in Bangkok") did not contain the visible text ("Explore Bangkok") | 2.5.3 Label in Name | home destination cards (5 per viewport) | Fixed: removed the overriding `aria-label` so the accessible name is the visible text; `e2e/journeys.cjs` locator updated to "Explore Bangkok/Phuket" (still verifies the same navigation, not weakened) |
| A-2 | "Demo data" badge low contrast | 1.4.3 | product page (1 node) | Fixed: `text-ink` |
| A-3 | All other 22 route/viewport scans: 0 violations | - | - | Pass (automated only) |
| A-11 | Lighthouse `heading-order` on category and experiences listing (H1 followed directly by card H3) | 1.3.1 (best practice) | `/categories/*`, `/experiences` | Fixed: visually hidden H2 ("Available experiences" / "Matching experiences") before the grid |
| A-12 | Sticky booking bar overflowed 9 px at 296 px width (button clipped) | 1.4.10 Reflow | product pages | Fixed: compact price below 340 px; no overflow measured at 296 |
| A-4 | Touch targets below 44 px | 2.5.8 | 3 search selects (pre-existing) | Fixed (0 remaining in viewports.cjs) |
| A-5 | Motion | 2.3.3 / 2.2.2 | CSS animations 150-340 ms, none looping; `prefers-reduced-motion` disables transforms/animation | Pass (code + reviewed) |
| A-6 | Decorative images | 1.1.1 | Canva objects `alt="" aria-hidden`; SVG `aria-hidden` | Pass |
| A-7 | Favorite toggle announces state | 4.1.3 | polite `aria-live` status text | Pass (code) |
| A-8 | Bottom nav `aria-current="page"`, badge counts available to screen readers as text | 4.1.2 | BottomNav | Pass (code) |
| A-9 | "Needs review" axe items (1 per page, e.g. gradient-over-photo contrast) | 1.4.3 | hero text over photo | Open: verify manually with a contrast tool on the real photo before launch |
| A-10 | New nav accent colours (teal/rose/amber/sky) on text labels | 1.4.3 | BottomNav | Active labels use the 700/800 shades (teal-700, rose-700, amber-800, sky-700) and inactive labels `text-muted`; axe 0 violations, but contrast of each active tone was not separately measured with a ratio tool |

Final-build re-run: axe 24 route/viewport scans = 0 violations; viewports.cjs touch targets <44 px: none. Details in `V4_QA_REPORT.md`.
