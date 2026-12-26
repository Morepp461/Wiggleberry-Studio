# Bumbleberry Studio

A responsive multi-seller marketplace foundation for original printable learning activities and digital resources.

## Stack

- React 18 and Vite 6
- Supabase Auth, PostgreSQL, Row Level Security, Edge Functions, and private Storage
- Vercel production hosting
- Node's built-in test runner

## Local development

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm test
npm run build
```

## Implemented marketplace foundation

- Responsive public storefront, category/search flows, product detail pages, creator directory, and freebies.
- Supabase email/password and Google OAuth flows, account sessions, and database-backed roles.
- Buyer-owned basket, server-side unpaid demo orders, and buyer order history.
- Seller application and admin review workflow.
- Seller product drafts, moderation submission, private PDF upload, and storefront profile management.
- Seller order summary and admin marketplace overview.
- Private, entitlement-gated download delivery. Demo orders remain unpaid and never grant paid download entitlements.
- Database migrations, RLS policies, and JWT-verified Edge Functions.

## Explicitly deferred

- **Payment gateway and real-money checkout/payouts:** not integrated.
- **Real catalogue inventory:** no real products or downloadable product files are being seeded. The storefront's illustrative concepts are previews, not purchasable listings.
- Cloudflare R2: excluded by the project decision; product files use the configured private Supabase Storage bucket.

## Production and readiness

Production URL: https://wiggleberry-studio-mu.vercel.app/

The implementation and production deployment status, database readiness, remaining QA gates, and verification evidence are tracked in [docs/implementation-progress.md](docs/implementation-progress.md). A successful Vercel deployment does not by itself mean authenticated marketplace flows have passed end-to-end QA.
