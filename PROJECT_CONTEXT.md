# Project context: Cyrus Manatad brandsite

Last updated: 2026-12-14. This document preserves the user's confirmed requirements and the implemented state for future Codex sessions.

## Purpose and audience

Cyrus is entering freelancing and wants a credible corporate-style website to sell his development services, starting with local businesses. Early prospects include friends with catering businesses, local vendors, store owners, and rice retailers. Potential services include business websites, inventory and sales applications, dashboards, order and booking workflows, and improvements to existing systems.

The website should communicate useful business outcomes and make it easy to discuss a project. Avoid generic agency claims or assumptions about prospects' current tools (for example, that they all use notebooks). Cyrus works directly with a prospective client to understand the current workflow and agree on scope.

This repository implements the marketing website and its inquiry backend. It does not implement a customer's inventory, sales, or booking application; those are services being offered.

## Repository and stack

- Main application: `/home/cyrusadmin/brandsite`, with `frontend/` and `backend/`.
- Frontend: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4. Check `frontend/package.json` for exact versions before using APIs.
- Backend: Laravel 13 with PHP 8.3, PostgreSQL 16 via root `compose.yaml`.
- Existing portfolio: https://portfolio.cyrusmanatad.com/. Its source is a separate Vite/React repository at `/home/cyrusadmin/cyrusmanatad.github.io`; do not confuse that repository with this application.
- Pages: `/`, `/services`, `/work`, `/work/[slug]`, `/about`, `/contact`, `/privacy`, plus sitemap, robots, and the inquiry proxy.
- This is a Next.js server application, not a static export. Production configuration targets https://cyrusmanatad.com; see the production section below. Live deployment has been attempted but success is not confirmed.

## Confirmed project attribution

Cyrus explicitly confirmed that he personally built BOTH the frontend and backend of GynePro, pH Care, Lactezin, and Fortima. All four were delivered through an employer. Present them as professional experience, not as independent freelance client engagements. Do not imply employer endorsement, sole ownership of a brand, or unverified commercial outcomes.

| Project                        | Slug              | Classification                    | Recorded stack            | Public site                           |
| ------------------------------ | ----------------- | --------------------------------- | ------------------------- | ------------------------------------- |
| GynePro                        | `gynepro`         | Professional, through an employer | PHP, CodeIgniter 3, MySQL | https://gynepro.com.ph/               |
| pH Care                        | `phcare`          | Professional, through an employer | PHP, CodeIgniter 3, MySQL | https://phcare.com.ph/                |
| Lactezin                       | `lactezin`        | Professional, through an employer | PHP, CodeIgniter 3, MySQL | https://lactezin.com/                 |
| Fortima                        | `fortima`         | Professional, through an employer | PHP, CodeIgniter 3, MySQL | https://fortima.com.ph/               |
| E-commerce operations platform | `vendor-platform` | Personal project                  | Vue, Laravel, PostgreSQL  | https://bentador.cyrusmanatad.com/    |
| Real-time trading dashboard    | `trading-app`     | Personal project                  | React, NestJS, MySQL      | https://trading-app.cyrusmanatad.com/ |

Use the correct names and slugs above even when a message informally spells Lactezin differently. Corporate website features described in the project stories were reviewed from the public sites. Recheck them when adding new factual claims. No testimonials, measured results, or direct-client claims have been supplied.

## Approved visual direction and behavior

Concept C, "Personal development partner", was approved on 2026-12-13, merged in PR #3 and released as **v1.1.0**, live since 2026-12-14 (deployed through the release workflow; commit `08d95e4`). It replaces the earlier navy corporate design, carousel, navy technology grid and justified mobile text. The reference mockup is `design-review/mockup/concepts/c/`, and the approved plan with decisions D1–D14 is `design-review/implementation-plan.md`.

