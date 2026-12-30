import { z } from "zod";

/**
 * Public environment variables only. Anything read here is shipped to the
 * browser, so never add secrets to this file. Server-only variables live in
 * `env.server.ts`.
 */
const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value ? value : undefined))
    .pipe(z.string().url().default("http://localhost:3000")),
});

export function parsePublicEnv(input: { NEXT_PUBLIC_APP_URL?: string }) {
  const parsed = publicEnvSchema.safeParse(input);
  if (!parsed.success) {
    throw new Error(
      `Invalid public environment variables: ${parsed.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("; ")}`
    );
  }
  return parsed.data;
}

const rawAppUrl = process.env.NEXT_PUBLIC_APP_URL?.trim();

if (process.env.NODE_ENV === "production" && !rawAppUrl) {
  console.warn(
    "[env] NEXT_PUBLIC_APP_URL is not set in production. Metadata URLs will fall back to http://localhost:3000. Set it to your public origin."
  );
}

export const env = parsePublicEnv({ NEXT_PUBLIC_APP_URL: rawAppUrl });
