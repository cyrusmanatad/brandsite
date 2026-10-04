# TODO: Move production builds to GitHub Actions

Status: planning only; resume implementation when Cyrus returns. Updated: 2026-10-04.

## Goal and current situation

Build Brandsite's frontend and backend images on GitHub-hosted runners, publish them privately to GitHub Container Registry (GHCR), and have OVH pull the exact tested images. The production domain remains `https://cyrusmanatad.com`. Continue sharing Bentadoor's existing PostgreSQL database through the restricted `brandsite_app` role and `brandsite` schema.

The current release workflow runs CI, then rebuilds both images on OVH. A deployment of `v1.0.0` disconnected during frontend TypeScript checking. The VPS has approximately 1.6 GiB RAM and 1 GiB swap. Available RAM dropped to 144 MiB and swap filled; Next.js and a PHP-extension compiler were running concurrently. Cyrus stopped the confirmed Brandsite build processes. Available RAM recovered to 962 MiB and swap usage fell to 286 MiB. No recent kernel OOM kill or reboot was reported; severe memory pressure was observed, but the exact cause of the SSH disconnect is unproven.

Do not rerun the existing server-build deployment while this migration is pending. Workflow prerequisite diagnostics and SSH keepalives have already been added locally; inspect Git status before starting and preserve those edits. A successful live Brandsite deployment has not been confirmed.

## Proposed release flow

`Release/manual tag → validate exact commit → build images on GitHub → test built images → publish → capture digests → SSH to OVH → pull → verify isolation → backup → migrate → start → check HTTP → record successful deployment`

Build each production image once per release, then test and publish that artifact. Pull-request validation must not publish images or receive production credentials. Keep deployment concurrency with cancellation disabled, and retain the production environment gate.

## 1. Confirm prerequisites before editing

- [ ] Read `AGENTS.md`, `PROJECT_CONTEXT.md`, `README.md`, and applicable frontend/backend instructions.
- [ ] Inspect current workflows, Dockerfiles, `.dockerignore` files and production Compose. Confirm the actual private GitHub repository name and lowercase GHCR image namespace.
- [ ] Check VPS architecture (`uname -m`) and build for that platform; use `linux/amd64` only if confirmed. Verify Compose supports the intended environment-file and pull options.
- [ ] Recheck `free -h`, `uptime`, `docker ps`, and free disk space. Confirm no lingering builds or queued old deploy jobs remain. Do not kill unrelated processes or restart Docker globally.
- [ ] Confirm `/opt/brandsite` is a clean checkout accessible to `cyrusadmin`; verify `git ls-remote origin HEAD` using its existing read-only GitHub key.
- [ ] Validate ignored `.env.prod` without printing values. Confirm a permanent nonempty APP_KEY, the dedicated database password, existing database name, external network, and `SITE_URL`.
- [ ] Confirm the database role/schema exist and the HTTPS edge configuration, DNS, and certificate are ready. Earlier troubleshooting did not establish that all provisioning steps are complete.

## 2. Set up private registry access

- [ ] Choose separate backend/frontend package names, for example `ghcr.io/cyrusmanatad/brandsite-backend` and `ghcr.io/cyrusmanatad/brandsite-frontend`, after checking availability.
- [ ] Keep packages private and link them to this repository. Grant publication jobs `contents: read` and `packages: write`; authenticate them using their repository `GITHUB_TOKEN`.
- [ ] For persistent VPS pulls, provision a classic PAT with `read:packages` from an account allowed to read both packages. Check applicable organization authorization requirements. Do not grant publication/deletion permissions unnecessarily.
- [ ] Log in as the same VPS user used by deployment using `docker login ghcr.io --username USER --password-stdin`. Protect Docker's credential configuration; never place the token in tracked files, command arguments or workflow output.
- [ ] Test access to both published packages. Document renewal/revocation and recovery from an expired token. SSH keys for Actions → VPS and VPS → GitHub do not authenticate GHCR pulls.

GitHub documents registry authentication, private package access and digest-based pulls in its [Container registry guide](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry).

