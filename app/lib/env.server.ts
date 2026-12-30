import "server-only";

import { z } from "zod";

/**
 * Server-only environment variables. Importing this file from a Client
 * Component fails at build time thanks to `server-only`, which prevents
 * secrets from leaking into the browser bundle.
 */
const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  // Example secret, optional in the template. Rename or remove per project.
  API_SECRET_KEY: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value ? value : undefined)),
});

const parsed = serverEnvSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  API_SECRET_KEY: process.env.API_SECRET_KEY,
});

if (!parsed.success) {
  throw new Error(
    `Invalid server environment variables: ${parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ")}`
  );
}

export const serverEnv = parsed.data;
