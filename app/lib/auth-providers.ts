import { env } from "@/lib/env";

export function getOAuthProviders(): ("google" | "github")[] {
  const providers: ("google" | "github")[] = [];

  if (env.AUTH_GOOGLE_ID && env.AUTH_GOOGLE_SECRET) {
    providers.push("google");
  }

  if (env.AUTH_GITHUB_ID && env.AUTH_GITHUB_SECRET) {
    providers.push("github");
  }

  return providers;
}
