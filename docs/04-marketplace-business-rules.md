# 04 — Marketplace and Business Rules

## Marketplace model
LOCKED: Wiggleberry Studio is a multi-seller marketplace. Independent sellers apply to list original digital printable products. The platform manages discovery, moderation, checkout, commission rules, and customer support policies.

## Roles
- Visitor: browse public listings, search, view previews, and access public freebies according to their access rule.
- Buyer: checkout after login, view own orders/downloads, manage wishlist/profile, and contact support.
- Seller: manage own store and products after approval; view only permitted own sales/ledger data.
- Moderator: review assigned seller/product queues.
- Administrator: manage platform operations with permission checks and audit logs.

Users must never be able to grant themselves privileged roles.

## Seller approval
LOCKED: Seller applications require manual admin approval. Suggested states: draft, submitted, under review, needs information, approved, rejected, suspended. Record decision reason and timestamp. Provider KYC must use the provider's approved flow where possible.

## Product moderation
LOCKED: Every new product requires admin approval before publication. Suggested states: draft, submitted, needs changes, approved, published, rejected, suspended, archived.

Review ownership/distribution rights, listing accuracy, preview accuracy, file readability, declared formats, pricing, and prohibited or misleading content. Material edits to files, previews, title, or claims trigger re-review.

## Product types
Single digital product, bundle, and freebie. A seller may bundle only products they own or are authorized to bundle. Cross-seller bundles are disabled in V1 until a compliant allocation rule exists.

## Commission — LOCKED
Commission is calculated per product line, not on cart total.

| Product line price | Platform commission | Seller share before other costs |
|---|---:|---:|
| USD 10.00 or less | 10% | 90% |
| More than USD 10.00 | 15% | 85% |

Exactly USD 10.00 uses the 10% tier. Commission basis is the discounted product-line price after seller-funded discounts. Platform-funded discounts are tracked separately and must not silently reduce seller proceeds. Taxes, gateway fees, refunds, chargebacks, and other adjustments are separate ledger entries.

Commission rates are versioned and snapshotted at purchase time. Use decimal-safe arithmetic, never binary floating-point for money.

## Reviews and trust
If reviews are enabled, only verified purchasers may review paid products. Reviews can be reported and moderated. Never fabricate testimonials, ratings, or sales counts.

## Refunds and disputes
Publish a clear policy, but do not claim all digital purchases are non-refundable. Applicable consumer rights and provider rules take precedence. Record reasons, evidence references, decisions, and ledger adjustments.

## Seller content rights
Seller terms require rights to distribute uploaded content, accurate descriptions/previews, respect for copyright/trademarks/privacy, response to legitimate support issues, and compliance with platform rules. Provide reporting and takedown processes.
