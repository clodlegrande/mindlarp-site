import { createHash, timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

import { HttpError, dbRequest } from '@/lib/billing-rest';

export const runtime = 'nodejs';

/**
 * Service-account API for adjusting user subscriptions.
 *
 * Server-to-server only: authenticated with a long random bearer token, never
 * with a browser session, and deliberately not CORS-enabled. Every mutation
 * goes through mindlarp.service_set_subscription(), which writes the billing
 * change and its audit row in one transaction.
 *
 *   curl -X POST https://mindlarp.com/api/service/subscriptions \
 *     -H "Authorization: Bearer $MINDLARP_SERVICE_TOKEN" \
 *     -H 'Content-Type: application/json' \
 *     -d '{"action":"grant","email":"user@example.com","planId":"pro",
 *          "months":1,"actor":"ops@mindlarp","reason":"goodwill credit"}'
 */

const PLANS = ['pro', 'plus', 'studio'];
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_LIST_LIMIT = 100;

type Billing = Record<string, unknown>;

interface ServiceBody {
  action?: string;
  userId?: string;
  email?: string;
  planId?: string;
  months?: number;
  actor?: string;
  reason?: string;
  reference?: string;
  limit?: number;
  offset?: number;
}

/** Fixed-length comparison so neither token length nor content leaks by timing. */
function tokenMatches(provided: string, expected: string): boolean {
  const a = createHash('sha256').update(provided).digest();
  const b = createHash('sha256').update(expected).digest();
  return timingSafeEqual(a, b);
}

function authenticate(request: NextRequest) {
  const expected = process.env.MINDLARP_SERVICE_TOKEN;
  if (!expected || expected.length < 32) {
    throw new HttpError(503, 'Service API is not configured.');
  }
  const provided = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ?? '';
  if (!provided || !tokenMatches(provided, expected)) {
    throw new HttpError(401, 'Invalid service token.');
  }
}

async function resolveUser(body: ServiceBody) {
  const userId = typeof body.userId === 'string' ? body.userId.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

  let filter: string;
  if (userId) {
    if (!UUID_RE.test(userId)) throw new HttpError(400, 'userId must be a UUID.');
    filter = `id=eq.${encodeURIComponent(userId)}`;
  } else if (email) {
    // eq, not ilike: '_' and '%' are legal in emails and act as wildcards.
    filter = `email=eq.${encodeURIComponent(email)}`;
  } else {
    throw new HttpError(400, 'Provide userId or email.');
  }

  const { data } = await dbRequest<Array<{ id: string; email: string | null; billing: Billing | null }>>(
    'mindlarp',
    `users?${filter}&select=id,email,billing&limit=2`,
  );
  if (data.length !== 1) throw new HttpError(404, 'No unique MindLarp account matches.');
  return data[0];
}

function requireText(value: unknown, field: string, max: number): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new HttpError(400, `${field} is required.`);
  }
  return value.trim().slice(0, max);
}

export async function POST(request: NextRequest) {
  const json = (data: unknown, status = 200) => NextResponse.json(data, { status });

  try {
    authenticate(request);

    let body: ServiceBody;
    try {
      body = (await request.json()) as ServiceBody;
    } catch {
      throw new HttpError(400, 'Invalid JSON body.');
    }

    if (body.action === 'list') {
      const limit = Math.min(Math.max(Number(body.limit) || 25, 1), MAX_LIST_LIMIT);
      const offset = Math.max(Number(body.offset) || 0, 0);
      const { data, response } = await dbRequest<Array<{ id: string; email: string | null; billing: Billing | null }>>(
        'mindlarp',
        `users?select=id,email,billing,created_at&order=created_at.desc&limit=${limit}&offset=${offset}`,
        { headers: { Prefer: 'count=exact' } },
      );
      const total = Number(response.headers.get('content-range')?.split('/')[1] ?? data.length);
      return json({ users: data, total, limit, offset });
    }

    if (body.action === 'get') {
      const user = await resolveUser(body);
      const [orders, audit] = await Promise.all([
        dbRequest<Array<Record<string, unknown>>>(
          'mindlarp',
          `payment_orders?user_id=eq.${user.id}&select=order_id,plan_id,status,amount_rub,paid_at,created_at&order=created_at.desc&limit=10`,
        ),
        dbRequest<Array<Record<string, unknown>>>(
          'mindlarp',
          `subscription_audit?user_id=eq.${user.id}&select=actor,action,reason,reference,billing_before,billing_after,created_at&order=created_at.desc&limit=20`,
        ),
      ]);
      return json({ user, orders: orders.data, audit: audit.data });
    }

    if (body.action === 'grant' || body.action === 'extend' || body.action === 'revoke') {
      const user = await resolveUser(body);
      const actor = requireText(body.actor ?? 'service-token', 'actor', 120);
      const reason = requireText(body.reason, 'reason', 500);
      const reference = typeof body.reference === 'string' ? body.reference.trim().slice(0, 200) : '';

      let planId: string | null = null;
      let months: number | null = null;
      if (body.action !== 'revoke') {
        months = Number(body.months);
        if (!Number.isInteger(months) || months < 1 || months > 36) {
          throw new HttpError(400, 'months must be an integer between 1 and 36.');
        }
        if (body.planId !== undefined && body.planId !== null) {
          if (!PLANS.includes(String(body.planId))) throw new HttpError(400, 'Unknown plan.');
          planId = String(body.planId);
        } else if (body.action === 'grant') {
          throw new HttpError(400, 'planId is required for grant.');
        }
      }

      const { data } = await dbRequest<{ userId: string; billing: Billing }>(
        'mindlarp',
        'rpc/service_set_subscription',
        {
          method: 'POST',
          body: JSON.stringify({
            p_user_id: user.id,
            p_action: body.action,
            p_plan_id: planId,
            p_months: months,
            p_actor: actor,
            p_reason: reason,
            p_reference: reference,
          }),
        },
      );
      return json({ ok: true, action: body.action, userId: data.userId, billing: data.billing });
    }

    throw new HttpError(400, 'Unsupported action.');
  } catch (error) {
    if (error instanceof HttpError) return json({ error: error.message }, error.status);
    return json({ error: 'Service API error.' }, 500);
  }
}
