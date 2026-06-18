import { z } from "zod";

const envSchema = z.object({
  // Les variables côté Serveur (cachées du navigateur)
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  // Exemple d'une clé secrète requise (ex: DATABASE_URL, API_SECRET)
  // DATABASE_URL: z.string().url(), 

  // Les variables côté Client (publiques, préfixées par NEXT_PUBLIC_)
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
});

// Cette ligne lance la validation dès que ce fichier est importé quelque part
const parsed = envSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});

if (!parsed.success) {
  console.error("❌ Variables d'environnement invalides :", parsed.error.format());
  throw new Error("Variables d'environnement invalides");
}

export const env = parsed.data;