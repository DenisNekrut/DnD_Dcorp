# DnD_Dcorp API

NestJS API package. The frontend remains at the repository root; the backend is isolated in `apps/api` so the current Vite workflow remains intact.

## Local setup

1. Copy `.env.example` to `.env` and set a long random `JWT_SECRET`.
2. Set `DATABASE_URL` to the pooled PostgreSQL connection and `DATABASE_URL_UNPOOLED` to the direct connection used by Prisma CLI.
3. Run `npm install` in this directory.
4. Run `npx prisma generate`.
5. Run `npx prisma migrate dev --name init` against a development database.
6. Run `npm run start:dev`.

The API listens on port 3000 by default and exposes routes under `/api`.

## Vercel + Neon Dev

Deploy this folder as a Vercel project with Root Directory `apps/api`. Vercel detects the NestJS entrypoint in `src/main.ts`.

- `DATABASE_URL`: Neon pooled URL (hostname contains `-pooler`) for runtime requests.
- `DATABASE_URL_UNPOOLED`: Neon direct URL for Prisma CLI schema operations.
- `WEB_ORIGIN=https://denisnekrut.github.io`
- `COOKIE_SECURE=true`
- `COOKIE_SAME_SITE=none`
- `JWT_SECRET`: a long random secret stored only in Vercel environment variables.

The `GET /api/health` endpoint executes `SELECT 1` against PostgreSQL and returns a successful response only when the query succeeds. GitHub Actions calls this endpoint on a roughly 14-minute schedule; see [the deployment guide](../../docs/DEPLOYMENT_VERCEL_NEON.md).

## Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Authentication uses Argon2id password hashes and an HttpOnly session cookie. Configure HTTPS and `COOKIE_SECURE=true` in production. Never commit real environment files or secrets.

## Campaigns

- `GET /api/campaigns/discover` — open campaigns visible to authenticated users.
- `GET /api/campaigns/mine` — campaigns owned by or joined by the current user.
- `POST /api/campaigns` — create a campaign.
- `POST /api/campaigns/join/:inviteToken` — request access using an invitation.
- `POST /api/campaigns/:campaignId/apply` — request access using the campaign ID.
- `GET /api/campaigns/:campaignId/requests` — list pending requests for campaign managers.
- `POST /api/campaigns/:campaignId/requests/:membershipId/approve`
- `POST /api/campaigns/:campaignId/requests/:membershipId/reject`
- `POST /api/campaigns/:campaignId/applications?open=true|false`

## Character sheets

All character endpoints require authentication.

- `GET /api/characters/personal` — list personal character templates.
- `POST /api/characters/personal` — create a personal character sheet.
- `PATCH /api/characters/personal/:characterId` — update an owned personal sheet.
- `DELETE /api/characters/personal/:characterId` — delete an owned personal sheet.
- `POST /api/characters/campaigns/:campaignId/from/:characterId` — create an independent campaign copy from an owned personal sheet.
- `GET /api/characters/campaigns/:campaignId` — list campaign character copies for approved members.
- `PATCH /api/characters/campaign-copies/:characterId` — update a campaign copy when permitted.

The character data stores the sheet fields while the API calculates ability modifiers, proficiency bonus, saving throw modifiers, skill modifiers, and passive Perception. Character levels are limited to 1–20 and ability scores to 1–20. Personal templates and campaign copies are separate records, with server-side access checks.

## D&D 5e reference catalogs

The reference catalog is versioned as `5e-2014`. These read-only endpoints supply structured options for character creation and sheet interfaces:

- `GET /api/rules` — catalog index and ruleset version.
- `GET /api/rules/abilities`
- `GET /api/rules/alignments`
- `GET /api/rules/classes` — class identifiers, hit dice, saving throw proficiencies, and skill-choice counts.
- `GET /api/rules/species` — core species identifiers, base speed, size, and language identifiers.
- `GET /api/rules/backgrounds`
- `GET /api/rules/skills` — skill identifiers and governing abilities.
- `GET /api/rules/equipment-categories`
- `GET /api/rules/spell-levels`
- `GET /api/rules/weapons` — weapon groups, damage dice and type, cost, weight, range, and weapon properties.
- `GET /api/rules/armor` — armor category, AC formula, Dexterity cap, Strength requirement, stealth disadvantage, weight, and don/doff time.
- `GET /api/rules/adventuring-gear` — initial set of common adventuring equipment.
- `GET /api/rules/tools` — tool kits with cost, weight, and category.

Catalog entries contain concise game data and identifiers rather than copied rulebook descriptions. Equipment is stored in a separate catalog module. Spell, feature, and subclass records will be added in subsequent increments.
