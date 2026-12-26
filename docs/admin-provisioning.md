# Initial Admin Provisioning — Bumbleberry Studio

Date: 2026-12-18 (Asia/Jakarta)
Supabase project ref: `ggsfcjtkobbecenemscu`

## Result

- The connected Supabase project had exactly one Auth user at the time of provisioning.
- The existing account was assigned the `admin` role in `public.user_roles`.
- A separate read-back query confirmed the existing Auth account has the `admin` role.
- No new Auth account, seller, store, product, order, or entitlement was created.

## Identity handling

Personal account identifiers are intentionally omitted from this public repository document. Use the account's own sign-in details when accessing the Bumbleberry admin dashboard.

## Remaining launch gates

- Authenticated browser QA of the admin dashboard and admin-only seller/product moderation.
- Verify email/password and Google OAuth sign-in with the provisioned account.
- Enable Supabase leaked-password protection before public account launch.
- Add a real approved seller/store and original catalogue assets before operating the marketplace.
- Payment gateway and Cloudflare remain deferred by the user's instruction; unpaid demo checkout is not paid commerce.

## Verification

The database write returned `role=admin` for the existing Auth user. A subsequent SELECT independently confirmed that the same Auth account has the `admin` role.
