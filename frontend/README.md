# Brandsite frontend

See the root README.md for setup, content, and verification instructions.

## Styling

Tailwind CSS v4 is the default styling framework. Add utilities in components and pages; PostCSS is already configured with `@tailwindcss/postcss`.

`src/app/globals.css` contains only the Tailwind import, shared theme colors and fonts, responsive variants, and global typography/accessibility defaults. Use `bg-accent`, `text-ink`, `text-muted`, `border-line`, `bg-wash`, `font-display` (Lora), and `font-sans` (Inter) when extending the design.

The `compact` (≤1050px), `tablet` (≤800px), `phone` (≤450px), and `wide` (≥1500px) variants preserve the current layouts. Tailwind's standard responsive variants are also available. Keep conditional class names as complete strings so Tailwind can discover them at build time.
