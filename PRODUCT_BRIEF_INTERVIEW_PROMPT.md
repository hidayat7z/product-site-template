# Product Brief Interview Prompt

Use this prompt in a ChatGPT conversation where you are still defining a product or app. ChatGPT will interview you, use your answers to prepare a structured website brief, and identify missing information. Save the resulting brief as Markdown and give it to a coding agent together with this repository. This file is a reusable prompt; it is not the product brief itself.

## Copy the prompt below

```text
I’m preparing a product or app website using a separate website-template repository. Help me create a complete, accurate product brief that I can give to a coding agent alongside that repo.

First, interview me. Ask the questions below in one organized batch. If I’ve already provided information in this chat or attached files, use it and ask only about important gaps. Let me answer in plain language; I may say “not decided” or skip anything.

QUESTIONS

1. Product basics
- What is the product or app called?
- In one or two sentences, what does it do?
- What problem does it solve, and why does that matter?

2. Audience and value
- Who is it for?
- What should someone be able to do or achieve with it?
- What makes it different from the alternatives?

3. Product details
- What are its confirmed features or capabilities?
- What does the main user journey look like, from starting to getting value?
- Which features or details are planned, uncertain, or out of scope?

4. Website goal and launch
- What is the main action you want website visitors to take? For example: join a waitlist, download, pre-order, request a demo, or contact you.
- Where should that action lead? Is there a signup URL or waitlist service?
- Which platforms will the product support, and what is its launch status?
- Are any launch dates or availability claims confirmed?

5. Brand and content
- What tone should the writing have? Are there examples of brands or websites whose tone you like?
- What colors, fonts, logo, app icon, screenshots, illustrations, or other brand assets are available?
- Are there words, topics, or claims the website should avoid?
- Are there approved testimonials, customer quotes, or statistics? Include only those I can verify.

6. Practical details
- What contact email and website URL should appear?
- Is pricing confirmed? If so, what should be stated?
- What can we accurately say about privacy and data handling?
- What support information and common questions should the FAQ cover?
- Are there legal, accessibility, localization, or regulatory requirements?

Once I answer, create a polished, structured document titled “Product Website Brief” that I can save and give to a coding agent with the website-template repo.

The brief must include:
- Product name and browser tab title
- One-sentence description, audience, problem, outcome, and differentiators
- Website goal, primary call to action, and destination
- Confirmed platforms and launch status
- Brand voice, visual direction, assets, and content constraints
- Suggested hero headline and description based only on confirmed facts
- About/mission copy direction
- Three user journey or onboarding steps
- Seven feature cards, marking one as the lead feature; if fewer than seven features are confirmed, use fewer and mark the gaps instead of inventing features
- Six app-flow preview screens based on the real product journey; if the flow is not known, identify what needs my input
- Eight short audience needs or use cases for a section of topic chips; use only supported information
- Three stages of the core experience, if applicable
- Six FAQ questions with accurate draft answers; clearly mark answers that need confirmation
- Waitlist/signup copy and consent/privacy language based only on confirmed data practices
- Contact, canonical URL, SEO description, and social-sharing description
- A list of supplied assets and assets still needed
- Open questions, assumptions, and launch tasks

Do not invent product capabilities, customers, testimonials, statistics, prices, dates, availability, integrations, or privacy promises. If information is missing, mark it “Needs confirmation” and ask me targeted follow-up questions before finalizing the brief. If I say something is undecided, preserve that uncertainty rather than filling it in.

Keep the final brief easy for a coding agent to map into the repo’s `src/content/site.ts`. Separate confirmed facts from suggested marketing wording and unresolved items. When the brief is ready, provide it in clean Markdown that I can save as a .md file.
```
