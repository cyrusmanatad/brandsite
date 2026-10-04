# Cyrus Manatad — Brand website

A local development project for a service website aimed at local businesses: business websites and custom inventory, sales, booking, and operational applications.

## Continuing with Codex

Open the `/home/cyrusadmin/brandsite` project folder in the next session. [AGENTS.md](AGENTS.md) directs agents to read [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md), which records the business purpose, confirmed project attribution, approved visual decisions, implementation map, and current status. Keep the context updated when lasting decisions change.

## Structure

- `frontend/`: Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4.
- `backend/`: Laravel 13 inquiry API, validation, database migration, and feature tests.
- `compose.yaml`: PostgreSQL 16 for local development, bound to localhost on port 5439.

## Run locally

The project was initialized with installed dependencies and generated local environment files. Start PostgreSQL from this directory:

```bash
docker compose up -d db
```

Start the Laravel server in a terminal:

```bash
cd backend
php artisan migrate
php artisan serve --host=127.0.0.1 --port=8011
```

Start Next.js in another terminal:

```bash
cd frontend
npm run dev -- --hostname 127.0.0.1
```

Visit http://localhost:3000. Next.js proxies form submissions to Laravel from the server; the browser never needs a public Laravel origin.

## Fresh checkout setup

1. Copy the root `.env.example` to `.env`, then set a unique `DB_PASSWORD`.
2. Copy `backend/.env.example` to `backend/.env`; set the same password, run `composer install` and `php artisan key:generate` from `backend/`.
3. Copy `frontend/.env.example` to `frontend/.env.local`; run `npm ci` from `frontend/`.
4. Start the database, run migrations, and start both servers as above.

## Content and inquiries

Edit shared services, selected projects, process steps, and FAQs in `frontend/src/lib/content.ts`. Homepage and biography copy live in their page files. The project screenshots and profile photograph came from Cyrus’s existing portfolio. GynePro, pH Care, Lactezin, and Fortima are labeled professional projects; the vendor platform and trading application are labeled personal projects.

Inquiries are saved to PostgreSQL with a consent timestamp. The API has no public list or read endpoint. Owner email notifications and an admin interface are not included in this first version. To inspect local inquiries without exposing them through the website:

```bash
docker compose exec db psql -U brandsite -d brandsite -c 'SELECT id, name, email, service, created_at FROM inquiries ORDER BY created_at DESC;'
```

The public form includes a hidden spam trap and server validation. Laravel limits requests by backend-visible IP to 10 per minute; a deployment behind Next.js shares that limit unless trusted proxy/client-IP handling is configured. Add a deployment-aware abuse control before opening the form to high-volume public traffic.

## Verification

```bash
cd frontend
npm run lint
npm run build
npx tsc --noEmit
```

From `backend/`:

```bash
php artisan test --compact
vendor/bin/pint --dirty --format agent
```

Feature tests use SQLite in memory for isolation. The local browser submission was also checked against PostgreSQL. Use a dedicated PostgreSQL test database in CI when PostgreSQL-specific behavior is introduced; never point `RefreshDatabase` at a live database.

## Before deployment

- Select hosting that supports Next.js server routes and Laravel/PHP. This project is not a static export.
- Set `frontend`’s `SITE_URL` to the real HTTPS website origin and `LARAVEL_API_URL` to the backend origin.
- Set Laravel’s `APP_URL`, `APP_ENV=production`, and `APP_DEBUG=false`; use production database credentials and backups.
- Decide on owner notifications or an authenticated inquiry-management interface.
- Confirm contact details, biography, project links, PHP budget ranges, and the privacy notice. Budget ranges are inquiry options, not published service prices.
- There are no fabricated testimonials or project outcome metrics.

No hosting or publication has been configured. Local `.env` files and the generated application key are ignored by Git.
