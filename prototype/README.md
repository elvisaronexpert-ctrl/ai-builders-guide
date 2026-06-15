# AI Builders Guide Cloudflare App

This prototype now runs as a Cloudflare full-stack app:

- React SPA on Vite
- Cloudflare Workers API
- D1 for persistence
- Cookie-based auth with server-side sessions

## Local development

```bash
npm install
npm run db:migrate:local
npm run dev
```

Use `npm run dev` for the local full-stack runtime. This is the path that exposes both the React app and `/api/*` routes together.

## D1 setup

1. Create a D1 database in Cloudflare.
2. Replace `database_id` and `preview_database_id` in [wrangler.jsonc](./wrangler.jsonc).
3. Apply the remote schema:

```bash
npm run db:migrate:remote
```

## Deploy

```bash
npm run deploy
```

The deploy script builds the Cloudflare bundle and then deploys using the generated config in `dist/ai_builders_guide/wrangler.json`.

## API surface

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/session`
- `GET /api/app-state`
- `PUT /api/app-state`
- `GET /api/health`
