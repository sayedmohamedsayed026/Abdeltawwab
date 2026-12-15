# Abdeltawwab Ahmed — portfolio

Single-page portfolio for Abdeltawwab Ahmed, AI & Automation Engineer.
Next.js (App Router), Tailwind CSS v4, Framer Motion. Deploys to Vercel with no
configuration.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

Node 22 (see `engines`).

## Structure

```
app/
  layout.tsx        fonts, metadata, MotionConfig (reduced motion)
  page.tsx          section order; passes content into every component
  globals.css       colour tokens, container, reduced-motion reset
content/
  site.ts           ALL copy and data, typed as SiteContent
components/
  sections/         Nav, Hero, CodeCard, TechRow, About, Stack, Work, ProjectCard, Contact, Footer
  ui/               Reveal/StaggerGroup, SectionHeading, Button, BrandIcon, MotionProvider
public/logos/       tech logos used in the hero row
```

Components receive content as props and hold no copy of their own, so replacing
`content/site.ts` with a CMS query (Sanity, Contentful, Payload, a Markdown
folder) means changing one import in `app/page.tsx` and keeping the same shapes.
`SiteContent` in `content/site.ts` is the contract.

## Editing content

Everything is in `content/site.ts`:

- `profile.resume.href` — set to a hosted CV URL and the "Download CV" button
  appears in the hero. Left `null`, the button is not rendered.
- `profile.portrait` — set to an image path (e.g. `/portrait.jpg`, file in
  `public/`) and the gradient disc shows the photo instead of the initials.
- `work.items` — add, remove or reorder projects. `href` is optional; a project
  without one renders as "Company project" with no link.
- `stats`, `stack.groups`, `contact.currently` — the fact blocks.

## Motion

Short and quiet: a 0.5s fade-and-rise on scroll (staggered in the hero), a
0.55s underline wipe on section headings, 0.2-0.3s hover lifts on cards and
links, and a blurred nav background after 8px of scroll.

Every animation respects `prefers-reduced-motion`:

- `<MotionConfig reducedMotion="user">` in `app/layout.tsx` drops transform and
  layout animation for visitors who ask for less motion.
- `Reveal`, `StaggerGroup` and `SectionHeading` check `useReducedMotion()` and
  skip their initial hidden state entirely.
- `globals.css` has a `prefers-reduced-motion` block that collapses CSS
  transitions and turns off smooth scrolling.
- A `<noscript>` rule forces the reveal wrappers visible if JavaScript never runs.

## Deploy

Vercel: import the repository, framework preset is detected as Next.js, no
environment variables, no build overrides. Node 22 per `engines`.

## Content sources

- Personal data and the skills groups: the CV supplied by Abdeltawwab (name,
  title, location, email, LinkedIn, GitHub, roles, education, languages, and the
  three skill groups: Core & ML skills, Agentic AI & LLMs, Cloud & MLOps).
  No phone number.
- Projects 01-04: the CV's own project entries and wording, with the company
  attribution the CV gives (Global Brands Group for PR Review Assistant and
  Advanced Arabic RAG System, ABS.AI for the storytelling product).
- Projects 05-06 (Multi-Source RAG System, Smart Search Assistant Agent): his
  GitHub profile README, github.com/AbdelTawwab-Ahmed. Kept because they are
  real, public work the CV does not list.

## Known gaps

- No CV file to host yet, so the hero shows only "View my work".
- No portrait photo, so the hero disc shows his initials.
- ABS.AI has no public repository in the README, so that card has no link.
