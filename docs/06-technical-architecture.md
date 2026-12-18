# 06 — Technical Architecture

## Architecture goals
Mobile-first marketplace, simple operations, separation of UI/domain/provider/persistence, server-side protection of digital assets and financial operations, and provider replacement without rewriting commerce rules.

## Stack baseline
| Layer | Choice |
|---|---|
| Frontend | React with TypeScript |
| Build tooling | Vite |
| Hosting | Vercel |
| Database | Supabase Postgres |
| Authentication | Supabase Auth |
| Server functions | Supabase Edge Functions and/or trusted server routes |
| Digital storage | Cloudflare R2 |
| Payment | Airwallex preferred, conditional |
| Email | Transactional email provider behind adapter |
| Analytics | Privacy-conscious analytics |
| Monitoring | Error tracking and structured logs |

The current prototype is React/Vite JSX and plain CSS. Plan TypeScript migration rather than mixing it into unrelated visual changes.

## Rust
Rust is not required for V1. Use TypeScript for application services and Supabase integration to reduce operational complexity. Consider Rust later only for an isolated workload with demonstrated performance/security need.

## Frontend organization
Suggested feature structure: app/routing, shared components, catalog, auth, cart, checkout, buyer, seller, admin, shared libraries, styles, and types. Lazy-load seller/admin workspaces where practical. Never ship service-role keys or payment secrets to the browser.

## Server-side boundaries
Trusted server functions own seller approval, product moderation/publication, price validation, order creation, commission and ledger calculation, payment session creation, webhook verification, download authorization, refunds, disputes, and payouts.

The browser may request an operation but cannot decide its financial result or authorization.

## Supabase
Postgres is the source of truth. Auth handles identity. RLS is mandatory on user-accessible tables. Privileged operations use server credentials only. Migrations are version-controlled. Keep staging and production separate and never use production data for test fixtures.

## Cloudflare R2
- Private bucket for paid product files.
- Public/CDN delivery only for approved covers and previews.
- Randomized object keys.
- Upload via short-lived signed URLs or trusted server mediation.
- Download via short-lived signed URLs after entitlement checks.
- Store object key, MIME type, size, checksum, version, and owner in Postgres.
- Validate file signatures and size; do not trust browser MIME claims.
- Inspect uploads before publication.
- Never expose R2 credentials client-side.

## Vercel
Connect the correct repository/project and production branch. Confirm Vite detection and build output. Use environment-specific variables. Never put secrets in browser-exposed variables. Preview uses non-production data and sandbox credentials. Production deploy requires CI and smoke tests. Private routes must not be indexed or exposed.

## API and events
Validate every request server-side. Use typed schemas. Apply idempotency keys to order/payment creation and webhook events. Retry transient failures safely. Keep critical financial transitions auditable.

## Performance
Optimize responsive images, lazy-load below-the-fold media, avoid unnecessary UI dependencies, cache public catalog safely, never publicly cache account/checkout responses, and monitor checkout, webhook, and download failures.