## 3. Build and validate images on GitHub

- [ ] Update `.github/workflows/ci.yml` and `.github/workflows/deploy.yml`, or introduce a reusable image workflow under `.github/workflows/` if that keeps responsibilities clear.
- [ ] Resolve the selected tag once and pass the validated full commit SHA through all jobs. Check out that SHA for each image build; reject a changed tag on the VPS.
- [ ] Retain backend PHPUnit/PostgreSQL isolation tests, public-table preservation checks, frontend lint and TypeScript checks. Adjust release frontend validation so it uses the production Docker build rather than performing a redundant separate Next.js build.
- [ ] Build the existing Dockerfiles with Docker Buildx on hosted runners. Set the frontend build argument `SITE_URL=https://cyrusmanatad.com`; Next.js metadata uses it at build time.
- [ ] Keep `LARAVEL_API_URL` runtime-only and internal. Never supply APP_KEY, production DB credentials, inquiry records or SSH keys to a build or cache.
- [ ] Use separate cache scopes for backend/frontend; choose maintained action versions and supported cache tooling when implementing. See [Docker's GitHub Actions cache guidance](https://docs.docker.com/build/ci/github-actions/cache/).
- [ ] Confirm build contexts exclude ignored environments, logs, local inquiry storage and generated caches. Reuse backend file-mode normalization, the worker boot check and storage repair entrypoint.
- [ ] Smoke-test the built artifacts on an isolated runner network against disposable PostgreSQL. Verify worker readability, NGINX startup, frontend static assets, valid/invalid inquiries, and database schema isolation. Tear down only test resources.
- [ ] Publish tested artifacts with source/revision labels and readable release/commit tags. Record both immutable image digests as workflow outputs; production must deploy digests, not mutable `latest` tags. A SHA tag alone is still mutable.
- [ ] Ensure both artifacts are available before deployment. A failed build/test/publication must never stop production ingress.

## 4. Convert production Compose to pull-only

- [ ] Replace the two application `build:` blocks in `docker-compose.prod.yml` with required image references, such as `${BACKEND_IMAGE:?Set backend image digest}` and `${FRONTEND_IMAGE:?Set frontend image digest}`.
- [ ] Keep local `compose.yaml` unchanged. Keep Dockerfiles usable for development/CI without adding a build fallback to production.
- [ ] Preserve Compose project name `brandsite`, all service names, external network settings and the existing `backend_storage` volume identity. Renaming the project/volume could hide existing data.
- [ ] Preserve database/environment configuration, runtime entrypoint, restart policies, internal API routing and NGINX health checks. Do not introduce a PostgreSQL service or database volume.
- [ ] Store selected image references in a separate ignored release environment file, for example `.env.images`; keep `.env.prod` for permanent app configuration. Validate required references before changing running services.
- [ ] Record the commit, both digests and deployment timestamp in a private release manifest. Retain previous successful manifests/config revisions for rollback; account for first deployment having no prior successful release.

## 5. Change the SSH deployment sequence

- [ ] Keep SSH host verification, keepalives, clean-checkout checks, clear failure messages, `set -Eeuo pipefail`, and the completion marker checked by the runner.
- [ ] Accept validated image references as safe structured arguments; validate registry/repository/digest formats before remote use. Do not pass registry tokens in SSH arguments.
- [ ] Fetch/check out the validated commit so mounted NGINX configuration matches the images. Preserve the previous successful configuration revision and image manifest first.
- [ ] Pull both app images plus NGINX and database-tools before stopping Brandsite ingress. Ensure sufficient disk space. Set explicit pull/error behavior and use `up --no-build` to prevent accidental server compilation.
- [ ] Run the new backend's `production:verify-database` before any migration. Avoid changing a live storage volume's permissions merely for an early check if that could affect running requests; design the preflight volume usage deliberately.
- [ ] Stop only Brandsite ingress for the consistent backup; leave Bentadoor and shared PostgreSQL running. Save and validate the Brandsite schema dump and storage archive with private permissions.
- [ ] Migrate using the selected backend digest and `--force --no-interaction`. Never use fresh migrations, seeders or PHPUnit against production.
- [ ] Start the three Brandsite services using the selected digests. Avoid unnecessary duplicate runtime containers on this small VPS.
- [ ] Retain `< /dev/null` on non-import Docker commands inside the SSH heredoc; intentional imports must read their explicit files.
- [ ] Verify internal HTTP, database connectivity/isolation, migrations and actual running image digests. Check public homepage, contact, sitemap, robots and a non-writing inquiry validation request.
- [ ] Mark the release successful only after all checks pass. On failure, report the failing phase without exposing credentials or submitted inquiry data. Do not claim success based solely on container startup.
- [ ] Handle SSH interruption/cancellation explicitly: no success manifest before verification, no untracked ongoing builds, and a documented recovery path if ingress has already stopped.

## 6. Verification and failure exercises

- [ ] Validate workflow YAML, GitHub expressions and embedded Bash; use actionlint when available. Validate Compose using dummy credentials without printing rendered secrets.
- [ ] Prove production Compose and deployment contain no `build` instruction/command or automatic build fallback.
- [ ] Test release/manual-tag entry points and PR behavior, correct target architecture, reusable workflow outputs and token permissions.
- [ ] Test first deployment, repeated deployment of the same images, a subsequent release and image rollback in an isolated environment.
- [ ] Exercise missing registry permission, missing image, missing APP_KEY, public-schema/admin credentials, changed tag, backup failure, migration failure, HTTP timeout and missing completion marker. Check that failures occur at the appropriate phase.
- [ ] Rehearse Brandsite-only backup recovery. Schema recreation needs temporary database CREATE permission; revoke it afterward. Confirm the existing public-table fixture remains unchanged.
- [ ] Measure VPS memory/swap during image pulls and normal operation. Set runtime resource/worker limits only from observations; image pulls still need disk/memory, and two running apps must fit. More RAM remains an option if runtime headroom is insufficient.

## 7. Cutover, rollback and documentation

- [ ] Update README production commands from `build` to `pull`/`up --no-build`, and add registry login, image manifests, diagnosis and rollback instructions. Update `.env.prod.example` as needed without committing credentials.
- [ ] Merge tested changes and create a new release tag containing the new workflow and Compose. Do not move `v1.0.0` to another commit. Confirm which workflow revision a manual run uses before selecting an older tag.
- [ ] Publish/test images first, then perform one observed deployment. Compare Bentadoor service availability before/after and confirm the shared database is unaffected.
- [ ] For pull/preflight failures, leave running services available. For compatible app failures, restore previous digests plus matching checked-out configuration. Treat schema rollback as a separate decision; do not automatically reverse migrations or restore a database over live writes.
- [ ] If schema recovery is needed, keep Brandsite ingress closed, restore only its schema/storage from the selected backup, and run the matching images. Never restore the entire shared database.
- [ ] Retain previous images/manifests and off-server backups. Plan scoped retention for Brandsite build cache/artifacts only; do not run broad Docker system/volume pruning on the shared VPS.
- [ ] Record the verified live state in PROJECT_CONTEXT.md and check off completed items in this file.

## Acceptance criteria

- [ ] OVH deploys tested images by digest without npm, Composer, PHP-extension compilation or Docker builds on the server.
- [ ] A release cannot deploy unvalidated source/images or report success without HTTP/database verification.
- [ ] Registry credentials, permanent application keys and database passwords remain private.
- [ ] Bentadoor stays available; Brandsite migration/backup/recovery stays within its schema and storage.
- [ ] Private-image pull access, first launch, failure recovery and rollback are documented and verified.

## Resume instructions

Start with this checklist and the current Git diff. Implement phases 1–6 locally and on disposable test infrastructure first; complete registry/VPS prerequisites before a production attempt. Cyrus asked to save this plan and rest, so no build migration, image publication, production deploy or server change was performed as part of writing it.
