# Implementation Plan

Scope: **project initialization + scalable foundation only.** The full website
is intentionally _not_ built in this phase. See `goals.md` (what/why) and
`milestones.md` (roadmap).

## 1. Current state (inspection)

- Working directory `ayomide-shogbesan-portfolio`, **Git repo on `main`, no
  commits, empty working tree** (only `.git`).
- No existing files, no `package.json`, no framework.
- Toolchain available: **Node 26**, **npm 11**; network access to npm registry.
- Conclusion: scaffold a fresh Next.js app in place.

## 2. Initialization

Used `create-next-app@16.5.0` (Next.js 16.5) into `.` with:

- `--typescript` (strict TS 5)
- `--tailwind` (Tailwind CSS 4.3, `@tailwindcss/turbopack`)
- `--app` (App Router)
- `--src-dir` (`src/`)
- `--eslint` (ESLint 10 + `eslint-config-next` 16.5, flat config)
- `--import-alias "@/*"` → `src/*`
- `--use-npm`
- `--disable-git` (repo already initialized; we manage `.gitignore` ourselves)

Then added project-standard packages: `clsx`, `tailwind-merge`,
`class-variance-authority`, `@radix-ui/react-slot`, `prettier`,
`eslint-config-prettier`.

## 3. Project structure

See `README.md` for the annotated tree. Principles:

- **`src/app`** — routing + layout + metadata only; no business logic.
- **`src/components/ui`** — pure, reusable, token-driven primitives.
- **`src/components/layout`** — site chrome.
- **`src/components/shared`** — cross-cutting.
- **`src/styles`** — design tokens + motion (single source of truth).
- **`src/config`** — typed `siteConfig`.
- **`src/lib`** — utilities (`cn`).
- **`src/constants`, `src/types`, `src/hooks`, `src/content`** — scalable
  extension points.
- **Colocation** for route-specific code; shared code promoted upward.

## 4. Design system

### Tokens (`src/styles/tokens.css`)

Tailwind v4 `@theme`. Semantic, layered tokens — components reference meaning,
not raw values.

- **Color (dark-first):** `background`, `background-subtle`, `surface`,
  `surface-elevated`, `surface-overlay`, `surface-inverse`; `foreground`,
  `foreground-muted`, `foreground-subtle`, `foreground-inverse`; `border`,
  `border-subtle`, `border-strong`; **`primary` = deep emerald**; **`accent` =
  muted gold**; `ring`; `success`/`warning`/`danger`/`info`; `*-hover`,
  `*-active`, `*-foreground`, `*-text`, `*-subtle`, `*-border`.
- **Typography:** `--font-sans` (Geist Sans), `--font-mono` (Geist Mono),
  `--font-display`, modular `--text-*`, `--tracking-*`, `--leading-*`.
  `next/font` self-optimizes + injects `--font-geist-sans` / `--font-geist-mono`
  with robust system fallbacks. `display: swap`, `subsets: latin`.
- **Layout:** `--container-*`, `--radius-*`, responsive `px-4 sm:px-6 lg:px-8`.
- **Elevation:** `--shadow-sm…xl`, `--shadow-glow-primary`, `--shadow-glow-accent`.
- **Motion:** `--duration-*`, `--ease-*`; keyframes + `.animate-*` in
  `animations.css`; **`prefers-reduced-motion` honored**; press feedback gated
  with `motion-safe`/`motion-reduce`.
- **Stacking:** `--z-*`.

### Reusable components (`src/components`)

- `Button` — `cva` variants (`primary`, `accent`, `secondary`, `outline`,
  `ghost`, `subtle`, `link`), sizes (`sm`,`md`,`lg`,`icon`), `asChild` (Radix
  Slot), accessible focus ring, `motion-safe` press.
- `Badge` — `neutral`, `emerald`, `gold`, `outline`, `success`, `warning`,
  `danger`.
- `Card` — `surface`, `elevated`, `outline`, `ghost`; padding; `interactive`;
  slots `CardHeader/CardTitle/CardDescription/CardContent/CardFooter`.
- `Container` — responsive max-width + gutters; `as`; sizes.
- `Section` — semantic `<section>`, rhythm, optional `Container`, `divider`,
  `aria-labelledby`.
- `Link` / `TextLink` — `next/link` wrapper; external → `target="_blank"` +
  `rel="noopener noreferrer"`.
- `SkipToContent`, `FadeIn`, `SiteHeader`, `SiteFooter`.

`cn()` merges `clsx` + `tailwind-merge`.

## 5. App Router scaffolding

- `app/layout.tsx` — root layout; fonts; `metadata` (title template,
  description, canonical, OpenGraph, Twitter, robots, keywords, `metadataBase`
  from `NEXT_PUBLIC_SITE_URL`); `viewport` (`themeColor`, `colorScheme: dark`);
  `<html lang>`; dark class; `SkipToContent`; `SiteHeader`; `<main id="main">`;
  `SiteFooter`.
