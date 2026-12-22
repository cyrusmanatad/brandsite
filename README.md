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

## Optional Google Analytics 4

Create a GA4 Web stream for the public HTTPS domain. Disable Enhanced measurement on that stream to avoid duplicate history-based page views and automatic form tracking. Leave user-provided data collection off. The site includes the Google tag, so installing another tag is unnecessary.

Set the public `G-…` measurement ID as the GitHub Actions repository variable `NEXT_PUBLIC_GA_MEASUREMENT_ID` before building a release. Next.js embeds it in the frontend image at build time. Changing or removing it requires a fresh build and deployment. Leave it empty for local development. Never put a secret or API key in a public variable.

Visitors choose whether to allow analytics and can change that choice in the footer. The site loads the tag after opt-in. It sends `page_view` on known page paths without query strings or fragments and `generate_lead` after the inquiry API accepts a submission. Check both events in GA4 Realtime after deployment and mark `generate_lead` as a key event.

## Optional Cloudflare Web Analytics

In Cloudflare Web Analytics, select the site for `cyrusmanatad.com`. In Manage site, choose **Enable with JS Snippet installation** for a proxied domain. Automatic injection bypasses the website’s consent control. Do not install a second beacon through a separate tag manager.

Copy only the public 32-character hexadecimal `token` from `data-cf-beacon` into the GitHub Actions repository variable `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN`. Never use an account API token. A fresh frontend release applies changes. Leave the variable empty to disable the integration.

The footer offers a shared opt-in for the configured providers. Changing the provider combination asks for a new choice. Withdrawing consent reloads the page to unload Cloudflare’s navigation listeners. After deployment, verify a clean browser loads no beacon before opt-in and one beacon after allowing. Navigate to another page, switch tabs, and check Cloudflare Web Analytics for the visit.

## Content and inquiries

Edit shared services, selected projects, process steps, and FAQs in `frontend/src/lib/content.ts`. Homepage and biography copy live in their page files. The project screenshots and profile photograph came from Cyrus’s existing portfolio. GynePro, pH Care, Lactezin, and Fortima are labeled professional projects; the vendor platform and trading application are labeled personal projects.

Inquiries are saved to PostgreSQL with a consent timestamp. The API has no public list or read endpoint. Owner notifications are optional. There is no admin interface. To inspect local inquiries without exposing them through the website:

```bash
docker compose exec db psql -U brandsite -d brandsite -c 'SELECT id, name, email, service, created_at FROM inquiries ORDER BY created_at DESC;'
```

The public form includes a hidden spam trap, server validation and Cloudflare Turnstile. Laravel limits requests by backend-visible IP to 10 per minute; a deployment behind Next.js shares that limit unless trusted proxy/client-IP handling is configured.

### Turnstile

The form renders a managed Turnstile widget (`appearance: interaction-only`, action `inquiry`) and sends its single-use token as `cf-turnstile-response`. The Next.js proxy verifies the token with Cloudflare's siteverify API, checks the hostname against `SITE_URL`, strips the token and only then forwards the inquiry to Laravel. If Cloudflare cannot be reached, the proxy rejects the inquiry with a 503 (fail closed).

- Public site key: GitHub Actions repository variable `NEXT_PUBLIC_TURNSTILE_SITE_KEY`. It is inlined at build time, so a fresh frontend release applies changes.
- Secret key: `TURNSTILE_SECRET_KEY` in the private production `.env.prod`, passed to the frontend container at runtime. Keep it out of Git and chat. After changing it, recreate only the frontend container.
- Set both together. With no secret the check is off; a secret without a site key in the build rejects every inquiry.
- Locally, leave both blank, or use Cloudflare's always-pass test keys listed in `frontend/.env.example`. Test keys report the hostname `example.com`, so leave `SITE_URL` empty when using them.

### Brevo inquiry notifications

Only new submissions queue email, and only when `INQUIRY_NOTIFICATION_TO` is set. To enable at release, set these in the private production `.env.prod` and verify the privacy notice matches the active settings.

- Set `INQUIRY_NOTIFICATION_TO` to `cyrusmanatad227@gmail.com`.
- Set `MAIL_USERNAME` to the Brevo SMTP login and `MAIL_PASSWORD` to its SMTP key. Keep both out of Git and chat.

