#!/usr/bin/env bash
# Only disposable resources with this unique prefix are touched.
set -Eeuo pipefail
: "${BACKEND_IMAGE:?Provide the locally built backend image}"
: "${FRONTEND_IMAGE:?Provide the locally built frontend image}"
project="brandsite-smoke-${GITHUB_RUN_ID:-local}-$$"
workspace=$(mktemp -d)
network="$project-network"
postgres="$project-postgres"
cleanup() {
  status=$?
  docker compose -p "$project" --env-file "$workspace/env" -f docker-compose.prod.yml -f "$workspace/override.yml" down --volumes --remove-orphans >/dev/null 2>&1 || true
  docker rm -f "$postgres" >/dev/null 2>&1 || true
  docker network rm "$network" >/dev/null 2>&1 || true
  rm -rf "$workspace"
  exit "$status"
}
trap cleanup EXIT
cat > "$workspace/env" <<EOF
SITE_URL=https://cyrusmanatad.com
APP_KEY=base64:$(openssl rand -base64 32)
DB_DATABASE=brandsite_smoke
DB_USERNAME=brandsite_app
DB_PASSWORD=smoke-only-password
DB_HOST=$postgres
BENTADOOR_NETWORK=$network
BACKEND_IMAGE=$BACKEND_IMAGE
FRONTEND_IMAGE=$FRONTEND_IMAGE
EOF
cat > "$workspace/override.yml" <<'EOF'
services:
  brandsite-nginx:
    ports:
      - "127.0.0.1::80"
EOF
compose=(docker compose -p "$project" --env-file "$workspace/env" -f docker-compose.prod.yml -f "$workspace/override.yml")
# Fresh runners need infrastructure images; keep loaded app artifacts untouched.
"${compose[@]}" --profile tools pull --policy missing brandsite-nginx database-tools
docker network create "$network" >/dev/null
docker run -d --name "$postgres" --network "$network" -e POSTGRES_DB=brandsite_smoke -e POSTGRES_PASSWORD=smoke-admin-password postgres:16-alpine >/dev/null
# The initialization server accepts Unix-socket requests before its final restart.
postgres_ready=false
for attempt in {1..60}; do
  if docker exec "$postgres" pg_isready -h 127.0.0.1 -U postgres -d brandsite_smoke >/dev/null 2>&1; then
    postgres_ready=true
    break
  fi
  sleep 1
done
if [ "$postgres_ready" != true ]; then
  echo 'Disposable PostgreSQL did not become ready within 60 seconds.' >&2
  exit 1
fi
docker exec -i "$postgres" psql -U postgres -d brandsite_smoke -v ON_ERROR_STOP=1 <<'SQL'
CREATE ROLE brandsite_app LOGIN PASSWORD 'smoke-only-password';
CREATE SCHEMA brandsite AUTHORIZATION brandsite_app;
CREATE TABLE public.inquiries (marker text PRIMARY KEY);
INSERT INTO public.inquiries VALUES ('existing-bentadoor-data');
SQL
"${compose[@]}" config --quiet
"${compose[@]}" run --rm --no-deps -T --user www-data --entrypoint php brandsite-backend artisan --version
"${compose[@]}" run --rm --no-deps -T brandsite-backend php artisan production:verify-database --no-interaction
"${compose[@]}" run --rm --no-deps -T brandsite-backend php artisan migrate --force --no-interaction
"${compose[@]}" up -d --no-build --pull never brandsite-backend brandsite-mail brandsite-scheduler brandsite-frontend brandsite-nginx
"${compose[@]}" exec -T brandsite-mail php artisan --version
"${compose[@]}" exec -T brandsite-scheduler php artisan schedule:list --no-interaction < /dev/null | grep -F 'model:prune'
port=$("${compose[@]}" port brandsite-nginx 80)
origin="http://$port"
for attempt in {1..40}; do
  if curl --fail --silent --output "$workspace/home" "$origin/"; then break; fi
  sleep 2
done
for path in / /contact /sitemap.xml /robots.txt; do
  curl --fail --silent --show-error --output /dev/null "$origin$path"
