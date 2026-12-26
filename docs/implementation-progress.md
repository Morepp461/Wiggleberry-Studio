# Wiggleberry Studio — Implementation Progress & Remaining Work

Last updated: 2026-12-26 (Asia/Jakarta)
Current implementation branch: `main`
Production domain: https://wiggleberry-studio-mu.vercel.app/
Vercel project: `wiggleberry-studio`
Repository: https://github.com/Morepp461/Wiggleberry-Studio

> This file is the mandatory execution log and source of truth for implementation status. Update it in every implementation PR/commit before that progress is considered complete. Never mark a stage complete without a test result or external verification.

## Current truthful status

The V1 storefront now includes account-owned baskets, server-side unpaid demo orders, buyer order history, seller product draft/moderation workflows, private PDF upload and entitlement-gated download delivery, seller order activity, seller storefront profile editing, and an admin operations overview. It is still **not a production commerce marketplace**: the catalogue has no real products/files, no seller role/store has been provisioned, paid checkout is deferred, and authenticated end-to-end launch QA is outstanding. One existing Auth account has been assigned the `admin` role in Supabase; documented in merged PR #48 (documentation-only).

Supabase project:
- Project: `Wiggleberry-Studio-production`
- Project ref: `ggsfcjtkobbecenemscu`
- Status: `ACTIVE_HEALTHY`
- Region: `ap-northeast-1` (Tokyo)
- Application schema: 21 public tables with RLS enabled.
- Remote migration history: 15 application migrations applied through `20261218103844_lock_all_demo_order_basket_rows`.
- Eight Edge Functions are ACTIVE with JWT verification enabled.
- Private Storage bucket `product-files` is ACTIVE, non-public, PDF-only, with a 25 MiB limit.
- Latest recorded data audit before admin provisioning: one Auth account existed; stores=0, products=0, orders=0, product files=0, download entitlements=0. The existing account has since been assigned the `admin` role; see merged PR #48 and `docs/admin-provisioning.md`. No seller, store, product, order, file, or entitlement records were fabricated.

Authentication:
- Email/password sign-up, sign-in, sign-out, and password recovery UI are implemented.
- Google OAuth UI/PKCE flow is implemented; the user reports Google provider configuration is complete. A real sign-in round-trip still needs testing.
- Apple sign-in is explicitly cancelled for V1 and its frontend button/provider-specific path have been removed.
- Supabase leaked-password protection is currently disabled; enable it in Authentication → Settings → Password Security before public account launch.

Hosting:
- Vercel project: `wiggleberry-studio`, framework Vite, production alias `https://wiggleberry-studio-mu.vercel.app`.
- Production alias `https://wiggleberry-studio-mu.vercel.app` now points to READY deployment `dpl_FWmH7TQB1zEyDM1oJEqG3zmBhhp3` built from `main` commit `b2017ef8696b3d94cf7c9f43e4a2435c5f1b1620`. Live homepage HTML and the uploaded Bumbleberry logo asset were independently fetched successfully (HTTP 200) on 2026-12-26.

Agreed boundaries: Supabase is integrated and must not be reset or replaced. Cloudflare R2 and the payment gateway remain excluded. Demo orders are unpaid and do not create payment attempts, paid status, download entitlements, or seller payouts. Real-money commerce and seller payouts must wait for provider/legal eligibility and an eligible adult account holder. A real approved seller, original product files, authenticated E2E QA, and the remaining security/account checks are required before the catalogue and dashboards can be considered operationally launch-ready. Initial admin provisioning is complete and documented in PR #48.

## Progress log

### 2026-12-18 — Public pages and demo workflow expansion
- [x] Replaced modal-only product previews with dedicated product detail routes for the six illustrative product concepts.
- [x] Added standalone routes for home, explore, categories, wishlist, basket, product details, freebies, about, FAQ, contact, policy previews, learning resources, print guide, creator directory, seller application preview, seller workspace preview, buyer account preview, and a clearly labelled admin dashboard preview.
- [x] Added mobile bottom navigation with the six approved destinations: Home, Explore, Categories, Freebies, Wishlist, Account.
- [x] Added demonstration contact and seller application forms with explicit no-submit/no-storage notices; form completion does not create a real record.
- [x] Added seller workspace and admin operations dashboard previews using only labelled illustrative data.
- [x] Added Vercel SPA rewrite configuration to support direct path navigation and canonical URLs.
- [x] Added route-specific page titles, descriptions, Open Graph metadata, canonical URLs, and noindex rules for account/cart/seller/admin areas.
- [x] Added favicon, robots.txt, sitemap.xml, canonical metadata, Open Graph and Twitter metadata.
- [x] Preserved clear preview-only labels. No checkout, payment, product download, authentication, or payout is represented as active.
- [x] Vercel production build completed successfully for branch commit `16246823d1e172f9c1374eab15018c70f30560cf`; deployment `dpl_BT228D3asdNdhUCNgeT24p89DDsD` is `READY` at `https://wiggleberry-studio-3hzb7c2qb-morepp.vercel.app`.
- [ ] Browser-based route smoke tests and accessibility review remain pending; the public preview URL could not be independently opened by the available inspection browser.
- [ ] Page metadata is updated client-side after route load; server-rendered metadata/SSR is not implemented.

### 2026-12-18 — Supabase project discovery (read-only)
- [x] Located the newly created project under the connected Wiggleberry Supabase account.
- [x] Confirmed project ref `ggsfcjtkobbecenemscu`, project name `Wiggleberry-Studio-production`, status `ACTIVE_HEALTHY`, region `ap-northeast-1`.
- [x] Inspected public schema: no application tables.
- [x] Inspected migration history: empty.
- [x] Confirmed this is a clean project ready for a future planned migration stage.
- [x] No schema, Auth configuration, Storage bucket, data, key, or setting was changed during inspection.

### Previous verified storefront progress
- [x] Six illustrative product concepts with search, category filtering, wishlist controls, and preview pricing.
- [x] Client-side basket preview with quantity controls, removal, and calculated USD preview totals.
- [x] Buyer/seller account information panels and FAQ.
- [x] PR #9 merged to `main` as `dc9fe425f21f1a40fccfa0675f0e3ff50c720c15`.
- [x] Production Vercel Git check for that code merge reported `success` at `https://vercel.com/morepp/wiggleberry-studio/8Mh7DZPFHSsjzr9mG8DmKorxwRnM`.
- [x] PRs #10 and #11 updated implementation documentation.
- [ ] No claim is made that the earlier production deployment independently passed a browser-based route smoke test.


### 2026-12-18 — PR #12 public-page release
- [x] PR #12 merged to `main`: https://github.com/Morepp461/Wiggleberry-Studio/pull/12.
- [x] Merge commit: `7f832f00c5c499fa1459ecd5af6817c611405b6a`.
- [x] Vercel production deployment `dpl_C79paLpzQU9jZsUnm5vS8GBndL4S` reached `READY` for the merge commit.
- [x] Production deployment alias: `https://wiggleberry-studio-mu.vercel.app`.
- [x] Preview deployment for the pre-merge branch build also reached `READY`; Vercel build output confirms Vite production build completed.
- [ ] Browser-based route smoke tests remain unverified because the available external page inspector could not open the deployment URLs. This is not represented as a successful browser test.


### 2026-12-18 — Marketplace rule tests and continuous integration
- [x] Added integer-minor-unit commission helper implementing 10% for product lines <= USD 10.00 and 15% above USD 10.00.
- [x] Added automated boundary, rounding, invalid-input, and route-normalization tests using Node's built-in test runner.
- [x] Added GitHub Actions CI for pull requests and main pushes: install dependencies, run tests, and build the production bundle.
- [x] GitHub Actions run `50218203495` completed successfully; install, business-rule tests, and Vite production build all passed.
- [ ] Browser-based route smoke tests and accessibility review remain outstanding.


