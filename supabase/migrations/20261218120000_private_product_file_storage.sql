-- Private seller product files in Supabase Storage. No public object access.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-files', 'product-files', false, 26214400, array['application/pdf'])
on conflict (id) do update set
  public = false,
  file_size_limit = 26214400,
  allowed_mime_types = array['application/pdf'];

create unique index if not exists product_files_product_version_unique
  on public.product_files(product_id, version);

create or replace function public.claim_product_download(p_entitlement_id uuid, p_buyer_user_id uuid)
returns table(object_key text, original_filename text, content_type text)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_entitlement public.download_entitlements%rowtype;
  v_order_status text;
  v_file public.product_files%rowtype;
begin
  select de.* into v_entitlement
  from public.download_entitlements de
  where de.id = p_entitlement_id and de.buyer_user_id = p_buyer_user_id
  for update;
  if not found then
    raise exception 'Download entitlement not found';
  end if;

  select o.status into v_order_status
  from public.order_items oi join public.orders o on o.id = oi.order_id
  where oi.id = v_entitlement.order_item_id and o.buyer_user_id = p_buyer_user_id;
  if v_order_status is distinct from 'paid' then
    insert into public.download_events(entitlement_id,buyer_user_id,result)
    values (p_entitlement_id,p_buyer_user_id,'denied');
    raise exception 'This order is not paid';
  end if;
  if v_entitlement.successful_downloads >= v_entitlement.download_limit then
    insert into public.download_events(entitlement_id,buyer_user_id,result)
    values (p_entitlement_id,p_buyer_user_id,'denied');
    raise exception 'Download limit has been reached';
  end if;

  select pf.* into v_file
  from public.product_files pf
  join public.order_items oi on oi.product_id = pf.product_id
  where pf.id = v_entitlement.product_file_id
    and oi.id = v_entitlement.order_item_id;
  if not found then raise exception 'Product file is unavailable'; end if;

  update public.download_entitlements
  set successful_downloads = successful_downloads + 1
  where id = p_entitlement_id;

  insert into public.download_events(entitlement_id,buyer_user_id,result)
  values (p_entitlement_id,p_buyer_user_id,'success');

  return query select v_file.object_key, v_file.original_filename, v_file.content_type;
end;
$$;

revoke all on function public.claim_product_download(uuid,uuid) from public, anon, authenticated;
grant execute on function public.claim_product_download(uuid,uuid) to service_role;
