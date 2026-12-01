# DnD_Dcorp

## Текущая публикация

Frontend остаётся на GitHub Pages:

https://denisnekrut.github.io/DnD_Dcorp/

Workflow `.github/workflows/deploy-pages.yml` собирает сайт после изменений в `main`. Для подключения API в настройках репозитория GitHub Actions должна быть задана переменная `VITE_API_URL` с адресом API без завершающего слеша и без `/api`. Для GitHub Pages Vite использует базовый путь `/DnD_Dcorp/`.

## Размещение Dev API

Для Dev используется отдельный NestJS API на Vercel и PostgreSQL на Neon:

- Vercel project Root Directory: `apps/api`.
- `DATABASE_URL`: pooled Neon connection string (hostname содержит `-pooler`).
- `DATABASE_URL_UNPOOLED`: direct Neon connection string для Prisma CLI.
- `WEB_ORIGIN=https://denisnekrut.github.io`.
- `COOKIE_SECURE=true` и `COOKIE_SAME_SITE=none` для авторизации между GitHub Pages и Vercel.
- GitHub Actions variable `VITE_API_URL`: origin Vercel API.

Workflow `.github/workflows/db-keepalive.yml` примерно раз в 14 минут вызывает `/api/health`. Health endpoint делает реальный `SELECT 1` в Neon через pooled URL. Это пробуждает базу при запросе, но не гарантирует постоянно прогретый экземпляр serverless-функции Vercel.

Пошаговая настройка: [docs/DEPLOYMENT_VERCEL_NEON.md](docs/DEPLOYMENT_VERCEL_NEON.md).

## Разработка

- Frontend: React + Vite + TypeScript.
- API: NestJS + Prisma + PostgreSQL.
- Игровые механики: правила D&D 5e.
- Интерфейс: тёмная древесная тема портала и песочная тема игрового стола.

Не публикуй секреты и реальные значения переменных окружения в репозитории.
