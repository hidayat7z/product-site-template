## Product template editing

- Read `README.md` before adapting this repository for a product brief.
- If no usable product brief is supplied, ask the user the seven questions in the README's “If you do not have a product brief yet” section in one concise batch. Inspect supplied documents first, ask only about important gaps, and wait for answers before writing product-specific copy.
- Summarize the answers as a short product brief in your handoff. The user may mark details undecided or skip them; keep unresolved claims out of the site and list launch-critical gaps.
- Treat the supplied product brief as the source of truth for product facts. `src/content/site.ts` is the central source for visitor-facing copy, labels, metadata and the illustrative phone flow; update it before editing components.
- Do not invent product capabilities, pricing, release dates, endorsements or privacy/data handling claims. Flag missing launch-critical facts in your handoff.
- Keep layout and styles reusable and responsive. Update JSX/CSS only when the brief requires structural or visual changes.
- Replace the app icon, browser icons and social preview images when applying a new brand; see README for paths.
- Preserve working behavior, especially accessible navigation, responsive layout, reduced-motion handling, and waitlist flow.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
