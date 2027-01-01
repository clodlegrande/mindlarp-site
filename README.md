# MindLarp — Larp 1 & Larp 1 Coder (Next.js App Router)

Marketing site for **MindLarp**, created by **ClodLeGrande**. Multi-page **Next.js** app featuring **Larp 1** and **Larp 1 Coder**, developer documentation, subscription & API pricing, legal notices, and links to **chat.mindlarp.com**. Static content only — no database, no API routes; billing and accounts live in **mindlarp-chat**.

## Routes

- **`/`** (`src/app/page.tsx`) — Hero, capability stats, model cards, infrastructure overview, and footer.
- **`/models`** (`src/app/models/page.tsx`) — Interactive trace/benchmark inspector and specification matrix for `larp-1` and `larp-1-coder`.
- **`/docs`** (`src/app/docs/page.tsx`) — Quickstart (TypeScript, Python, cURL), model parameters, tool calling, and rate limits.
- **`/pricing`** (`src/app/pricing/page.tsx`) — Four monthly subscription tiers (`Free`, `Pro`, `Plus`, `Studio`) and API token pricing.
- **`/legal/ru/offer`**, **`/legal/ru/privacy`**, **`/legal/en/offer`**, **`/legal/en/privacy`** — Public offer and privacy policy in Russian and English.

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

## Route checks

With the production server running, run `npm test`
from a second terminal. Set `SITE_URL` to check another deployment.
The tests check titles, canonical URLs, Open Graph URLs, legal translations,
payment page indexing directives, pending payment messaging, security headers,
robots.txt and sitemap.xml.

## Production headers

Next.js sets the security headers in `next.config.mjs`. Configure the CDN to
pass them through once. Disable duplicate edge rules for these headers.
Browsers enforce all CSP policies together, so a second policy can block
hydration even when the origin works. Check both cached and uncached responses
and run the route checks with `SITE_URL` set to the public origin.

Static App Router pages require inline hydration scripts and styles.
Inline event handlers are blocked. Only development enables script evaluation.
