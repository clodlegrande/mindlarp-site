# MindLarp — Larp 1 & Larp 1 Coder (Next.js App Router)

Multi-page **Next.js** web application for **MindLarp**, created by **ClodLeGrande**. Features **Larp 1** and **Larp 1 Coder**, developer documentation, subscription & API pricing, legal notices, and direct integration with **chat.mindlarp.com**.

## Routes

- **`/`** (`src/app/page.tsx`) — Hero, capability stats, model cards, infrastructure overview, and footer.
- **`/models`** (`src/app/models/page.tsx`) — Interactive trace/benchmark inspector and specification matrix for `larp-1` and `larp-1-coder`.
- **`/docs`** (`src/app/docs/page.tsx`) — Quickstart (TypeScript, Python, cURL), model parameters, tool calling, and rate limits.
- **`/pricing`** (`src/app/pricing/page.tsx`) — Four monthly subscription tiers (`Free`, `Pro`, `Plus`, `Studio`) and API token pricing.
- **`/legal/ru/offer`**, **`/legal/ru/privacy`**, **`/legal/en/offer`**, **`/legal/en/privacy`** — Public offer and privacy policy in Russian and English.

## API routes

- **`/api/chat-console`** — account bridge for `chat.mindlarp.com`, authenticated with the caller's Supabase access token. Actions: `subscription` / `billing`, `count_usage_today`, `checkout` (creates a RollyPay order), `payment_status` (reconciles the latest order with RollyPay).
- **`/api/webhooks/rollypay`** — RollyPay payment callbacks. Verifies `X-Signature` (HMAC-SHA256 over `timestamp.rawBody` with `ROLLYPAY_SIGNING_SECRET`) and applies events idempotently through `mindlarp.apply_rollypay_event()`.
- **`/api/service/subscriptions`** — service-account API to grant, extend or revoke a user's plan. Bearer-token authenticated (`MINDLARP_SERVICE_TOKEN`), server-to-server only, every change audited. See [docs/SERVICE-SUBSCRIPTIONS.md](docs/SERVICE-SUBSCRIPTIONS.md).

Required environment: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ROLLYPAY_API_KEY`, `ROLLYPAY_SIGNING_SECRET`, optional `ROLLYPAY_TEST_MODE` and `MINDLARP_SERVICE_TOKEN`. See `.env.example`.

Apply `supabase/migrations/` in filename order to the shared Supabase project.

## Development

```bash
npm install
npm run dev
```

Build and start in production:

```bash
npm run build
npm start
```

Contact: `mindlarp.contact@mindlarp.com`
