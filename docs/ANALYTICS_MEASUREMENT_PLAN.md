# Analytics and Tracking Audit + Measurement Plan (V4)

## Audit result (measured by code search)
`grep -rn "gtag|dataLayer|googletagmanager|GTM|NEXT_PUBLIC_GA" src` returns **nothing**. The prototype has **no analytics, no tag manager, no pixels, no cookies and no consent banner**. That is correct for a staging prototype with `ALLOW_INDEXING=false` and must stay so until launch. No production tracking was activated in V4.

| ID | Finding | Severity | Status |
|---|---|---|---|
| AN-1 | No GA4/GTM container, no `dataLayer` | Launch blocker (not a staging defect) | Open, needs final domain + owner decision |
| AN-2 | No consent mechanism (EU audience, GDPR/ePrivacy; Tunisia has its own data-protection law) | Launch blocker | Open, choose a CMP; default-deny Consent Mode v2 |
| AN-3 | No duplicate-event risk exists today | n/a | Verified (nothing fires) |
| AN-4 | Demo bookings are stored only in `localStorage` (`getngo:*`); no server-side order id | Medium | Needs a real booking backend to emit trustworthy `purchase` |

## Recommended architecture
GTM container loaded once in `layout.tsx` only when `NEXT_PUBLIC_GTM_ID` is set and consent allows; a single typed helper `track(event, params)` pushing to `dataLayer`; App Router page views pushed from a client component on route change (do not rely on GA4 history-change auto-detection plus manual pushes together, that double counts).

## Event plan (GA4 recommended names where they exist)
| Event | Trigger | Parameters (no PII, never supplier cost) |
|---|---|---|
| `page_view` | route change | `page_type` (home/destination/category/product/guide/booking) |
| `view_item_list` | listing / category / destination product grids | `item_list_name`, `items[]` (`item_id`=slug, `item_name`, `item_category`, `index`) |
| `select_item` | click on a product card | same item fields |
| `view_item` | product page | item fields; **no `price`/`value` for demo products** |
| `search` | search panel submit | `destination`, `category` (enumerated slugs only), `has_dates` |
| `add_to_wishlist` | favorite toggled on | item fields |
| `begin_checkout` | booking page opened with valid params | item fields, `adults`, `children` |
| `generate_lead` | inquiry / contact form success | `form` (contact/inquiry), no message text, no email |
| `contact_click` | WhatsApp/LINE/email/form chosen in widget | `channel` |
| `purchase` | **only** when real payments exist and a server confirms the order | server-generated `transaction_id`; never fire for demo checkout |

Rules: no email/phone/name in any parameter; demo checkouts emit `demo_booking_complete` (separate, excluded from reporting) rather than `purchase`; currency from the selected display currency but conversions in THB base; keep events consent-gated.

## Validation checklist (post-launch, not performed now)
GTM Preview and GA4 DebugView for each event; confirm one `page_view` per navigation; check Search Console is linked only after the domain is confirmed; conversion = `generate_lead`, `contact_click` and (later) `purchase`. Ad platforms (Google Ads/Meta) need server-side or enhanced conversions only after consent design is agreed. **Not done in V4: any activation.**
