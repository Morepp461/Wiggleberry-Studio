create or replace function public.admin_update_support_ticket(
  p_ticket_id uuid,
  p_status text,
  p_admin_user_id uuid
)
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
  v_ticket public.support_tickets%rowtype;
begin
  if p_status not in ('open', 'in_progress', 'waiting_for_user', 'resolved', 'closed') then
    raise exception 'Unsupported support ticket status';
  end if;

  if not exists (
    select 1 from public.user_roles
    where user_id = p_admin_user_id and role = 'admin'
  ) then
    raise exception 'Administrator role required' using errcode = '42501';
  end if;

  select * into v_ticket
  from public.support_tickets
  where id = p_ticket_id
  for update;

  if not found then
    raise exception 'Support ticket not found' using errcode = 'P0002';
  end if;

  update public.support_tickets
  set status = p_status, updated_at = now()
  where id = p_ticket_id;

  insert into public.audit_logs (actor_user_id, action, entity_type, entity_id, metadata)
  values (
    p_admin_user_id,
    'support_ticket_status_changed',
    'support_ticket',
    p_ticket_id,
    jsonb_build_object('previous_status', v_ticket.status, 'new_status', p_status, 'customer_user_id', v_ticket.user_id)
  );

  return jsonb_build_object('ticket_id', p_ticket_id, 'status', p_status);
end;
$$;

revoke all on function public.admin_update_support_ticket(uuid, text, uuid)
  from public, anon, authenticated;
grant execute on function public.admin_update_support_ticket(uuid, text, uuid)
  to service_role;
