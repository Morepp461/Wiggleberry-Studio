-- Persist demo orders without ever marking them paid or granting download entitlements.
alter table public.orders drop constraint if exists orders_status_check;
alter table public.orders add constraint orders_status_check
  check (status in ('pending','requires_action','processing','paid','failed','cancelled','partially_refunded','refunded','disputed','demo_completed'));

create or replace function public.create_demo_order(p_buyer_user_id uuid)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_order_id uuid;
  v_subtotal integer := 0;
  v_item record;
  v_line_total integer;
  v_rate integer;
  v_commission integer;
begin
  if p_buyer_user_id is null then
    raise exception 'Buyer identity is required';
  end if;

  if not exists (select 1 from auth.users u where u.id = p_buyer_user_id) then
    raise exception 'Buyer account not found';
  end if;

  if not exists (select 1 from public.cart_items ci where ci.user_id = p_buyer_user_id) then
    raise exception 'Basket is empty';
  end if;

  -- Calculate exclusively from current published products and the authenticated buyer's server-side basket.
  for v_item in
    select ci.product_id, ci.quantity, p.title, p.price_cents, p.currency, p.seller_user_id
    from public.cart_items ci
    join public.products p on p.id = ci.product_id
    join public.stores s on s.seller_user_id = p.seller_user_id and s.status = 'active'
    where ci.user_id = p_buyer_user_id
      and p.status = 'published'
      and p.published_at is not null
      and p.currency = 'USD'
    order by ci.created_at
    for share of ci, p, s
  loop
    if v_item.quantity < 1 or v_item.quantity > 99 or v_item.price_cents < 1 then
      raise exception 'Basket contains an invalid item';
    end if;
    v_subtotal := v_subtotal + (v_item.price_cents * v_item.quantity);
    if v_subtotal > 2000000000 then
      raise exception 'Basket total exceeds the supported limit';
    end if;
  end loop;

  if v_subtotal = 0 then
    raise exception 'Basket has no currently available products';
  end if;

  insert into public.orders (buyer_user_id, status, subtotal_cents, discount_cents, total_cents, currency)
  values (p_buyer_user_id, 'demo_completed', v_subtotal, 0, v_subtotal, 'USD')
  returning id into v_order_id;

  for v_item in
    select ci.product_id, ci.quantity, p.title, p.price_cents, p.currency, p.seller_user_id
    from public.cart_items ci
    join public.products p on p.id = ci.product_id
    join public.stores s on s.seller_user_id = p.seller_user_id and s.status = 'active'
    where ci.user_id = p_buyer_user_id
      and p.status = 'published'
      and p.published_at is not null
      and p.currency = 'USD'
    order by ci.created_at
    for share of ci, p, s
  loop
    v_line_total := v_item.price_cents * v_item.quantity;
    v_rate := case when v_line_total <= 1000 then 1000 else 1500 end;
    v_commission := round(v_line_total::numeric * v_rate / 10000)::integer;
    insert into public.order_items (
      order_id, product_id, seller_user_id, product_title_snapshot,
      unit_price_cents, quantity, line_total_cents, commission_rate_bps,
      platform_commission_cents, seller_share_cents, currency
    ) values (
      v_order_id, v_item.product_id, v_item.seller_user_id, v_item.title,
      v_item.price_cents, v_item.quantity, v_line_total, v_rate,
      v_commission, v_line_total - v_commission, 'USD'
    );
  end loop;

  delete from public.cart_items where user_id = p_buyer_user_id;
  insert into public.audit_logs (actor_user_id, action, entity_type, entity_id, metadata)
  values (p_buyer_user_id, 'demo_order_created', 'order', v_order_id,
          jsonb_build_object('status','demo_completed','payment_collected',false));

  return v_order_id;
end;
$$;

revoke all on function public.create_demo_order(uuid) from public, anon, authenticated;
grant execute on function public.create_demo_order(uuid) to service_role;
