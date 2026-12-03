# Ayomide Israel Shogbesan — Portfolio

A professional personal portfolio for **Ayomide Israel Shogbesan**, built on a
premium dark foundation.

> **Status:** project initialization. The app shell, design system, and
> conventions are in place; full sections/content are intentionally not built
> yet. See [`implementation_plan.md`](./implementation_plan.md),
> [`milestones.md`](./milestones.md), and [`goals.md`](./goals.md).

## Design direction

- **Premium dark interface** — near-black canvas with a faint green undertone.
- **Deep emerald + muted gold accents.**
- **Minimal, sophisticated typography** — Geist Sans + Geist Mono (self-optimized
  via `next/font`), restrained scale, generous rhythm.
- **Responsive layouts** — mobile-first, token-driven breakpoints.
- **Subtle, purposeful animations** — short durations, calm easings, opt-in
  utilities, and full `prefers-reduced-motion` support.

## Tech stack

| Concern            | Choice                                          |
| ------------------ | ----------------------------------------------- |
| Framework          | **Next.js 16** (App Router, Turbopack)          |
| Language           | **TypeScript 5** (strict)                       |
| Styling            | **Tailwind CSS 4** + CSS-variable design tokens |
| UI primitives      | Radix `Slot`, `class-variance-authority`, `cn`  |
| Fonts              | `next/font` → Geist Sans / Geist Mono           |
| Linting/formatting | ESLint 10 + `eslint-config-next`, Prettier      |
| Package manager    | npm                                             |

## Requirements

- **Node.js 20+** (developed on Node 26)
- npm 10+

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Create your local env file (never commit real values)
cp .env.example .env.local

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                 | Description                               |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Start the Next.js dev server (Turbopack). |
| `npm run build`        | Create an optimized production build.     |
| `npm run start`        | Serve the production build.               |
| `npm run lint`         | Run ESLint.                               |
| `npm run lint:fix`     | Run ESLint with `--fix`.                  |
| `npm run typecheck`    | `tsc --noEmit`.                           |
| `npm run format`       | Format the codebase with Prettier.        |
| `npm run format:check` | Check formatting without writing.         |
| `npm run check`        | `typecheck` + `lint` + `format:check`.    |
| `npm run clean`        | Remove `.next` / `out` build artifacts.   |

## Project structure

```
.
├── public/                 # Static assets (served at /)
├── src/
│   ├── app/                # Next.js App Router (routes, layouts, metadata)
│   │   ├── layout.tsx      # Root layout: fonts, metadata, shell
│   │   ├── page.tsx        # Minimal placeholder (not the full site)
│   │   ├── globals.css     # Tailwind + token + motion imports + base layer
│   │   ├── not-found.tsx   # 404
│   │   ├── error.tsx       # Route error boundary (client)
│   │   └── loading.tsx     # Route loading skeleton
│   ├── components/
│   │   ├── ui/             # Reusable design-system primitives
│   │   │   ├── button.tsx  #   variants + sizes + `asChild`
│   │   │   ├── badge.tsx   #   emerald / gold / neutral …
│   │   │   ├── card.tsx    #   Card + Header/Title/Description/Content/Footer
│   │   │   ├── container.tsx
│   │   │   ├── section.tsx
│   │   │   └── link.tsx    #   next/link wrapper + TextLink
│   │   ├── layout/         # Site chrome: SiteHeader, SiteFooter
│   │   └── shared/         # Cross-cutting: SkipToContent, FadeIn
│   ├── styles/
│   │   ├── tokens.css      # Design tokens (@theme → CSS vars + utilities)
│   │   └── animations.css  # Keyframes, utilities, reduced-motion
│   ├── config/             # siteConfig (name, metadata, nav, links)
│   ├── lib/                # utils (cn)
│   ├── constants/          # Shared constants
│   ├── types/              # Shared TypeScript types
│   ├── hooks/              # Reusable React hooks
│   └── content/            # Future content (copy / MDX / data)
├── .env.example            # Committed env template (no secrets)
├── .gitignore              # Ignores env files + secrets
├── eslint.config.mjs       # Flat ESLint config
├── next.config.ts          # Next.js config
├── tsconfig.json           # Strict TS + `@/*` → `src/*`
└── ...
```

## Design system

### Tokens

All visual decisions live in [`src/styles/tokens.css`](./src/styles/tokens.css)
and are emitted as CSS custom properties **and** Tailwind utilities (Tailwind v4
`@theme`). Consume in markup (`bg-surface`, `text-primary-text`, `rounded-lg`,
`shadow-md`) or in CSS (`var(--color-primary)`).

- **Color:** `background`, `surface`, `surface-elevated`, `foreground`,
  `foreground-muted`, `border`, `primary` (deep emerald), `accent` (muted
  gold), `ring`, semantic `success`/`warning`/`danger`/`info`, plus `*-subtle`
  / `*-border` / `*-hover` / `*-active` / `*-foreground` / `*-text` variants.
- **Typography:** `--font-sans`, `--font-mono`, `--font-display`, type scale,
  `--tracking-*`, `--leading-*`.
- **Layout:** `--container-*`, `--radius-*`, responsive padding utilities.
- **Elevation:** `--shadow-sm…xl`, `--shadow-glow-primary`, `--shadow-glow-accent`.
- **Motion:** `--duration-*`, `--ease-*`, plus keyframe utilities in
  `animations.css`. Everything degrades gracefully under
  `prefers-reduced-motion`.

### Reusable components

`Button`, `Badge`, `Card`, `Container`, `Section`, `Link`/`TextLink`,
`SkipToContent`, `FadeIn`. Build new primitives in `src/components/ui`, use the
`cn()` helper (`src/lib/utils.ts`), and reference tokens rather than raw values.

## Environment variables

Copy `.env.example` → `.env.local`. Public variables must be prefixed
`NEXT_PUBLIC_`. **Real secrets are never committed**; `.gitignore` excludes
`.env*`, secret keystores, and credential files (only `.env.example` is
tracked). See [`.env.example`](./.env.example).

## Quality

- `npm run check` runs typecheck + lint + format check.
- Pre-existing scaffold has 0 known vulnerabilities (`npm audit`).

## Documentation

- [`goals.md`](./goals.md) — project goals & non-goals.
- [`milestones.md`](./milestones.md) — phased roadmap.
- [`implementation_plan.md`](./implementation_plan.md) — this phase's plan +
  architecture + conventions.
