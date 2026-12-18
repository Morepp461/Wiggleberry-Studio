# Wiggleberry Studio — Implementation Progress & Remaining Work

Last updated: 2026-12-18 (Asia/Jakarta)
Branch: `docs/record-pr7-production`
Baseline production commit: `be384623e70d86019b57fb254d528c32d3ca7a78`
Production domain: https://wiggleberry-studio-mu.vercel.app/
Vercel project: `wiggleberry-studio`

> This file is the mandatory execution log and source of truth for implementation status. Update it in every implementation PR/commit before that progress is considered complete. Never mark a stage complete without a test result or external verification.

## Current truthful status

The deployed application is a visual storefront prototype. It is not yet a functioning multi-seller marketplace. Product cards are illustrative launch previews only; no real product files/catalog have been supplied.

## Progress log

### 2026-12-18 — Baseline audit and progress tracking
- [x] PR #7 merged to main: https://github.com/Morepp461/Wiggleberry-Studio/pull/7 (merge commit `ce78357c83115605d7708e433361af354a51cf9c`).
- [x] PR #7 preview deployment READY: https://wiggleberry-studio-o4kju9euq-morepp.vercel.app (deployment `dpl_DkuD4oTu7ZyALNdjB6uAubbZwzQU`).
- [x] Latest production deployment READY: https://wiggleberry-studio-mu.vercel.app (deployment `dpl_EHFgE5o6FrZA292Uer3BpGUnPikx`, alias error null).
- [x] PR #6 merged to main: https://github.com/Morepp461/Wiggleberry-Studio/pull/6 (merge commit `1eb824a9631e9f0f0c09556c0e09a64df2bc8568`).
- [x] PR #6 preview deployment READY: https://wiggleberry-studio-3ffdv4z6f-morepp.vercel.app (deployment `dpl_8mFi19KhB3QGeGvHhCPugKtucatc`).
- [x] Latest production deployment READY: https://wiggleberry-studio-mu.vercel.app (deployment `dpl_74RT1ZuipcidiYtmNVzYaVaukcGy`, alias error null).
- [x] PR #5 merged to main: https://github.com/Morepp461/Wiggleberry-Studio/pull/5 (merge commit `16c20b74277b2759fddfb1de38878148d87d4988`).
- [x] PR #5 preview deployment READY: https://wiggleberry-studio-pc7a9ta4w-morepp.vercel.app (deployment `dpl_J95DK9DEwHr3eAk6QtSxMtEL8Pzf`).
- [x] Latest production deployment READY: https://wiggleberry-studio-mu.vercel.app (deployment `dpl_Eq7bM8WY8J62kMV7bbGER43soNqS`, alias error null).
- [x] PR #4 merged to main: https://github.com/Morepp461/Wiggleberry-Studio/pull/4 (merge commit `4735ad76c266d885e6bb89c4ca934e7cbd44e9f5`).
- [x] Vercel preview deployment READY: https://wiggleberry-studio-fzkxhb3hv-morepp.vercel.app (deployment `dpl_Bqix2SrXnK1pMqnCPCva433qvLfz`).
- [x] Vercel production deployment READY: https://wiggleberry-studio-mu.vercel.app (deployment `dpl_CtCH2Njowa63N22iCnT5Vu8sUvCd`, alias error null).
- [x] Inspected the current `main` commit and confirmed it is `be384623e70d86019b57fb254d528c32d3ca7a78`.
- [x] Inspected the React/Vite app, package manifest, existing product rules, payment constraints, technical architecture, data/security model, roadmap, and open constraints.
- [x] Confirmed current production Vercel project is configured for Vite and its latest production deployment reports `READY`.
- [x] Confirmed current repo dependencies are only React 18, React DOM, Vite and the Vite React plugin; there is no Supabase SDK, test runner, router, backend, or storage integration.
- [x] Confirmed no Wiggleberry Supabase project exists in either connected Supabase account. Existing projects found belong to other projects and must not be reused.
- [x] Created this mandatory progress and remaining-work document on a feature branch.
- [x] This entry was documentation-only; no application implementation changes were made.

## Implementation stages

| Stage | Scope | Status | Completion evidence required |
|---|---|---|---|
| 0 | Repository audit, branch/PR workflow, progress documentation | Complete | PR #4 merged; preview and production Vercel deployments READY |
| 1 | Storefront UX, real public pages, responsive/accessibility/SEO | Partial | Page-level QA, metadata, sitemap, policies/content |
| 2 | Supabase project, migrations, Auth, roles, RLS | Blocked on project/organization selection | Project created, migrations applied, RLS tests |
| 3 | Seller onboarding and admin approval | Not implemented | End-to-end role and approval tests |
| 4 | Seller catalog CRUD, private R2 uploads, moderation | Not implemented | Upload validation, moderation and private-object tests |
| 5 | Buyer cart, order creation, commission snapshots | Not implemented | Decimal-safe boundary tests and ownership tests |
| 6 | Airwallex adapter and sandbox payment lifecycle | Not implemented / externally conditional | Provider eligibility and sandbox credentials/approval |
| 7 | Webhook verification, idempotency, refunds and reconciliation | Not implemented | Signature, replay, duplicate-event and reconciliation tests |
| 8 | Entitlements and one-successful-download enforcement | Not implemented | Atomic concurrency and private signed-URL tests |
| 9 | Seller ledger, payout workflow and reporting | Not implemented / externally conditional | Approved funds flow and reconciliation tests |
| 10 | Admin console, support, audit, privacy and operations | Not implemented | Permission matrix, audit and policy QA |
| 11 | Real catalog and launch content (3–5 approved products) | Blocked on owner-supplied product files/content | Approved files, previews, metadata and pricing |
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

1. **Supabase organization selection:** There is no Wiggleberry Supabase project. Connected account A has organization `MfcId`; connected account B has organization `asatriyo`. Choose which organization is authorized to own a new Wiggleberry project. Creating a project may incur charges; any non-zero quote must be shown and explicitly approved before creation.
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
