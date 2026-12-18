# Wiggleberry Studio — Implementation Progress & Remaining Work

Last updated: 2026-12-18 (Asia/Jakarta)
Latest documentation merge: `35da4eb95c268d8dc0c87f8c20cd397e302f5a6c`
Branch: `docs/log-storefront-expansion-2026-12-18`
Baseline production commit: `ce78357c83115605d7708e433361af354a51cf9c`
Production domain: https://wiggleberry-studio-mu.vercel.app/
Vercel project: `wiggleberry-studio`

> This file is the mandatory execution log and source of truth for implementation status. Update it in every implementation PR/commit before that progress is considered complete. Never mark a stage complete without a test result or external verification.

## Current truthful status

The application is an expanded storefront prototype. It is not yet a functioning multi-seller marketplace. Product cards and prices are illustrative UI data only; no real product files/catalog have been supplied. Build the complete public-facing site and demo flows first; connect Supabase and Airwallex at the end of the agreed implementation sequence.

## Progress log

### 2026-12-18 — Storefront expansion and follow-up audit
- [x] Expanded the public storefront from a four-card teaser into a six-item illustrative catalog with search, category filtering, wishlist controls, product previews, and clear non-purchasable sample status.
- [x] Added a client-side basket preview with quantity controls, removal, and calculated USD preview totals. Checkout is explicitly disabled and does not collect payment.
- [x] Added buyer/seller account information panels, seller information entry point, FAQ section, and responsive styling for new sections.
- [x] Kept all listings explicitly marked as preview concepts; no fabricated real seller, inventory, download file, or completed order is represented.
- [x] GitHub Vercel preview check for commit `758e5fa55c4f1f34c48b8e087f43eb2a795fb8ba` reported `success` (PR #9 preview build check).
- [x] PR #9 merged to `main` as `dc9fe425f21f1a40fccfa0675f0e3ff50c720c15`.
- [x] Production Vercel Git check for merge commit `dc9fe425f21f1a40fccfa0675f0e3ff50c720c15` subsequently reported `success` at `https://vercel.com/morepp/wiggleberry-studio/8Mh7DZPFHSsjzr9mG8DmKorxwRnM`.
- [x] Production deployment check for the storefront code merge is successful. The following PR #10 only changed documentation; GitHub reported no deployment status for its documentation-only merge commit.
- [ ] This is frontend-only progress. Authentication, persistence, backend, moderation, R2, real catalog, payments and payouts remain unimplemented.

### 2026-12-18 — Follow-up audit
- [x] Re-read this progress document and the technical architecture, data/security, and open-constraints specifications.
- [x] Inspected `package.json`: only React 18, React DOM, Vite 6, and the Vite React plugin are installed. No Supabase SDK, test runner, router, backend, or R2 integration is present.
- [x] Inspected `src/App.jsx`: storefront content is hard-coded sample data; wishlist is browser-memory state only; account navigation is an explanatory notice; product detail is a local preview modal; no real buyer/seller/admin workflows exist.
- [x] Inspected `index.html`: basic title, description, Open Graph metadata and Google Fonts are present; no sitemap/robots or full SEO/content implementation verified.
- [x] Read-only inventory of both connected Supabase accounts confirms there is no Wiggleberry project. Primary account currently contains only Caleris testing/production; Asatriyo account contains only Janji-Kita staging/production. No existing project was modified.
- [x] Confirmed Supabase can remain deferred until the final integration stage, as requested. No new Supabase project was created and no existing project was modified.
- [ ] No application code was changed in this audit; no build or test was run.

## Implementation stages

| Stage | Scope | Status | Completion evidence required |
|---|---|---|---|
| 0 | Repository audit, branch/PR workflow, progress documentation | Complete | PRs #4–#8 merged; historical preview and production deployments recorded READY |
| 1 | Storefront UX, real public pages, responsive/accessibility/SEO | Partial | Page-level QA, metadata, sitemap, policies/content |
| 2 | Supabase project, migrations, Auth, roles, RLS | Blocked on organization selection | Project created, migrations applied, RLS tests |
| 3 | Seller onboarding and admin approval | Not implemented | End-to-end role and approval tests |
| 4 | Seller catalog CRUD, private R2 uploads, moderation | Not implemented | Upload validation, moderation and private-object tests |
| 5 | Buyer cart, order creation, commission snapshots | Not implemented | Decimal-safe boundary tests and ownership tests |
| 6 | Airwallex adapter and sandbox payment lifecycle | Not implemented / externally conditional | Provider eligibility and sandbox credentials/approval |
| 7 | Webhook verification, idempotency, refunds and reconciliation | Not implemented | Signature, replay, duplicate-event and reconciliation tests |
| 8 | Entitlements and one-successful-download enforcement | Not implemented | Atomic concurrency and private signed-URL tests |
| 9 | Seller ledger, payout workflow and reporting | Not implemented / externally conditional | Approved funds flow and reconciliation tests |
| 10 | Admin console, support, audit, privacy and operations | Not implemented | Permission matrix, audit and policy QA |
| 11 | Real catalog and launch content (3–5 approved products) | Deferred until site/platform build is ready | Approved files, previews, metadata and pricing |
| 12 | Full QA, CI, security review and production deployment | Not complete | CI green, Vercel READY, public smoke tests and acceptance checklist |

## Decisions and safety gates

- Marketplace model: multi-seller.
- Checkout requires buyer login.
- Sellers require manual admin approval; each product requires moderation before publication.
- Commission is calculated per product line: 10% when the line price is <= USD 10.00; 15% when > USD 10.00. Exactly USD 10.00 uses 10%.
- USD is canonical catalog currency.
- Paid product files must remain private; one successful download per entitlement by default.
- Supabase is the database/auth platform; Cloudflare R2 is the private digital-file store; Vercel hosts the frontend.
- Airwallex remains preferred but is not approved/confirmed for this Indonesian marketplace use case. No live charges, split settlement, custody of seller funds, or payouts may be enabled before provider and legal eligibility are confirmed in writing.
- Do not bypass KYC/KYB, falsify age/identity/business status, or use another person's identity. Financial accounts and contracts require an eligible adult/legal representative.
- Never reuse unrelated Caleris or Janji-Kita Supabase projects.

## External decisions/dependencies currently required

1. **Supabase organization selection:** There is no Wiggleberry Supabase project. The connected Primary account currently contains only Caleris testing/production projects; the connected Asatriyo account currently contains only Janji-Kita staging/production projects. Choose which organization is authorized to own a new Wiggleberry project. Creating a project may incur charges; any non-zero quote must be shown and explicitly approved before creation.
2. **Airwallex eligibility:** The exact Indonesian marketplace model, seller onboarding, commission deduction, refunds, and payouts need written provider approval. No live funds flow until approved.
3. **Adult/legal account holder:** An eligible adult/legal representative must own/approve financial, provider, and contractual accounts.
4. **Product assets:** Actual 3–5 launch products, preview images, downloadable files, descriptions, prices, seller attribution, and rights confirmation have not been provided.
5. **Operational content:** Real support contact details, legal/privacy/refund/seller policies and business/operator details need approval before launch.

## Rules for every future progress update

- Update this file in the same branch/PR as the code or infrastructure change.
- Add date, branch, commit/PR, files changed, tests run, test results, deployment ID/URL/state, and any regressions.
- Mark each stage only as `Complete`, `Partial`, `Blocked`, or `Not implemented`.
- List every remaining item; do not hide external blockers behind a successful frontend build.
- Do not merge until CI/QA pass. After merge, verify Vercel production deployment state.