- **Character:** warm and personal, led by Cyrus's portrait and first-person copy, with the problem picker as the one memorable element. Everything else stays quiet.
- **Fonts:** Young Serif for headings (single weight 400, so never bold or synthesised), Figtree for body text and controls at 18px with 1.65 line height. Both come from `next/font/google`.
- **Palette (Tailwind theme tokens):** oat `#F1EBE2` (page), oat-deep `#E8E0D4`, paper `#FBF8F3` (cards), sage `#DCE3D6` (alternate sections), ink `#23262B`, navy `#1F3157` (primary actions, picker, dark service card), marigold `#E8B04B` (selected states, underlines, list markers only, never text on oat), bark `#6B6258` (secondary text), line `#D6CDBF`. Radii: 28px panels, 18px cards, 10px controls.
- **Styling:** Tailwind CSS 4. `globals.css` holds only tokens, variants, base typography and accessibility. Shared class strings and primitives (container, buttons, text links, section heads) live in `frontend/src/components/ui.tsx`. The `compact`, `tablet`, `phone` and `wide` variants remain. Where a custom variant would conflict with `max-sm:`, use `sm:tablet:`, because custom variants are emitted after the standard ones.
- **Focus:** a navy outline with a marigold halo. Dark surfaces add the `on-dark` class to switch to a marigold outline.
- **Navigation:** Services, Work, About, plus a "Let's talk" button. On the homepage the button jumps to the embedded form (`#contact`); elsewhere it goes to `/contact`. The hide-on-scroll header, inert hidden state, layout spacer, mobile menu with Escape, and body scroll lock are unchanged.
- **Logo:** a navy rounded square with white `cm` and a marigold dot, beside "Cyrus Manatad" and the tagline "Websites and business systems" (the tagline is hidden at 420px and below). `icon.svg` matches it.
- **Homepage order:** portrait hero, then the problem picker (navy), Things I've built, Two ways I can help (sage), How we'd work together, A note from me, the tools disclosure (closed), FAQ (sage, all five questions), and the inquiry form.
- **Problem picker:** an ARIA radio group with roving tabindex and arrow, Home and End keys, plus a polite live result. Its content is `problems` in `content.ts`. "Talk about this" and the service panels' buttons pre-fill the homepage form's service, and pre-fill the message only when it is empty, through `inquiry-prefill.tsx`. Outside the homepage these links go to `/contact?service=…`.
- **Featured work:** WeavDash (desktop board with an overlapping phone view; the phone view alone below 640px), then the vendor platform, then "Four corporate websites" with the employer attribution in its heading. Each corporate site is shown as a `DevicePair` (desktop capture with the phone capture overlapping its corner), in a grid that becomes a swipeable row below 640px. The trading app follows as a text link. The corporate images (`{gynepro,phcare,lactezin,fortima}-desktop.jpg` and `-mobile.jpg`) are captures of the live sites taken on 2026-12-14 with popups closed. Re-capture them if the sites change. `/work` lists all seven projects with the tools disclosure open.
- **Inquiry form:** required fields have a red asterisk, explained by a note at the top of the form; optional fields carry no label.
- **Detail pages:** an oat layout with a type, contribution and delivery summary, a screenshot, story sections, a sage "What this could mean for your business" panel, and an "At a glance" card. A project with an empty `url` shows "Not publicly launched yet" instead of a live link.
- **Text alignment:** paragraphs are left-aligned at all widths. Justified text was removed.
- **Mobile length:** the homepage at 390px must stay at or below 10,500px (10,494px at implementation). On phones, service lists collapse into a one-line summary, and the hero caption, the about facts, the vendor note, the corporate one-line descriptions and the contact reassurances are hidden because they repeat nearby copy (10,492px after the corporate redesign).
- **Technology content:** all 34 tools, checked 2026-10-04, live in `frontend/src/lib/technologies.ts`. Don't invent expertise.
- **Portrait:** `frontend/public/images/cyrus-portrait.jpg` is a crop that removes a sparkle watermark from the source photo. A clean original is preferred. The old `cyrus.png` is no longer referenced.
- Respect keyboard focus, the skip link, semantic labels, 44px or larger touch targets, reduced motion, and image dimensions and sizing.

**WeavDash attribution (confirmed):** a SaaS product Cyrus is co-building with a partner, currently in development. Cyrus leads the full-stack build (Laravel, Vue, TypeScript, Inertia, PostgreSQL with row-level security). Keep the partner unnamed and don't link to it (staging only). Screenshots show demo-account data and are captioned as demo data. The source is the local `~/weavdash` repository; limit claims to its README.

**Live site:** v1.1.0 deployed 2026-12-14 at 14:17 UTC. All public routes returned 200, the inquiry endpoint rejected an empty request with field errors, and browser checks at 1440 and 390px found no problems. This supersedes the 502 status recorded under the production sections below.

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

The browser posts to Next.js `/api/inquiries`, which forwards to Laravel `/api/v1/inquiries` using the server-side `LARAVEL_API_URL`. Laravel validates input and saves an inquiry with a consent timestamp to PostgreSQL. The form includes a hidden spam trap. The proxy validates origin, payload size and shape, applies a timeout, and provides a friendly unavailable message. Laravel rate limiting is 10 requests per minute by the backend-visible IP.

Service options are website, application, maintenance, and unsure. Budget ranges in Philippine pesos are inquiry preferences, not fixed service prices. No public inquiry read/list API, owner email notifications, or authenticated management dashboard has been implemented. See README.md for deployment considerations and local inquiry inspection; do not expose inquiry data in documentation or the public UI.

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

The deployment build migration below is implemented locally with live cutover pending. The Concept C redesign is live as v1.1.0 (2026-12-14). The VPS pulls images from GHCR with a classic personal access token for `cyrusmanatad` scoped to `read:packages` only; when it expires, deploys fail at the pull step with `denied`, and the fix is a new token plus `docker login ghcr.io --password-stdin` on the server. Owner notifications and an admin interface remain possible future work, not active tasks or implied authorization.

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