### 2026-12-18 — Commission tests and CI release
- [x] PR #13 merged to `main`: https://github.com/Morepp461/Wiggleberry-Studio/pull/13.
- [x] Merge commit: `40bc1cad0055818f101463f4d558bd73aea72bc6`.
- [x] Five Node tests passed: commission threshold boundary, >USD 10 tier, integer rounding, invalid values, and route normalization.
- [x] GitHub Actions CI run `50218271220` completed successfully, including tests and Vite production build.
- [x] Vercel production deployment `dpl_4GTtZRwTdPvgDvVTu4SqnTRvcPeB` reached `READY` for the merge commit; production alias remains `https://wiggleberry-studio-mu.vercel.app`.


### 2026-12-18 — Supabase core schema prepared
- [x] Confirmed the dedicated Supabase project is healthy and empty before schema work.
- [x] Added Supabase CLI project config and a safe empty `seed.sql`; local config disables automatic exposure of new public tables and requires stronger email-auth defaults.
- [x] Generated timestamped migration `supabase/migrations/20261218033753_initial_marketplace_schema.sql` through GitHub Actions using Supabase CLI v2 (pinned because CLI v3 changes remote command defaults and confirmation behavior).
- [x] Added RLS to all 20 application tables and explicit Data API grants; role assignment, moderation, payment/order writes, private product-file metadata, entitlements, provider events, and audit logs are restricted to trusted server operations.
- [x] Added the approved category taxonomy only; no user, seller, product, order, payment, or payout dummy records are seeded.
- [x] Added integer-cent order constraints and commission snapshot constraints to enforce the agreed 10% / 15% line-level rate boundary.
- [ ] Migration has not yet been applied to the hosted project. Awaiting PR review/build and a final SQL safety pass before applying to the clean project.
- [ ] Supabase Auth settings, user-facing auth UI, Edge Functions, private R2 storage, and RLS runtime tests remain outstanding.


### 2026-12-18 — Supabase initial schema applied and verified
- [x] PR #14 merged to `main`: https://github.com/Morepp461/Wiggleberry-Studio/pull/14; merge commit `e261989d75533c9593ce2bae2da4bf958f64ab07`.
- [x] Vercel production deployment `dpl_3yKPMAsDDoB3M1aZhS9NEKJLZwCg` reached `READY` for that merge commit.
- [x] Applied `initial_marketplace_schema` to the dedicated project `ggsfcjtkobbecenemscu`; Supabase migration history records version `20261218034009`.
- [x] Verified 20 public application tables, RLS enabled on every table, and 25 policies.
- [x] Verified public users can read published product listings but cannot read orders; authenticated users cannot insert/update orders, assign roles, or read private product files.
- [x] Verified authenticated users can submit their own seller application; service role can access private file metadata.
- [x] Verified three approved category taxonomy rows; no user/product/order/payment/payout sample data exists.
- [x] Renamed the local migration file to match the remote applied migration version so repository and Supabase history remain aligned.
- [ ] Supabase Auth client/UI, Auth redirect configuration, seller approval Edge Functions, R2 private file integration, and runtime RLS tests remain outstanding.


