import Link from "next/link";
import { redirect } from "next/navigation";

import { logoutAction } from "@/actions/auth";
import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen flex-col px-4 py-10">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Tableau de bord</h1>
            <p className="text-muted-foreground mt-1">
              Bienvenue, {session.user.name ?? session.user.email}
            </p>
          </div>
          <ThemeToggle />
        </div>

        <div className="border-border bg-card space-y-4 rounded-xl border p-6">
          <h2 className="text-lg font-semibold">Votre session</h2>
          <dl className="grid gap-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Email</dt>
              <dd>{session.user.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Nom</dt>
              <dd>{session.user.name ?? "—"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">ID utilisateur</dt>
              <dd className="font-mono text-xs">{session.user.id}</dd>
            </div>
          </dl>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/">Accueil</Link>
          </Button>
          <form action={logoutAction}>
            <Button type="submit" variant="destructive">
              Se déconnecter
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}
