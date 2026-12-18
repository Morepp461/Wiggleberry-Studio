# 03 — Information Architecture

## Public marketplace
- Home
- Explore / Shop All
- Category landing pages
- Search results
- Product detail
- Seller directory (optional)
- Seller storefront
- Freebies
- About
- Blog / Learning Resources
- FAQ
- Contact / Support
- Terms of Service
- Privacy Policy
- Seller Terms
- Refund and Digital Download Policy
- Cookie and analytics preferences where applicable

## Buyer account
- Sign up, login, email verification, password reset
- Profile and preferences
- Order history and order detail
- Download library
- Wishlist
- Support requests
- Account and privacy settings

Checkout requires login. Public browsing remains available without an account.

## Seller workspace
- Seller application and onboarding status
- Store profile and branding
- Seller dashboard
- Product list and create/edit product
- Preview and file management
- Moderation status and feedback
- Orders
- Earnings ledger
- Payout history and settings only when provider payout capability is approved
- Seller help and policies

## Admin workspace
- Overview
- Seller applications
- Seller management
- Product moderation
- Product and category management
- Orders and payment attempts
- Refunds and disputes
- Commission configuration
- Seller ledger and payout reconciliation
- Coupons and promotions
- Freebie and content management
- Support
- SEO/content
- Audit log
- System and provider status

## Mobile navigation
Six destinations: Home, Explore, Categories, Freebies, Wishlist, Account.

## Suggested routes
/, /shop, /categories/:slug, /search, /products/:slug, /stores/:slug, /freebies, /learn/:slug, /about, /faq, /contact, /account/*, /seller/apply, /seller/*, /admin/*, /cart, /checkout, /orders/:id.

Use stable public slugs and opaque internal identifiers. Private routes must be protected server-side and excluded from indexing.
