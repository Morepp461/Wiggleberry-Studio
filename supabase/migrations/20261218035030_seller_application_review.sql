-- Server-side seller review workflow. The service-role-only RPC verifies the admin role again.
create or replace function public.admin_review_seller_application(
  p_application_id uuid,
  p_decision text,
  p_note text,
  p_admin_user_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_application public.seller_applications%rowtype;
  v_slug text;
begin
  if p_decision not in ('approved', 'rejected', 'needs_information') then
    raise exception 'Unsupported seller application decision';
  end if;

  if not exists (
    select 1 from public.user_roles
    where user_id = p_admin_user_id and role = 'admin'
  ) then
    raise exception 'Administrator role required' using errcode = '42501';
  end if;

  select * into v_application
  from public.seller_applications
  where id = p_application_id
  for update;

  if not found then
    raise exception 'Seller application not found' using errcode = 'P0002';
  end if;

  if v_application.status not in ('submitted', 'under_review', 'needs_information') then
    raise exception 'Seller application is not awaiting review';
  end if;

  update public.seller_applications
  set status = p_decision,
      review_note = nullif(left(coalesce(p_note, ''), 2000), ''),
      reviewed_at = now(),
      updated_at = now()
  where id = p_application_id;

  if p_decision = 'approved' then
    v_slug := trim(both '-' from regexp_replace(lower(v_application.studio_name), '[^a-z0-9]+', '-', 'g'));
    if v_slug = '' then v_slug := 'creator'; end if;
    v_slug := left(v_slug, 70) || '-' || left(replace(v_application.id::text, '-', ''), 8);

    insert into public.stores (seller_user_id, slug, store_name, description, status)
    values (v_application.user_id, v_slug, v_application.studio_name, v_application.description, 'active')
    on conflict (seller_user_id) do update
      set store_name = excluded.store_name,
          description = excluded.description,
          status = 'active',
          updated_at = now();

    insert into public.user_roles (user_id, role)
    values (v_application.user_id, 'seller')
    on conflict (user_id, role) do nothing;
  end if;

  insert into public.audit_logs (actor_user_id, action, entity_type, entity_id, metadata)
  values (
    p_admin_user_id,
    'seller_application_' || p_decision,
    'seller_application',
    p_application_id,
    jsonb_build_object('applicant_user_id', v_application.user_id, 'note', nullif(left(coalesce(p_note, ''), 2000), ''))
  );

  return jsonb_build_object(
    'application_id', p_application_id,
    'status', p_decision,
    'seller_user_id', v_application.user_id
  );
end;
$$;

revoke all on function public.admin_review_seller_application(uuid, text, text, uuid) from public, anon, authenticated;
grant execute on function public.admin_review_seller_application(uuid, text, text, uuid) to service_role;

grant select on public.seller_applications to authenticated;
create policy "seller_applications_admin_read" on public.seller_applications
  for select to authenticated
  using (exists (
    select 1 from public.user_roles ur
    where ur.user_id = (select auth.uid()) and ur.role = 'admin'
  ));

create policy "stores_admin_read" on public.stores
  for select to authenticated
  using (exists (
    select 1 from public.user_roles ur
    where ur.user_id = (select auth.uid()) and ur.role = 'admin'
  ));

create policy "products_admin_read" on public.products
  for select to authenticated
  using (exists (
    select 1 from public.user_roles ur
    where ur.user_id = (select auth.uid()) and ur.role = 'admin'
  ));

create policy "product_assets_admin_read" on public.product_assets
  for select to authenticated
  using (exists (
    select 1 from public.user_roles ur
    where ur.user_id = (select auth.uid()) and ur.role = 'admin'
  ));

create policy "product_moderation_events_admin_read" on public.product_moderation_events
  for select to authenticated
  using (exists (
    select 1 from public.user_roles ur
    where ur.user_id = (select auth.uid()) and ur.role = 'admin'
  ));
