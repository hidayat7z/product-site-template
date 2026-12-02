# Product App Site Template

A reusable, responsive launch website for a product or mobile app. Give a coding agent this repository and a product brief, and it can adapt the brand, messaging, sections, FAQ, app flow preview, waitlist form, metadata, and launch settings in one place.

The starter content describes **Gather**, a sample reflective mobile app. Treat it as example material and replace it with facts from your product brief before launch.

## Give this repo to a coding agent

1. Clone this repo and open it with your coding agent.
2. If you need help creating a product brief, use [`PRODUCT_BRIEF_INTERVIEW_PROMPT.md`](PRODUCT_BRIEF_INTERVIEW_PROMPT.md) with ChatGPT, then save the generated brief and give it to your coding agent alongside this repo.
3. If you do not have a brief and want the coding agent to interview you instead, ask it to use the discovery questions below before changing product content.
4. Ask the agent to read this README and [`PRODUCT_BRIEF_TEMPLATE.md`](PRODUCT_BRIEF_TEMPLATE.md), then adapt `src/content/site.ts`, the brand assets and any necessary layout details.
5. Review the agent's captured product brief and assumptions before it finishes. Connect the waitlist, add legal pages and confirm the launch checklist before deployment.

### If you do not have a product brief yet

The coding agent should ask these questions directly in chat, in one concise batch. It should first inspect any supplied documents and ask only for information they do not already answer. You can answer in plain language, say “not decided,” or skip a question. The agent should wait for your answers before writing product-specific copy, then summarize its understanding and flag unresolved launch-critical details.

1. **What are you calling the product, and what does it do?** Describe it in one or two sentences.
2. **Who is it for, what problem does it solve, and what should users be able to achieve?**
3. **What are its confirmed core features or steps?** Which details are planned, uncertain, or explicitly out of scope?
4. **What should the website visitor do?** For example, join a waitlist, pre-order, download, request a demo, or contact you. Where should that action lead?
5. **What is the launch status and platform?** Share only confirmed dates or availability; say “not decided” where needed.
6. **What brand direction should the site use?** Share tone, colors, logo/app icon, screenshots, imagery, and any phrases or claims to avoid. Attach available assets or say they are not ready.
7. **What practical details may the site publish?** Contact email, website URL, pricing, privacy/data handling, support, and answers to common questions. Mark anything that is not confirmed.

After you answer, the agent should build a concise product brief from your responses and map it into the central content file. It may draft marketing phrasing from confirmed facts, but must not invent capabilities, pricing, release dates, endorsements or privacy promises. Ask you about missing facts that affect the page's claims, conversion action or launch readiness; keep nonessential undecided content as an obvious placeholder and list it in the handoff.

### Suggested first message to the agent

> Read `README.md`, `AGENTS.md`, and `PRODUCT_BRIEF_TEMPLATE.md`. I am using this repository as a product website template. If I have attached a product brief, extract its facts and ask me only about important gaps. Otherwise, ask me the seven questions in the README's “If you do not have a product brief yet” section in one batch. Wait for my answers before adapting product copy. Then update `src/content/site.ts`, replace relevant brand assets, keep the responsive design unless my requirements call for a change, and report assumptions and remaining launch items. Do not invent product claims, pricing, dates, testimonials, or privacy promises.

## Edit product content

Most visitor-facing copy and labels live in [`src/content/site.ts`](src/content/site.ts). This includes the brand, navigation, hero, about section, journey steps, clickable app-flow screens and phone mock, features, FAQ, waitlist language and footer. Product wording should stay in this file so a future editor or agent can update the site without searching through JSX.

The layout and visual system live in `src/components/` and `src/app/globals.css`. Update those when the brief requires a structural or visual change. The phone screens are illustrative UI mockups, not screenshots or proof of shipped functionality.

## Brand assets and settings

- Replace `src/assets/brand/app-icon.png` for the site mark. The browser and mobile icons are separate files under `src/app/` (`icon.png`, `apple-icon.png`, and `favicon.ico`); regenerate these from the approved brand mark.
- Replace `src/app/opengraph-image.jpg` and `src/app/twitter-image.jpg` with approved social preview images. Their `.alt.txt` files provide descriptive alt text; update these too.
- Update `brand.siteUrl`, `brand.contactEmail`, `metadata`, and the relevant product copy in `src/content/site.ts`.
- Adjust `src/app/globals.css` theme tokens if the product's brand needs different colors or typography.
- Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SITE_URL` to the canonical deployed origin.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js. Useful commands:

```bash
npm run typecheck
npm run lint
npm run build
```

The build exports a static site into `out/`, ready for a static host. See `next.config.ts` for export settings.

## Waitlist integration

Set `NEXT_PUBLIC_WAITLIST_ENDPOINT` to a JSON endpoint that accepts the form's `email` and optional `details` payloads. Without an endpoint, the form continues in preview mode and logs submissions to the browser console; it does not save them. Connect and verify a real endpoint before launch, including its consent, retention and privacy behavior.

## Launch checklist

- Replace all Gather example content in `src/content/site.ts` with approved product details.
- Confirm product name, platform availability, capabilities, launch timing, contact email and canonical URL.
- Replace the app icon, browser icons and social preview images.
- Replace or approve the illustrative phone mock screens against the real product experience.
- Configure and test the waitlist endpoint and update privacy language to match actual data handling.
- Publish real privacy and terms pages and link them from the footer if required.
- Review mobile and desktop layouts, metadata, accessibility and final copy.
