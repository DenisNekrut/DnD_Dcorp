# Dev deployment: Vercel + Neon

The frontend stays on GitHub Pages. The NestJS API is deployed separately to Vercel and uses Neon PostgreSQL.

## 1. Create the Neon database

1. Create a Neon project and a development database.
2. In the Neon connection details, copy both connection strings:
   - **Pooled**: the hostname contains `-pooler`. This is the runtime connection.
   - **Direct**: the hostname does not contain `-pooler`. This is used by Prisma CLI for schema changes.
3. Do not commit either URL or paste credentials into issues or chat.

Set these Vercel environment variables:

- `DATABASE_URL` — pooled Neon connection string.
- `DATABASE_URL_UNPOOLED` — direct Neon connection string.
- `JWT_SECRET` — a long, random, private value.
- `NODE_ENV=production`
- `WEB_ORIGIN=https://denisnekrut.github.io`
- `COOKIE_SECURE=true`
- `COOKIE_SAME_SITE=none`
- `JWT_EXPIRES_IN=30d`

The optional map-storage variables remain separate: `S3_ENDPOINT`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, and `S3_PUBLIC_BASE_URL`.

## 2. Create the Vercel API project

1. Import this GitHub repository into Vercel.
2. Set **Root Directory** to `apps/api`.
3. Use the NestJS framework preset and keep the detected build settings. The NestJS entrypoint is `src/main.ts`.
4. Add the environment variables above to the Development environment (and Preview too, if preview deployments should use the Dev database).
5. Deploy. The health endpoint is `https://YOUR-VERCEL-DOMAIN/api/health`.

The health endpoint performs a real PostgreSQL query (`SELECT 1`). It returns HTTP 200 only when the database query succeeds.

## 3. Connect GitHub Pages to Vercel

In GitHub repository Settings → Secrets and variables → Actions → Variables, set:

- `VITE_API_URL` — the Vercel API origin only, for example `https://your-api.vercel.app`, without a trailing slash or `/api`.

The existing Pages workflow injects this variable into the frontend build. Redeploy Pages after setting or changing it.

## 4. Database keep-alive

The workflow `.github/workflows/db-keepalive.yml` runs on a schedule approximately every 14 minutes and can also be started manually. It requests `/api/health`; that endpoint executes `SELECT 1` through Prisma against the pooled Neon URL and the workflow verifies both `status=ok` and `database=connected`.

The workflow uses the existing `VITE_API_URL` repository variable, so no database password is stored in GitHub Actions. If the variable is empty, the scheduled job reports a warning and skips the request.

This ping wakes the Vercel function for the request and causes Neon to wake its compute if it has suspended. It does **not** guarantee that Vercel keeps one serverless instance permanently warm; Vercel may still cold-start a later user request. GitHub scheduled workflows can also start later than their nominal time.

## 5. Apply the schema to a new Dev database

After setting both Neon URLs locally in `apps/api/.env`, run:

```bash
cd apps/api
npm install
npx prisma generate
npx prisma db push
```

Use the direct URL for schema changes. `db push` creates/updates the schema; it does not copy existing records from the former database. If existing user or campaign data must be retained, perform a separate database export/import before switching the frontend to the new API.

## Environment variable reference

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon pooled URL for API runtime |
| `DATABASE_URL_UNPOOLED` | Direct Neon URL for Prisma CLI |
| `VITE_API_URL` | Vercel API origin used by GitHub Pages build |
| `WEB_ORIGIN` | Allowed frontend origin |
| `COOKIE_SECURE` | Must be `true` for cross-site HTTPS cookies |
| `COOKIE_SAME_SITE` | Must be `none` for GitHub Pages → Vercel cookies |
| `JWT_SECRET` | Private session-signing secret |
