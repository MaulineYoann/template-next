import Link from "next/link";

import { auth } from "@/auth";
import { logoutAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export default async function Home() {
  const session = await auth();

  return (
    <main className="flex min-h-screen items-center justify-center py-10">
      <div className="flex flex-col items-center justify-center gap-10">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
        <h1 className="text-center text-3xl font-bold">New project next.js</h1>

        {session?.user ? (
          <div className="flex flex-col items-center gap-4">
            <p className="text-muted-foreground text-sm">
              Connecté en tant que {session.user.email}
            </p>
            <div className="flex gap-3">
              <Button asChild>
                <Link href="/dashboard">Tableau de bord</Link>
              </Button>
              <form action={logoutAction}>
                <Button type="submit" variant="outline">
                  Se déconnecter
                </Button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex gap-3">
            <Button asChild>
              <Link href="/login">Se connecter</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/register">Créer un compte</Link>
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
