#!/usr/bin/env bash
# Sent to bash over SSH; every non-import container command has closed stdin.
set -Eeuo pipefail
phase=arguments
ingress_stopped=false
previous_checkout=
trap 'status=$?; printf "Deployment failed during %s (exit %s).\n" "$phase" "$status" >&2; if [ "$ingress_stopped" = false ] && [ -n "$previous_checkout" ]; then git checkout --detach "$previous_checkout" < /dev/null; fi; exit "$status"' ERR
[[ $# = 4 ]]
release_tag=$1
commit=$2
backend_image=$3
frontend_image=$4
[[ "$release_tag" =~ ^[a-zA-Z0-9][a-zA-Z0-9._/-]*$ ]]
[[ "$commit" =~ ^[a-f0-9]{40}$ ]]
[[ "$backend_image" =~ ^ghcr.io/cyrusmanatad/brandsite-backend@sha256:[a-f0-9]{64}$ ]]
[[ "$frontend_image" =~ ^ghcr.io/cyrusmanatad/brandsite-frontend@sha256:[a-f0-9]{64}$ ]]
printf '%s\n' 'SSH connected; checking VPS prerequisites.'
phase=prerequisites
umask 077
cd /opt/brandsite
exec 9>.deploy.lock
flock -n 9 || { echo 'Another Brandsite deployment holds the lock.' >&2; exit 1; }
test -r .env.prod || { echo 'Missing .env.prod; complete VPS setup.' >&2; exit 1; }
test "$(stat -c %a .env.prod)" = 600
[[ $(uname -m) = x86_64 ]]
test -z "$(git status --porcelain --untracked-files=no)"
previous_checkout=$(git rev-parse HEAD)
mkdir -p releases backups
chmod 700 releases backups
# Keep the last verified image/configuration selection. A first launch has none.
if [ -f releases/current ]; then
  cp releases/current "releases/previous-$(date -u +%Y%m%dT%H%M%SZ)-$$"
fi
phase=checkout
# Fetch tags forcibly so a moved tag is detected against the validated commit.
git fetch --force origin "refs/tags/$release_tag:refs/tags/$release_tag" < /dev/null
test "$(git rev-parse "refs/tags/$release_tag^{commit}")" = "$commit"
git checkout --detach "$commit" < /dev/null
candidate=$(mktemp /opt/brandsite/releases/pending.XXXXXX)
printf 'BACKEND_IMAGE=%s\nFRONTEND_IMAGE=%s\n' "$backend_image" "$frontend_image" > "$candidate"
compose=(docker compose --env-file .env.prod --env-file "$candidate" -f docker-compose.prod.yml)
phase=configuration
"${compose[@]}" config --quiet < /dev/null
"${compose[@]}" config --format json < /dev/null | python3 -c '
import base64,json,sys
config=json.load(sys.stdin)
e=config["services"]["brandsite-backend"]["environment"]
if e.get("INQUIRY_NOTIFICATION_TO"):
    mail=config["services"]["brandsite-mail"]["environment"]
    if not mail.get("MAIL_USERNAME") or not mail.get("MAIL_PASSWORD"):
        sys.exit("Inquiry notifications require the Brevo SMTP login and key in .env.prod.")
try:
    key=e.get("APP_KEY", "")
    valid=(key.startswith("base64:") and len(base64.b64decode(key[7:],validate=True))==32
           and bool(e.get("DB_USERNAME")) and bool(e.get("DB_PASSWORD"))
           and e.get("DB_SCHEMA")=="brandsite" and e.get("APP_URL")=="https://cyrusmanatad.com")
except Exception:
    valid=False
if not valid:
    sys.exit("Invalid permanent APP_KEY, dedicated database role/password, schema or SITE_URL; review .env.prod privately.")
'

# Require space before downloads; do not prune anything on this shared server.
test "$(df -Pk . | awk 'NR==2 {print $4}')" -ge 2097152
phase=pull
"${compose[@]}" --profile tools pull --policy always < /dev/null
for component in backend frontend; do
  reference_var="${component}_image"
  reference=${!reference_var}
  test "$(docker image inspect "$reference" --format '{{.Architecture}}' < /dev/null)" = amd64
  test "$(docker image inspect "$reference" --format '{{index .Config.Labels "org.opencontainers.image.revision"}}' < /dev/null)" = "$commit"
done
phase=database-preflight
# Bypass the storage-repair entrypoint before downtime; no live-volume chmod.
"${compose[@]}" run --rm --no-deps -T --user www-data --entrypoint php brandsite-backend artisan production:verify-database --no-interaction < /dev/null
phase=backup
backup="backups/pre-$(date -u +%Y%m%dT%H%M%SZ)-$commit-$$.dump"
"${compose[@]}" stop brandsite-scheduler brandsite-mail brandsite-nginx < /dev/null
ingress_stopped=true
"${compose[@]}" run --rm --no-deps -T database-tools pg_dump --format=custom --schema=brandsite < /dev/null > "$backup"
test -s "$backup"
"${compose[@]}" run --rm --no-deps -T database-tools pg_restore --list < "$backup" > /dev/null
"${compose[@]}" run --rm --no-deps -T --entrypoint tar brandsite-backend -C /var/www/html/storage -czf - . < /dev/null > "$backup.storage.tgz"
tar -tzf "$backup.storage.tgz" > /dev/null
phase=migration
"${compose[@]}" run --rm --no-deps -T brandsite-backend php artisan migrate --force --no-interaction < /dev/null
phase=startup
"${compose[@]}" up -d --no-build --pull never --force-recreate brandsite-backend brandsite-mail brandsite-scheduler brandsite-frontend brandsite-nginx < /dev/null
phase=internal-health
ready=false
for attempt in {1..24}; do
  if "${compose[@]}" exec -T brandsite-nginx sh -ec 'wget -q -T 5 -O /dev/null http://127.0.0.1/; wget -q -T 5 -O /dev/null http://127.0.0.1:8080/up' < /dev/null; then
    ready=true
    break
  fi
  sleep 5
done
test "$ready" = true
"${compose[@]}" exec -T brandsite-mail php artisan --version < /dev/null
"${compose[@]}" exec -T brandsite-scheduler php artisan schedule:list --no-interaction < /dev/null | grep -F 'model:prune'
"${compose[@]}" exec -T --user www-data brandsite-backend php artisan production:verify-database --no-interaction < /dev/null
"${compose[@]}" exec -T --user www-data brandsite-backend php artisan migrate:status --no-interaction < /dev/null
for component in backend frontend; do
  reference_var="${component}_image"
  container=$("${compose[@]}" ps -q "brandsite-$component" < /dev/null)
  test "$(docker inspect "$container" --format '{{.Image}}' < /dev/null)" = "$(docker image inspect "${!reference_var}" --format '{{.Id}}' < /dev/null)"
done
phase=public-health
for path in / /contact /sitemap.xml /robots.txt; do
  curl --fail --silent --show-error --retry 3 --retry-delay 5 --max-time 20 --output /dev/null "https://cyrusmanatad.com$path" < /dev/null
done
# An empty payload records no inquiry. With Turnstile on, the proxy must reject
# it (400) before Laravel; otherwise Laravel validation answers 422.
expected=$("${compose[@]}" config --format json < /dev/null | python3 -c '
import json,sys
e=json.load(sys.stdin)["services"].get("brandsite-frontend",{}).get("environment") or {}
print(400 if e.get("TURNSTILE_SECRET_KEY") else 422)')
status=$(curl --silent --show-error --max-time 20 --output /dev/null --write-out '%{http_code}' -H 'Content-Type: application/json' -H 'Origin: https://cyrusmanatad.com' --data '{}' https://cyrusmanatad.com/api/inquiries < /dev/null)
test "$status" = "$expected"
phase=record-success
manifest="releases/$(date -u +%Y%m%dT%H%M%SZ)-$commit-$$"
cp "$candidate" "$manifest.images"
printf 'COMMIT=%s\nBACKEND_IMAGE=%s\nFRONTEND_IMAGE=%s\nDEPLOYED_AT=%s\nBACKUP=%s\n' "$commit" "$backend_image" "$frontend_image" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$backup" > "$manifest"
cp "$candidate" .env.images.next
mv .env.images.next .env.images
cp "$manifest" releases/current.next
mv releases/current.next releases/current
printf '%s\n' BRANDSITE_DEPLOYMENT_COMPLETE
