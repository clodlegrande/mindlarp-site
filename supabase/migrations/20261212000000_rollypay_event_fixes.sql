-- Re-applies apply_rollypay_event with the billing fixes for databases where
-- 20261205000000_rollypay_billing.sql already ran:
--   * period-end regex used doubled backslashes inside dollar quoting, so
--     early renewals burned the remaining subscription time;
--   * retried out-of-order events could roll back a terminal order status
--     and grant a second month on a retried 'paid';
--   * test_mode was overwritten from the event instead of the order.

create or replace function mindlarp.apply_rollypay_event(
  p_order_id text,
  p_payment_id text,
  p_status text,
  p_amount numeric,
  p_currency text,
  p_test boolean
)
returns boolean
language plpgsql
security invoker
set search_path = pg_catalog, mindlarp
as $$
declare
  v_order mindlarp.payment_orders%rowtype;
  v_now timestamptz := now();
  v_period_end timestamptz;
begin
  if p_status not in ('created', 'processing', 'paid', 'canceled', 'expired', 'chargeback', 'refunded') then
    return false;
  end if;

  select * into v_order
  from mindlarp.payment_orders
  where order_id = p_order_id
  for update;

  if not found
     or v_order.currency <> p_currency
     or v_order.amount_rub::numeric <> p_amount
     or (v_order.provider_payment_id is not null and v_order.provider_payment_id <> p_payment_id) then
    return false;
  end if;

  -- RollyPay retries each event independently and out of order. Acknowledge
  -- stale events without letting them roll back a terminal order state.
  if v_order.status in ('refunded', 'chargeback') then
    return true;
  end if;
  if v_order.paid_at is not null and p_status in ('created', 'processing', 'canceled', 'expired') then
    return true;
  end if;

  update mindlarp.payment_orders
  set provider_payment_id = p_payment_id,
      status = p_status,
      paid_at = case when p_status = 'paid' then coalesce(paid_at, v_now) else paid_at end,
      updated_at = v_now
  where id = v_order.id;

  -- paid_at is the idempotency key: a retried 'paid' event must never grant
  -- a second month. test_mode is fixed at order creation, not taken from the
  -- event, so a forged test flag cannot unlock a real grant (or vice versa).
  if p_status = 'paid' and not p_test and not v_order.test_mode and v_order.paid_at is null then
    select case
      when billing->>'currentPeriodEnd' ~ '^\d{4}-\d{2}-\d{2}T'
      then (billing->>'currentPeriodEnd')::timestamptz
      else null
    end
    into v_period_end
    from mindlarp.users
    where id = v_order.user_id
    for update;

    v_period_end := greatest(coalesce(v_period_end, v_now), v_now) + interval '1 month';

    update mindlarp.users
    set billing = jsonb_build_object(
      'status', 'active',
      'planId', v_order.plan_id,
      'currentPeriodEnd', v_period_end,
      'cancelAtPeriodEnd', false,
      'provider', 'rollypay',
      'paymentId', p_payment_id
    ),
    updated_at = v_now
    where id = v_order.user_id;
  elsif p_status in ('refunded', 'chargeback') then
    update mindlarp.users
    set billing = billing || jsonb_build_object(
      'status', 'inactive',
      'currentPeriodEnd', v_now,
      'cancelAtPeriodEnd', false
    ),
    updated_at = v_now
    where id = v_order.user_id
      and billing->>'paymentId' = p_payment_id;
  end if;

  return true;
end;
$$;

revoke all on function mindlarp.apply_rollypay_event(text, text, text, numeric, text, boolean) from public, anon, authenticated;
grant execute on function mindlarp.apply_rollypay_event(text, text, text, numeric, text, boolean) to service_role;
