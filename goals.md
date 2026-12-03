# Goals

Project goals for **Ayomide Israel Shogbesan**'s professional personal
portfolio. These describe what we're building and the quality bar — not claims
about the person. Content facts are added only when confirmed.

## Product goals

1. **Present Ayomide Israel Shogbesan professionally.** A credible, memorable
   single source of truth for background, selected work, and ways to get in
   touch.
2. **Showcase work well.** Case studies / projects that communicate impact,
   role, and craft with clarity and restraint.
3. **Convert interest into contact.** Make it easy to reach out (contact path,
   resume/CV, external profiles) without noise.
4. **Feel premium.** Premium dark interface, deep emerald + muted gold accents,
   minimal sophisticated typography, purposeful motion. Craft is part of the
   message.
5. **Be fast and accessible.** Responsive, mobile-first, WCAG-aligned, keyboard
   operable, reduced-motion respectful, performant.
6. **Stay maintainable.** Clean scalable structure, reusable components,
   design tokens, typed code, documented conventions.

## Technical goals

- **Next.js 16 + TypeScript (strict) + Tailwind CSS 4**, App Router.
- **Design tokens** as the single source of truth; no magic values in components.
- **Reusable component library** under `src/components` (`ui`, `layout`,
  `shared`).
- **Zero invented facts.** Never fabricate biography, metrics, employers, or
  links. Unknowns stay empty/TODO until confirmed.
- **SEO-ready** metadata, Open Graph, canonical URLs, semantic HTML, good Core
  Web Vitals.
- **Safe by default.** No secrets in the repo; env files excluded from Git;
  least-privilege env usage.

## Design goals

- Dark-first, high-contrast, readable.
- Deep emerald primary + muted gold secondary accents.
- Restrained, sophisticated typography (clear hierarchy, comfortable measure).
- Responsive across mobile / tablet / desktop.
- **Subtle, purposeful animation**; honor `prefers-reduced-motion`.

## Quality goals

- `npm run check` (typecheck + lint + format) passes.
- `npm run build` succeeds.
- Accessibility: semantic landmarks, focus management, skip link, alt text,
  color contrast.
- No known security vulnerabilities in dependencies.

## Non-goals (this phase & for now)

- **Not building the entire website in this step.** Initialization +
  foundation first.
- No backend/CMS/database requirement yet.
- No analytics/third-party tracking until explicitly decided (privacy-first).
- No invented personal data, metrics, testimonials, or client logos.
- No heavyweight animation library unless a concrete need arises.

## Success criteria (initialization phase)

- [x] Next.js + TypeScript + Tailwind + App Router initialized.
- [x] Clean, scalable structure established.
- [x] Reusable components + design tokens configured.
- [x] `README.md`, `goals.md`, `milestones.md`, `implementation_plan.md` created.
- [x] ESLint + appropriate scripts configured.
- [x] Secrets/env excluded from Git.
- [x] `npm run dev` verified.
- [x] `npm run build` verified.
