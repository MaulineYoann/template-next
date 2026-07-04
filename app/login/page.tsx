import Link from "next/link";

import { LoginForm } from "@/components/auth-forms";
import { ThemeToggle } from "@/components/theme-toggle";
import { getOAuthProviders } from "@/lib/auth-providers";

export default function LoginPage() {
  const oauthProviders = getOAuthProviders();
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="border-border bg-card w-full max-w-md space-y-6 rounded-xl border p-6 shadow-sm">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-bold">Connexion</h1>
          <p className="text-muted-foreground text-sm">
            Connectez-vous avec votre email ou un compte social
          </p>
        </div>

        <LoginForm oauthProviders={oauthProviders} />

        <p className="text-muted-foreground text-center text-xs">
          <Link href="/" className="hover:text-foreground underline-offset-4 hover:underline">
            Retour à l&apos;accueil
          </Link>
        </p>
      </div>
    </main>
  );
}
