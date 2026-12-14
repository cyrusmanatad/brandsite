<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project context

Before changing the frontend, read [../PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md) and the root [../AGENTS.md](../AGENTS.md). They preserve the business purpose, confirmed project attribution, and approved design decisions across Codex sessions. Follow the latest user instructions and keep that context current when lasting decisions change.

## Frontend styling

- Tailwind CSS v4 is the default styling framework. Use utility classes directly in JSX for layout, spacing, typography, responsive behavior, and interaction states.
- Keep `src/app/globals.css` limited to the Tailwind import, shared theme tokens, responsive variants, and global typography/accessibility defaults. Do not add page or component selectors there.
- Use the Concept C theme colors: `bg-oat`, `bg-paper`, `bg-sage`, `text-ink`, `text-bark`, `bg-navy`, `border-line`, with `marigold` only for selected states, underlines and markers. Headings use Young Serif (`font-display`, a single weight, so no bold); body text and controls use Figtree (`font-sans`). Shared buttons, links and containers are in `src/components/ui.tsx`.
- Prefer standard Tailwind utilities. Use arbitrary values for the existing design's exact measurements and gradients, and complete static class strings for conditional styles.
- Reuse components for repeated UI. Preserve the problem picker's radio-group keyboard behavior, homepage form prefill, mobile menu, scroll-up navigation, keyboard focus indicators, and reduced-motion behavior.
- Existing `compact`, `tablet`, `phone`, and `wide` variants preserve the original 1050px, 800px, 450px, and 1500px boundaries. New layouts may use Tailwind's standard variants. Custom variants are emitted after standard ones, so pair them as `sm:tablet:` when they must not override a `max-sm:` rule.
