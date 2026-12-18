-- Admin-only support visibility and globally unique public product URLs.
create unique index if not exists products_slug_global_unique
  on public.products(slug);

create policy "support_tickets_admin_read"
  on public.support_tickets
  for select to authenticated
  using (
    exists (
      select 1 from public.user_roles ur
      where ur.user_id = (select auth.uid()) and ur.role = 'admin'
    )
  );
