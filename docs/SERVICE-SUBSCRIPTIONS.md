# Service account — subscription management

`POST /api/service/subscriptions` lets a trusted backend grant, extend or revoke
a user's plan without going through RollyPay. It is **server-to-server only**:
bearer-token authenticated, no CORS, no browser session involved.

## Setup

1. Apply `supabase/migrations/20261213000000_service_subscription_admin.sql`.
   It creates `mindlarp.subscription_audit` and the
   `mindlarp.service_set_subscription()` function.
2. Generate a token and set it on the server (Vercel env), **not** in any
   `NEXT_PUBLIC_*` variable:

   ```bash
   openssl rand -base64 48
   ```

   ```
   MINDLARP_SERVICE_TOKEN=<generated value>
   ```

   The route refuses to serve unless the token is at least 32 characters.
   Comparison is constant-time over SHA-256 digests.

## Authentication

```
Authorization: Bearer <MINDLARP_SERVICE_TOKEN>
Content-Type: application/json
```

## Actions

Identify the account with `userId` (UUID) **or** `email` (exact match, lowercased).
Mutations require `reason`; `actor` defaults to `service-token` and should name
the operator or system making the change. `reference` is an optional free-form
ticket/order id.

| Action   | Fields                                            | Effect                                                        |
| -------- | ------------------------------------------------- | ------------------------------------------------------------- |
| `list`   | `limit` (≤100), `offset`                            | Page through accounts with their billing record                |
| `get`    | `userId` \| `email`                                 | Billing + last 10 payment orders + last 20 audit entries       |
| `grant`  | `planId`, `months` (1–36), `reason`, `actor`        | Fresh period starting now; `provider: "service"`               |
| `extend` | `months` (1–36), optional `planId`, `reason`        | Adds to the remaining period, never shortens an active one     |
| `revoke` | `reason`, `actor`                                   | `status: "inactive"`, period ends now                          |

`planId` is one of `pro`, `plus`, `studio`. `extend` keeps the current plan when
`planId` is omitted.

### Examples

```bash
# Grant a month of Pro
curl -X POST https://mindlarp.com/api/service/subscriptions \
  -H "Authorization: Bearer $MINDLARP_SERVICE_TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"action":"grant","email":"user@example.com","planId":"pro","months":1,
       "actor":"ops@mindlarp.com","reason":"goodwill credit","reference":"ticket-42"}'

# Extend the current plan by two months
curl -X POST https://mindlarp.com/api/service/subscriptions \
  -H "Authorization: Bearer $MINDLARP_SERVICE_TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"action":"extend","userId":"<uuid>","months":2,
       "actor":"ops@mindlarp.com","reason":"outage compensation"}'

# Revoke
curl -X POST https://mindlarp.com/api/service/subscriptions \
  -H "Authorization: Bearer $MINDLARP_SERVICE_TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"action":"revoke","email":"user@example.com",
       "actor":"ops@mindlarp.com","reason":"chargeback abuse"}'

# Inspect
curl -X POST https://mindlarp.com/api/service/subscriptions \
  -H "Authorization: Bearer $MINDLARP_SERVICE_TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"action":"get","email":"user@example.com"}'
```

## Guarantees

- The billing update and its audit row are written in **one transaction** under
  a `SELECT … FOR UPDATE` row lock, so concurrent service calls cannot interleave.
- `mindlarp.subscription_audit` is append-only from the API's perspective and
  records actor, action, reason, reference and the before/after billing JSON.
- The function is `security invoker`, executable only by `service_role`;
  `anon` and `authenticated` have no rights on it or on the audit table.
- Extending computes `greatest(currentPeriodEnd, now()) + months` inside the
  database, so a stale read cannot shorten a subscription.
- Service-managed records carry `managedBy: "service"`. A later RollyPay
  `payment.paid` still overwrites billing through `apply_rollypay_event()`, and a
  `refunded`/`chargeback` event only deactivates when `billing.paymentId` matches.

## Operational notes

- Rotate the token by setting a new value and redeploying; there is no token
  table, so rotation is immediate and invalidates the old token.
- The chat reads the same `mindlarp.users.billing` record directly from the
  shared database, so a service grant takes effect on the next chat request
  without any chat-side change.
- Never expose this token to the chat frontend or to Supabase client code.