### 2026-12-18 — Supabase client and account workflows
- [x] Added pinned `@supabase/supabase-js@2.120.1` and generated `package-lock.json` through GitHub Actions; CI now uses `npm ci`.
- [x] Added a browser client that reads only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`; no service-role key is included in frontend code.
- [x] Added Vercel environment variables for production, preview, and development. Both values are encrypted in Vercel; the publishable key is intentionally browser-visible by Supabase design.
- [x] Added email/password sign-in, adult-managed account acknowledgement on signup, email confirmation redirect, password reset/recovery, and sign-out UI.
- [x] Connected seller application submission to `public.seller_applications`; RLS allows a user to submit/read only their own application. Seller/admin workspaces now check assigned roles and active store state before showing protected content.
- [x] Vercel preview build `dpl_32Dg5u4oifJJuggpdAqLWhwBeS3W` reached `READY` for code commit `0e4c23229693ea5545d7cf0250f063f6f20dba76`.
- [ ] Real sign-up/sign-in/password recovery has not been exercised with a test mailbox. Supabase Auth Site URL and redirect allow-list still need confirmation in the Supabase dashboard before email confirmation links are considered production-ready.
- [ ] Profile/order history, live product catalogue, seller product CRUD, admin Edge Functions, and R2 uploads remain outstanding.


### 2026-12-18 — Supabase security hardening applied
- [x] PR #17 merged to `main`; merge commit `cccb430361d5a9594e19ca8c7a6916b360b9bd2b`.
- [x] PR #17 GitHub Actions CI passed: npm ci, all business-rule tests, and Vite build.
- [x] Vercel preview deployment for PR #17 reached `READY`.
- [x] Applied `security_hardening` to Supabase; migration history now records `20261218034847`.
- [x] Revoked direct EXECUTE access to the Supabase-managed `rls_auto_enable()` event-trigger helper from PUBLIC, anon, and authenticated. The event trigger itself remains installed for database DDL.
- [x] Added indexes for the 12 foreign keys identified by the initial advisor run.
- [x] Re-ran Supabase advisors: the two SECURITY DEFINER exposure warnings and the unindexed-foreign-key warning are no longer reported. Remaining INFO findings are intentional service-role-only tables without client policies and unused indexes on a currently empty/new database.
- [x] Renamed the tracked security migration to the exact version recorded by Supabase so repository migration history stays aligned.


### 2026-12-18 — Seller application moderation workflow
- [x] Added a service-role-only SQL RPC that checks the admin role again, locks the application row, records a review decision, creates the seller store and seller role only on approval, and writes an audit event.
- [x] Added admin-only read policies for seller applications, stores, products, product assets, and moderation events.
- [x] Added an authenticated Edge Function `review-seller-application`; it verifies the caller JWT, checks the caller's admin role, validates the decision, and calls the restricted SQL RPC. Function is ACTIVE, version 1, with JWT verification enabled.
- [x] Added an admin seller-review screen with approve/reject/request-information actions.
- [x] Added a resubmission flow when an admin requests more information; column-level UPDATE grants and RLS restrict the transition to the applicant's own row from `needs_information` to `submitted`.
- [x] Applied `seller_application_review` and `seller_application_resubmission` migrations to the dedicated Supabase project; remote versions are `20261218035118` and `20261218035237`.
- [x] Verified Edge Function is listed as ACTIVE and `verify_jwt=true`.
- [ ] End-to-end admin review cannot be exercised until an authorized adult operator provisions the initial admin role to a verified adult-managed account. No account or admin role was fabricated or self-assigned.
- [ ] Supabase Auth Site URL/redirect allow-list must be confirmed in project Auth settings; real email confirmation/reset flows need a controlled test mailbox.


### 2026-12-18 — Admin review policies consolidated
- [x] Consolidated overlapping SELECT policies for seller applications, stores, products, product assets, and moderation events into one policy per table/action.
- [x] Applied migration `consolidate_read_policies`; Supabase history records version `20261218035416`.
- [x] Re-ran Supabase advisor checks: multiple-permissive-policy warnings are cleared. Remaining INFO findings are service-role-only tables with no client policy and unused indexes on the new/empty marketplace.
- [x] Verified the seller-review RPC can be executed by `service_role` only; anon and authenticated cannot call it. Ordinary users cannot assign roles or update review notes, but can update their own application details only when resubmission is requested.
- [x] Renamed the tracked migration file to match the exact remote Supabase version.


### 2026-12-18 — Seller product submission and admin moderation
- [x] Added seller product listing creation using Supabase categories, USD integer-cent pricing, age range, page count, and product type. Sellers can save drafts or submit metadata for moderation; active seller role/store is enforced by RLS.
- [x] Added admin product moderation queue with approve, request-changes, and reject actions.
- [x] Added JWT-verified `moderate-product` Edge Function and service-role-only SQL RPC. Both seller-review and product-moderation RPCs now run as `SECURITY INVOKER`, are executable only by `service_role`, and re-check the admin role in SQL.
- [x] Product publication is explicitly blocked until a private downloadable product file exists and the seller store is active.
- [x] Applied `product_moderation` migration; Supabase history records version `20261218040301`.
- [x] Deployed Edge Function `moderate-product` as ACTIVE with JWT verification enabled.
- [x] Verified SQL function privileges: anon/authenticated cannot execute either admin RPC; service_role can. Both functions are SECURITY INVOKER.
- [ ] Cloudflare account does not yet have R2 enabled; bucket listing returns the provider's instruction to enable R2 from its dashboard. Enabling storage can involve account/billing setup, so this requires the authorized adult account holder. No bucket or billable resource was created.
- [ ] Product file upload, preview image upload, and actual publishing remain blocked until private R2 storage is configured.
- [ ] Admin moderation end-to-end remains blocked until an authorized adult operator provisions the initial admin role. No account or role was fabricated.


### 2026-12-18 — Live catalogue, wishlist, seller product editing, and write-privilege hardening
- [x] Storefront now loads published products and active categories from Supabase; the six static concepts remain a preview fallback only when the live catalogue is empty.
- [x] Signed-in users persist wishlist items to Supabase; guest wishlist remains browser-local. Preview-only fallback products are not written to the UUID-backed database.
- [x] Approved sellers can create product drafts, submit listings for moderation, and edit drafts or products returned for changes.
- [x] Admin product moderation screen supports approve, request changes, and reject. Publishing is intentionally unavailable until a private product file has been uploaded.
- [x] Applied `client_column_privileges` migration; Supabase history records version `20261218040539`.
- [x] Verified authenticated clients cannot update review notes, profile timestamps, publication timestamps, or support ticket status; approved seller fields remain writable under RLS.
- [x] Updated both Edge Functions to allow only the production origin, localhost development, and the Wiggleberry Vercel preview hostname pattern. Both functions redeployed as ACTIVE version 2 with JWT verification enabled.
- [ ] The Vercel preview for PR #19 remains blocked by the Vercel account's build rate limit. This is an external platform limit, not a code/build error; no bypass or alternate account was used.


### 2026-12-18 — Buyer account and support workflows
- [x] Added buyer account order-history view using buyer-scoped RLS for orders and order items, with entitlement status summary.
- [x] Connected the signed-in contact page to private support-ticket creation; guest contact remains a clearly labelled sign-in/demo state and does not pretend to send email.
- [x] Fixed one-to-one download entitlement relation handling in the buyer order summary.
- [ ] Order creation and checkout remain disabled until payment integration is the final stage; download delivery remains disabled until private R2 storage is ready.


### 2026-12-18 — Admin support inbox and URL integrity
- [x] Added admin-only support-ticket read access and an admin inbox UI. Customer support requests remain private to the requester and assigned admin accounts.
- [x] Added a global unique index for product slugs so public `/products/:slug` routes cannot collide between sellers.
- [x] Applied `admin_support_and_global_product_slugs`; Supabase history records version `20261218040857`.
- [x] Removed the one-time migration-generation workflow after the timestamped migration was created.


### 2026-12-18 — Creator directory and latest quality gate
- [x] Added live creator directory and individual creator storefront routes using approved active stores and published products.
- [x] Added creator attribution and route-specific SEO metadata to product/store pages.
- [x] GitHub Actions CI Quality Gate run `50222817816` passed: npm ci, all 5 business-rule tests, and Vite production build.
- [ ] Vercel rejects deployment creation for the current branch commit with HTTP 402 `api-deployments-free-per-day`, retry-after 86400 seconds; no preview deployment exists for the latest SHA. No bypass was attempted.


### 2026-12-18 — Support ticket workflow and deployment quota state
- [x] Added admin support-ticket status management through a JWT-verified `manage-support-ticket` Edge Function and a service-role-only, SECURITY INVOKER SQL RPC.
- [x] Applied `support_ticket_management`; Supabase remote migration history records version `20261218041336`.
- [x] Corrected the tracked migration filename to exactly match Supabase history version `20261218041336`.
- [x] Supabase now lists three ACTIVE Edge Functions, each with JWT verification enabled.
- [x] Latest CI Quality Gate on PR head `1a1f79e` passed: install, five tests, and Vite production build.
- [x] Latest READY Vercel preview remains on earlier commit `883624a`; current PR head has no deployment.
- [ ] Direct deployment attempt for the current PR head was rejected by Vercel with HTTP 402 `api-deployments-free-per-day` and `retryAfter=86400` (one day). No account plan or billing setting was changed and no rate-limit workaround was attempted.


### 2026-12-18 — Supabase policy advisor cleanup
- [x] Consolidated the duplicate admin/seller SELECT policies for product moderation events and support tickets.
- [x] Applied `consolidate_admin_read_policies`; Supabase history records version `20261218041705`.
- [x] Re-ran performance advisors: multiple-permissive-policy WARN findings are cleared. The remaining 22 unused-index INFO findings are expected on a newly created database with no real marketplace activity; indexes are retained for the planned query patterns.
- [x] The three RLS-enabled tables without client policies (`audit_logs`, `product_files`, `provider_events`) remain intentionally service-role-only.


### 2026-12-18 — Final CI confirmation for current PR head
- [x] GitHub Actions CI Quality Gate run `50223538003` passed on PR head `8d84e8a`: dependency install, all five business-rule tests, and Vite production build.
- [ ] Vercel deployment remains blocked by the account's daily free deployment quota (HTTP 402, retry-after 86400 seconds). The latest code is not yet deployed to preview or production.


### 2026-12-18 — Social sign-in and blank-screen diagnostics
- [x] Added Supabase OAuth UI for Google and Apple using PKCE redirect flow back to `/account`.
- [x] Added a root React error boundary with a visible recovery screen so render-time failures no longer degrade to an unexplained blank page.
- [x] Added responsive styling for social login controls and the recovery screen.
- [x] GitHub Actions CI Quality Gate run `50225821260` passed on commit `00a22f5`: dependency install, five business-rule tests, and Vite production build.
- [x] Production URL responds HTTP 200; HTML, JS bundle, CSS bundle, and favicon all respond HTTP 200. Vercel runtime-error query over the last hour found no runtime errors.
- [ ] The production deployment is still commit `68d6dc0`; the latest branch code has not reached production. Browser-side console execution could not be inspected from the HTTP fetch, so the user's reported blank screen is not yet conclusively root-caused.
- [ ] Google and Apple providers still require provider credentials and redirect allow-list configuration in Supabase. UI buttons alone do not activate OAuth until those settings are completed.


### 2026-12-18 — PR #19 merged; production rollout pending
- [x] PR #19 merged to `main`; merge commit `55814603a32c4f9b7a54b0b14099382b0943db3a`.
- [x] Includes Google and Apple OAuth buttons using Supabase PKCE, plus a root React error boundary with a visible recovery screen.
- [x] CI Quality Gate run `50225821260` passed on code commit `00a22f5`; docs-only head CI run `50225947407` also passed.
- [x] Production HTTP checks confirmed HTML, JavaScript, CSS, and favicon return 200; last-hour Vercel runtime error query returned no runtime errors.
- [ ] Production still points to `68d6dc0`; Vercel has not created a deployment for merge commit `5581460` yet. Latest preview is still earlier commit `aaa8baf`.
- [ ] Vercel Git status on later branch commits reports `build-rate-limit`. The project's Production Only setting does not exempt production builds from plan-level build/deployment quotas.
- [ ] Browser-side runtime/console execution has not been inspected, so the reported blank screen is not yet conclusively diagnosed. The new error boundary should make future React render failures visible instead of silently blanking.
- [ ] Google provider configuration is reported complete by the user; perform an interactive OAuth round-trip test. Apple sign-in is cancelled for V1.

### 2026-12-18 — Apple sign-in cancelled for V1

- [x] Removed the Apple sign-in button from `src/components/AuthPanel.jsx`; Google and email/password authentication remain available.
- [x] Removed the Apple-specific OAuth options branch and unused Apple button styles.
- [x] Decision: Apple sign-in is deferred indefinitely for V1; no Apple Developer Team ID, Services ID, private key, or Apple Client Secret is required.
- [ ] Verify Google OAuth with a real authorized test account after production deployment; the user reports provider setup is complete, but this session has not performed the interactive browser round-trip.
- [x] Corrected a JSX brace error found by the first Vercel build after the Apple removal.
- [x] Vercel preview for corrected commit `c11f86bde396c8f544e1c9889d69c5615f187392` reached `READY`: `https://wiggleberry-studio-gcm0ufktq-morepp.vercel.app` (deployment `dpl_EsaDSHuSpxTcRfPR2u9VBehsvruU`).
- [ ] CI Quality Gate for the corrected PR head and production deployment after merge remain pending.

