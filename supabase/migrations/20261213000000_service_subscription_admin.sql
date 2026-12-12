-- Service-account subscription management.
--
-- A trusted backend token (never a browser session) may grant, extend or
-- revoke a plan. The billing update and its audit row are written in one
-- transaction under a row lock, so concurrent service calls cannot interleave
-- and every change is attributable.

create table if not exists mindlarp.subscription_audit (
  id bigint generated always as identity primary key,
  user_id uuid not null references mindlarp.users(id) on delete cascade,
  actor text not null,
  action text not null check (action in ('grant', 'extend', 'revoke')),
  reason text not null default '',
  reference text not null default '',
  billing_before jsonb not null default '{}'::jsonb,
  billing_after jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists subscription_audit_user_idx
  on mindlarp.subscription_audit (user_id, created_at desc);

alter table mindlarp.subscription_audit enable row level security;
revoke all on mindlarp.subscription_audit from anon, authenticated;
grant all on mindlarp.subscription_audit to service_role;

create or replace function mindlarp.service_set_subscription(
  p_user_id uuid,
  p_action text,
  p_plan_id text,
  p_months integer,
  p_actor text,
  p_reason text,
  p_reference text
) returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, mindlarp
as $$
declare
  v_before jsonb;
  v_after jsonb;
  v_now timestamptz := now();
  v_base timestamptz;
  v_period_end timestamptz;
  v_plan text;
begin
  if p_action not in ('grant', 'extend', 'revoke') then
    raise exception 'Unsupported subscription action: %', p_action;
  end if;
  if coalesce(trim(p_actor), '') = '' then
    raise exception 'actor is required';
  end if;

  select billing into v_before
  from mindlarp.users
  where id = p_user_id
  for update;

  if not found then
    raise exception 'MindLarp account % not found', p_user_id;
  end if;

  if p_action = 'revoke' then
    v_after := coalesce(v_before, '{}'::jsonb) || jsonb_build_object(
      'status', 'inactive',
      'currentPeriodEnd', v_now,
      'cancelAtPeriodEnd', false,
      'managedBy', 'service'
    );
  else
    if p_months is null or p_months < 1 or p_months > 36 then
      raise exception 'months must be between 1 and 36';
    end if;

    v_plan := coalesce(p_plan_id, v_before ->> 'planId');
    if v_plan is null or v_plan not in ('pro', 'plus', 'studio') then
      raise exception 'Unknown plan: %', coalesce(v_plan, '<null>');
    end if;

    -- A grant starts a fresh period; an extend adds to whatever is left, so
    -- extending an active subscription never shortens it.
    v_base := v_now;
    if p_action = 'extend' then
      v_base := greatest(
        coalesce((v_before ->> 'currentPeriodEnd')::timestamptz, v_now),
        v_now
      );
    end if;
    v_period_end := v_base + make_interval(months => p_months);

    if p_action = 'extend' then
      v_after := coalesce(v_before, '{}'::jsonb) || jsonb_build_object(
        'status', 'active',
        'planId', v_plan,
        'currentPeriodEnd', v_period_end,
        'cancelAtPeriodEnd', false,
        'managedBy', 'service'
      );
    else
      v_after := jsonb_build_object(
        'status', 'active',
        'planId', v_plan,
        'currentPeriodEnd', v_period_end,
        'cancelAtPeriodEnd', false,
        'provider', 'service',
        'managedBy', 'service'
      );
    end if;
  end if;

  update mindlarp.users
  set billing = v_after, updated_at = v_now
  where id = p_user_id;

  insert into mindlarp.subscription_audit (
    user_id, actor, action, reason, reference, billing_before, billing_after
  ) values (
    p_user_id, p_actor, p_action, coalesce(p_reason, ''), coalesce(p_reference, ''),
    coalesce(v_before, '{}'::jsonb), v_after
  );

  return jsonb_build_object('userId', p_user_id, 'billing', v_after);
end;
$$;

revoke all on function mindlarp.service_set_subscription(uuid, text, text, integer, text, text, text)
  from public, anon, authenticated;
grant execute on function mindlarp.service_set_subscription(uuid, text, text, integer, text, text, text)
  to service_role;
