"use client";

import Link from "next/link";
import { useActionState } from "react";

import { loginAction, oauthSignInAction, type AuthActionState } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState: AuthActionState = {};

function OAuthButtons({ providers }: { providers: ("google" | "github")[] }) {
  return (
    <div className="grid gap-2">
      {providers.includes("google") ? (
        <form action={oauthSignInAction.bind(null, "google")}>
          <Button type="submit" variant="outline" className="w-full">
            Continuer avec Google
          </Button>
        </form>
      ) : null}
      {providers.includes("github") ? (
        <form action={oauthSignInAction.bind(null, "github")}>
          <Button type="submit" variant="outline" className="w-full">
            Continuer avec GitHub
          </Button>
        </form>
      ) : null}
    </div>
  );
}

function AuthDivider() {
  return (
    <div className="relative">
      <div className="absolute inset-0 flex items-center">
        <span className="w-full border-t" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-background text-muted-foreground px-2">ou</span>
      </div>
    </div>
  );
}

export function LoginForm({ oauthProviders = [] }: { oauthProviders?: ("google" | "github")[] }) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);
  const showOAuth = oauthProviders.length > 0;

  return (
    <div className="space-y-6">
      {showOAuth ? <OAuthButtons providers={oauthProviders} /> : null}
      {showOAuth ? <AuthDivider /> : null}

      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="vous@exemple.com"
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium">
            Mot de passe
          </label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            required
          />
        </div>

        {state.error ? (
          <p className="text-destructive text-sm" role="alert">
            {state.error}
          </p>
        ) : null}

        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Connexion..." : "Se connecter"}
        </Button>
      </form>

      <p className="text-muted-foreground text-center text-sm">
        Pas encore de compte ?{" "}
        <Link href="/register" className="text-primary underline-offset-4 hover:underline">
          Créer un compte
        </Link>
      </p>
    </div>
  );
}

export function RegisterForm({ oauthProviders = [] }: { oauthProviders?: ("google" | "github")[] }) {
  const [state, formAction, pending] = useActionState(registerAction, initialState);
  const showOAuth = oauthProviders.length > 0;

  return (
    <div className="space-y-6">
      {showOAuth ? <OAuthButtons providers={oauthProviders} /> : null}
      {showOAuth ? <AuthDivider /> : null}

      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">
            Nom
          </label>
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Jean Dupont"
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="vous@exemple.com"
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium">
            Mot de passe
          </label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="8 caractères minimum"
            minLength={8}
            required
          />
        </div>

        {state.error ? (
          <p className="text-destructive text-sm" role="alert">
            {state.error}
          </p>
        ) : null}

        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Création..." : "Créer mon compte"}
        </Button>
      </form>

      <p className="text-muted-foreground text-center text-sm">
        Déjà un compte ?{" "}
        <Link href="/login" className="text-primary underline-offset-4 hover:underline">
          Se connecter
        </Link>
      </p>
    </div>
  );
}
