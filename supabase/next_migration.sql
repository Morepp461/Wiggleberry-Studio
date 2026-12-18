-- Permit applicants to respond when an administrator requests more information.
grant update (studio_name, contact_email, website_url, description, status)
  on public.seller_applications to authenticated;

create policy "seller_applications_resubmit_own"
  on public.seller_applications
  for update to authenticated
  using (
    user_id = (select auth.uid())
    and status = 'needs_information'
  )
  with check (
    user_id = (select auth.uid())
    and status = 'submitted'
  );