Production Compose gives the SMTP credentials only to `brandsite-mail`. This worker runs the backend image, reads the `inquiries` database queue and uses Brevo SMTP with STARTTLS on port 587. Recreate both the backend and worker when changing settings. Messages come from `notifications@cyrusmanatad.com`. Reply-To is the visitor’s address. Clearing the recipient stops new jobs. Pending jobs retain their original recipient.

Delivery retries after one minute and then five minutes. Inspect failed jobs privately with `php artisan queue:failed --no-interaction` inside the worker. After correcting the issue, use `php artisan queue:retry <uuid> --no-interaction` for the affected job. A queue insertion failure leaves the inquiry in PostgreSQL and logs its ID for manual follow-up. No message is queued in that case.

### Inquiry retention

Production Compose runs Laravel’s scheduler in `brandsite-scheduler`. Every day at 00:00 UTC (08:00 in the Philippines), it permanently deletes website inquiry records that have reached three calendar months since `created_at`. Updates do not restart the clock. The first run also covers existing expired records. A missed run catches up at the next scheduled time.

Preview the eligible count from `backend/` against the intended database without deleting records.

```bash
php artisan model:prune --model='App\Models\Inquiry' --pretend --no-interaction
```

The privacy notice covers this database schedule. Cyrus manually deletes inquiry emails in Gmail when they are no longer needed for an active discussion or project. Provider records and backups have separate retention settings. Restoring a backup may restore expired inquiries until the scheduler runs again.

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

Production uses Next.js, PHP-FPM and NGINX in `docker-compose.prod.yml`. It joins Bentadoor’s existing Docker network and PostgreSQL **database**, using an isolated `brandsite` schema and restricted `brandsite_user` login. No additional database server, database, or PostgreSQL volume is created. Local `compose.yaml` remains independent.

### One-time database preparation

On the VPS, open an administrator session in the existing database. Replace the two placeholders with Bentadoor’s current settings; do not reuse its administrator credentials in Brandsite:

```bash
docker exec -it bentadoor-postgres psql -U EXISTING_ADMIN -d EXISTING_DATABASE
```

Inside `psql`:

```sql
CREATE ROLE brandsite_user LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE;
\password brandsite_user
CREATE SCHEMA brandsite AUTHORIZATION brandsite_user;
ALTER ROLE brandsite_user SET search_path TO brandsite;
```

The password command prompts securely. The role must be able to connect to the existing database; if CONNECT was revoked from PUBLIC, grant CONNECT on that database to `brandsite_user`. Do not grant access to Bentadoor’s `public` tables. `production:verify-database` blocks deployment if the app role has administrator privileges or public-table access. Existing grants through PUBLIC or inherited roles also count; review any failures before changing shared permissions.

### VPS setup

1. Clone this repository into `/opt/brandsite`, owned by the SSH deployment user. The VPS needs Docker Engine, Compose v2 or newer, Git, Python 3, curl, util-linux (flock), tar, and disk/memory headroom for image pulls and runtime. Images are built on GitHub runners. Configure a read-only GitHub deploy key if the repository is private.
2. Copy `.env.prod.example` to `.env.prod` and set mode `600`. Set `DB_DATABASE` to the **same name Bentadoor uses**, `DB_USERNAME=brandsite_user`, and the new role’s password. Keep `SITE_URL=https://cyrusmanatad.com`. Use single-quoted dotenv values if a password contains `$` or `#`.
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

Publish a **new** GitHub release containing the migrated workflow or run **Deploy Production** with that new tag. Do not retag `v1.0.0` or rerun its old server-build workflow. A manual run uses the workflow from the selected Actions branch/ref, while its tag input selects the application commit; use a migration-capable workflow and a migration-capable tag.

The workflow resolves the tag once, validates that commit, builds backend/frontend on GitHub with separate Buildx caches, and tests the loaded images on a disposable PostgreSQL network. Release validation uses Docker's Next.js build, plus lint, generated route types and TypeScript checks; normal push/PR CI retains its standalone build. PR jobs never publish or use production credentials. The image job alone has `packages: write` and publishes the exact tested images using `GITHUB_TOKEN`. Both digest outputs must exist before the production-gated SSH job begins.