- `app/page.tsx` — **minimal placeholder hero** proving tokens + components +
  motion; explicitly _not_ the full site. Per-page `metadata`.
- `app/not-found.tsx`, `app/error.tsx` (client + `reset`), `app/loading.tsx`.
- `app/globals.css` — `@import "tailwindcss"` + tokens + animations; base layer
  (dark `color-scheme`, smooth scroll + reduced-motion, `focus-visible` ring,
  `::selection`, border color, typography defaults, responsive images).
- Next 16 `cacheComponents` + `partialPrefetching` left as scaffolded; no dynamic
  APIs (`new Date()`, etc.) used in prerendered server components.

## 6. ESLint & tooling

- `eslint.config.mjs` (flat): `eslint-config-next/core-web-vitals` +
  `eslint-config-next/typescript`, `eslint-config-prettier` last, sensible
  rules (`no-console`, `consistent-type-imports`), `globalIgnores`
  (`.next`, `out`, `build`, `dist`, `public`, `coverage`, `next-env.d.ts`,
  `*.tsbuildinfo`).
- **Prettier** `.prettierrc` + `.prettierignore`; `.editorconfig`.
- `tsconfig.json`: strict, `noEmit`, `moduleResolution: bundler`, `@/*`.
- **Scripts** (see README): `dev`, `build`, `start`, `lint`, `lint:fix`,
  `typecheck`, `format`, `format:check`, `check`, `clean`.

## 7. Secrets & environment

- `.env.example` committed (no secrets); `.env.local` for real values.
- `.gitignore` excludes `.env`, `.env.*`, `.env*`, `*.env`, `.env.*.local`,
  `*.local`, **`*.pem`, `*.key`, keystores, `*.p12/pfx`, certs, `secrets/`,
  `credentials.json`, `service-account*.json`, `.npmrc`, `.netrc`, cloud creds,
  `.token`, `*.log`, `*.tsbuildinfo`, `next-env.d.ts`, `node_modules`, build
  outputs** — re-including `!.env.example` / `!.env.sample` / `!.env.template`.
- `NEXT_PUBLIC_*` for browser-safe vars only; server-only secrets never exposed.

## 8. Verification (this phase)

1. `npm run typecheck` ✓
2. `npm run lint` ✓
3. `npm run format:check` (run after `npm run format`) ✓
4. `npm run dev` — server starts; **HTTP 200** on `/`. ✓
5. `npm run build` — **production build succeeds** (exit 0; static `/` + `/_not-found`). ✓

## 9. Issues / notes

- **SIGBUS / "Bus error" from Next (exit 135), `require("@next/swc-linux-x64-gnu")`
  crashing.** Root cause: the **first `create-next-app` install timed out**, which
  left a **truncated native SWC binary**
  (`node_modules/@next/swc-linux-x64-gnu/next-swc.linux-x64-gnu.node`, ~41 MB)
  that npm did not repair on later installs. **Fix:** reinstall the package with
  `npm install @next/swc-linux-x64-gnu@16.5.0 --force`. Verified `next dev` +
  `next build` then succeed. A clean `npm install` / `npm ci` on a stable
  connection avoids recurrence. This was an environment/install artifact, **not**
  a project-code issue. (Both Turbopack and Webpack were affected; plain Node
  worked.)
- The environment had **tight memory** (~54 MB free, no swap) and `/` ~89% full;
  builds still succeeded. If rebuilding, `NODE_OPTIONS=--max-old-space-size=2048`
  is safe. Consider freeing disk.
- `next dev` **auto-generates `AGENTS.md`** (Next 16 agent rules + upgrade
  reminders); it re-adds itself. Kept, gitignore-for-formatting; not edited.
- `next dev`/`build` print non-blocking peer/telemetry notices; see below.

- `create-next-app` printed **npm `ERESOLVE overriding peer dependency` warnings**
  because `eslint-config-next@16.5.0`'s nested `eslint-plugin-import`,
  `eslint-plugin-jsx-a11y`, `eslint-plugin-react` declare peer `eslint ≤ 9`
  while the scaffold pins `eslint@^10`. npm **auto-overrides**; `npm audit`
  reports **0 vulnerabilities** and `npm run lint` passes. **Non-blocking.**
  Mitigation if desired: pin `eslint@^9` or wait for `eslint-config-next` to
  widen peer ranges. Not changed to keep the scaffold's defaults.
- `LayoutProps<"/">` (Next-generated global) requires generated route types;
  replaced with explicit `{ children: ReactNode }` so `tsc --noEmit` works on a
  fresh checkout before `next dev`/`build`.
- `next-env.d.ts` is generated; not edited; gitignored per Next convention.
- **`/og-image.png`, app icons, real nav/links, and all personal content are
  not added yet** (not fabricated). Tracked in `milestones.md` (M1–M3).

## 10. Next steps (post-initialization)

Proceed to **M1 (design system completion)** then **M2 (confirmed content)**.
Do not build full sections until facts are provided. See `milestones.md`.
