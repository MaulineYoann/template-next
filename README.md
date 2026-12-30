# Template Next

[![CI](https://github.com/MaulineYoann/template-next/actions/workflows/ci.yml/badge.svg)](https://github.com/MaulineYoann/template-next/actions/workflows/ci.yml)

A personal Next.js starter for product interfaces: modern stack, accessible UI primitives, a complete product shell, removable examples, tests and CI from day one.

This is not a product. It is a clean, verified base to start one faster, with the boring front-end decisions already made. The demo UI is in French by default; rename and translate it per project.

## Stack

- Next.js 16 App Router, React 19, strict TypeScript
- Tailwind CSS 4 with CSS variable design tokens
- shadcn/ui primitives on Radix, Lucide icons
- Sonner toasts, next-themes for light, dark and system themes
- Geist fonts through `next/font`
- Zod environment validation, split public and server-only
- Vitest, React Testing Library, axe accessibility test, coverage thresholds
- ESLint, Prettier, Husky and lint-staged
- GitHub Actions CI on Node 22 and 24, Dependabot weekly updates

## What is included

### Product shell

- French root layout with skip link, header, main and footer
- Complete metadata: Open Graph, Twitter card, canonical URL, robots, sitemap, web manifest, generated Open Graph image and a custom SVG icon
- `loading.tsx`, `error.tsx`, `global-error.tsx` and `not-found.tsx`
- Security headers in `next.config.ts`: content type sniffing protection, referrer policy, frame denial, permissions policy and a minimal content security policy
- Theme toggle that reads the resolved theme, so the first click works in system dark mode too

### Primitives

Button, Input, Textarea, Label, Select, Checkbox, Card, Badge, Skeleton, Separator, Dialog and Sonner toaster. Explicit button types everywhere, including dialog close buttons, so closing a dialog inside a form never submits it.

The shadcn Tailwind stylesheet is vendored in `app/shadcn.css`, so a production build does not need the shadcn CLI package, which stays in devDependencies for adding components.

### Removable examples

The `/exemples` page and `/api/health` route are real, working examples meant to be deleted when the product starts:

- Server Component fetching remote data with `revalidate: 3600` cache and a local fallback when the API is unreachable
- Server Action validated with Zod, accessible per-field errors and a success toast; nothing is stored or sent in the demo
- Route Handler returning a JSON health check

### Environment handling

- `app/lib/env.ts` validates public variables only. An empty or missing `NEXT_PUBLIC_APP_URL` falls back to `http://localhost:3000` instead of breaking the build, and production builds print an explicit warning when it is not set.
- `app/lib/env.server.ts` validates server-only variables and imports `server-only`, so importing it from a Client Component fails at build time instead of leaking secrets.
- `app/lib/site.ts` centralizes the product name, description and URL for metadata.

## Run locally

Requirements: Node.js 22.12 or newer (`.nvmrc` pins Node 24) and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Examples live at `http://localhost:3000/exemples`.

## Scripts

```bash
npm run dev            # development server
npm run build          # production build
npm run start          # production server after build
npm run lint           # ESLint
npm run typecheck      # TypeScript, no emit
npm test               # Vitest, non-interactive
npm run test:watch     # Vitest watch mode
npm run test:coverage  # Vitest with coverage thresholds
npm run format         # Prettier write
npm run format:check   # Prettier check
npm run check          # format check, lint, typecheck, tests, build
```

## Structure

```text
app/
  api/health/route.ts       example Route Handler
  exemples/                 removable examples page, Server Action, form
  components/
    template-demo.tsx       demo of the primitives
    theme-provider.tsx
    theme-toggle.tsx
    ui/                     Button, Input, Textarea, Label, Select, Checkbox,
                            Card, Badge, Skeleton, Separator, Dialog, Sonner
  hooks/                    @/hooks alias, example use-media-query
  lib/
    env.ts                  public environment validation
    env.server.ts           server-only environment validation
    site.ts                 product name, description, URL
    utils.ts                class name helper
  test/setup.ts             Testing Library setup and jsdom mocks
  error.tsx  global-error.tsx  loading.tsx  not-found.tsx
  robots.ts  sitemap.ts  manifest.ts  opengraph-image.tsx  icon.svg
  globals.css               Tailwind and design tokens
  shadcn.css                vendored shadcn Tailwind stylesheet (MIT)
  layout.tsx                fonts, metadata, shell, theme, toaster
  page.tsx                  demo home page
.github/
  workflows/ci.yml          format, lint, typecheck, coverage, build
  dependabot.yml            weekly npm and GitHub Actions updates
.husky/pre-commit           lint-staged on commit
```

## Start a new project checklist

1. Rename the package in `package.json` and update its description.
2. Update `app/lib/site.ts`: product name, description, locale.
3. Replace `app/icon.svg` and check `app/opengraph-image.tsx`.
4. Set `NEXT_PUBLIC_APP_URL` to the real public origin in production.
5. Add real secrets to `app/lib/env.server.ts`, never to `env.ts`, and document them in `.env.example` without values.
6. Delete the demo: `app/exemples/`, `app/api/health/`, `app/components/template-demo.tsx` and its test, then replace `app/page.tsx`.
7. Update `app/sitemap.ts` with the real routes.
8. Review the security headers in `next.config.ts` and tighten the content security policy for the product.
9. Rewrite this README for the product: what it does, how to run it, how to deploy it.
10. Run `npm run check` before the first deploy.

## Technical choices

- **One font system:** Geist and Geist Mono through `next/font`. No CSS `@import` font loading.
- **Design tokens first:** colors and radius live in CSS variables with dark mode variants. Unused sidebar and chart tokens were removed; add tokens when a component needs them.
- **Primitives, not a finished design system:** adapt them per product.
- **Light core:** no auth, database, payments, CMS, i18n, Redux, GraphQL, Storybook, analytics or error tracking by default. Add them per project, or keep documented recipes and branches for recurring needs.
- **Tests on behavior:** demo form, dialog, theme switching, environment parsing, home page presentation and an axe accessibility check with no detectable violations. Coverage thresholds guard the component and library code; UI primitives are excluded from coverage and exercised through the demo tests.
- **Honest scope:** the examples store nothing, send nothing and call one public demo API with a local fallback.

## Environment

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

`NEXT_PUBLIC_APP_URL` is validated with Zod and used as the metadata base URL for Open Graph, robots and sitemap. In production, set it to the public origin; otherwise the build warns and metadata falls back to localhost.

Server-only secrets belong in `app/lib/env.server.ts`. An optional `API_SECRET_KEY` example is declared there and documented, without a value, in `.env.example`.

## License

No license is granted for this personal template. All rights reserved unless a license file is added later. The vendored `app/shadcn.css` comes from shadcn under the MIT license.
