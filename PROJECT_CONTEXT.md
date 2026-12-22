# Project context: Cyrus Manatad brandsite

Last updated: 2026-12-22. This document preserves the user's confirmed requirements and the implemented state for future Codex sessions.

## Purpose and audience

On 2026-12-21, Cyrus chose “business-focused software developer” as his personal positioning. Explain it through concrete websites and business applications; full-stack development remains a supporting capability. On 2026-12-22, Cyrus approved the revised P0 copy, including the “I build websites and applications” hero, audience label, project CTA, six problem picker results and prefills, and the shared WeavDash business example. Cyrus also approved P1 on 2026-12-22. The revised services, process, About, contact and project copy retain the existing layouts. Quotes follow a fit discussion. All seven projects have stories, including the personal trading dashboard. Cyrus approved P2-A through P2-C on 2026-12-22. The site now has seven FAQs, revised inquiry and technology copy, contextual links between About, services and projects, and homepage Person and WebSite JSON-LD when SITE_URL is configured. For P2-D, Cyrus confirmed a Philippines-wide service area, core technologies and inquiry practices. The professional experience highlight remains open pending a specific example and permission to share it. P3 remains pending.

Cyrus is entering freelancing and wants a credible corporate-style website to sell his development services, for businesses across the Philippines. Early prospects include friends with catering businesses, local vendors, store owners, and rice retailers. Potential services include business websites, inventory and sales applications, dashboards, order and booking workflows, and improvements to existing systems.

The website should communicate useful business outcomes and make it easy to discuss a project. Avoid generic agency claims or assumptions about prospects' current tools (for example, that they all use notebooks). Cyrus works directly with a prospective client to understand the current workflow and agree on scope.

This repository implements the marketing website and its inquiry backend. It does not implement a customer's inventory, sales, or booking application; those are services being offered.

## Repository and stack

- Main application: `/home/cyrusadmin/brandsite`, with `frontend/` and `backend/`.
- Frontend: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4. Check `frontend/package.json` for exact versions before using APIs.
- Backend: Laravel 13 with PHP 8.3, PostgreSQL 16 via root `compose.yaml`.
- Existing portfolio: https://portfolio.cyrusmanatad.com/. Its source is a separate Vite/React repository at `/home/cyrusadmin/cyrusmanatad.github.io`; do not confuse that repository with this application.
- Pages: `/`, `/services`, `/work`, `/work/[slug]`, `/about`, `/contact`, `/privacy`, plus sitemap, robots, and the inquiry proxy.
- This is a Next.js server application, not a static export. Production configuration targets https://cyrusmanatad.com; see the production section below. The live release is recorded below.

## Confirmed project attribution

Cyrus explicitly confirmed that he personally built BOTH the frontend and backend of GynePro, pH Care, Lactezin, and Fortima. All four were delivered through an employer. Present them as professional experience, not as independent freelance client engagements. Do not imply employer endorsement, sole ownership of a brand, or unverified commercial outcomes.

| Project                        | Slug              | Classification                    | Recorded stack            | Public site                           |
| ------------------------------ | ----------------- | --------------------------------- | ------------------------- | ------------------------------------- |
| GynePro                        | `gynepro`         | Professional, through an employer | PHP, CodeIgniter 3, MySQL | https://gynepro.com.ph/               |
| pH Care                        | `phcare`          | Professional, through an employer | PHP, CodeIgniter 3, MySQL | https://phcare.com.ph/                |
| Lactezin                       | `lactezin`        | Professional, through an employer | PHP, CodeIgniter 3, MySQL | https://lactezin.com/                 |
| Fortima                        | `fortima`         | Professional, through an employer | PHP, CodeIgniter 3, MySQL | https://fortima.com.ph/               |
| E-commerce operations platform | `vendor-platform` | Personal project                  | Vue, Laravel, PostgreSQL  | https://bentador.cyrusmanatad.com/    |
| Real-time trading dashboard    | `trading-app`     | Personal project                  | React, NestJS, MySQL, WebSockets | https://trading-app.cyrusmanatad.com/ |

Use the correct names and slugs above even when a message informally spells Lactezin differently. Corporate website features described in the project stories were reviewed from the public sites. Recheck them when adding new factual claims. No testimonials, measured results, or direct-client claims have been supplied.

## Approved visual direction and behavior

