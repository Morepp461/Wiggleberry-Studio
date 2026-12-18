-- Each member's basket is stored server-side and isolated by Supabase RLS.
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null check (length(product_id) between 1 and 160),
  quantity integer not null default 1 check (quantity between 1 and 99),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cart_items_user_product_unique unique (user_id, product_id)
);

create index if not exists cart_items_user_created_idx
  on public.cart_items (user_id, created_at);

alter table public.cart_items enable row level security;

grant select, insert, update, delete on public.cart_items to authenticated;

create policy "cart_items_select_own"
  on public.cart_items for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "cart_items_insert_own"
  on public.cart_items for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "cart_items_update_own"
  on public.cart_items for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "cart_items_delete_own"
  on public.cart_items for delete to authenticated
  using ((select auth.uid()) = user_id);
