-- Restrict authenticated clients to the columns required by their own workflows.
-- Server-controlled timestamps, review notes, publication timestamps, and audit fields stay server-only.

revoke insert on public.profiles from authenticated;
grant insert (id, display_name, avatar_url) on public.profiles to authenticated;
revoke update on public.profiles from authenticated;
grant update (display_name, avatar_url) on public.profiles to authenticated;

revoke insert on public.seller_applications from authenticated;
grant insert (user_id, studio_name, contact_email, website_url, description, status)
  on public.seller_applications to authenticated;

revoke insert, update on public.products from authenticated;
grant insert (
  seller_user_id, category_id, slug, title, subtitle, description,
  price_cents, currency, age_min, age_max, page_count, product_type, status
) on public.products to authenticated;
grant update (
  category_id, slug, title, subtitle, description,
  price_cents, currency, age_min, age_max, page_count, product_type, status
) on public.products to authenticated;

revoke insert on public.support_tickets from authenticated;
grant insert (user_id, subject, message) on public.support_tickets to authenticated;
