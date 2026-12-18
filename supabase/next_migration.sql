drop policy if exists "product_moderation_events_admin_read" on public.product_moderation_events;

drop policy if exists "support_tickets_admin_read" on public.support_tickets;
drop policy if exists "support_tickets_select_own" on public.support_tickets;
create policy "support_tickets_select_own_or_admin"
  on public.support_tickets
  for select to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1 from public.user_roles ur
      where ur.user_id = (select auth.uid()) and ur.role = 'admin'
    )
  );