### 2026-12-18 — PR #20 merged and production release verified

- [x] PR #20 merged to `main`: https://github.com/Morepp461/Wiggleberry-Studio/pull/20.
- [x] Merge commit: `0b9579647b0ddf088a4b43b6109d8e3fd29e9982`.
- [x] Apple sign-in button, provider-specific OAuth branch, and unused styles removed. Google and email/password remain.
- [x] GitHub Actions CI Quality Gate run `50248492894` passed on the PR head: `npm ci`, `npm test`, and `npm run build`.
- [x] GitHub Actions CI Quality Gate run `50248614363` passed on the merged `main` commit.
- [x] Vercel production deployment `dpl_EgbdXLiTi5cSggHNja4p3zoDrQgy` reached `READY` for the merge commit; alias `https://wiggleberry-studio-mu.vercel.app` is assigned and verified.
- [x] Vercel runtime-error scan for the latest hour returned no runtime errors.
- [x] Supabase read-only verification: project ACTIVE_HEALTHY, 20 public tables with RLS, 10 migrations through `20261218041705`, and three ACTIVE JWT-verified Edge Functions.
- [ ] Interactive browser testing of Google OAuth and email/password remains pending; deployment readiness and clean runtime-error scan do not prove provider round-trip success.
- [ ] Full accessibility/browser route QA, R2 private file delivery, payment lifecycle, seller ledger/payouts, real catalog assets, admin bootstrap, and legal/operational approvals remain open.

## Implementation stages

| Stage | Scope | Status | Completion evidence required |
|---|---|---|---|
| 0 | Repository audit, branch/PR workflow, progress documentation | Complete | PR workflow and progress history |
| 1 | Storefront UX, public pages, responsive/accessibility/SEO | Partial | Build, route smoke tests, accessibility and SEO QA |
| 2 | Supabase schema, migrations, Auth, roles, RLS | Partial | 20 RLS-enabled application tables, 10 applied migrations through 20261218041705, three JWT-verified Edge Functions, client/Auth UI wired; real email and Google OAuth round-trip QA pending |
| 3 | Seller onboarding and admin approval | Partial | Application submission, admin-only review Edge Function, approval role/store creation, and resubmission flow implemented; end-to-end test awaits adult admin bootstrap |
| 4 | Seller catalog CRUD, private digital-file storage, moderation | Partial | Live public catalog, seller draft/create/edit/submit, and admin moderation implemented; R2 upload, private object access, and publication remain |
| 5 | Buyer cart, order creation, commission snapshots | Partial | Live wishlist and buyer order-history view implemented; cart remains preview-only and order creation is deferred until payment stage |
| 6 | Airwallex adapter and sandbox payment lifecycle | Blocked | Requires an eligible adult/legal account holder and written provider approval for this Indonesian multi-seller digital-goods use case before credentials or live/sandbox payment activation |
| 7 | Webhook verification, idempotency, refunds and reconciliation | Not implemented | Signature, replay, duplicate-event and reconciliation tests |
| 8 | Entitlements and one-successful-download enforcement | Not implemented | Atomic concurrency and private signed-URL tests |
| 9 | Seller ledger, payout workflow and reporting | Not implemented / externally conditional | Approved funds flow and reconciliation tests |
| 10 | Admin console, support, audit, privacy and operations | Partial | Seller/product moderation, support intake and admin support inbox implemented; ticket status management, privacy operations and final audit QA remain |
| 11 | Real catalog and launch content (3–5 approved products) | Deferred until site/platform build is ready | Approved files, previews, metadata and pricing |
| 12 | Full QA, CI, security review and production deployment | Partial | PR and main CI pass; latest main production deployment is READY and the latest-hour runtime-error scan is clean; interactive auth, browser routes, accessibility and final security review remain pending |

## Decisions and safety gates

- Marketplace model: multi-seller.
- Checkout requires buyer login.
- Sellers require manual admin approval; each product requires moderation before publication.
- Commission is calculated per product line: 10% when the line price is <= USD 10.00; 15% when > USD 10.00. Exactly USD 10.00 uses 10%.
- USD is canonical catalog currency.
- Paid product files must remain private; one successful download per entitlement by default.
- Supabase is the database/auth platform; Cloudflare R2 is the planned private digital-file store; Vercel hosts the frontend.
- Airwallex remains preferred but is not approved/confirmed for this Indonesian marketplace use case. No live charges, split settlement, custody of seller funds, or payouts may be enabled before provider and legal eligibility are confirmed in writing.
- Do not bypass KYC/KYB, falsify age/identity/business status, or use another person's identity. Financial accounts and contracts require an eligible adult/legal representative.
- Never reuse unrelated Caleris or Janji-Kita Supabase projects. The Wiggleberry project above is the correct dedicated project.

## External decisions/dependencies currently required

0. **Apple sign-in:** Explicitly cancelled for V1. Do not re-enable the Apple button or block launch on Apple Developer enrollment.
1. **Airwallex eligibility:** The exact Indonesian marketplace model, seller onboarding, commission deduction, refunds, and payouts need written provider approval. No live funds flow until approved.
2. **Adult/legal account holder:** An eligible adult/legal representative must own/approve financial, provider, and contractual accounts.
3. **Product assets:** Actual 3–5 launch products, preview images, downloadable files, descriptions, prices, seller attribution, and rights confirmation have not been provided. These are intentionally deferred until the platform is ready.
4. **Operational content:** Real support contact details, legal/privacy/refund/seller policies and business/operator details need approval before launch.
5. **Cloudflare R2:** Storage credentials, private bucket, CORS and access policy are not configured yet. Paid file uploads/downloads remain disabled until private object access and one-download entitlement enforcement are implemented and tested.
6. **Supabase operations:** Schema, RLS, migrations, Auth client, roles and Edge Functions are integrated. Confirm Site URL/redirect allow-list and complete real email/Google login round-trip QA. The first trusted admin role still needs provisioning by an authorized adult operator.

## Rules for every future progress update

- Update this file in the same branch/PR as the code or infrastructure change.
- Add date, branch, commit/PR, files changed, tests run, test results, deployment ID/URL/state, and any regressions.
- Mark each stage only as `Complete`, `Partial`, `Blocked`, or `Not implemented`.
- List every remaining item; do not hide external blockers behind a successful frontend build.
- Do not merge until CI/QA pass. After merge, verify Vercel production deployment state.


