# Wiggleberry Studio — Final Product Specification

Status: Product concept baseline approved; payment onboarding remains conditional.
Version: 1.0
Date: 2026-12-18

## Documents
1. [Product requirements](01-product-requirements.md)
2. [Brand and UI/UX](02-brand-ui-ux.md)
3. [Information architecture](03-information-architecture.md)
4. [Marketplace business rules](04-marketplace-business-rules.md)
5. [Payments and payouts](05-payments-payouts.md)
6. [Technical architecture](06-technical-architecture.md)
7. [Data model and security](07-data-model-security.md)
8. [Content, SEO and growth](08-content-seo-growth.md)
9. [Roadmap and acceptance](09-roadmap-acceptance.md)
10. [Decision register and constraints](10-open-constraints.md)

LOCKED means explicitly decided. RECOMMENDED DEFAULT means a baseline to review before implementation. CONDITIONAL/BLOCKED means a feature cannot be activated until its dependency is satisfied.

## Critical payment constraint
Airwallex is the preferred provider, not a confirmed production provider. Current Airwallex guidance for Indonesian company accounts lists NIB and company verification documents, with a marketplace questionnaire where applicable. The intended platform structure and funds flow require written eligibility confirmation. No live payments, seller-fund custody, split settlement, or payouts may be enabled before approval.

## Current implementation status
The repository currently contains an early React/Vite storefront prototype only. It is not yet the marketplace described here. Authentication, seller onboarding, product publishing, checkout, payment processing, protected downloads, payouts, admin tools, database integration, and operational policies still require implementation and QA.
