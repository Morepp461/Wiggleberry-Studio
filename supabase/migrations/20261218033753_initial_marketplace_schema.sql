-- Wiggleberry Studio initial application schema.
-- No sample users, orders, products, payment records, or seller balances are seeded.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (display_name is null or char_length(display_name) <= 80),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('seller', 'moderator', 'admin')),
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table public.seller_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  studio_name text not null check (char_length(studio_name) between 2 and 100),
  contact_email text not null,
  website_url text,
  description text not null check (char_length(description) between 20 and 4000),
  status text not null default 'submitted'
    check (status in ('draft', 'submitted', 'under_review', 'needs_information', 'approved', 'rejected', 'suspended')),
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  review_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.stores (
  id uuid primary key default gen_random_uuid(),
  seller_user_id uuid not null unique references auth.users(id) on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  store_name text not null check (char_length(store_name) between 2 and 100),
  description text check (description is null or char_length(description) <= 3000),
  logo_url text,
  status text not null default 'pending'
    check (status in ('pending', 'active', 'suspended', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null unique,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  seller_user_id uuid not null references auth.users(id) on delete restrict,
  category_id uuid references public.categories(id) on delete set null,
  slug text not null,
  title text not null check (char_length(title) between 3 and 140),
  subtitle text check (subtitle is null or char_length(subtitle) <= 180),
  description text not null check (char_length(description) between 20 and 8000),
  price_cents integer not null check (price_cents > 0),
  currency char(3) not null default 'USD' check (currency = 'USD'),
  age_min smallint check (age_min is null or age_min between 0 and 18),
  age_max smallint check (age_max is null or age_max between 0 and 18),
  page_count smallint check (page_count is null or page_count > 0),
  product_type text not null default 'single'
    check (product_type in ('single', 'bundle', 'freebie')),
  status text not null default 'draft'
    check (status in ('draft', 'submitted', 'needs_changes', 'approved', 'published', 'rejected', 'suspended', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (seller_user_id, slug),
  check (age_min is null or age_max is null or age_min <= age_max),
  check ((status = 'published' and published_at is not null) or status <> 'published')
);

create table public.product_assets (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  asset_type text not null check (asset_type in ('cover', 'preview')),
  asset_url text not null,
  alt_text text,
  sort_order integer not null default 0,
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.product_files (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  object_key text not null unique,
  original_filename text not null,
  content_type text not null,
  file_size_bytes bigint not null check (file_size_bytes > 0),
  sha256 text,
  version integer not null default 1 check (version > 0),
  uploaded_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table public.product_moderation_events (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  moderator_user_id uuid references auth.users(id) on delete set null,
  decision text not null check (decision in ('submitted', 'needs_changes', 'approved', 'rejected', 'suspended', 'published')),
  note text,
  created_at timestamptz not null default now()
);

create table public.wishlist_items (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

create table public.freebies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  preview_url text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text,
  body_markdown text not null,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_user_id uuid not null references auth.users(id) on delete restrict,
  status text not null default 'pending'
    check (status in ('pending', 'requires_action', 'processing', 'paid', 'failed', 'cancelled', 'partially_refunded', 'refunded', 'disputed')),
  subtotal_cents integer not null check (subtotal_cents >= 0),
  discount_cents integer not null default 0 check (discount_cents >= 0),
  total_cents integer not null check (total_cents >= 0),
  currency char(3) not null default 'USD' check (currency = 'USD'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (discount_cents <= subtotal_cents),
  check (total_cents = subtotal_cents - discount_cents)
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  product_id uuid references public.products(id) on delete set null,
  seller_user_id uuid not null references auth.users(id) on delete restrict,
  product_title_snapshot text not null,
  unit_price_cents integer not null check (unit_price_cents >= 0),
  quantity integer not null check (quantity > 0),
  line_total_cents integer not null check (line_total_cents >= 0),
  commission_rate_bps integer not null check (commission_rate_bps in (1000, 1500)),
  platform_commission_cents integer not null check (platform_commission_cents >= 0),
  seller_share_cents integer not null check (seller_share_cents >= 0),
  currency char(3) not null default 'USD' check (currency = 'USD'),
  created_at timestamptz not null default now(),
  check (platform_commission_cents + seller_share_cents = line_total_cents),
  check ((line_total_cents <= 1000 and commission_rate_bps = 1000) or (line_total_cents > 1000 and commission_rate_bps = 1500))
);

create table public.payment_attempts (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  buyer_user_id uuid not null references auth.users(id) on delete restrict,
  provider text not null,
  provider_reference text,
  status text not null default 'created'
    check (status in ('created', 'requires_action', 'processing', 'succeeded', 'failed', 'cancelled', 'refunded', 'disputed')),
  amount_cents integer not null check (amount_cents >= 0),
  currency char(3) not null default 'USD' check (currency = 'USD'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.provider_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  provider_event_id text not null,
  event_type text not null,
  payload jsonb not null default '{}'::jsonb,
  processed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (provider, provider_event_id)
);

create table public.download_entitlements (
  id uuid primary key default gen_random_uuid(),
  buyer_user_id uuid not null references auth.users(id) on delete restrict,
  order_item_id uuid not null unique references public.order_items(id) on delete restrict,
  product_file_id uuid not null references public.product_files(id) on delete restrict,
  download_limit smallint not null default 1 check (download_limit = 1),
  successful_downloads smallint not null default 0 check (successful_downloads between 0 and 1),
  created_at timestamptz not null default now()
);

create table public.download_events (
  id uuid primary key default gen_random_uuid(),
  entitlement_id uuid not null references public.download_entitlements(id) on delete restrict,
  buyer_user_id uuid not null references auth.users(id) on delete restrict,
  result text not null check (result in ('success', 'denied', 'failed')),
  created_at timestamptz not null default now()
);

create table public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete restrict,
  subject text not null check (char_length(subject) between 3 and 160),
  message text not null check (char_length(message) between 10 and 8000),
  status text not null default 'open' check (status in ('open', 'in_progress', 'waiting_for_user', 'resolved', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);


insert into public.categories (slug, name, description, sort_order) values
  ('early-learning', 'Early Learning', 'Playful first steps in letters, shapes, and early concepts.', 1),
  ('numbers-counting', 'Numbers & Counting', 'Friendly number recognition, counting, and early maths activities.', 2),
  ('creative-play', 'Creative Play', 'Open-ended colouring, imagination, and screen-free activity ideas.', 3)
on conflict (slug) do nothing;

create index products_public_listing_idx on public.products(status, published_at desc) where status = 'published';
create index products_seller_idx on public.products(seller_user_id, created_at desc);
create index product_assets_product_idx on public.product_assets(product_id, sort_order);
create index product_files_product_idx on public.product_files(product_id, version desc);
create index seller_applications_status_idx on public.seller_applications(status, submitted_at);
create index orders_buyer_idx on public.orders(buyer_user_id, created_at desc);
create index order_items_seller_idx on public.order_items(seller_user_id, created_at desc);
create index payment_attempts_order_idx on public.payment_attempts(order_id, created_at desc);
create index entitlements_buyer_idx on public.download_entitlements(buyer_user_id, created_at desc);
create index support_tickets_user_idx on public.support_tickets(user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.seller_applications enable row level security;
alter table public.stores enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_assets enable row level security;
alter table public.product_files enable row level security;
alter table public.product_moderation_events enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.freebies enable row level security;
alter table public.articles enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payment_attempts enable row level security;
alter table public.provider_events enable row level security;
alter table public.download_entitlements enable row level security;
alter table public.download_events enable row level security;
alter table public.support_tickets enable row level security;
alter table public.audit_logs enable row level security;

grant usage on schema public to anon, authenticated;
grant all on all tables in schema public to service_role;
alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
grant select, insert, update on public.profiles to authenticated;
grant select on public.user_roles to authenticated;
grant select, insert on public.seller_applications to authenticated;
grant select on public.stores to anon, authenticated;
grant select on public.categories to anon, authenticated;
grant select, insert, update on public.products to authenticated;
grant select on public.products to anon;
grant select on public.product_assets to anon, authenticated;
grant select on public.product_moderation_events to authenticated;
grant select, insert, delete on public.wishlist_items to authenticated;
grant select on public.freebies to anon, authenticated;
grant select on public.articles to anon, authenticated;
grant select on public.orders to authenticated;
grant select on public.order_items to authenticated;
grant select on public.payment_attempts to authenticated;
grant select on public.download_entitlements to authenticated;
grant select on public.download_events to authenticated;
grant select, insert on public.support_tickets to authenticated;

create policy "profiles_select_own" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check (id = (select auth.uid()));
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "user_roles_select_own" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));

create policy "seller_applications_select_own" on public.seller_applications
  for select to authenticated using (user_id = (select auth.uid()));
create policy "seller_applications_insert_own" on public.seller_applications
  for insert to authenticated with check (user_id = (select auth.uid()) and status in ('draft', 'submitted'));

create policy "stores_public_or_owner_read" on public.stores
  for select to anon, authenticated
  using (status = 'active' or seller_user_id = (select auth.uid()));

create policy "categories_read_active" on public.categories
  for select to anon, authenticated using (is_active = true);

create policy "products_public_or_seller_read" on public.products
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
  );
create policy "products_seller_insert_unpublished" on public.products
  for insert to authenticated
  with check (
    seller_user_id = (select auth.uid())
    and status in ('draft', 'submitted')
    and exists (
      select 1 from public.user_roles ur
      where ur.user_id = (select auth.uid()) and ur.role = 'seller'
    )
    and exists (
      select 1 from public.stores s
      where s.seller_user_id = (select auth.uid()) and s.status = 'active'
    )
  );
create policy "products_seller_update_unpublished" on public.products
  for update to authenticated
  using (
    seller_user_id = (select auth.uid())
    and status in ('draft', 'submitted', 'needs_changes')
    and exists (
      select 1 from public.user_roles ur
      where ur.user_id = (select auth.uid()) and ur.role = 'seller'
    )
  )
  with check (
    seller_user_id = (select auth.uid())
    and status in ('draft', 'submitted', 'needs_changes')
    and exists (
      select 1 from public.user_roles ur
      where ur.user_id = (select auth.uid()) and ur.role = 'seller'
    )
  );

create policy "product_assets_public_or_owner_read" on public.product_assets
  for select to anon, authenticated
  using (
    (is_public = true and exists (
      select 1 from public.products p
      where p.id = product_id and p.status = 'published' and p.published_at is not null
    ))
    or exists (
      select 1 from public.products p
      where p.id = product_id and p.seller_user_id = (select auth.uid())
    )
  );

create policy "product_moderation_events_seller_read" on public.product_moderation_events
  for select to authenticated
  using (exists (
    select 1 from public.products p
    where p.id = product_id and p.seller_user_id = (select auth.uid())
  ));

create policy "wishlist_items_select_own" on public.wishlist_items
  for select to authenticated using (user_id = (select auth.uid()));
create policy "wishlist_items_insert_own" on public.wishlist_items
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "wishlist_items_delete_own" on public.wishlist_items
  for delete to authenticated using (user_id = (select auth.uid()));

create policy "freebies_read_published" on public.freebies
  for select to anon, authenticated using (status = 'published' and published_at is not null);
create policy "articles_read_published" on public.articles
  for select to anon, authenticated using (status = 'published' and published_at is not null);

create policy "orders_buyer_read_own" on public.orders
  for select to authenticated using (buyer_user_id = (select auth.uid()));
create policy "order_items_buyer_or_seller_read" on public.order_items
  for select to authenticated
  using (
    exists (select 1 from public.orders o where o.id = order_id and o.buyer_user_id = (select auth.uid()))
    or seller_user_id = (select auth.uid())
  );
create policy "payment_attempts_buyer_read_own" on public.payment_attempts
  for select to authenticated using (buyer_user_id = (select auth.uid()));
create policy "download_entitlements_buyer_read_own" on public.download_entitlements
  for select to authenticated using (buyer_user_id = (select auth.uid()));
create policy "download_events_buyer_read_own" on public.download_events
  for select to authenticated using (buyer_user_id = (select auth.uid()));

create policy "support_tickets_select_own" on public.support_tickets
  for select to authenticated using (user_id = (select auth.uid()));
create policy "support_tickets_insert_own" on public.support_tickets
  for insert to authenticated with check (user_id = (select auth.uid()));

-- Tables without client policies intentionally remain service-role-only.
