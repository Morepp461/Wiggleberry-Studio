# 07 — Data Model, Security and Privacy

## Core entities
Identity/access: profiles, user_roles, seller_applications, seller_profiles, stores.

Catalog: categories, products, product_assets, product_files, product_versions, product_bundle_items, product_tags, product_moderation_events.

Commerce: carts, cart_items, orders, order_items, payment_attempts, provider_events, download_entitlements, download_events, refunds, disputes.

Seller finance: commission_rules, seller_ledger_accounts, seller_ledger_entries, payouts, payout_items, settlement_reconciliations.

Engagement/content: wishlists, reviews, coupons, coupon_redemptions, articles, freebie_claims, support_tickets, email_subscriptions, audit_logs.

## Data ownership
- Buyers read/update only own profile and preferences.
- Buyers read only own orders, entitlements, and download history.
- Sellers manage only own store and products.
- Sellers read only permitted own order/ledger data.
- Moderators access assigned queues.
- Admin operations are server-authorized and audited.
- Public visitors read only published public catalog/store/content fields.
- Private object keys, payment secrets, identity documents, and risk notes are never public.

## Row Level Security
Enable RLS on all tables exposed through Supabase APIs. Deny by default. Derive identity from authenticated session, not request-supplied IDs. Check seller ownership through trusted relations. Prevent self-assigned roles, self-publication, forged orders/entitlements, and seller edits to commission snapshots or ledger entries. Test buyer A/B, seller A/B, moderator, admin, and anonymous sessions.

## Financial integrity
Use integer minor units or fixed-precision decimal. Store currency on every amount. Snapshot commission inputs per order line. Ledger is append-only; corrections use compensating entries. Add idempotency constraints for provider events and payment attempts. Never derive seller balance from client-submitted values. Reconcile orders, payments, refunds, fees, and payouts. Use database transactions for financial state changes.

## Download protection
Paid files stay private in R2. Entitlements are created only after verified payment success. One successful download per entitlement by default. Authorization must be server-side and atomic to prevent concurrent double redemption. Issue short-lived signed URLs only after authorization. Record timestamp, entitlement, file version, and result. Admin replacement access requires an audit reason. Explain the limit before purchase. Signed URLs cannot prevent copying after a legitimate download.

## Authentication
Require email verification for sensitive actions. Rate-limit authentication. Provide password reset and recovery. Require stronger authentication for admin accounts. Role assignment is never client-controlled. Do not log passwords, tokens, or payment secrets.

## Privacy
Collect only necessary information. Prefer provider-hosted KYC flows. Do not store raw card data. Publish privacy, cookie/analytics, seller, buyer, and refund policies. Define retention/deletion schedules. Provide privacy request and account closure processes. Avoid collecting children's personal data; the marketplace is aimed at adults purchasing resources for children.

## Upload safety
Validate file size, extension, MIME signature, and checksum. Reject executable/unexpected formats. Use randomized keys and immutable file versions. Keep uploads private until moderation. Record uploader and review history. Provide copyright reporting/takedown.

## Secrets
Store secrets server-side only. Rotate exposed credentials. Separate development, preview, and production credentials. Audit seller approvals, product decisions, commission changes, refunds, payouts, and permission changes.