### 2026-12-18 — Persistent preview basket and renewed production audit
- [x] Created branch `feat/persistent-preview-cart-2026-12-18` from the current `main` commit `ac87dd3a9cbe0b266d2374e1716aec40bb07f83e`.
- [x] Basket preview now restores a validated list of product IDs and quantities from browser local storage, survives page reloads/visits on the same browser, caps quantities at 99, and resolves basket items against the current live catalogue when available.
- [x] Kept the basket explicitly preview-only. No checkout or payment is claimed or enabled by this change.
- [x] Re-audited production delivery: homepage, explore, account, seller application, and admin SPA routes each returned HTTP 200. This is a route delivery smoke check only, not a browser interaction, authentication, or end-to-end test.
- [x] Reconfirmed Supabase project `ggsfcjtkobbecenemscu` is `ACTIVE_HEALTHY`; remote schema reports 20 public application tables with RLS enabled, 10 migration records through `20261218041705`, and three ACTIVE Edge Functions with JWT verification enabled.
- [x] Reconfirmed Cloudflare account exists, but R2 API returns HTTP 403 / error 10042: R2 must first be enabled in Cloudflare Dashboard. No bucket or credentials were created.
- [x] PR #22 merged to `main` as commit `1563b308856ea8f5e570ac74bab2157b26cb9b8b`.
- [x] GitHub CI Quality Gate passed on PR and `main` push: business-rule tests and production bundle build succeeded (run `50250457088`).
- [x] Vercel Preview deployment `dpl_6kSUqDbS1KgwrgbTooMDZbxPHC1L` reached `READY`.
- [x] Vercel Production deployment `dpl_BtKudd4ifsaZ8T5hq5T6CB1oBD6k` reached `READY` for commit `1563b308856ea8f5e570ac74bab2157b26cb9b8b`; production alias `https://wiggleberry-studio-mu.vercel.app` is attached and returned HTTP 200.
- [ ] Payment provider activation remains blocked pending lawful provider approval and eligible adult account-holder onboarding. No production payment, seller balance custody, or payout path may be enabled before written approval.
- [ ] Secure server-side order/payment lifecycle, signed webhook verification, idempotent refund/reconciliation, append-only seller ledger, payout workflow, R2 private uploads/download entitlements, real product files, admin bootstrap, real Google OAuth round-trip, and full browser/E2E/accessibility QA remain incomplete.
- [ ] Launch catalog target remains 3–5 real approved products; current illustrative concepts are not sale inventory.


### 2026-12-18 — PR #22 production release verification
- [x] PR #22 merged to `main`; squash merge commit `1563b308856ea8f5e570ac74bab2157b26cb9b8b`.
- [x] CI Quality Gate passed for PR and `main` push: dependency install, business-rule tests, and Vite production build succeeded.
- [x] Vercel Preview deployment `dpl_6kSUqDbS1KgwrgbTooMDZbxPHC1L` reached `READY`.
- [x] Vercel Production deployment `dpl_BtKudd4ifsaZ8T5hq5T6CB1oBD6k` reached `READY`; `https://wiggleberry-studio-mu.vercel.app` returned HTTP 200 after the production alias was attached.
- [x] Persistent basket is deployed as a preview-only improvement; it does not create orders or take payments.
- [ ] The marketplace remains not ready for real-money launch. R2 activation, approved provider onboarding, server-side order/payment lifecycle, ledger/payout/reconciliation, private file delivery, real inventory assets, and complete E2E/security/accessibility validation remain open.


### 2026-12-18 — Full audit and mobile render-crash hardening
- [x] Re-audited the current production deployment, Vercel delivery, frontend entry point, React error boundary, primary app render path, Supabase client initialization, and page-level data-loading paths.
- [x] Confirmed the production alias and compiled JavaScript/CSS assets return HTTP 200; latest main CI run 50250618680 completed successfully. This does not prove the browser-side React tree renders successfully.
- [x] Confirmed the Supabase project is healthy and the products table currently has no rows. No schema, auth settings, or production records were modified during this audit.
- [x] Found an unsafe nullable-data assumption in live catalogue mapping: subtitle fallback called item.description.slice(0, 90) without verifying description was a string. A published product with a null description could throw during catalogue loading and trigger the global React error screen.
- [x] Hardened live catalogue mapping to tolerate missing/blank descriptions and invalid price values, added a safe product-detail description fallback, and handled rejected session restoration without an unhandled promise rejection.
- [ ] The exact runtime exception from the user's original browser session could not be recovered: Vercel server runtime logs do not capture React render exceptions in the visitor's browser, and no browser automation runtime is available in this audit environment. The nullable-description crash path is a concrete defect fixed, but final device reproduction is still required.
- [ ] Full marketplace audit remains open: storefront is a preview, live inventory is empty, basket is local-only, and real checkout/orders/payments, seller ledger/payouts, private digital file storage/downloads, real launch assets, legal/support content, admin bootstrap, Google OAuth E2E, and browser/accessibility/security QA remain incomplete.
- [ ] Cloudflare R2 and payment provider activation are intentionally deferred per current project direction. No Cloudflare or payment gateway configuration was changed.
- [ ] Fix branch: fix/mobile-render-crash-audit-2026-12-18. Changes are subject to CI and production verification before merge.


### 2026-12-18 — Demo shopping journey
- [x] Added a clearly labelled local demo checkout from the basket, with required name/email validation and an order summary.
- [x] Added local demo order confirmation with a reference, line items, total, and explicit no-payment/no-delivery disclosure.
- [x] Demo orders persist only in the current browser via localStorage; no Supabase order rows, payment details, emails, file delivery, or seller payouts are created.
- [x] Added responsive styling for checkout and order confirmation.
- [x] Local verification: npm test passes (5/5); Vite production build passes.
- [ ] Browser E2E on an actual mobile viewport remains pending; the sandbox has no installed browser binary.
- [ ] Current Vercel deployment quota is exhausted for API-created deployments; Vercel CLI sandbox is unauthenticated. Production alias remains on the prior deployed commit until an authorized deployment can be created.


### 2026-12-18 — Root-cause fix and browser QA
- [x] Reproduced the exact fatal screen in headless Chromium at a 390×844 mobile viewport and captured the browser console exception: ReferenceError: React is not defined.
- [x] Root cause: the app uses the classic JSX transform, but the app entry component and eight JSX component modules relied on named React hook imports without importing the React namespace used by JSX. Added explicit default React imports to all nine JSX modules.
- [x] The earlier nullable product-description issue was an additional defensive bug, not the root cause of the reproduced screenshot. The earlier null-safe mapping changes remain in the fix already merged to main.
- [x] Rebuilt the production bundle after the React import correction; Vite build passes.
- [x] Browser smoke-tested 19 routes at 390×844 and 1365×900: no React fatal screen, no page errors/console errors, and no horizontal overflow.
- [x] Exercised the complete demo shopping journey on mobile: add item → basket → checkout form → local demo order confirmation → reload; confirmation persisted in browser storage.
- [x] Demo checkout is intentionally local-only and explicitly discloses that it creates no real order, payment, email, download, or seller payout.
- [x] Existing unit tests pass: 5/5.
- [ ] Authenticated Supabase E2E (Google OAuth, buyer wishlist sync, seller submission/review, seller product lifecycle, admin queue) still requires valid test accounts and a browser session connected to the configured Supabase project.
- [ ] Production deployment is pending because the Vercel deployment API returned 402 api-deployments-free-per-day (limit 100/day). The current CLI sandbox is not authenticated to the user's Vercel account.


### 2026-12-18 — Free printable launch sample
- [x] Added an original one-page A4-proportioned SVG worksheet, Little Shape Safari, with shape tracing, drawing prompts, and print guidance.
- [x] Replaced the empty freebies coming-soon state with a real same-origin downloadable sample and a clear personal/classroom-use notice.
- [x] Verified the deployed temporary preview serves the SVG asset with HTTP 200 and the expected image/svg+xml content type; the original SVG content is returned.


