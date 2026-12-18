-- Restrict seller review RPC execution context to the caller's granted privileges.
alter function public.admin_review_seller_application(uuid, text, text, uuid)
  security invoker;

create or replace function public.admin_review_product(
  p_product_id uuid,
  p_decision text,
  p_note text,
  p_admin_user_id uuid
)
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
  v_product public.products%rowtype;
  v_next_status text;
begin
  if p_decision not in ('approved', 'rejected', 'needs_changes', 'published', 'suspended') then
    raise exception 'Unsupported product moderation decision';
  end if;

  if not exists (
    select 1 from public.user_roles
    where user_id = p_admin_user_id and role = 'admin'
  ) then
    raise exception 'Administrator role required' using errcode = '42501';
  end if;

  select * into v_product
  from public.products
  where id = p_product_id
  for update;

  if not found then
    raise exception 'Product not found' using errcode = 'P0002';
  end if;

  if p_decision = 'published' then
    if v_product.status <> 'approved' then
      raise exception 'Product must be approved before publication';
    end if;
    if not exists (
      select 1 from public.product_files pf where pf.product_id = p_product_id
    ) then
      raise exception 'A private downloadable product file must be uploaded before publication';
    end if;
    if not exists (
      select 1 from public.stores s
      where s.seller_user_id = v_product.seller_user_id and s.status = 'active'
    ) then
      raise exception 'Seller store is not active';
    end if;
    v_next_status := 'published';
  elsif p_decision = 'approved' then
    v_next_status := 'approved';
  elsif p_decision = 'rejected' then
    v_next_status := 'rejected';
  elsif p_decision = 'needs_changes' then
    v_next_status := 'needs_changes';
  else
    v_next_status := 'suspended';
  end if;

  update public.products
  set status = v_next_status,
      published_at = case when v_next_status = 'published' then now() else null end,
      updated_at = now()
  where id = p_product_id;

  insert into public.product_moderation_events (
    product_id, moderator_user_id, decision, note
  ) values (
    p_product_id, p_admin_user_id, p_decision,
    nullif(left(coalesce(p_note, ''), 2000), '')
  );

  insert into public.audit_logs (actor_user_id, action, entity_type, entity_id, metadata)
  values (
    p_admin_user_id,
    'product_' || p_decision,
    'product',
    p_product_id,
    jsonb_build_object('seller_user_id', v_product.seller_user_id, 'note', nullif(left(coalesce(p_note, ''), 2000), ''))
  );

  return jsonb_build_object(
    'product_id', p_product_id,
    'status', v_next_status,
    'seller_user_id', v_product.seller_user_id
  );
end;
$$;

revoke all on function public.admin_review_product(uuid, text, text, uuid)
  from public, anon, authenticated;
grant execute on function public.admin_review_product(uuid, text, text, uuid)
  to service_role;

create policy "product_moderation_events_admin_read"
  on public.product_moderation_events
  for select to authenticated
  using (
    exists (
      select 1 from public.user_roles ur
      where ur.user_id = (select auth.uid()) and ur.role = 'admin'
    )
  );
