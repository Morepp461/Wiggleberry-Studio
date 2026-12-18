# 10 — Decision Register and External Constraints

## Locked decisions

| Area | Decision |
|---|---|
| Product | Multi-seller digital printable marketplace |
| Visual direction | Whimsical Learning + Modern Editorial |
| Mascot | Original cat mascot with multiple consistent poses |
| Visual density | Very playful and illustration-rich, still readable |
| Components | Rounded and playful |
| Navigation | Six primary destinations; bottom navigation on mobile |
| Buyer checkout | Login required |
| Product pages | Dedicated marketplace-style detail page |
| Launch catalog | Target 3–5 products |
| Catalog currency | USD canonical price |
| Seller onboarding | Manual admin approval |
| Product publication | Admin moderation required |
| Download limit | One successful download per entitlement by default |
| Storage | Cloudflare R2 |
| Database/auth | Supabase |
| Hosting | Vercel |
| Frontend | React/Vite; TypeScript recommended for new feature work |
| Rust | Not required for V1 |
| Payment preference | Airwallex, conditional |
| Commission | 10% for line price <= USD 10; 15% for line price > USD 10 |
| Commission basis | Per product line |
| Payout proposal | 7-day availability period, weekly payout, subject to approval |
| Growth | Multi-channel; Pinterest is one channel |
| Freebies | Included |
| Newsletter | Included with explicit opt-in |

## Recommended defaults
These were not explicitly fixed and should be reviewed before implementation:
- Weekly payout cadence.
- 7-day pending/availability period.
- Cross-seller bundles disabled in V1.
- Verified-purchaser reviews if reviews are enabled.
- Separate consent for marketing and transactional email.
- Prerender/server-render public SEO pages where practical.

## Payment onboarding blocker
The owner does not want to obtain NIB or provide Indonesian company documents. Current Airwallex guidance for Indonesian company accounts lists NIB and supporting company verification documents, with a marketplace questionnaire where applicable. Individual connected-account options do not automatically authorize an individual to operate a global marketplace or accept end-customer payments. Payment activation, seller onboarding, regional availability, and funds flow depend on approval.

Result: Airwallex is preferred, not confirmed. No production checkout, split settlement, seller-fund custody, or payouts may be activated until the lawful platform account structure and exact marketplace funds flow are approved in writing.

Do not bypass identity/business verification, use another person's identity, misrepresent business activity, or hold seller funds outside an approved arrangement. If onboarding requirements cannot be met, development can continue in demo mode, but real-money marketplace launch remains blocked until a compliant payment structure is available.

## Age and account responsibility
Payment, banking, business, and contractual accounts must be opened and controlled by an eligible adult/legal representative in accordance with provider terms and applicable law. Do not falsify age, identity, or ownership. A parent/guardian or other legally authorized adult must handle required financial accounts and contracts.


## Supabase account bootstrap and Auth configuration
- The dedicated Wiggleberry Supabase project now has the application schema, RLS policies, and seller-review Edge Function deployed.
- The Supabase Auth Site URL and allowed redirect URLs must be confirmed in the Supabase project Auth URL configuration. Production URL: `https://wiggleberry-studio-mu.vercel.app`; local development URL: `http://localhost:5173`.
- The first `admin` role must be provisioned only by the authorized adult project owner/operator through a trusted Supabase administrative session after that adult-managed account is created and email-verified. There is intentionally no public admin bootstrap endpoint and no self-service role assignment.
- The initial admin account must not be created by pretending a minor is an adult or by using another person's identity without authorization.
- Seller review Edge Function requires a valid Supabase JWT and checks the database-backed admin role before calling the service-role-only review RPC.

## Pre-launch professional review
Review platform/seller relationship, consumer protection and refunds, privacy/data handling, tax/reporting duties, copyright/takedown, provider funds flow, seller verification, and country coverage. This is a product/engineering specification, not legal, tax, or financial advice.

## Change control
Update product decisions here before implementation changes. Commission changes require a dated decision and migration plan. Provider changes require re-review of funds flow, webhooks, currencies, seller onboarding, refunds, and payouts.
