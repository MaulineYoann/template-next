"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-start justify-center px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-muted-foreground text-sm font-medium">Erreur</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Quelque chose s’est mal passé</h1>
      <p className="text-muted-foreground mt-4 max-w-xl">
        Réessayez. Si le problème persiste, rechargez la page.
      </p>
      <Button type="button" className="mt-6" onClick={reset}>
        Réessayer
      </Button>
    </section>
  );
}
