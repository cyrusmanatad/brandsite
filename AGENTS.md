# Brandsite agent guidance

## Start here

Before planning or changing this application, read:

1. [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) for the product purpose, confirmed facts, approved design, and current implementation.
2. [README.md](README.md) for setup and verification.
3. The applicable area instructions: [frontend/AGENTS.md](frontend/AGENTS.md) or [backend/AGENTS.md](backend/AGENTS.md).

This is Cyrus Manatad's branding and freelance services website. It is a separate application from his older portfolio repository. Use the saved context to continue work without asking Cyrus to explain the project again.

## Working conventions

- Follow the latest user request. Preserve the approved behavior and design described in PROJECT_CONTEXT.md unless the request changes them.
- Check the current source and package versions; the context is a dated handoff, not a substitute for inspecting implementation.
- Use Tailwind utilities for frontend styling and reuse existing components. Keep Lora headings, Inter body text, the navy/blue palette, responsive layouts, and accessibility behavior.
- Maintain accurate project attribution: the four corporate websites were personally built on both frontend and backend and delivered through an employer. Personal applications are personal projects. Do not invent clients, outcomes, metrics, testimonials, or employer endorsements.
- Keep application credentials in ignored environment files. Do not put passwords, application keys, inquiry records, or other private data in documentation.
- Run checks appropriate to the files changed. Follow the area's framework instructions, including bundled Next.js documentation and Laravel testing/formatting rules.
- Update PROJECT_CONTEXT.md when the user approves a lasting product decision or when architecture, setup, or implementation status materially changes. Keep it concise and current rather than adding a chat transcript.
