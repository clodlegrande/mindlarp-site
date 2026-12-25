import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

const plans = {
  pro: { name: 'Pro', amount: 1600 },
  plus: { name: 'Plus', amount: 6600 },
  studio: { name: 'Studio', amount: 16600 },
} as const;

type PlanId = keyof typeof plans;

function config() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Billing database is not configured.');
  return { url: url.replace(/\/$/, ''), key };
}

async function dbRequest<T>(
  schema: 'public' | 'mindlarp',
  path: string,
  init: RequestInit = {},
): Promise<{ data: T; response: Response }> {
  const { url, key } = config();
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      'Accept-Profile': schema,
      'Content-Profile': schema,
      ...(init.headers ?? {}),
    },
    cache: 'no-store',
  });
  const data = (await response.json().catch(() => null)) as T;
  if (!response.ok) {
    throw new Error(
      data && typeof data === 'object' && 'message' in data
        ? String((data as { message: unknown }).message)
        : `Database request failed (${response.status}).`,
    );
  }
  return { data, response };
}

async function authenticate(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) throw new Error('Authentication required.');
  const { url, key } = config();
  const authResponse = await fetch(`${url}/auth/v1/user`, {
    headers: { apikey: key, Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  if (!authResponse.ok) throw new Error('Session is invalid or expired.');
  const authUser = (await authResponse.json()) as { id?: string; email?: string };
  if (!authUser.id) throw new Error('Authenticated user was not found.');

  const links = await dbRequest<Array<{ site_user_id: string; email: string }>>(
    'public',
    `sso_identity_links?auth_user_id=eq.${encodeURIComponent(authUser.id)}&select=site_user_id,email&limit=1`,
  );
  const siteUserId = links.data[0]?.site_user_id;
  if (!siteUserId) throw new Error('MindLarp account link was not found.');

  const users = await dbRequest<Array<{ id: string; email: string; billing: Record<string, unknown> | null }>>(
    'mindlarp',
    `users?id=eq.${encodeURIComponent(siteUserId)}&select=id,email,billing&limit=1`,
  );
  const user = users.data[0];
  if (!user) throw new Error('MindLarp account was not found.');
  return user;
}

export async function POST(request: NextRequest) {
  try {
    const user = await authenticate(request);
    const body = (await request.json()) as { action?: string; planId?: string };

    if (body.action === 'billing' || body.action === 'subscription') {
      return NextResponse.json({ billing: user.billing ?? {} });
    }

    if (body.action === 'count_usage_today') {
      const start = new Date();
      start.setUTCHours(0, 0, 0, 0);
      const { response } = await dbRequest<unknown>(
        'mindlarp',
        `usage_events?user_id=eq.${encodeURIComponent(user.id)}&created_at=gte.${encodeURIComponent(start.toISOString())}&select=id`,
        { method: 'HEAD', headers: { Prefer: 'count=exact', Range: '0-0' } },
      );
      const range = response.headers.get('content-range');
      const count = Number(range?.split('/')[1] ?? 0);
      return NextResponse.json({ count: Number.isFinite(count) ? count : 0 });
    }

    if (body.action === 'checkout') {
      if (!body.planId || !(body.planId in plans)) {
        return NextResponse.json({ error: 'Unknown subscription plan.' }, { status: 400 });
      }
      const planId = body.planId as PlanId;
      const plan = plans[planId];
      const apiKey = process.env.ROLLYPAY_API_KEY;
      if (!apiKey) {
        return NextResponse.json({ error: 'RollyPay is not configured yet.' }, { status: 503 });
      }
      const testMode = process.env.ROLLYPAY_TEST_MODE === 'true' && process.env.VERCEL_ENV !== 'production';
      const orderId = `mlp_${randomUUID()}`;
      const inserted = await dbRequest<Array<{ id: string }>>('mindlarp', 'payment_orders', {
        method: 'POST',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify({
          order_id: orderId,
          user_id: user.id,
          plan_id: planId,
          amount_rub: plan.amount,
          currency: 'RUB',
          status: 'pending',
          test_mode: testMode,
        }),
      });
      if (!inserted.data[0]) throw new Error('Could not create a payment order.');

      const paymentResponse = await fetch('https://rollypay.io/api/v1/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': apiKey,
          'X-Nonce': randomUUID(),
        },
        body: JSON.stringify({
          amount: plan.amount.toFixed(2),
          payment_currency: 'RUB',
          order_id: orderId,
          description: `MindLarp ${plan.name} — 1 month`,
          customer_id: user.id,
          success_redirect_url: 'https://mindlarp.com/pricing?payment=return',
          fail_redirect_url: 'https://mindlarp.com/pricing?payment=failed',
          metadata: { planId, userId: user.id },
          ...(testMode ? { test: true } : {}),
        }),
        cache: 'no-store',
      });
      const payment = (await paymentResponse.json().catch(() => ({}))) as {
        payment_id?: string; pay_url?: string; expires_at?: string; error?: string;
      };
      if (!paymentResponse.ok || !payment.payment_id || !payment.pay_url) {
        await dbRequest('mindlarp', `payment_orders?id=eq.${encodeURIComponent(inserted.data[0].id)}`, {
          method: 'PATCH', body: JSON.stringify({ status: 'creation_failed', updated_at: new Date().toISOString() }),
        }).catch(() => undefined);
        return NextResponse.json({ error: payment.error || 'RollyPay could not create the payment.' }, { status: 502 });
      }
      await dbRequest('mindlarp', `payment_orders?id=eq.${encodeURIComponent(inserted.data[0].id)}`, {
        method: 'PATCH',
        body: JSON.stringify({
          provider_payment_id: payment.payment_id,
          pay_url: payment.pay_url,
          expires_at: payment.expires_at ?? null,
          updated_at: new Date().toISOString(),
        }),
      });
      return NextResponse.json({ payUrl: payment.pay_url, orderId });
    }

    return NextResponse.json({ error: 'Unsupported action.' }, { status: 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Billing service error.';
    const status = /authentication|session/i.test(message) ? 401 : /not found/i.test(message) ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
