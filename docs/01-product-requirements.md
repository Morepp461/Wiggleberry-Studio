# 01 — Product Requirements

## Vision
Wiggleberry Studio is an international multi-seller digital marketplace for printable learning and activity resources for children. Independent creators can apply to sell original digital products. Buyers discover, purchase, and access digital downloads.

The experience should feel imaginative and welcoming to families while remaining clear, reliable, and trustworthy for adults.

## Audiences

### Buyers
Parents, caregivers, teachers, and other adults purchasing children's printable activities. They can browse, search, inspect previews, create an account, purchase products, and access their download library.

### Sellers
Creators of original printable learning and activity products. They apply for seller access, complete required provider verification, create a storefront, submit products for moderation, manage listings, and view permitted sales and earnings information.

### Administrators
Review seller applications, moderate listings, manage categories and content, configure commissions, handle support/refunds/disputes, and review financial reconciliation.

## Core value
- Curated printable resources with useful previews and accurate descriptions.
- Dedicated seller storefronts.
- Clear file format, page size, age guidance, and printing information.
- Consistent checkout and digital delivery.
- Free sample resources to demonstrate product quality.

## V1 scope
- Responsive public storefront, homepage, shop, category pages, product details, seller stores, freebies, About, FAQ, contact, learning content, and policies.
- Search, filters, sorting, and product discovery.
- Buyer registration, login, profile, wishlist, order history, and download library.
- Seller application, seller profile/store, product submission, listing management, and seller dashboard.
- Manual admin approval for seller applications and product publication.
- Single products and bundles, with cross-seller bundles disabled until allocation rules exist.
- Freebies and controlled free downloads.
- Cart and checkout requiring an authenticated buyer.
- Order records, provider abstraction, verified webhooks, and reconciliation design.
- Protected digital delivery with one successful download per entitlement by default.
- Per-line commission calculation and seller-ledger records.
- Transactional email, opt-in newsletter, SEO, analytics, and accessible responsive UI.

## Initial catalog
Launch target: 3–5 approved products. The system must support future catalog growth without hard-coded product counts.

A product should support title, slug, summary, full description, seller, category, age/learning level, subject tags, learning objectives, file formats, page count, language, paper size, orientation, cover, preview gallery, USD price, product type, bundle contents, file version, usage license, support information, and SEO metadata.

## Buyer journey
1. Discover product.
2. Inspect details and previews.
3. Sign in or register.
4. Review cart and checkout amount/currency.
5. Server creates pending order and payment attempt.
6. Verified provider event confirms payment.
7. Server creates download entitlement.
8. Buyer accesses the account library and downloads the file.

A browser redirect or client-side success message is never proof of payment.

## Seller journey
1. Apply for seller access.
2. Admin reviews application.
3. Complete provider identity and payout verification where required.
4. Create store profile.
5. Submit product.
6. Admin moderates product.
7. Approved listing becomes public.
8. Seller views orders and earnings.
9. Payout becomes available only after provider and legal approval.

## Non-functional requirements
Mobile-first responsive design; accessible keyboard navigation and contrast; optimized images; private digital storage; server-side authorization; idempotent webhooks; auditable financial records; backups; monitoring; and privacy-conscious analytics.
