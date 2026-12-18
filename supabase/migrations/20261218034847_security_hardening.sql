-- Supabase advisor hardening: restrict a project event-trigger helper and index foreign keys.
-- The three tables without client policies are intentionally service-role-only.

revoke execute on function public.rls_auto_enable() from public;
revoke execute on function public.rls_auto_enable() from anon, authenticated;

create index if not exists audit_logs_actor_user_id_idx
  on public.audit_logs(actor_user_id);
create index if not exists download_entitlements_product_file_id_idx
  on public.download_entitlements(product_file_id);
create index if not exists download_events_buyer_user_id_idx
  on public.download_events(buyer_user_id);
create index if not exists download_events_entitlement_id_idx
  on public.download_events(entitlement_id);
create index if not exists order_items_order_id_idx
  on public.order_items(order_id);
create index if not exists order_items_product_id_idx
  on public.order_items(product_id);
create index if not exists payment_attempts_buyer_user_id_idx
  on public.payment_attempts(buyer_user_id);
create index if not exists product_files_uploaded_by_idx
  on public.product_files(uploaded_by);
create index if not exists product_moderation_events_moderator_user_id_idx
  on public.product_moderation_events(moderator_user_id);
create index if not exists product_moderation_events_product_id_idx
  on public.product_moderation_events(product_id);
create index if not exists products_category_id_idx
  on public.products(category_id);
create index if not exists wishlist_items_product_id_idx
  on public.wishlist_items(product_id);
