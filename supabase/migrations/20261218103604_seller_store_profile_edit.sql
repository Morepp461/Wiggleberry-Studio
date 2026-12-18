-- Let an active approved seller edit only public storefront profile fields.
grant update (store_name, slug, description) on public.stores to authenticated;

create policy "stores_seller_update_own_profile"
on public.stores
for update to authenticated
using (
  seller_user_id = (select auth.uid())
  and status = 'active'
  and exists (
    select 1 from public.user_roles ur
    where ur.user_id = (select auth.uid()) and ur.role = 'seller'
  )
)
with check (
  seller_user_id = (select auth.uid())
  and status = 'active'
  and exists (
    select 1 from public.user_roles ur
    where ur.user_id = (select auth.uid()) and ur.role = 'seller'
  )
);