### 2026-12-18 — Demo account history and truthful preview copy
- [x] Added a browser-local demo order history to the account page, with links back to each local demo receipt.
- [x] Validated locally stored demo order records before rendering to reduce malformed-storage render failures.
- [x] Corrected preview notice wording so it accurately explains that demo orders are local-only and never create real purchases, payments, emails, digital deliveries, or seller payouts.
- [x] Updated the FAQ to reflect that the Little Shape Safari free worksheet is now available.
- [x] Added responsive order-history styling.
- [x] Local verification: `npm test` 5/5 and `npm run build` passed.
- [x] Mobile Playwright E2E: add item → demo checkout → confirmation → account history shows the order → download Little Shape Safari; download filename correct and no JS/console errors.


### 2026-12-18 — Consolidated release status after PR #27
- [x] PR #24 merged: null-safe catalogue rendering and session restoration hardening.
- [x] PR #25 merged: fixed the reproduced React runtime crash, added local demo checkout and confirmation, and passed responsive browser QA.
- [x] PR #26 merged: published the original Little Shape Safari free printable.
- [x] PR #27 merged: added browser-local demo order history and clarified demo-only behaviour.
- [x] Main CI after PR #27 passed (run 50254422031).
- [x] Final temporary preview built successfully and verified: homepage HTTP 200, account route HTTP 200, printable asset HTTP 200 (`image/svg+xml`). Temporary preview: https://flying-timpani-bzvcs11.tmp.now (expires after 60 minutes).
- [x] Production deployment completed: `dpl_5BpDbWV114EbNanfBSYGbWKRcXVD`, READY, commit `c167aa8e9381b737560e3cf18fc9ddfe7e87955d`; alias `https://wiggleberry-studio-mu.vercel.app` attached.
- [x] Live smoke verification: `/`, `/explore`, `/account`, JavaScript bundle, CSS bundle, and free printable SVG all returned HTTP 200. Vercel runtime error query for the last hour returned no runtime errors.
- [x] GitHub main CI after PR #28 passed (run 50254619353).
- [ ] Full authenticated Supabase end-to-end tests still need authorized test accounts. Cloudflare R2 and payment gateway remain deferred as requested.


### 2026-12-18 — Require sign-in before checkout
- [x] Kept browsing and adding products to the basket available to visitors; the basket is retained while the buyer signs in.
- [x] Added an auth-session readiness state so direct visits to `/checkout` wait for Supabase session restoration before deciding whether to show checkout.
- [x] Unauthenticated visitors now see the existing Supabase sign-in/create-account panel at checkout instead of the order form.
- [x] Added a second guard in the demo order submit handler; a missing authenticated user cannot create a local demo order through the form handler.
- [x] Associate demo receipts with the signed-in user ID and filter account history/receipt lookup by that ID.
- [x] Mobile Playwright smoke test against the production build: added a product to the basket, opened `/checkout` without a session, confirmed the sign-in gate rendered, confirmed `form.wb-demo-checkout` was absent, and observed zero browser JS/console errors.
- [ ] Verify signed-in continuation using an authorized adult-managed test account; no account credentials were used or created for this test.
- [ ] This remains a local demo checkout only. It does not create server-side orders or provide real payment/order security; server-authoritative commerce remains future work.


### 2026-12-18 — Preserve checkout destination during authentication
- [x] Checkout-specific sign-in and email-confirmation redirects now return to `/checkout` rather than sending the buyer to the generic account page.
- [x] The cart remains in browser storage during the authentication round-trip, so the buyer can continue with the items they selected.
- [ ] Run CI and merge this follow-up before production release.


### 2026-12-18 — Checkout sign-in release status
- [x] PR #30 merged: checkout requires a restored authenticated Supabase session; guest visitors retain browsing and basket access but cannot see or submit the checkout form.
- [x] PR #31 merged: OAuth and email-confirmation sign-in initiated from checkout return the buyer to `/checkout` with the local basket preserved.
- [x] Both PRs passed GitHub Actions production build and business-rule checks. Local mobile Playwright verified that a signed-out visitor with a populated basket sees the sign-in gate, not the checkout form, with zero browser errors.
- [x] Built and served the updated main commit in a temporary Vercel deployment; `/checkout` returned HTTP 200 and loaded the new JS bundle.
- [ ] Production alias update is blocked: Vercel API returned HTTP 402 `api-deployments-free-per-day` (more than 100 deployment API calls; retry after 24 hours). The mapped CLI fallback was attempted but this sandbox has no authenticated Vercel credentials. Do not claim the live production site is fixed until a new production deployment reaches READY.
- [ ] Signed-in continuation needs E2E with an authorized adult-managed test account. No credentials or accounts were created for this verification.
- [ ] This remains a local demo checkout. Real server-side order creation, payment processing, and fulfillment are not implemented.


### 2026-12-18 — Account-owned basket (replaces guest/localStorage cart)
- [x] Guest visitors can browse products, but Add to Cart routes them to the account basket sign-in gate; no guest basket is created.
- [x] Removed `wiggleberry-cart-preview-v1` localStorage persistence. Basket rows now load from and save to `public.cart_items` for the authenticated Supabase user.
- [x] Added quantity update/removal and a loading state so checkout does not race account-basket restoration.
- [x] Created and applied `account_owned_cart` migration on Supabase production project `ggsfcjtkobbecenemscu`.
- [x] Verified `cart_items` exists with RLS enabled, a unique `(user_id, product_id)` constraint, quantity bounds 1–99, and four authenticated-only RLS policies (SELECT/INSERT/UPDATE/DELETE) bound to `auth.uid()`.
- [x] Supabase security advisor reports no RLS-without-policy finding for `cart_items`; existing unrelated findings remain on `audit_logs`, `product_files`, `provider_events`, and leaked-password protection.
- [ ] Run authenticated browser E2E with an authorized test account, including cross-device cart restoration and user-to-user isolation.
- [ ] Run CI, merge this branch, deploy Production, and verify the live domain before calling the cart change released.
- [ ] Cart supports the current demo catalogue IDs. Real order creation and server-authoritative pricing remain separate future commerce work; Cloudflare and payment gateway are unchanged/deferred.


### 2026-12-18 — Account basket release follow-up
- [x] PR #33 merged to `main` (account-required basket UI, Supabase-backed persistence, RLS migration).
- [x] Local production build passed; business-rule tests passed 5/5 on the account-basket branch.
- [x] Production Supabase migration applied and verified: `cart_items` table plus four owner-only RLS policies.
- [ ] Vercel Production deployment cannot currently be triggered: deployment API quota returned HTTP 402 `api-deployments-free-per-day` (retry after 24 hours); CLI fallback has no authenticated Vercel credentials in the build sandbox. Existing Production alias has not yet received this basket release.
- [ ] Cross-account and cross-device browser E2E remains pending an authorized adult-managed test account. Automated browser launch in the isolated build sandbox failed before the browser test ran; do not treat it as a passed E2E test.


### 2026-12-18 — Rebrand website to Bumbleberry Studio
- [x] Updated visible brand identity, page titles, metadata, footer, account copy, store/about copy, and download naming from Wiggleberry Studio to Bumbleberry Studio.
- [x] Replaced the text/flower header mark with the uploaded repository logo `Bumbleberry Studio.png`, used in the shared header/footer brand component.
- [x] Kept the existing local demo-order storage key unchanged to preserve existing browser demo receipts; repository and Vercel project identifiers remain unchanged because the request changes only the public website name.
- [x] No catalogue, product, pricing, layout system, authentication, basket, checkout, or payment behavior intentionally changed in this branding pass.
- [ ] Run CI/build verification, merge the branding branch, and verify the live production domain displays Bumbleberry Studio and serves the uploaded logo.


