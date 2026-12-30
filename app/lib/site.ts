import { env } from "./env";

/** Single place to rename the product when starting a new project. */
export const siteConfig = {
  name: "Template Next",
  description:
    "Base Next.js 16 propre et vérifiée : React, TypeScript, Tailwind CSS 4, primitives accessibles, mode sombre, tests et CI.",
  url: env.NEXT_PUBLIC_APP_URL,
  locale: "fr_FR",
} as const;
