# Template Next

[![CI](https://github.com/MaulineYoann/template-next/actions/workflows/ci.yml/badge.svg)](https://github.com/MaulineYoann/template-next/actions/workflows/ci.yml)

A personal Next.js starter for product interfaces: modern stack, accessible UI primitives, dark mode, tests and CI from day one.

This is not a product. It is a clean base to start one faster, with the boring front-end decisions already made and checked.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript strict
- Tailwind CSS 4 with CSS variable design tokens
- shadcn/ui primitives on Radix
- Lucide icons
- next-themes for light, dark and system themes
- Geist fonts through `next/font`
- Zod environment validation
- Vitest and React Testing Library
- ESLint, Prettier and GitHub Actions CI

## Features

- Responsive demo page showing Button, Input and Dialog primitives
- Light, dark and system theme support
- Accessible labels, explicit button types and keyboard-friendly dialog behavior
- Environment validation for public app URL
- Strict TypeScript and path alias `@/*`
- Tests for the home page, demo form, dialog and theme toggle
- CI running install, lint, typecheck, tests and production build

## Run locally

Requirements: Node.js 22.12+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev          # development server
npm run build        # production build
npm run start        # production server after build
npm run lint         # ESLint
npm run typecheck    # TypeScript, no emit
npm test             # Vitest, non-interactive
npm run test:watch   # Vitest watch mode
npm run format       # Prettier write
npm run format:check # Prettier check
```

## Structure

```text
app/
  components/
    theme-provider.tsx
    theme-toggle.tsx
    template-demo.tsx
    ui/                 Button, Input, Dialog primitives
  lib/
    env.ts              Zod environment validation
    utils.ts            class name helper
  test/
    setup.ts            Testing Library setup
  globals.css           Tailwind and design tokens
  layout.tsx            fonts, metadata, theme provider
  page.tsx              responsive demo home page
.github/workflows/
  ci.yml                lint, typecheck, tests, build
```

## Technical choices

- **One font system:** Geist and Geist Mono through `next/font`. No CSS `@import` font loading.
- **Design tokens first:** colors, radius and sidebar tokens live in CSS variables, with dark mode variants.
- **Primitives, not a finished design system:** Button, Input and Dialog are starting points to adapt per product.
- **Tests on behavior:** form saving, dialog open/close, theme switching and page presentation.
- **Honest scope:** no auth, database, API routes, deployment config or product logic included.

## Environment

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

`NEXT_PUBLIC_APP_URL` is validated with Zod and used for metadata base URL.

## License

No license is granted for this personal template. All rights reserved unless a license file is added later.
