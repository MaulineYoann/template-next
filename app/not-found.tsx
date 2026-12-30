import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-start justify-center px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-muted-foreground text-sm font-medium">Erreur 404</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Page introuvable</h1>
      <p className="text-muted-foreground mt-4 max-w-xl">
        Cette page n’existe pas ou a été déplacée.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Retour à l’accueil</Link>
      </Button>
    </section>
  );
}
