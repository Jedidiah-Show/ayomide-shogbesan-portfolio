# Milestones

Phased roadmap. Each milestone is independently shippable. Status reflects
**project initialization** progress; content milestones depend on confirmed
facts from Ayomide Israel Shogbesan.

Legend: `[x]` done · `[~]` in progress · `[ ]` not started.

## M0 — Project initialization & foundation

- [x] Inspect existing directory; confirm empty Git repo on `main`.
- [x] Initialize **Next.js 16 + TypeScript + Tailwind CSS 4 + App Router**
      (`src/`, `@/*` alias).
- [x] Establish clean, scalable structure (`app`, `components/{ui,layout,shared}`,
      `styles`, `config`, `lib`, `constants`, `types`, `hooks`, `content`).
- [x] Configure reusable components (`Button`, `Badge`, `Card`, `Container`,
      `Section`, `Link`, `FadeIn`, `SkipToContent`, `SiteHeader`, `SiteFooter`).
- [x] Configure design tokens (color, typography, spacing, radius, elevation,
      motion) for **premium dark + deep emerald + muted gold**.
- [x] Subtle purposeful animation + `prefers-reduced-motion`.
- [x] **ESLint** (`eslint-config-next` + Prettier) + **Prettier**.
- [x] Appropriate **scripts** (`dev`, `build`, `start`, `lint`, `lint:fix`,
      `typecheck`, `format`, `format:check`, `check`, `clean`).
- [x] **Secrets/env excluded** from Git; `.env.example` committed template.
- [x] Create `README.md`, `goals.md`, `milestones.md`, `implementation_plan.md`.
- [x] Minimal placeholder page + `not-found` / `error` / `loading`.
- [x] Run **dev server**; verify responds (HTTP 200).
- [x] Run **production build**; verify success (`next build` exit 0).

## M1 — Design system completion

- [ ] Full component inventory (inputs, forms, dialogs, tooltips, tabs, etc.).
- [ ] Theme documentation + visual reference page (`/styleguide`, internal).
- [ ] Iconography strategy (e.g. Lucide) + `Icon` wrapper.
- [ ] Motion system refinement; `Reveal` scroll-animation primitive.
- [ ] Real OG image + favicon + app icons; `app/opengraph-image`.
- [ ] Light-mode evaluation (optional; dark-first baseline).

## M2 — Content & information architecture

- [ ] Confirm factual content with Ayomide (role, bio, projects, timeline,
      contact, links). **No invented facts.**
- [ ] Site map + route plan.
- [ ] SEO metadata per route; `sitemap.ts`, `robots.ts`.
- [ ] Content model (typed; MDX if long-form needed) under `src/content`.

## M3 — Core pages

- [ ] Home (hero, highlights, CTA).
- [ ] About / background.
- [ ] Projects / selected work + case studies.
- [ ] Resume / CV (view + download).
- [ ] Contact (form and/or direct links).
- [ ] Legal: `not-found`, error, `privacy`, `terms` as needed.

## M4 — Contact & integrations

- [ ] Contact form + server action; validation (e.g. zod); spam protection.
- [ ] Email delivery provider (server-only secrets; never `NEXT_PUBLIC_`).
- [ ] External profiles wiring (GitHub / LinkedIn / etc.).

## M5 — Performance, accessibility & SEO hardening

- [ ] Lighthouse / Core Web Vitals targets; image optimization; `next/font`.
- [ ] Accessibility audit (WCAG 2.2 AA); keyboard + screen-reader passes.
- [ ] Structured data (JSON-LD: Person / WebSite).
- [ ] Analytics decision (privacy-respecting) — opt-in.

## M6 — Quality & testing

- [ ] Unit/component tests (e.g. Vitest + Testing Library).
- [ ] E2E smoke tests (e.g. Playwright).
- [ ] CI: `check` + `build` + tests on PR.
- [ ] Visual regression for design system.

## M7 — Launch

- [ ] Production domain + env config; `NEXT_PUBLIC_SITE_URL`.
- [ ] Deployment pipeline (e.g. Vercel) + preview environments.
- [ ] Security review; secrets audit; `npm audit`.
- [ ] Post-launch monitoring + error tracking.
