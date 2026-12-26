# Initial Admin Provisioning — Bumbleberry Studio

Date: 2026-12-18 (Asia/Jakarta)
Supabase project ref: `ggsfcjtkobbecenemscu`

## Result

- The connected Supabase project had exactly one Auth user at the time of provisioning.
- The existing account was assigned the `admin` role in `public.user_roles`.
- The assignment used the existing Auth user ID `0119be88-baf1-449a-b217-8c61d32166b2`.
- The database returned the inserted role row, then a separate read-back query confirmed the account email `muhammadovella040601@gmail.com` has role `admin`.
- No new Auth account, seller, store, product, order, or entitlement was created.

## Identity note

The ChatGPT profile screenshot supplied during this conversation showed a different email address (`ian.linda0111@gmail.com`). That address did not match any row in this Supabase project's `auth.users`. The only existing Supabase Auth account was therefore used, consistent with the user's explicit instruction that the already-created project account is theirs. Confirm the active Bumbleberry login email in the app before testing the admin dashboard.

## Remaining launch gates

- Authenticated browser QA of the admin dashboard and admin-only seller/product moderation.
- Verify email/password and Google OAuth sign-in with the provisioned account.
- Enable Supabase leaked-password protection before public account launch.
- Add real approved seller/store and original catalogue assets before operating the marketplace.
- Payment gateway and Cloudflare remain deferred by the user's instruction; unpaid demo checkout is not paid commerce.
- Vercel deployment was not checked in this task, per user instruction to leave deployment checks aside.

## Verification

The database write returned `role=admin` for the existing Auth user. A subsequent SELECT joining `public.user_roles` to `auth.users` independently returned the same email and `admin` role.
