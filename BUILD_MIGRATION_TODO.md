# TODO: Move production builds to GitHub Actions

Status: v1.0.1 validation/image builds passed; hosted smoke test failed before publication/deploy; infrastructure-image pull/readiness fixes verified on a fresh isolated Docker daemon. Updated: 2026-10-05.

## Goal and current situation

Build Brandsite's frontend and backend images on GitHub-hosted runners, publish them privately to GitHub Container Registry (GHCR), and have OVH pull the exact tested images. The production domain remains `https://cyrusmanatad.com`. Continue sharing Bentadoor's existing PostgreSQL database through the restricted `brandsite_user` role and `brandsite` schema (CI uses its own `brandsite_app` fixture).

The current release workflow runs CI, then rebuilds both images on OVH. A deployment of `v1.0.0` disconnected during frontend TypeScript checking. The VPS has approximately 1.6 GiB RAM and 1 GiB swap. Available RAM dropped to 144 MiB and swap filled; Next.js and a PHP-extension compiler were running concurrently. Cyrus stopped the confirmed Brandsite build processes. Available RAM recovered to 962 MiB and swap usage fell to 286 MiB. No recent kernel OOM kill or reboot was reported; severe memory pressure was observed, but the exact cause of the SSH disconnect is unproven.

Do not rerun the existing server-build deployment while this migration is pending. Workflow prerequisite diagnostics and SSH keepalives have already been added locally; inspect Git status before starting and preserve those edits. A successful live Brandsite deployment has not been confirmed.

## Proposed release flow

`Release/manual tag → validate exact commit → build images on GitHub → test built images → publish → capture digests → SSH to OVH → pull → verify isolation → backup → migrate → start → check HTTP → record successful deployment`

Build each production image once per release, then test and publish that artifact. Pull-request validation must not publish images or receive production credentials. Keep deployment concurrency with cancellation disabled, and retain the production environment gate.

## 1. Confirm prerequisites before editing

- [x] Read `AGENTS.md`, `PROJECT_CONTEXT.md`, `README.md`, and applicable frontend/backend instructions.
- [x] Inspect current workflows, Dockerfiles, `.dockerignore` files and production Compose. Confirm the actual private GitHub repository name and lowercase GHCR image namespace.
- [x] Check VPS architecture (`uname -m`) and build for that platform; use `linux/amd64` only if confirmed. Verify Compose supports the intended environment-file and pull options.
- [ ] Recheck `free -h`, `uptime`, `docker ps`, and free disk space. Confirm no lingering builds or queued old deploy jobs remain. Do not kill unrelated processes or restart Docker globally.
- [x] Confirm `/opt/brandsite` is a clean checkout accessible to `cyrusadmin`; verify `git ls-remote origin HEAD` using its existing read-only GitHub key.
- [x] Validate ignored `.env.prod` without printing values. Confirm a permanent nonempty APP_KEY, the dedicated database password, existing database name, external network, and `SITE_URL`.
- [x] Confirm the database role/schema exist and the HTTPS edge configuration, DNS, and certificate are ready. Public application health still requires deployment.

## 2. Set up private registry access

- [ ] Choose separate backend/frontend package names, for example `ghcr.io/cyrusmanatad/brandsite-backend` and `ghcr.io/cyrusmanatad/brandsite-frontend`, after checking availability.
- [ ] Keep packages private and link them to this repository. Grant publication jobs `contents: read` and `packages: write`; authenticate them using their repository `GITHUB_TOKEN`.
- [ ] For persistent VPS pulls, provision a classic PAT with `read:packages` from an account allowed to read both packages. Check applicable organization authorization requirements. Do not grant publication/deletion permissions unnecessarily.
- [ ] Log in as the same VPS user used by deployment using `docker login ghcr.io --username USER --password-stdin`. Protect Docker's credential configuration; never place the token in tracked files, command arguments or workflow output.
- [ ] Test access to both published packages. Document renewal/revocation and recovery from an expired token. SSH keys for Actions → VPS and VPS → GitHub do not authenticate GHCR pulls.

