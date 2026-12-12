import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

const plans = {
  pro: { name: 'Pro', amount: 1600 },
  plus: { name: 'Plus', amount: 6600 },
  studio: { name: 'Studio', amount: 16600 },
} as const;

type PlanId = keyof typeof plans;

const ALLOWED_ORIGINS = new Set([
  'https://mindlarp.com',
  'https://www.mindlarp.com',
  'https://chat.mindlarp.com',
]);

const CHECKOUT_WINDOW_MS = 10 * 60 * 1000;
const CHECKOUT_MAX_PENDING = 5;

class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function corsHeaders(request: NextRequest): Record<string, string> {
  const origin = request.headers.get('origin');
  if (!origin || !ALLOWED_ORIGINS.has(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function config() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new HttpError(503, 'Billing database is not configured.');
  return { url: url.replace(/\/$/, ''), key };
}

async function dbRequest<T>(
  schema: 'public' | 'mindlarp',
  path: string,
  init: RequestInit = {},
): Promise<{ data: T; response: Response }> {
  const { url, key } = config();
  let response: Response;
  try {
    response = await fetch(`${url}/rest/v1/${path}`, {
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
  } catch {
    throw new HttpError(503, 'Billing database is temporarily unavailable.');
  }
  const data = (await response.json().catch(() => null)) as T;
  if (!response.ok) {
    throw new HttpError(503, 'Billing database is temporarily unavailable.');
  }
  return { data, response };
}

async function countRows(schema: 'public' | 'mindlarp', path: string): Promise<number> {
  const { response } = await dbRequest<unknown>(schema, path, {
    method: 'HEAD',
    headers: { Prefer: 'count=exact', Range: '0-0' },
  });
  const count = Number(response.headers.get('content-range')?.split('/')[1] ?? 0);
  return Number.isFinite(count) ? count : 0;
}

async function authenticate(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) throw new HttpError(401, 'Authentication required.');
  const { url, key } = config();
  const authResponse = await fetch(`${url}/auth/v1/user`, {
    headers: { apikey: key, Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  if (!authResponse.ok) throw new HttpError(401, 'Session is invalid or expired.');
  const authUser = (await authResponse.json()) as {
    id?: string;
    email?: string;
    email_confirmed_at?: string | null;
  };
  if (!authUser.id) throw new HttpError(401, 'Authenticated user was not found.');

  let links = await dbRequest<Array<{ site_user_id: string; email: string }>>(
    'public',
    `sso_identity_links?auth_user_id=eq.${encodeURIComponent(authUser.id)}&select=site_user_id,email&limit=1`,
  );
  let siteUserId = links.data[0]?.site_user_id;

  // Existing chat accounts can be linked once by an exact, verified email match.
  // Never auto-link an unverified email or an ambiguous canonical account.
  if (!siteUserId) {
    const email = authUser.email?.trim().toLowerCase();
    if (!email || !authUser.email_confirmed_at) {
      throw new HttpError(403, 'Verify your email address before linking your MindLarp account.');
    }

    // eq, not ilike: '_' and '%' are legal in emails and would act as wildcards.
    const candidates = await dbRequest<Array<{ id: string; email: string }>>(
      'mindlarp',
      `users?email=eq.${encodeURIComponent(email)}&select=id,email&limit=2`,
    );
    if (candidates.data.length !== 1) {
      throw new HttpError(409, 'No unique MindLarp account matches this verified email.');
    }

    const canonicalUser = candidates.data[0];
    await dbRequest<unknown>('public', 'sso_identity_links', {
      method: 'POST',
      headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify({
        site_user_id: canonicalUser.id,
        auth_user_id: authUser.id,
        email,
      }),
    });

    links = await dbRequest<Array<{ site_user_id: string; email: string }>>(
      'public',
      `sso_identity_links?auth_user_id=eq.${encodeURIComponent(authUser.id)}&select=site_user_id,email&limit=1`,
    );
    siteUserId = links.data[0]?.site_user_id;
    if (siteUserId !== canonicalUser.id) {
      throw new HttpError(409, 'This MindLarp account is already linked to another chat identity.');
    }
  }

  const users = await dbRequest<Array<{ id: string; email: string; billing: Record<string, unknown> | null }>>(
    'mindlarp',
    `users?id=eq.${encodeURIComponent(siteUserId)}&select=id,email,billing&limit=1`,
  );
  const user = users.data[0];
  if (!user) throw new HttpError(404, 'MindLarp account was not found.');
  return user;
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(request) });
}

export async function POST(request: NextRequest) {
  const cors = corsHeaders(request);
  const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: cors });

  try {
    const user = await authenticate(request);
    const body = (await request.json()) as { action?: string; planId?: string };

    if (body.action === 'billing' || body.action === 'subscription') {
      return json({ billing: user.billing ?? {} });
    }

    if (body.action === 'count_usage_today') {
      const start = new Date();
      start.setUTCHours(0, 0, 0, 0);
      const count = await countRows(
        'mindlarp',
        `usage_events?user_id=eq.${encodeURIComponent(user.id)}&created_at=gte.${encodeURIComponent(start.toISOString())}&select=id`,
      );
      return json({ count });
    }

    if (body.action === 'checkout') {
      if (!body.planId || !Object.hasOwn(plans, body.planId)) {
        return json({ error: 'Unknown subscription plan.' }, 400);
      }
      const planId = body.planId as PlanId;
      const plan = plans[planId];
      const apiKey = process.env.ROLLYPAY_API_KEY;
      if (!apiKey) {
        return json({ error: 'RollyPay is not configured yet.' }, 503);
      }

      const windowStart = new Date(Date.now() - CHECKOUT_WINDOW_MS).toISOString();
      const recentPending = await countRows(
        'mindlarp',
        `payment_orders?user_id=eq.${encodeURIComponent(user.id)}&status=eq.pending&created_at=gte.${encodeURIComponent(windowStart)}&select=id`,
      );
      if (recentPending >= CHECKOUT_MAX_PENDING) {
        return json({ error: 'Too many checkout attempts. Try again in a few minutes.' }, 429);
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
      if (!inserted.data[0]) throw new HttpError(502, 'Could not create a payment order.');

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
        return json({ error: payment.error || 'RollyPay could not create the payment.' }, 502);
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
      return json({ payUrl: payment.pay_url, orderId });
    }

    return json({ error: 'Unsupported action.' }, 400);
  } catch (error) {
    if (error instanceof HttpError) {
      return json({ error: error.message }, error.status);
    }
    return json({ error: 'Billing service error.' }, 500);
  }
}
