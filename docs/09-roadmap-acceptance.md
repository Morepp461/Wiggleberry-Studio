# 09 — Roadmap and Acceptance Criteria

## Phase 0 — Foundation audit
Inspect current React/Vite prototype and dependencies. Preserve useful design. Establish branch/PR workflow, linting, type checks, tests, CI, staging/production separation, and design tokens.

Exit: reproducible install/build, CI passes, no committed secrets, deployment target identified.

## Phase 1 — Public storefront
Finalize mascot and responsive design. Implement home, shop, categories, product details, seller stores, freebies, About, FAQ, contact, policies, search, filters, SEO, sitemap, and accessible states.

Exit: mobile/desktop QA passes; public pages indexable; private routes excluded; demo data clearly labeled.

## Phase 2 — Identity and roles
Integrate Supabase Auth, buyer profile, role management, RLS, seller application, admin review, and audit logs.

Exit: role tests pass; users cannot elevate roles or access other users' records.

## Phase 3 — Catalog and moderation
Seller product CRUD, private R2 uploads, previews, moderation queue, publication, store pages, bundles, and freebies.

Exit: seller manages only own drafts; only approved products become public; private files are protected.

## Phase 4 — Orders and protected downloads
Cart, authenticated checkout preparation, server-side price/commission calculation, pending orders, provider adapter, sandbox integration only after eligibility review, verified webhooks, one-time entitlement.

Exit: no client-side payment spoofing; duplicate webhooks harmless; failed payments grant no paid access; download limit enforced atomically.

## Phase 5 — Seller finance and payouts
Seller ledger, refund/chargeback adjustments, settlement reconciliation, payout initiation/status only after written approval of funds flow and provider capability.

Exit: financial reconciliation passes; no unapproved custody/manual payout process; balances auditable.

## Phase 6 — Launch readiness
3–5 approved products, policies, support/takedown process, privacy/analytics review, backups, incident procedures, documented payment approval, production deployment and smoke tests.

Exit: all critical tests pass and external payment/legal gates are satisfied.

## Global acceptance tests

Buyer: browse logged out; checkout blocked while logged out; paid access only after verified payment; sees own orders/downloads; one successful download per entitlement unless audited replacement grant.

Seller: cannot publish without approval; cannot modify another seller; sees only permitted own finance data; cannot edit commission or ledger; payout controls disabled until approved.

Admin: review seller/product queues; approve/reject with reason; suspend with audit; version commission rules; financial actions permissioned and audited.

Security: RLS tests pass; private R2 objects inaccessible publicly; webhook signature/idempotency pass; no secrets in browser/repository; private routes not indexed; upload validation and rate limits tested.

Quality: responsive mobile/tablet/desktop; keyboard and reduced-motion checks; empty/loading/error/success states; no placeholder claims of live payments or payouts.