The 2026-12-21 editorial redesign follows `redesign/index.html` for layout and preserves the real project assets and inquiry API. The hero keeps the approved business-focused software developer positioning. Fraunces and Plus Jakarta Sans load through `next/font/google`. The color tokens use cream #F6F2EA, warm surface #EAE2D3, navy #162642, hover #1F3459, amber #D99B26, ink #262523 and muted #5C5852. Small gold labels use darker #94620C for contrast.

- **Styling:** Tailwind CSS 4. `globals.css` holds only tokens, variants, base typography and accessibility. Shared class strings and primitives (container, buttons, text links, section heads) live in `frontend/src/components/ui.tsx`. The `compact`, `tablet`, `phone` and `wide` variants remain. Where a custom variant would conflict with `max-sm:`, use `sm:tablet:`, because custom variants are emitted after the standard ones.
- **Underlines:** The hero and the Tailwind `curved-underline` utility share `/images/underline.svg`. Keep hover-only links and FAQ questions underlined only on hover.
- **Focus:** a navy outline with a marigold halo. Dark surfaces add the `on-dark` class to switch to a marigold outline.
- **Navigation:** Sticky cream header with homepage anchors for Services, Selected work, Process and Tools. Let’s talk opens #contact on the homepage and /contact elsewhere. The mobile drawer closes on selection or Escape. The footer retains standalone route links.
- **Logo:** a navy rounded square with white `cm` and a marigold dot, beside "Cyrus Manatad" and the tagline "Websites & business systems" (the tagline is hidden at 420px and below). `icon.svg` matches it.
- **Homepage order:** Portrait hero, audience services and maintenance banner, Things I’ve built, process, tools, problem picker, FAQ and inquiry section.
- **Problem picker:** an ARIA radio group with roving tabindex and arrow, Home and End keys, plus a polite live result. Its content is `problems` in `content.ts`. "Talk about this" and the service panels' buttons pre-fill the homepage form's service, and pre-fill the message only when it is empty, through `inquiry-prefill.tsx`. Outside the homepage these links go to `/contact?service=…`.
- **Featured work:** The homepage #work section restores “Things I’ve built” with the WeavDash demo, vendor platform, four employer-delivered corporate websites and a trading dashboard link. The corporate websites form a swipeable row on phones. /work retains the seven-project grid.
- **Project screenshots:** Serve the original files with Next.js `unoptimized` on the homepage, work grid and project pages to keep small interface text sharp. Portraits still use responsive optimisation.
- **Inquiry form:** The homepage and /contact share the cream form with visible optional timeline, budget disclaimer, privacy consent and inline validation.
- **Detail pages:** an oat layout with a type, contribution and delivery summary, a screenshot, story sections, a sage "What this could mean for your business" panel, and an "At a glance" card. A project with an empty `url` shows "Not publicly launched yet" instead of a live link.
- **Analytics:** The frontend release build reads public GitHub Actions variables `NEXT_PUBLIC_GA_MEASUREMENT_ID` and `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN`. A shared opt-in controls configured providers, with Analytics settings in the footer. No providers means no prompt. GA4 tracks known page paths and successful inquiry events. Disable Enhanced measurement. Cloudflare measures visits and page performance using manual JS snippet installation. Keep automatic injection off. Live collection is unverified.
- **Page metadata:** `frontend/src/lib/metadata.ts` supplies canonical URLs, titles, descriptions and Open Graph and Twitter cards for all 13 content pages. `frontend/src/app/share/[name]/route.tsx` renders branded 1200×630 PNGs at build time. Set `SITE_URL` at build and runtime.
- **Project introductions:** All seven project pages share the WeavDash split introduction through the divider, with Newsreader, Inter and a project overview card. The screenshot, story, sidebar and contact banner follow below.
- **Text alignment:** paragraphs are left-aligned at all widths. Justified text was removed.
- **Mobile length:** Keep the homepage at or below 10,500px at 390px width.
- **Technology content:** The 36 tools in `frontend/src/lib/technologies.ts` include Next.js and Inertia.js. Cyrus confirmed the proposed additional technologies as core strengths alongside the primary stack. Keep frontend and backend strengths separate from development and infrastructure tools.
- **Portrait:** `frontend/public/images/cyrus-portrait.jpg` is a crop that removes a sparkle watermark from the source photo. A clean original is preferred. The old `cyrus.png` is no longer referenced.
- Respect keyboard focus, the skip link, semantic labels, 44px or larger touch targets, reduced motion, and image dimensions and sizing.

