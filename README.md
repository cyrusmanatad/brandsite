# Cyrus Manatad — Brand website

A service website aimed at local businesses: business websites and custom inventory, sales, booking, and operational applications.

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

## Production: cyrusmanatad.com

Production uses Next.js, PHP-FPM and NGINX in `docker-compose.prod.yml`. It joins Bentadoor’s existing Docker network and PostgreSQL **database**, using an isolated `brandsite` schema and restricted `brandsite_app` login. No additional database server, database, or PostgreSQL volume is created. Local `compose.yaml` remains independent.

### One-time database preparation

On the VPS, open an administrator session in the existing database. Replace the two placeholders with Bentadoor’s current settings; do not reuse its administrator credentials in Brandsite:

```bash
docker exec -it bentadoor-postgres psql -U EXISTING_ADMIN -d EXISTING_DATABASE
```

Inside `psql`:

```sql
CREATE ROLE brandsite_app LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE;
\password brandsite_app
CREATE SCHEMA brandsite AUTHORIZATION brandsite_app;
ALTER ROLE brandsite_app SET search_path TO brandsite;
```

The password command prompts securely. The role must be able to connect to the existing database; if CONNECT was revoked from PUBLIC, grant CONNECT on that database to `brandsite_app`. Do not grant access to Bentadoor’s `public` tables. `production:verify-database` blocks deployment if the app role has administrator privileges or public-table access. Existing grants through PUBLIC or inherited roles also count; review any failures before changing shared permissions.

### VPS setup

1. Clone this repository into `/opt/brandsite`, owned by the SSH deployment user. The VPS needs Docker Engine, Compose v2, Git, and enough memory for the Next.js image build. Configure a read-only GitHub deploy key if the repository is private.
2. Copy `.env.prod.example` to `.env.prod` and set mode `600`. Set `DB_DATABASE` to the **same name Bentadoor uses**, `DB_USERNAME=brandsite_app`, and the new role’s password. Keep `SITE_URL=https://cyrusmanatad.com`. Use single-quoted dotenv values if a password contains `$` or `#`.
3. Confirm the shared network name with `docker inspect bentadoor-postgres --format '{{json .NetworkSettings.Networks}}'`. Set `BENTADOOR_NETWORK` accordingly; its default assumes Bentadoor’s project/network names. PostgreSQL and the existing HTTPS edge proxy must both join this network.
4. Generate a permanent application key locally with `php artisan key:generate --show` from `backend/`, then copy it directly into the VPS environment file. Never commit or print it in deployment logs. Do not rotate it on every release.
5. Point the domain’s DNS at the VPS and add a TLS virtual host to the existing edge proxy. Keep Bentadoor’s virtual host intact. Proxy Brandsite to `brandsite-nginx:80`; port 8080 is the internal Laravel gateway and must not be publicly forwarded. This Compose file publishes no host ports.

Example HTTPS edge location, inside the domain’s existing certificate-enabled `server` block:

```nginx
server_name cyrusmanatad.com;
resolver 127.0.0.11 valid=10s ipv6=off;
location / {
    set $brandsite http://brandsite-nginx:80;
    proxy_pass $brandsite;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto https;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header Connection "";
    proxy_buffering off;
}
```

This DNS resolver example assumes the edge is a Docker container on the shared network. Configure the certificate for `cyrusmanatad.com`, an HTTP-to-HTTPS redirect, test the edge configuration, and reload it. Dynamic resolution handles container replacement without stale upstream addresses.

### GitHub Actions

The workflows follow Bentadoor’s release/SSH process. Configure repository secrets `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, and `VPS_KNOWN_HOSTS` (a verified SSH host-key entry), plus the GitHub `production` environment. If environment approvals are enabled, approve the deployment there. Production app/database credentials stay exclusively in the VPS `.env.prod`.

Publish a GitHub release or run **Deploy Production** manually with a release tag. CI checks PHP tests against a disposable PostgreSQL database with a pre-existing public table, frontend lint/build/types, and Compose configuration. Deployment checks the validated commit, builds images before stopping Brandsite ingress, verifies database permissions, backs up only `brandsite` and its storage, migrates, starts containers, and checks internal and public HTTP responses. Bentadoor containers are never stopped. PHP file modes are normalized in the image and runtime storage permissions are repaired at startup.

For an initial manual startup after the same preparation:

```bash
cd /opt/brandsite
docker compose --env-file .env.prod -f docker-compose.prod.yml build
docker compose --env-file .env.prod -f docker-compose.prod.yml run --rm brandsite-backend php artisan production:verify-database
docker compose --env-file .env.prod -f docker-compose.prod.yml run --rm brandsite-backend php artisan migrate --force
docker compose --env-file .env.prod -f docker-compose.prod.yml up -d brandsite-backend brandsite-frontend brandsite-nginx
```

### Backups and recovery

Each workflow saves private pre-migration `.dump` and `.storage.tgz` files under `/opt/brandsite/backups`. Copy backups to secure off-server storage and establish retention; deployment does not prune them. A shared database means PostgreSQL availability and disk capacity affect both applications.

A failed migration leaves Brandsite ingress stopped for investigation. Inspect `docker compose --env-file .env.prod -f docker-compose.prod.yml ps -a` and restricted server logs. Do not restore Bentadoor’s whole database to roll back Brandsite. To restore a selected Brandsite backup, stop **only Brandsite’s** nginx/frontend/backend, then restore using its dedicated role. Recreating the schema requires temporary CREATE permission on the existing database: have the database administrator grant `CREATE ON DATABASE EXISTING_DATABASE TO brandsite_app` for the recovery, then revoke it immediately afterward. The role retains no privileges on Bentadoor's public tables. If newer migrations introduced objects absent from the backup, have the administrator recreate **only** the `brandsite` schema before restoring; do not remove `public`.

```bash
docker compose --env-file .env.prod -f docker-compose.prod.yml run --rm --no-deps -T database-tools sh -c 'exec pg_restore --dbname="$PGDATABASE" --exit-on-error --clean --if-exists --no-owner --no-privileges' < backups/SELECTED.dump
```

Restore the matching storage archive using the matching release's backend image:

```bash
docker compose --env-file .env.prod -f docker-compose.prod.yml run --rm --no-deps -T brandsite-backend tar -C /var/www/html/storage -xzf - < backups/SELECTED.dump.storage.tgz
```

Check out and build the matching application release, clear stale Laravel runtime caches with `php artisan optimize:clear` through the backend container, then restart the three services. Never run `migrate:fresh`, seeders, or PHPUnit against production. Test recovery in a disposable database before relying on the backups.

The production configuration is prepared; deployment, DNS/TLS, database provisioning and GitHub secrets still require server/account setup. Owner inquiry notifications and an authenticated management interface remain future work. Confirm public contact details and the privacy notice before launching.
