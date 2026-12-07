# Get & Go (GETNGO)

Phase 1 prototype of a Thailand tours & activities booking platform (brand: **Get & Go**; final domain pending confirmation; previous brand Sawasdee Thai Trip is discontinued). Next.js 16, TypeScript, Tailwind v4. **Demo data, no real payments, no live suppliers.** English only.

> Context for contributors and AI sessions: `CLAUDE.md`, `PROJECT_CONTEXT.md`, `PROJECT_STATUS.md`, `DESIGN_SYSTEM.md`, `SEO_ARCHITECTURE.md`, `docs/QA_REPORT.md`, `docs/IMAGE_MANIFEST.md`.

## Run locally
```bash
npm install
cp .env.example .env.local   # all optional
npm run dev                  # http://localhost:3000
```
Production: `npm run build && npm start`. Health check: `GET /api/health`.

## Configuration (`.env.example`)
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | canonical/sitemap base. Domain not confirmed: defaults to `http://localhost:3000`; set only when the domain is final |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_LINE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_BOOKING_EMAIL` | contact widget; empty = "Demo: not configured" |
| `ALLOW_INDEXING` | `false` = noindex + `Disallow: /`. **Set at build AND runtime.** |
| `ADMIN_PREVIEW`, `ADMIN_PREVIEW_ROLE`, `ADMIN_DEMO_IN_PRODUCTION` | demo admin gate (see below) |
| `DATA_SOURCE` | `mock` only in Phase 1 |

`NEXT_PUBLIC_*` values are inlined at build time: rebuild after changing them.

## Admin prototype
`ADMIN_PREVIEW=true npm run dev` → `/admin`. No authentication; roles are simulated; edits go to `.data/demo-admin.json` and do not change the public site. In production builds it stays closed unless `ADMIN_DEMO_IN_PRODUCTION=true`: **do not set that on a public host.**

## Docker / VPS (Singapore or Malaysia, behind Cloudflare)
```bash
cp .env.example .env     # fill values
docker compose up -d --build
```
The Dockerfile builds a standalone image (non-root, health check). Pass `NEXT_PUBLIC_*` and `ALLOW_INDEXING` as build args (compose does this from `.env`). Put Cloudflare in front, terminate TLS there or on a reverse proxy, and serve production photos from object storage (add the host to `images.remotePatterns` in `next.config.ts`). *The image build has not been verified in this repository's QA environment (no Docker daemon).*

## Testing
```bash
npm run typecheck
npm run build
# servers + commands: docs/QA_REPORT.md  (Playwright journeys, viewport matrix, admin, SEO audit)
```

## Replacing placeholders and demo data
Images: follow `docs/IMAGE_MANIFEST.md`. Products/destinations/guides: `src/data/*` (later a database via `src/lib/repositories`). Keyword/SEO mapping: `src/config/keywords.ts`.

## Launch checklist (summary)
Real photos + licences · confirmed business details and legal pages · contact channels · real products (`isDemo:false`) · analytics + consent · real admin auth · `ALLOW_INDEXING=true` (rebuild) · submit `/sitemap.xml`.