**WeavDash attribution (confirmed):** a SaaS product Cyrus is co-building with a partner, currently in development. Cyrus leads the full-stack build (Laravel, Vue, TypeScript, Inertia, PostgreSQL with row-level security). Keep the partner unnamed and don't link to it (staging only). Screenshots show demo-account data and are captioned as demo data. The source is the local `~/weavdash` repository; limit claims to its README.

**Live site:** [v1.2.0](https://github.com/cyrusmanatad/brandsite/actions/runs/50960956826) deployed 2026-12-22 at 03:20 UTC from `220666d`. All 13 pages returned 200. HTTPS redirect, sitemap, robots, canonical URLs, Cyrus’s revised privacy notice and consent-gated analytics requests passed live checks. The deployment verified the mail container, scheduled pruning command and HTTP 422 for an empty inquiry. Analytics dashboard ingestion was not tested. This supersedes earlier deployment notes below.

**Live email (2026-12-22):** the first production inquiry after v1.2.0 queued no notification because the running backend and `brandsite-mail` containers had not loaded the mail settings already present in `.env.prod`. Recreating only those two services fixed it (`up -d --no-build --pull never --no-deps --force-recreate brandsite-backend brandsite-mail`). The missed notification was then delivered, and Cyrus confirmed receipt in Gmail. A manual re-send produced a duplicate: before re-sending, check the worker log for an earlier `InquiryReceived ... DONE` line.

## Where to make changes

| Concern                                                   | Primary file(s), relative to the repository root                                                                                                                      |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Homepage layout and content                               | `frontend/src/app/page.tsx`                                                                                                                                           |
| Problem picker, homepage form prefill, FAQ, UI primitives | `frontend/src/components/problem-picker.tsx`, `inquiry-prefill.tsx`, `faq.tsx`, `ui.tsx` (all under `frontend/src/components/`) |
| Header/navigation                                         | `frontend/src/components/header.tsx`                                                                                                                                  |
| Shared logo                                               | `frontend/src/components/brand.tsx`, `frontend/public/icon.svg`                                                                                                       |
| Shared cards, footer, process, page intro, contact banner | `frontend/src/components/site.tsx`                                                                                                                                    |
| Services, projects, FAQs, process, picker content, email  | `frontend/src/lib/content.ts`                                                                                                                                         |
| Featured project selection and expanded stories           | `frontend/src/lib/project-stories.ts`                                                                                                                                 |
| Technology data and design                                | `frontend/src/lib/technologies.ts`, `frontend/src/components/technology-section.tsx`                                                                                  |
| Work overview and detail template                         | `frontend/src/app/work/page.tsx`, `frontend/src/app/work/[slug]/page.tsx`                                                                                             |
| About, contact, and privacy copy                          | Respective files under `frontend/src/app/`                                                                                                                            |
| Inquiry form                                              | `frontend/src/components/inquiry-form.tsx`                                                                                                                            |
| Theme and fonts                                           | `frontend/src/app/globals.css`, `frontend/src/app/layout.tsx`                                                                                                         |
| Next.js inquiry proxy                                     | `frontend/src/app/api/inquiries/route.ts`                                                                                                                             |
| Inquiry route, validation, persistence                    | `backend/routes/api.php`, `backend/app/Http/Requests/StoreInquiryRequest.php`, `backend/app/Http/Controllers/InquiryController.php`, `backend/app/Models/Inquiry.php` |
| Backend inquiry verification                              | `backend/tests/Feature/InquiryTest.php`                                                                                                                               |

## Inquiry implementation and current limits

The browser posts to Next.js `/api/inquiries`, which forwards to Laravel `/api/v1/inquiries` using the server-side `LARAVEL_API_URL`. Laravel validates input and saves an inquiry with a consent timestamp to PostgreSQL. The form includes a hidden spam trap and Cloudflare Turnstile (managed, interaction-only), which Cyrus chose on 2026-12-22 to verify in the Next.js proxy rather than Laravel; see README for keys. The proxy validates origin, payload size and shape, applies a timeout, and provides a friendly unavailable message. Laravel rate limiting is 10 requests per minute by the backend-visible IP.

Cyrus confirmed owner-only inquiry review and deletion requests via the published email. Cyrus confirmed Brevo domain authentication, sender `notifications@cyrusmanatad.com` and recipient `cyrusmanatad227@gmail.com`. Cyrus confirmed receipt of the local end-to-end notification test. Cyrus confirmed the VPS mail settings. The `brandsite-mail` worker processes the database queue with three attempts. See README.md for activation. Laravel prunes inquiry rows three calendar months after creation. Production Compose runs the scheduler daily at 00:00 UTC. The updated privacy notice distinguishes database cleanup from backups and Brevo delivery records. Cyrus approved keeping inquiry emails in Gmail during active discussions or projects and manually deleting them when no longer needed. Update the notice when practices change.

Service options are website, application, maintenance, and unsure. Budget ranges in Philippine pesos are inquiry preferences, not fixed service prices. No public inquiry read/list API or authenticated management dashboard has been implemented. See README.md for deployment considerations and local inquiry inspection; do not expose inquiry data in documentation or the public UI.

## Running and verifying

Use README.md for complete setup. Local environment files already exist, are ignored, and contain private values; inspect only what is necessary without printing secrets.

- PostgreSQL: `docker compose up -d db` from the root; default host port 5439.
- Laravel: `php artisan migrate`, then `php artisan serve --host=127.0.0.1 --port=8011` from `backend/`.
- Frontend development: `npm run dev -- --hostname 127.0.0.1` from `frontend/`, normally port 3000.
- A production preview last ran at http://127.0.0.1:3001 using `npm run build` then `npm run start -- --hostname 127.0.0.1 --port 3001`. Do not assume its process survives a session change; check/start the appropriate server.
- Configure `SITE_URL` for the frontend origin and `LARAVEL_API_URL` for the actual Laravel origin. Do not assume the proxy's fallback port matches the local server.
- Frontend checks for code changes: `npm run lint` and `npm run build`; verify affected layouts/interactions in a browser when relevant. Format changed frontend files with Prettier. Read applicable Next.js docs bundled in `frontend/node_modules/next/dist/docs/` first.
- Backend checks for changes: appropriate `php artisan test --compact` scope and Pint as required by `backend/AGENTS.md`. Existing feature tests use SQLite in memory; never run destructive database tests against real inquiries.

At the 2026-10-04 handoff, frontend build and lint passed. Browser checks verified the technology design on homepage/work at 1440, 1050, 800, 390, and 320px, including fonts, palette, all 34 technologies, aligned desktop panels, stacked mobile panels, and no horizontal overflow. Earlier checks covered the carousel, scroll-up navigation, responsive logo, paragraph alignment, and contact bullets. This is historical validation; verify relevant behavior again after future changes.

On 2026-12-14, for the Concept C redesign: lint, `tsc --noEmit`, `npm run build` and the `frontend/Dockerfile.prod` image build passed. All 11 routes passed at 1440, 1280, 768, 390 and 320px, with no overflow, one h1 per page, no missing alt text and no console errors. 28 interaction checks passed, covering the menu and Escape, header hide and show, picker keys, prefill, FAQ, tools disclosure, focus, skip link and reduced motion. Synthetic inquiries from the homepage and `/contact` were saved by local Laravel (201) and then deleted. `php artisan test --compact` passed (20 passed, 1 skipped). Screenshots are in `design-review/implementation-shots/`.

The production deployment uses the pull-only workflow described below. The VPS pulls images from GHCR with a classic personal access token for `cyrusmanatad` scoped to `read:packages` only; when it expires, deploys fail at the pull step with `denied`, and the fix is a new token plus `docker login ghcr.io --password-stdin` on the server. An admin interface remains possible future work.

## Production setup (2026-10-04)

Cyrus approved `cyrusmanatad.com` and reuse of Bentadoor’s existing production database. `docker-compose.prod.yml` runs Next.js standalone, Laravel PHP-FPM and NGINX, with no PostgreSQL service. It joins Bentadoor’s external Docker network. PostgreSQL tables and migrations live in a dedicated `brandsite` schema with a separate restricted `brandsite_user` role (the earlier planned name was `brandsite_app`); local development still defaults to `public`. `production:verify-database` validates isolation before deployment/migrations.

GitHub CI validates a disposable shared-schema PostgreSQL fixture and frontend checks. The release/manual-tag workflow deploys the validated commit over SSH to `/opt/brandsite`, backs up only Brandsite’s schema/storage, migrates and verifies HTTP availability. It retains Bentadoor’s deployment stdin and file-permission fixes. Production credentials are in ignored `.env.prod`; `.env.prod.example` contains placeholders. README covers database provisioning, SSH secrets, TLS edge routing, backups and recovery. Cyrus has begun VPS provisioning and attempted deployment; successful live operation is not confirmed.

Production setup verification passed: both Docker images built; all 21 backend tests passed against a disposable PostgreSQL 16 database; frontend lint/types passed; NGINX configuration and container health passed; homepage/contact/sitemap/robots and inquiry validation/submission passed over HTTP. A schema-only backup/restore retained the existing public-table marker. The host Turbopack build encountered worker-port restrictions; the actual Docker production build succeeded. Temporary integration resources were removed after verification.

Deployment SSH uses 15-second keepalives (12 unanswered probes before disconnecting) to tolerate long remote image builds. A reported broken-pipe disconnect occurred after Next.js compilation. VPS diagnostics showed severe memory pressure (1.6 GiB RAM, 1 GiB swap full) while frontend and PHP-extension builds were running. No recent OOM kill or reboot was reported. Cyrus stopped the confirmed Brandsite build processes; available RAM recovered to 962 MiB and swap usage fell to 286 MiB. The precise SSH failure cause remains unproven.

## Build migration status (2026-10-05)

[BUILD_MIGRATION_TODO.md](BUILD_MIGRATION_TODO.md) now tracks an implemented local migration and remaining account/server prerequisites. Production Compose requires backend/frontend image references and has no build fallback; local Compose is unchanged. GitHub release/manual-tag flow resolves one commit, retains PHPUnit/PostgreSQL isolation and frontend lint/types, builds each production image once on a hosted runner, smoke-tests loaded artifacts, pushes the same images to private GHCR packages, then passes immutable digests to the production-gated SSH job. Publication uses repository GITHUB_TOKEN with package write permission only in the image job. The VPS defaults to linux/amd64, confirmed by read-only SSH.

`.github/scripts/deploy-remote.sh` preserves SSH keepalives, trusted host verification, stdin fixes, clean-checkout and moved-tag checks. It locks deployments, validates permanent settings/image revisions, pulls before downtime, bypasses volume permission repair for early database verification, backs up only Brandsite schema/storage, migrates and starts with `--no-build --pull never`. Database, running-image and internal/public HTTP checks precede success records. Separate ignored `.env.images` and private `releases/` manifests retain digests/configuration commits for manual compatible rollback. Failure after ingress stops requires operator recovery; migrations/database restores are never automatically reversed. README documents GHCR token renewal, manifests, interruption and scoped recovery.

Local verification passed: actionlint/Bash/Compose checks, frontend lint/type generation/TypeScript, both production Docker builds, all 21 backend tests against disposable PostgreSQL (87 assertions), image smoke tests including static assets/inquiry API, schema/storage recovery preserving an unrelated public-table fixture, and subsequent-image/rollback rehearsal retaining the synthetic inquiry and public fixture. Mocked deployment tests cover first/repeated runs and prerequisite, pull, backup, migration, HTTP and image-verification failures. The first hosted v1.0.1 run passed backend/frontend validation and both production image builds, then failed its smoke test because nginx:alpine was absent on the fresh runner. Publication and SSH deployment were skipped; actual GHCR publication/private pulls and live digest deployment remain unverified.

Read-only VPS verification: x86_64, Compose 5.5.1; existing services are running and Brandsite has no running containers. Checkout is clean and its read-only GitHub key works. `.env.prod` is mode 600 with a valid permanent key and production URL. Cyrus created `brandsite_user` and its owned `brandsite` schema in `bentador_db`; the configured role/password/database now authenticate successfully. Verified search path, schema USAGE/CREATE permission, no administrator attributes and no public-table read/write access. Deployment accepts the configured role name and enforces actual privileges through production:verify-database; production defaults/docs use brandsite_user while CI retains its independent brandsite_app fixture.

GHCR login is present for the deployment user. Root-domain HTTP/HTTPS edge blocks are loaded; the existing Cloudflare Origin certificate covers cyrusmanatad.com and *.cyrusmanatad.com. The edge joins the shared Bentadoor network. Public HTTPS resolves with valid TLS and currently returns 502 while Brandsite has no upstream containers. Public application success and actual private-image pulls require the first deployment. Cyrus configured registry/database/edge settings manually; Codex performed read-only verification. Cyrus committed/merged the migration and published v1.0.1; its hosted smoke test failed before publication/deployment. The local fix explicitly pulls NGINX and database-tools before smoke-test startup while leaving loaded application artifacts untouched. Fresh-daemon verification also exposed PostgreSQL temporary-server readiness; the test now waits for its final TCP listener with an explicit timeout. The complete smoke/recovery sequence passed on a fresh isolated Docker daemon without cached NGINX; temporary test resources were removed. Merge the fix, wait for CI, then publish a new release such as v1.0.2; rerunning v1.0.1 would use the old script. Do not rerun or move the old v1.0.0 server-build tag.
