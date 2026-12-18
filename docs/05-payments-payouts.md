# 05 — Payments, Commissions and Payouts

## Provider decision
PREFERRED: Airwallex.
STATUS: Conditional; not approved for production activation.

The owner selected Airwallex, but this does not prove that the intended Indonesian platform structure, global buyers, international sellers, printable digital goods, split settlement, or payouts are approved.

Airwallex's current Indonesian company-account guide lists NIB and company verification documents, and a marketplace onboarding questionnaire where applicable. Connected-account and payment capabilities depend on jurisdiction, account type, use case, and compliance approval.

The owner does not wish to obtain NIB or provide Indonesian company documents at this stage. Therefore Airwallex is not launch-ready under the currently known facts. Do not bypass KYC/KYB, use false details, borrow another person's identity, or misrepresent the platform's legal structure.

Before enabling real money, an eligible adult/legal account holder and Airwallex must confirm in writing:
1. Whether an Indonesian individual/sole-trader structure is accepted for this exact marketplace use case.
2. Whether printable digital goods are permitted.
3. Whether individual and business sellers can be onboarded in target countries.
4. Whether customer payment acceptance, commission deduction, split allocation, holding balances, refunds, disputes, and seller payouts are supported.
5. Which currencies and payment methods are available.
6. Which party acts as marketplace operator / merchant of record and owns each funds-flow responsibility.

If mandatory requirements cannot be met, Airwallex remains unavailable. The provider adapter must allow a separately approved alternative. Do not create an unapproved manual funds-holding or payout workaround.

## Currency
LOCKED: USD is the canonical catalog currency.
- Store catalog prices in USD.
- Display local currency estimates only when supported by a trusted FX source and checkout flow.
- Label estimates clearly.
- Final checkout currency must be explicitly supported.
- If local checkout currency is unavailable, show USD transparently.
- Persist charged amount, currency, FX rate/source where applicable, and provider reference.
- Never silently change the confirmed amount.

Airwallex documentation lists additional Indonesia payment-method requirements, including Bahasa Indonesia localization and IDR price display for relevant onboarding. Confirm exact applicability before launch.

## Commission calculation
For each order line:
- Discounted line price <= USD 10.00: 10%.
- Discounted line price > USD 10.00: 15%.
- Seller share is the remainder before separate fees and adjustments.
- Calculate independently per line and snapshot all inputs.

Examples:
- USD 5.00: platform USD 0.50; seller USD 4.50.
- USD 10.00: platform USD 1.00; seller USD 9.00.
- USD 15.00: platform USD 2.25; seller USD 12.75.

Use integer minor units or fixed-precision decimal. Define rounding at currency precision and test boundaries.

## Discounts
Seller-funded discounts reduce commission basis. Platform-funded discounts are recorded as platform subsidy and must not reduce seller share without explicit seller agreement. Mixed discounts require a documented line-level allocation. Commission changes apply only to future orders.

## Payment lifecycle
Suggested states: created, requires action, processing, succeeded, failed, cancelled, partially refunded, refunded, disputed.

Create pending orders server-side. Verify provider webhook signatures. Process events idempotently. Confirm amount, currency, order reference, and status server-side. Browser redirects are not proof of payment. Create paid entitlements only after verified success. Reconcile provider transactions against internal orders and ledger entries.

## Multi-seller cart
Every line retains seller attribution, price, discount funding, commission snapshot, tax treatment, and refund state. Do not assume split payments work until provider approval. If split settlement is unavailable, do not simulate a seller wallet or hold seller funds outside an approved legal model.

## Payout policy — RECOMMENDED DEFAULT
- Record earnings in a seller ledger after verified payment.
- Proposed availability period: 7 days, subject to provider settlement and law.
- Proposed cadence: weekly, after payout capability is approved.
- Minimum payout threshold to be configured after fees/country coverage are known.
- Record refunds, chargebacks, reversals, reserves, payout failures separately.
- Show seller gross sales, commission, fees, adjustments, pending/available balance, and payout history.
- Never expose another seller's financial information.

## Provider adapter
Abstract create payment session, retrieve status, verify/parse webhook, refund, settlement/payout status, and reconciliation. Airwallex credentials remain server-side. Use sandbox only until eligibility and production approval are documented.

## Official references
- Indonesia account requirements: https://help.airwallex.com/hc/en-gb/articles/15367632676495-Apply-for-an-Airwallex-account-businesses-registered-in-Indonesia
- Eligibility: https://help.airwallex.com/hc/en-gb/articles/900001757026-Eligibility-to-open-an-account
- Connected account types: https://www.airwallex.com/docs/connected-accounts/about/account-types
- Connected account onboarding: https://www.airwallex.com/docs/connected-accounts/get-started/get-started-with-connected-accounts
- Regional availability: https://www.airwallex.com/docs/connected-accounts/about/supported-regions
- Payment eligibility: https://help.airwallex.com/hc/en-gb/articles/14224272423183-Payments-Eligibility
