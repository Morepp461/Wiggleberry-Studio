-- Combine overlapping SELECT policies to keep a single permissive policy per table/action.
drop policy if exists "seller_applications_admin_read" on public.seller_applications;
drop policy if exists "seller_applications_select_own" on public.seller_applications;
create policy "seller_applications_select_own_or_admin"
  on public.seller_applications
  for select to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1 from public.user_roles ur
      where ur.user_id = (select auth.uid()) and ur.role = 'admin'
    )
  );

drop policy if exists "stores_admin_read" on public.stores;
drop policy if exists "stores_public_or_owner_read" on public.stores;
create policy "stores_public_owner_or_admin_read"
  on public.stores
  for select to anon, authenticated
  using (
    status = 'active'
    or seller_user_id = (select auth.uid())
    or exists (
      select 1 from public.user_roles ur
      where ur.user_id = (select auth.uid()) and ur.role = 'admin'
    )
  );

drop policy if exists "products_admin_read" on public.products;
drop policy if exists "products_public_or_seller_read" on public.products;
create policy "products_public_seller_or_admin_read"
  on public.products
  for select to anon, authenticated
  using (
    (status = 'published' and published_at is not null)
    or (
      seller_user_id = (select auth.uid())
      and exists (
        select 1 from public.user_roles ur
        where ur.user_id = (select auth.uid()) and ur.role = 'seller'
      )
    )
    or exists (
      select 1 from public.user_roles ur
      where ur.user_id = (select auth.uid()) and ur.role = 'admin'
    )
  );

drop policy if exists "product_assets_admin_read" on public.product_assets;
drop policy if exists "product_assets_public_or_owner_read" on public.product_assets;
create policy "product_assets_public_owner_or_admin_read"
  on public.product_assets
  for select to anon, authenticated
  using (
    (
      is_public = true
      and exists (
        select 1 from public.products p
        where p.id = product_id and p.status = 'published' and p.published_at is not null
      )
    )
    or exists (
      select 1 from public.products p
      where p.id = product_id and p.seller_user_id = (select auth.uid())
    )
    or exists (
      select 1 from public.user_roles ur
      where ur.user_id = (select auth.uid()) and ur.role = 'admin'
    )
  );

drop policy if exists "product_moderation_events_admin_read" on public.product_moderation_events;
drop policy if exists "product_moderation_events_seller_read" on public.product_moderation_events;
create policy "product_moderation_events_seller_or_admin_read"
  on public.product_moderation_events
  for select to authenticated
  using (
    exists (
      select 1 from public.products p
      where p.id = product_id and p.seller_user_id = (select auth.uid())
    )
    or exists (
      select 1 from public.user_roles ur
      where ur.user_id = (select auth.uid()) and ur.role = 'admin'
    )
  );