Target platform defaults to `linux/amd64`, confirmed by VPS `uname -m` on 2026-10-05. `PRODUCTION_PLATFORM` may explicitly select that value. Other architectures require a matching smoke-test runner before changing this workflow. Source/revision labels link packages to `cyrusmanatad/brandsite`; package names are `ghcr.io/cyrusmanatad/brandsite-backend` and `ghcr.io/cyrusmanatad/brandsite-frontend`. Keep both packages private and verify repository/package permissions after their first publication.

### Private GHCR access

As the VPS deployment user, log in with a classic PAT having only `read:packages`, from an account with read access to both private packages. GitHub SSH keys do not provide registry access. Follow [GitHub's Container registry authentication guide](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry), including organization SSO authorization if applicable.

```bash
read -rsp 'GHCR read token: ' ghcr_read_token
printf '\n'
printf '%s' "$ghcr_read_token" | docker login ghcr.io --username cyrusmanatad --password-stdin
unset ghcr_read_token
chmod 700 ~/.docker
chmod 600 ~/.docker/config.json
```

Use an appropriate credential helper if available; Docker otherwise stores reusable credentials in this private configuration. Never commit the token, paste it into Actions logs, or put it in command arguments. Renew an expiring token, repeat login as the same deployment user, and test pulls of both digest references before revoking the old token. A rejected/expired login fails deployment during pull, before ingress stops.

### Digest deployment and release records

`.env.prod` holds permanent application settings. Required `BACKEND_IMAGE` and `FRONTEND_IMAGE` digest references are kept separately in ignored `.env.images`. Production Compose contains no build definitions or build fallback. The remote deployment validates the tag/SHA/digest formats, clean checkout, private environment mode, permanent key, dedicated role, platform, image revision labels and disk space. It pulls all required images before downtime and bypasses the storage-repair entrypoint during the early database check.

Only Brandsite NGINX stops for schema/storage backups. Migration runs against the selected backend; startup uses `up --no-build --pull never`. Internal HTTP, database isolation, migration status, running image identities, public pages and a non-writing inquiry validation request must pass before recording success. Bentadoor services are not stopped.

Private `releases/` contains pending image selections, timestamped successful manifests, matching `.images` files, `current`, and previous selections. Successful manifests record the commit, both digests, timestamp and backup path. `.env.images` and `releases/current` are replaced only after verification; first deployment has no previous successful manifest. Backups and manifests are retained without automatic pruning.

For manual diagnosis after a verified deployment:

```bash
cd /opt/brandsite
docker compose --env-file .env.prod --env-file .env.images -f docker-compose.prod.yml config --quiet
docker compose --env-file .env.prod --env-file .env.images -f docker-compose.prod.yml ps -a
```

For first launch, use the new release workflow; do not improvise a server build. Pending files let you inspect the exact attempted image selection after an interrupted deployment. If SSH disconnects, check whether the deployment lock is still held and whether `releases/current` records the intended commit before retrying. The GitHub completion marker is required even if the remote process succeeded after a disconnect. Preflight failures restore the previous checkout; failures after ingress stops leave recovery to the operator and never automatically reverse migrations or overwrite the database.

### Application image rollback

Choose a previously successful manifest and its matching `.images` file. Confirm migrations are backward compatible with that release before reopening ingress. First launch has no application rollback target. Restore the manifest's exact commit so mounted NGINX configuration matches the selected images. Do not use mutable tags or the legacy build-based Compose revision.

```bash
cd /opt/brandsite
# Replace SELECTED with the timestamped successful manifest basename.
rollback_commit=$(sed -n 's/^COMMIT=//p' releases/SELECTED)
[[ "$rollback_commit" =~ ^[a-f0-9]{40}$ ]] || exit 1
git checkout --detach "$rollback_commit"
rollback_compose=(docker compose --env-file .env.prod --env-file releases/SELECTED.images -f docker-compose.prod.yml)
"${rollback_compose[@]}" config --quiet
"${rollback_compose[@]}" --profile tools pull --policy always
"${rollback_compose[@]}" stop brandsite-scheduler brandsite-mail brandsite-nginx
"${rollback_compose[@]}" run --rm --no-deps -T brandsite-backend php artisan optimize:clear --no-interaction
"${rollback_compose[@]}" up -d --no-build --pull never --force-recreate brandsite-backend brandsite-mail brandsite-scheduler brandsite-frontend brandsite-nginx
```

Repeat the deployment script's database, running-image and internal/public HTTP checks before copying the selected `.images` file to `.env.images` and recording a new verified current manifest. Schema recovery is a separate decision; use the scoped procedure below if application rollback cannot safely use the migrated database.

### Backups and recovery

Each workflow saves private pre-migration `.dump` and `.storage.tgz` files under `/opt/brandsite/backups`. Copy backups to secure off-server storage and establish retention; deployment does not prune them. A shared database means PostgreSQL availability and disk capacity affect both applications.

A failed migration leaves Brandsite ingress stopped for investigation. Inspect `docker compose --env-file .env.prod -f docker-compose.prod.yml ps -a` and restricted server logs. Do not restore Bentadoor’s whole database to roll back Brandsite. To restore a selected Brandsite backup, stop **only Brandsite’s** nginx/frontend/backend, then restore using its dedicated role. Recreating the schema requires temporary CREATE permission on the existing database: have the database administrator grant `CREATE ON DATABASE EXISTING_DATABASE TO brandsite_user` for the recovery, then revoke it immediately afterward. The role retains no privileges on Bentadoor's public tables. If newer migrations introduced objects absent from the backup, have the administrator recreate **only** the `brandsite` schema before restoring; do not remove `public`.

```bash
docker compose --env-file .env.prod --env-file .env.images -f docker-compose.prod.yml run --rm --no-deps -T database-tools sh -c 'exec pg_restore --dbname="$PGDATABASE" --exit-on-error --clean --if-exists --no-owner --no-privileges' < backups/SELECTED.dump
```

Restore the matching storage archive using the matching release's backend image. In these recovery commands, replace `--env-file .env.images` with the selected successful `releases/SELECTED.images` file when restoring another release. For a failed first deployment, use its `releases/pending.*` selection because `.env.images` does not exist yet. Verify the selection matches the backup before importing:

```bash
docker compose --env-file .env.prod --env-file .env.images -f docker-compose.prod.yml run --rm --no-deps -T brandsite-backend tar -C /var/www/html/storage -xzf - < backups/SELECTED.dump.storage.tgz
```

Check out the matching application release and select its retained image digests, clear stale Laravel runtime caches with `php artisan optimize:clear` through the backend container, then restart the three services with `up --no-build --pull never`. Never run `migrate:fresh`, seeders, or PHPUnit against production. Test recovery in a disposable database before relying on the backups.

The pull-only migration is implemented locally. Image publication, private pull access and an observed live deployment are pending. Cyrus created the restricted brandsite_user role and its brandsite schema in bentador_db, and corrected the production database name. Read-only verification confirmed the configured role/password authenticate in bentador_db, resolve to brandsite and have no administrator privileges or public-table access. GHCR login and root-domain edge blocks were confirmed after Cyrus configured them; the existing Cloudflare Origin certificate covers the root domain and wildcard. Public HTTPS currently returns 502 while Brandsite containers are absent; the first deployment must verify successful application responses and actual private-image pulls. An authenticated management interface remains future work. Confirm public contact details and the privacy notice before launching.

Migration verification commands (from the repository root):

```bash
bash -n .github/scripts/deploy-remote.sh .github/scripts/smoke-images.sh
python3 .github/scripts/test-deployment.py
actionlint .github/workflows/ci.yml .github/workflows/deploy.yml
# Provide local image tags built from the production Dockerfiles, never live credentials.
BACKEND_IMAGE=YOUR_LOCAL_BACKEND FRONTEND_IMAGE=YOUR_LOCAL_FRONTEND bash .github/scripts/smoke-images.sh
```

Smoke tests explicitly pull the NGINX and PostgreSQL tools images so fresh runners do not depend on cached infrastructure images. Loaded backend/frontend artifacts are kept unchanged. PostgreSQL readiness checks the final TCP listener rather than the temporary initialization server. Tests create and remove only uniquely named disposable networks, volumes, containers and synthetic inquiries. They exercise schema/storage recovery with temporary CREATE permission, revoke it afterward and confirm the unrelated public-table marker survives. Set `PREVIOUS_BACKEND_IMAGE` and `PREVIOUS_FRONTEND_IMAGE` to a retained local pair to rehearse subsequent image selection and rollback while preserving the inquiry and public fixture. Buildx cache setup follows [Docker's GitHub Actions cache guidance](https://docs.docker.com/build/ci/github-actions/cache/).