done
asset=$(python3 - "$workspace/home" <<'PY'
import re, sys
html=open(sys.argv[1]).read()
print(re.search(r'(?:src|href)="([^" ]*/_next/static/[^" ]+)"', html).group(1))
PY
)
curl --fail --silent --show-error --output /dev/null "$origin$asset"
test "$(curl --silent --show-error --output "$workspace/invalid" --write-out '%{http_code}' -H 'Content-Type: application/json' -H 'Origin: https://cyrusmanatad.com' --data '{}' "$origin/api/inquiries")" = 422
python3 - "$workspace/invalid" <<'PY'
import json, sys
assert {'name', 'email', 'service', 'message', 'consent'} <= json.load(open(sys.argv[1]))['errors'].keys()
PY
test "$(curl --silent --show-error --output "$workspace/valid" --write-out '%{http_code}' -H 'Content-Type: application/json' -H 'Origin: https://cyrusmanatad.com' --data '{"name":"Smoke Test","email":"smoke@example.com","service":"website","message":"Disposable image validation inquiry for CI only.","consent":"yes","website":""}' "$origin/api/inquiries")" = 201
python3 - "$workspace/valid" <<'PY'
import json, sys
assert json.load(open(sys.argv[1])) == {'message': 'Your project inquiry has been received.'}
PY
"${compose[@]}" exec -T --user www-data brandsite-backend php artisan production:verify-database --no-interaction
test "$(docker exec "$postgres" psql -U postgres -d brandsite_smoke -Atc 'SELECT count(*) FROM brandsite.inquiries')" = 1
test "$(docker exec "$postgres" psql -U postgres -d brandsite_smoke -Atc 'SELECT marker FROM public.inquiries')" = existing-bentadoor-data
# Exercise schema-only recovery, retaining the unrelated public fixture.
"${compose[@]}" run --rm --no-deps -T database-tools pg_dump --format=custom --schema=brandsite > "$workspace/schema.dump"
"${compose[@]}" run --rm --no-deps -T database-tools pg_restore --list < "$workspace/schema.dump" >/dev/null
"${compose[@]}" stop brandsite-scheduler brandsite-mail brandsite-nginx
"${compose[@]}" run --rm --no-deps -T --entrypoint tar brandsite-backend -C /var/www/html/storage -czf - . > "$workspace/storage.tgz"
tar -tzf "$workspace/storage.tgz" >/dev/null
docker exec "$postgres" psql -U postgres -d brandsite_smoke -v ON_ERROR_STOP=1 -c 'GRANT CREATE ON DATABASE brandsite_smoke TO brandsite_app'
"${compose[@]}" run --rm --no-deps -T database-tools pg_restore --dbname=brandsite_smoke --exit-on-error --clean --if-exists --no-owner --no-privileges < "$workspace/schema.dump"
docker exec "$postgres" psql -U postgres -d brandsite_smoke -v ON_ERROR_STOP=1 -c 'REVOKE CREATE ON DATABASE brandsite_smoke FROM brandsite_app'
"${compose[@]}" run --rm --no-deps -T --entrypoint tar brandsite-backend -C /var/www/html/storage -xzf - < "$workspace/storage.tgz"
"${compose[@]}" run --rm --no-deps -T brandsite-backend php artisan production:verify-database --no-interaction
test "$(docker exec "$postgres" psql -U postgres -d brandsite_smoke -Atc 'SELECT count(*) FROM brandsite.inquiries')" = 1
test "$(docker exec "$postgres" psql -U postgres -d brandsite_smoke -Atc 'SELECT marker FROM public.inquiries')" = existing-bentadoor-data
"${compose[@]}" up -d --no-build --pull never brandsite-backend brandsite-mail brandsite-scheduler brandsite-frontend brandsite-nginx
"${compose[@]}" run --rm --no-deps -T brandsite-backend php artisan migrate --force --no-interaction
# Optional local failure/release rehearsal with another retained image pair.
if [ -n "${PREVIOUS_BACKEND_IMAGE:-}" ] && [ -n "${PREVIOUS_FRONTEND_IMAGE:-}" ]; then
  selected_backend=$BACKEND_IMAGE
  selected_frontend=$FRONTEND_IMAGE
  for selection in previous selected previous; do
    if [ "$selection" = previous ]; then
      export BACKEND_IMAGE=$PREVIOUS_BACKEND_IMAGE FRONTEND_IMAGE=$PREVIOUS_FRONTEND_IMAGE
    else
      export BACKEND_IMAGE=$selected_backend FRONTEND_IMAGE=$selected_frontend
    fi
    "${compose[@]}" up -d --no-build --pull never --force-recreate brandsite-backend brandsite-mail brandsite-scheduler brandsite-frontend brandsite-nginx
    port=$("${compose[@]}" port brandsite-nginx 80)
    for attempt in {1..40}; do
      if curl --fail --silent --output /dev/null "http://$port/"; then break; fi
      sleep 1
    done
    curl --fail --silent --show-error --output /dev/null "http://$port/contact"
    "${compose[@]}" exec -T --user www-data brandsite-backend php artisan production:verify-database --no-interaction
    for component in backend frontend; do
      reference_var="${component^^}_IMAGE"
      container=$("${compose[@]}" ps -q "brandsite-$component")
      test "$(docker inspect "$container" --format '{{.Image}}')" = "$(docker image inspect "${!reference_var}" --format '{{.Id}}')"
    done
    test "$(docker exec "$postgres" psql -U postgres -d brandsite_smoke -Atc 'SELECT count(*) FROM brandsite.inquiries')" = 1
    test "$(docker exec "$postgres" psql -U postgres -d brandsite_smoke -Atc 'SELECT marker FROM public.inquiries')" = existing-bentadoor-data
  done
fi
printf '%s\n' 'Built image smoke tests and scoped recovery passed.'
