# MindLarp — Larp 1 & Larp 1 Coder (Next.js App Router)

Multi-page **Next.js** web application for **MindLarp**, created by **ClodLeGrande**. Features **Larp 1** and **Larp 1 Coder**, developer documentation, subscription & API pricing, legal notices, and direct integration with **chat.mindlarp.com**.

## Routes

- **`/`** (`src/app/page.tsx`) — Hero, capability stats, model cards, infrastructure overview, and footer.
- **`/models`** (`src/app/models/page.tsx`) — Interactive trace/benchmark inspector and specification matrix for `larp-1` and `larp-1-coder`.
- **`/docs`** (`src/app/docs/page.tsx`) — Quickstart (TypeScript, Python, cURL), model parameters, tool calling, and rate limits.
- **`/pricing`** (`src/app/pricing/page.tsx`) — Four monthly subscription tiers (`Free`, `Pro`, `Plus`, `Studio`) and API token pricing.
- **`/legal/ru/offer`**, **`/legal/ru/privacy`**, **`/legal/en/offer`**, **`/legal/en/privacy`** — Public offer and privacy policy in Russian and English.

## API routes

- **`/api/service/subscriptions`** — service-account API to grant, extend or revoke a user's plan. Bearer-token authenticated (`MINDLARP_SERVICE_TOKEN`), server-to-server only, every change audited. See [docs/SERVICE-SUBSCRIPTIONS.md](docs/SERVICE-SUBSCRIPTIONS.md).

Billing checkout and the RollyPay webhook live in **mindlarp-chat**
(`chat.mindlarp.com/billing` and `/api/webhooks/rollypay`); this property owns
the canonical `mindlarp` schema migrations and the service-account API only.

Required environment: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, optional
`MINDLARP_SERVICE_TOKEN`. See `.env.example`.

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