### 2026-12-18 — Bumbleberry Studio brand release verification
- [x] PR #35 merged to `main`: `fdd1c76e95fadf410a554d6e66bf254bc9177a7c`.
- [x] Main GitHub Actions CI passed (run 50274010078); `npm ci`, 5/5 tests, and Vite production build passed.
- [x] Anonymous temporary Vercel build deployed and smoke-checked: homepage HTML title/description show Bumbleberry Studio; bundled logo asset URL returns HTTP 200.
- [ ] Production alias `https://wiggleberry-studio-mu.vercel.app` still serves the previous Wiggleberry build. Vercel deployment API returned HTTP 402 `api-deployments-free-per-day` with retry-after 86400 seconds; the Vercel CLI fallback reports `Logged out` in the sandbox. Do not mark the live rebrand released until a Production deployment for commit `fdd1c76e95fadf410a554d6e66bf254bc9177a7c` reaches READY and the alias smoke test shows Bumbleberry Studio.
- [ ] Required deployment action: after Vercel's quota reset, deploy the current `main` commit to Production from the authorized Vercel account, or authorize a deployment CLI session for the correct team/project.
- [x] Cloudflare and payment gateway remain unchanged/deferred as requested. No other product behavior was intentionally changed by the brand-only PR.


### 2026-12-18 — Server-side unpaid demo order workflow (implementation branch)
- [x] Added a server-side SQL transaction that reads the signed-in buyer's account-owned basket, validates only currently published products from active stores, snapshots product title/price/seller and commission values, creates an order with explicit `demo_completed` status, deletes the buyer's basket, and writes an audit event.
- [x] Added a JWT-verified Edge Function that resolves the buyer from the verified Supabase session; it does not trust a buyer ID supplied by the browser.
- [x] Updated checkout to invoke the server function instead of browser localStorage. Order confirmation now reads the buyer-owned order and line snapshots from Supabase; the local-only demo history UI was removed.
- [x] Demo orders are unpaid by definition: the workflow creates no payment attempt, no paid status, no download entitlement, and no seller payout.
- [ ] Run CI/build and review migration/function security before merge.
- [ ] Apply the migration and deploy the Edge Function to Supabase only after CI passes; verify order creation, owner-only history, cart clearing, and no payment/entitlement side effects with an authorized adult-managed test account.
- [ ] Seller order management and private product file upload/delivery are still outstanding. This change does not enable real commerce.


### 2026-12-18 — Demo order migration and Edge Function hardening follow-up
- [x] Confirmed Supabase migration `20261218102804_server_side_demo_orders` is applied and the `create-demo-order` Edge Function is ACTIVE with JWT verification enabled.
- [x] Tightened the stored function to lock the buyer's basket rows as well as product/store rows while calculating and snapshotting the order, preventing concurrent basket edits from changing the transaction midway.
- [x] Replaced wildcard CORS with the existing production, localhost, and Vercel preview origin allow-list pattern used by the other marketplace functions.
- [ ] Merge this migration-source/Edge Function sync fix and redeploy the function; run authenticated E2E once an authorized test account and approved published product exist.


### 2026-12-18 — Demo order compatibility and numeric safety correction
- [x] Follow-up audit caught a schema mismatch before any buyer order was created: `cart_items.product_id` is text, not UUID. The initial RPC join compared UUID to text and would fail at runtime.
- [x] Added and applied `demo_order_product_id_compatibility`: catalogue join now compares `products.id::text` to the text basket key, so non-catalogue preview IDs are ignored safely.
- [x] Changed subtotal/line calculations to bigint and added explicit upper bounds before converting to the integer-cent order schema.
- [x] Confirmed no production orders or cart rows were present when the correction was applied; no customer transaction was affected.
- [ ] CI and final migration/source review before merging this correction.


### 2026-12-18 — Private PDF upload and entitlement-gated delivery (implementation branch)
- [x] Added a private Supabase Storage bucket for PDF product files (25 MB cap, no public bucket access).
- [x] Added authenticated seller upload Edge Function: verifies JWT, active seller role/store, product ownership and draft/needs-changes state; validates PDF MIME, extension, magic signature and size; computes SHA-256; stores randomized object key and service-only file metadata.
- [x] Added an atomic one-use download-claim RPC that checks buyer ownership, paid order status, entitlement limit, locks the entitlement row, records download event, and returns private object metadata.
- [x] Added authenticated download Edge Function that creates a 60-second signed URL only after the entitlement RPC succeeds.
- [x] Updated seller product form to require a PDF upload before submitting a listing for moderation.
- [x] Added buyer account download action for paid-order entitlements. Demo orders remain unpaid and never receive entitlements.
- [ ] Run CI/build and review storage/function behavior before applying the storage migration and deploying upload/download functions.
- [ ] Run seller upload, admin moderation, paid entitlement, expiry, and one-use download E2E with authorized adult-managed test accounts and controlled files. No test account or paid entitlement is fabricated.
- [ ] Actual paid entitlements cannot be issued until the later payment-provider stage; this implementation intentionally does not simulate payment success.

- [x] Added a seller-scoped order summary endpoint and dashboard panel. It exposes only the seller's own order line items and status; buyer contact details are not returned.

- [x] Added an admin marketplace overview endpoint and panel with recent orders, product count, and pending seller application count. It is gated by a verified admin role and labels demo orders as unpaid.

- [x] Added seller-owned storefront profile editing (shop name, unique slug, description) with column-level grants and owner/active-seller RLS; status and ownership fields remain immutable to the seller client.

- [x] Added immutable per-product PDF version numbering with a unique (product_id, version) index; upload function increments version and randomized object keys, and concurrent duplicate version attempts fail safely.


### 2026-12-18 — Private file storage and dashboard endpoints deployed to Supabase
- [x] Applied private storage migration to the connected Supabase project; remote migration version is `20261218103441_private_product_file_storage`.
- [x] Created/verified private bucket `product-files` with public access disabled, PDF-only MIME allow-list, and 25 MiB file limit.
- [x] Added unique per-product file version constraint and service-role-only entitlement claim RPC. Download claims verify buyer ownership, paid order state, one-use limit, and that the file belongs to the exact purchased product.
- [x] Deployed `upload-product-file`, `download-product-file`, `seller-order-summary`, and `admin-order-overview` Edge Functions as ACTIVE with JWT verification enabled.
- [x] Synced the migration filename to the exact version recorded by Supabase.
- [ ] Authenticated seller upload, moderation, buyer paid-download, and seller/admin dashboard E2E remain pending authorized test accounts and real seller/product fixtures. No users, seller roles, products, paid orders, or entitlements were fabricated.

### 2026-12-18 — Seller store profile permission and migration history sync
- [x] Applied seller storefront profile edit policy to Supabase; remote migration version is `20261218103604_seller_store_profile_edit`.
- [x] Verified that only an active seller can update their own shop name, slug, and description; seller status and ownership remain unmodifiable.
- [x] Renamed the account-owned cart, server-side demo orders, demo order compatibility, and seller store profile migration files to match exact remote migration versions.
- [ ] Authenticated seller profile update and order/upload E2E remain pending a verified active seller account and test data.


