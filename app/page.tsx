import Link from "next/link";

import { TemplateDemo } from "@/components/template-demo";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-muted-foreground text-sm font-medium">Base personnelle</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
        Template Next
      </h1>
      <p className="text-muted-foreground mt-4 max-w-2xl text-base sm:text-lg">
        Une base Next.js 16 propre avec React, TypeScript, Tailwind CSS 4, des primitives
        accessibles, le mode sombre, des tests et une CI. Démarrez depuis un shell produit qui
        fonctionne, pas depuis une page blanche.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/exemples">Voir les exemples</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/api/health">Tester /api/health</Link>
        </Button>
      </div>
      <div className="mt-10">
        <TemplateDemo />
      </div>
    </section>
  );
}