GitHub documents registry authentication, private package access and digest-based pulls in its [Container registry guide](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry).

## 3. Build and validate images on GitHub

- [x] Update `.github/workflows/ci.yml` and `.github/workflows/deploy.yml`, or introduce a reusable image workflow under `.github/workflows/` if that keeps responsibilities clear.
- [x] Resolve the selected tag once and pass the validated full commit SHA through all jobs. Check out that SHA for each image build; reject a changed tag on the VPS.
- [x] Retain backend PHPUnit/PostgreSQL isolation tests, public-table preservation checks, frontend lint and TypeScript checks. Adjust release frontend validation so it uses the production Docker build rather than performing a redundant separate Next.js build.
- [ ] Build the existing Dockerfiles with Docker Buildx on hosted runners. Set the frontend build argument `SITE_URL=https://cyrusmanatad.com`; Next.js metadata uses it at build time.
- [x] Keep `LARAVEL_API_URL` runtime-only and internal. Never supply APP_KEY, production DB credentials, inquiry records or SSH keys to a build or cache.
- [x] Use separate cache scopes for backend/frontend; choose maintained action versions and supported cache tooling when implementing. See [Docker's GitHub Actions cache guidance](https://docs.docker.com/build/ci/github-actions/cache/).
- [x] Confirm build contexts exclude ignored environments, logs, local inquiry storage and generated caches. Reuse backend file-mode normalization, the worker boot check and storage repair entrypoint.
- [x] Smoke-test the built artifacts on an isolated runner network against disposable PostgreSQL. Verify worker readability, NGINX startup, frontend static assets, valid/invalid inquiries, and database schema isolation. Tear down only test resources.
- [ ] Publish tested artifacts with source/revision labels and readable release/commit tags. Record both immutable image digests as workflow outputs; production must deploy digests, not mutable `latest` tags. A SHA tag alone is still mutable.
- [x] Ensure both artifacts are available before deployment. A failed build/test/publication must never stop production ingress.

## 4. Convert production Compose to pull-only

- [x] Replace the two application `build:` blocks in `docker-compose.prod.yml` with required image references, such as `${BACKEND_IMAGE:?Set backend image digest}` and `${FRONTEND_IMAGE:?Set frontend image digest}`.
- [x] Keep local `compose.yaml` unchanged. Keep Dockerfiles usable for development/CI without adding a build fallback to production.
- [x] Preserve Compose project name `brandsite`, all service names, external network settings and the existing `backend_storage` volume identity. Renaming the project/volume could hide existing data.
- [x] Preserve database/environment configuration, runtime entrypoint, restart policies, internal API routing and NGINX health checks. Do not introduce a PostgreSQL service or database volume.
- [x] Store selected image references in a separate ignored release environment file, for example `.env.images`; keep `.env.prod` for permanent app configuration. Validate required references before changing running services.
- [x] Record the commit, both digests and deployment timestamp in a private release manifest. Retain previous successful manifests/config revisions for rollback; account for first deployment having no prior successful release.

## 5. Change the SSH deployment sequence

- [x] Keep SSH host verification, keepalives, clean-checkout checks, clear failure messages, `set -Eeuo pipefail`, and the completion marker checked by the runner.
- [x] Accept validated image references as safe structured arguments; validate registry/repository/digest formats before remote use. Do not pass registry tokens in SSH arguments.
- [x] Fetch/check out the validated commit so mounted NGINX configuration matches the images. Preserve the previous successful configuration revision and image manifest first.
- [x] Pull both app images plus NGINX and database-tools before stopping Brandsite ingress. Ensure sufficient disk space. Set explicit pull/error behavior and use `up --no-build` to prevent accidental server compilation.
- [x] Run the new backend's `production:verify-database` before any migration. Avoid changing a live storage volume's permissions merely for an early check if that could affect running requests; design the preflight volume usage deliberately.
- [x] Stop only Brandsite ingress for the consistent backup; leave Bentadoor and shared PostgreSQL running. Save and validate the Brandsite schema dump and storage archive with private permissions.
- [x] Migrate using the selected backend digest and `--force --no-interaction`. Never use fresh migrations, seeders or PHPUnit against production.
- [x] Start the three Brandsite services using the selected digests. Avoid unnecessary duplicate runtime containers on this small VPS.
- [x] Retain `< /dev/null` on non-import Docker commands inside the SSH heredoc; intentional imports must read their explicit files.
- [x] Verify internal HTTP, database connectivity/isolation, migrations and actual running image digests. Check public homepage, contact, sitemap, robots and a non-writing inquiry validation request.
- [x] Mark the release successful only after all checks pass. On failure, report the failing phase without exposing credentials or submitted inquiry data. Do not claim success based solely on container startup.
- [x] Handle SSH interruption/cancellation explicitly: no success manifest before verification, no untracked ongoing builds, and a documented recovery path if ingress has already stopped.

## 6. Verification and failure exercises

- [x] Validate workflow YAML, GitHub expressions and embedded Bash; use actionlint when available. Validate Compose using dummy credentials without printing rendered secrets.
- [x] Prove production Compose and deployment contain no `build` instruction/command or automatic build fallback.
- [ ] Test release/manual-tag entry points and PR behavior, correct target architecture, reusable workflow outputs and token permissions.
- [ ] Test first deployment, repeated deployment of the same images, a subsequent release and image rollback in an isolated environment.
- [ ] Exercise missing registry permission, missing image, missing APP_KEY, public-schema/admin credentials, changed tag, backup failure, migration failure, HTTP timeout and missing completion marker. Check that failures occur at the appropriate phase.
- [x] Rehearse Brandsite-only backup recovery. Schema recreation needs temporary database CREATE permission; revoke it afterward. Confirm the existing public-table fixture remains unchanged.
- [ ] Measure VPS memory/swap during image pulls and normal operation. Set runtime resource/worker limits only from observations; image pulls still need disk/memory, and two running apps must fit. More RAM remains an option if runtime headroom is insufficient.

## 7. Cutover, rollback and documentation

- [x] Update README production commands from `build` to `pull`/`up --no-build`, and add registry login, image manifests, diagnosis and rollback instructions. Update `.env.prod.example` as needed without committing credentials.
- [ ] Merge tested changes and create a new release tag containing the new workflow and Compose. Do not move `v1.0.0` to another commit. Confirm which workflow revision a manual run uses before selecting an older tag.
- [ ] Publish/test images first, then perform one observed deployment. Compare Bentadoor service availability before/after and confirm the shared database is unaffected.
- [x] For pull/preflight failures, leave running services available. For compatible app failures, restore previous digests plus matching checked-out configuration. Treat schema rollback as a separate decision; do not automatically reverse migrations or restore a database over live writes.
- [x] If schema recovery is needed, keep Brandsite ingress closed, restore only its schema/storage from the selected backup, and run the matching images. Never restore the entire shared database.
- [ ] Retain previous images/manifests and off-server backups. Plan scoped retention for Brandsite build cache/artifacts only; do not run broad Docker system/volume pruning on the shared VPS.
- [ ] Record the verified live state in PROJECT_CONTEXT.md and check off completed items in this file.

## Acceptance criteria

- [ ] OVH deploys tested images by digest without npm, Composer, PHP-extension compilation or Docker builds on the server.
- [ ] A release cannot deploy unvalidated source/images or report success without HTTP/database verification.
- [ ] Registry credentials, permanent application keys and database passwords remain private.
- [ ] Bentadoor stays available; Brandsite migration/backup/recovery stays within its schema and storage.
- [ ] Private-image pull access, first launch, failure recovery and rollback are documented and verified.

## Verification and prerequisite findings (2026-10-05)

Completed checkboxes describe implemented/local-tested behavior, not a successful live deployment. Hosted publication and registry-backed deployment remain unchecked until observed.

- Repository is private `cyrusmanatad/brandsite`; local tree was clean at start. Existing diagnostic/keepalive changes were already committed and are retained.
- Read-only SSH succeeded using the local `github_actions_brandsite` key. VPS is x86_64 with Compose 5.5.1; about 1.0 GiB available RAM, 270 MiB swap used, 15 GiB free disk. Existing Bentadoor services are running; no Brandsite containers are running. Checkout is clean and GitHub read access works. No server configuration was changed.
- `.env.prod` is mode 600 with a valid permanent AES-256 key and correct SITE_URL. Cyrus provisioned brandsite_user and its brandsite schema in bentador_db, then corrected the environment. Authenticated read-only SQL confirms role/password/database, search path, schema USAGE/CREATE privileges, no administrator attributes and no public-table read/write access.
- Follow-up: GHCR login is present for the deployment user after Cyrus completed setup. Package availability/privacy/permissions and actual private-image pulls still need verification; no images were published.
- Follow-up: root-domain HTTP/HTTPS blocks are present in edge NGINX; Cyrus reported a successful reload. The existing Cloudflare Origin certificate covers `cyrusmanatad.com` and `*.cyrusmanatad.com`. Public DNS/HTTPS now returns 502 with valid TLS while the Brandsite upstream is absent; successful application routing still needs deployment. The edge joins the shared Bentadoor network.
- New scripts: `.github/scripts/deploy-remote.sh`, `smoke-images.sh`, and `test-deployment.py`. Production is pull-only; source is resolved once and both tested artifacts must publish before the gated SSH job. Required application references are digests.
- Passed: actionlint 1.7.12, Bash syntax, dummy Compose validation, frontend lint/type generation/TypeScript, both local production Docker builds, all 21 PostgreSQL backend tests (87 assertions), loaded-image HTTP/inquiry/static-asset checks and schema/storage restore with unchanged public fixture.
- Mocked failure tests cover missing/invalid APP_KEY, administrator-role configuration, public-table access, moved tag, registry denial/missing image, revision mismatch, backup/storage archive failure, migration failure, internal/public HTTP failure, running-image mismatch and missing completion marker. These prove script phase ordering; they do not replace a hosted Actions/real private-registry rehearsal.
- Passed local subsequent-image/rollback rehearsal using retained local image pairs; no production database rollback or server deployment is attempted.
- Still required: GHCR publication + private pull verification; successful public application responses; new migration-containing release; hosted end-to-end verification; observed first launch and runtime memory checks.

## Resume instructions

Inspect the current migration diff and the findings above. Finish registry/VPS prerequisites and hosted validation before a production attempt. Do not rerun the old v1.0.0 server-build workflow or move that tag. Local implementation is ready for review; image publication, production deploy and server configuration changes have not occurred.

Database follow-up complete: brandsite_user authenticates in bentador_db with the configured password and resolves to brandsite, with no administrator or public-table access. Local role defaults/documentation are updated; deployment accepts the configured role and verifies its privileges rather than requiring the old role name.

Hosted v1.0.1 run 37324963858: backend/frontend validation and both image builds passed. Smoke startup failed with missing nginx:alpine because up --pull never assumed a cached infrastructure image. The fix explicitly pulls only brandsite-nginx and database-tools before testing, preserving the loaded app images. A fresh isolated daemon also exposed a PostgreSQL initialization-server race; readiness now requires the final TCP listener and an explicit timeout. Publication and deploy jobs were skipped. Merge the fix and use a new tag such as v1.0.2, leaving v1.0.1 unchanged.

Follow-up verification passed on a fresh Docker-in-Docker daemon with no cached nginx:alpine image: explicit infrastructure pulls, final TCP PostgreSQL readiness, migrations, HTTP/static assets, invalid/valid inquiries and scoped schema/storage recovery. Temporary test containers, networks and volumes were removed. Bash/actionlint checks also passed.