### 2026-12-18 — Current readiness gates after core workflow implementation
- [x] PR #38 merged: server-side unpaid demo order transaction and buyer account receipt/history.
- [x] PR #39 merged: lock buyer basket rows during order creation and restrict Edge Function CORS origins.
- [x] PR #40 merged: fix text basket product ID compatibility and integer-cent overflow guards.
- [x] PR #41 merged: private PDF upload/download workflow, seller order activity, admin marketplace overview, and seller storefront profile editor.
- [x] PR #42 merged: private storage migration history sync.
- [x] PR #43 merged: align applied migration filenames with exact remote Supabase versions.
- [x] Supabase now records 14 application migrations through `20261218103604_seller_store_profile_edit`; private `product-files` bucket is verified non-public, PDF-only, 25 MiB.
- [x] Eight Supabase Edge Functions are ACTIVE with JWT verification enabled, including demo order creation, private PDF upload/download, seller order summary, and admin overview.
- [x] Read-only production data audit: one Auth account exists; role assignments=0, stores=0, products=0, orders=0, product files=0, download entitlements=0. No privileged role, seller, product, order, or paid entitlement was fabricated.
- [x] Security advisor recheck: no new privilege escalation finding. INFO notices for `audit_logs`, `product_files`, and `provider_events` are intentional service-role-only tables with RLS and no client policies.
- [ ] Supabase Auth leaked-password protection remains disabled (WARN). Enable it in Supabase Dashboard → Authentication → Settings → Password Security before public account launch.
- [ ] Initial admin role must be assigned by the authorized adult marketplace operator to a verified adult-managed account. No role was self-assigned.
- [ ] A real approved seller/store and original product PDF/preview assets must be supplied/created and moderated. Production catalogue is currently empty; illustrative fallback concepts are not purchasable inventory.
- [ ] Authenticated E2E for sign-up/email confirmation/password recovery, buyer A/B isolation, seller profile/edit/upload/moderation, demo order, and entitlement download requires authorized buyer/seller/admin test accounts. CI build/test alone does not prove these flows.
- [ ] Final mobile/desktop browser QA, accessibility review, and legal/policy review remain launch gates. Draft policy copy is not final legal approval.
- [ ] Payment gateway and Cloudflare remain excluded by project instruction. Paid order capture and actual paid download entitlements are intentionally not activated.

### 2026-12-18 — Lock every basket row during demo order snapshot
- [x] Additional race-condition review found legacy/preview basket IDs do not join to published products and therefore were not locked by the original product join.
- [x] Added an explicit row lock over every basket row before price calculation, including non-catalogue IDs, so concurrent product_id/quantity edits cannot alter the basket between validation and snapshot.
- [x] Applied migration `20261218103844_lock_all_demo_order_basket_rows` and synced its source filename.
- [ ] CI and authenticated order E2E remain required; no test order or account data was inserted.


### 2026-12-18 — Final server-side demo order concurrency safeguard
- [x] PR #46 merged: all rows in the buyer basket are locked before server-side demo order validation and price snapshot, including legacy/preview IDs that do not match catalogue products.
- [x] Applied Supabase migration `20261218103844_lock_all_demo_order_basket_rows`; repository filename matches remote migration history.
- [x] PR #45 merged: refreshed the top-level current implementation summary with the actual Supabase state and remaining launch gates.
- [ ] Final authenticated buyer/seller/admin E2E and browser QA remain blocked on authorized adult-managed roles, real seller/product fixtures, and account settings; CI passing does not substitute for those runtime checks.


### 2026-12-26 — Production deployment recovery and uploaded brand logo verification
- [x] Audited the connected repository `Morepp461/Wiggleberry-Studio`, its `main` source, recent pull requests, and linked Vercel project.
- [x] Confirmed the approved public brand is **Bumbleberry Studio** while the repository and Vercel project identifiers remain Wiggleberry.
- [x] Confirmed the uploaded source image `Bumbleberry Studio.png` exists at the repository root and is imported by `src/App.jsx` through `../Bumbleberry Studio.png`.
- [x] Confirmed the production bundle references the emitted asset `/assets/Bumbleberry%20Studio-DqhChO48.png`; the asset returned HTTP 200 with `image/png`.
- [x] Identified the live alias was still attached to the pre-rebrand production deployment built from commit `965a56da66c70e7d5b391dcf28c2b7be973423f8`.
- [x] Created a new Vercel Production deployment from current `main` commit `b2017ef8696b3d94cf7c9f43e4a2435c5f1b1620`; deployment `dpl_FWmH7TQB1zEyDM1oJEqG3zmBhhp3` reached `READY` and the Production alias was assigned successfully.
- [x] Verified `https://wiggleberry-studio-mu.vercel.app/` now returns HTTP 200 and its live HTML title, description, and Open Graph identity show Bumbleberry Studio.
- [x] Verified the live JavaScript bundle references the uploaded PNG asset and the image endpoint returns HTTP 200.
- [x] No application source, design, database schema, database records, environment variables, or Vercel project settings were changed during this deployment recovery.
- [x] PR #48 (`docs: record initial admin provisioning`) merged after its CI and Vercel preview checks passed; `docs/admin-provisioning.md` is now part of `main`.
- [ ] Authenticated browser QA for buyer/seller/admin flows, real seller/store/catalogue setup, leaked-password protection, accessibility, and legal/policy review remain launch gates.
- [ ] Payment gateway remains deferred; Cloudflare R2 remains excluded. No paid checkout or seller payout is active.


### 2026-12-26 — Public repository privacy cleanup
- [x] Confirmed the repository visibility is public.
- [x] Removed the existing account's personal email address and Auth user UUID from the current `docs/admin-provisioning.md` source.
- [x] Kept the operational fact that the existing Auth account has the `admin` role, without publishing identity details.
- [ ] Earlier commit history still contains the original documentation version. Full historical removal would require a coordinated Git history rewrite and force-push; it is not performed as part of this safe current-file redaction.


### 2026-12-26 — Continued completion audit and Supabase recovery
- [x] Re-audited the current main branch, application entry points, auth/product/order components, test suite, migration inventory, CI status, and production deployment history.
- [x] Confirmed the latest main commit 9b943617919ce5ffb412d3ba42fad851797811a2 has a successful GitHub Actions CI run (51907209047) and a successful Vercel Git status.
- [x] Confirmed all eight deployed Supabase Edge Functions are still listed as ACTIVE with JWT verification enabled.
- [x] Found the production Supabase project had become INACTIVE, which made direct database verification unavailable and contradicted the older ACTIVE_HEALTHY status recorded above.
- [x] Requested restoration of the existing Supabase project. The restore request returned success; the project is currently COMING_UP.
- [ ] Database migration/table queries currently fail with connection timeout/refused while Supabase is starting. Recheck after status becomes ACTIVE_HEALTHY; do not apply migrations or make schema/data changes until the existing remote history and schema can be read.
- [ ] Complete authenticated buyer/seller/admin E2E, OAuth/email recovery checks, storage entitlement/download tests, security/performance advisor review, mobile/desktop accessibility QA, and legal/policy review.
- [ ] Payment gateway and real catalogue products remain explicitly excluded from the 100% implementation target.
- [ ] Do not mark launch readiness complete until the above non-deferred acceptance gates are verified. No production dummy accounts, stores, products, orders, or entitlements were created during this audit.


### 2026-12-26 — Production canonical URL correction
- [x] Verified the Vercel production alias `https://wiggleberry-studio-mu.vercel.app/` resolves to the latest READY deployment and returns HTTP 200.
- [x] Found the static canonical and Open Graph URL in `index.html` still pointed to an unassigned `bumbleberry-studio-mu.vercel.app` hostname.
- [x] Corrected the static canonical and Open Graph URL to `https://wiggleberry-studio-mu.vercel.app/`; PR #52 merged to main as `8f46f1225966793eaecf8c0aa13b40b9f17503c4`.
- [x] CI Quality Gate run `51907702907` passed (dependency install, business-rule tests, and production build); Vercel deployment `dpl_DFY5Z8a15pkwmYYDqpGV6q3L2k9d` reached `READY` and production alias was assigned.
- [x] Live homepage HTML returned HTTP 200 with canonical and Open Graph URLs matching the verified production alias. Uploaded official PNG asset returned HTTP 200 (`image/png`, 566,065 bytes).

- [ ] Supabase restoration remains in `COMING_UP` despite a successful restore request. Database connectivity is still refused/timing out; repeat migration/schema/security verification only after it reaches `ACTIVE_HEALTHY`.
