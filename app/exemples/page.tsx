import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Exemples",
  description:
    "Exemples supprimables : Server Component avec cache, Server Action Zod, Route Handler.",
};

type Post = { id: number; title: string };

async function getPosts(): Promise<{ posts: Post[]; source: string }> {
  try {
    // Example cached fetch: revalidated at most once an hour.
    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3", {
      next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return { posts: (await response.json()) as Post[], source: "API distante, cache 1 h" };
  } catch {
    return {
      posts: [{ id: 0, title: "Données de secours locales (API injoignable)" }],
      source: "secours local",
    };
  }
}

export default async function ExemplesPage() {
  const { posts, source } = await getPosts();

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight">Exemples</h1>
      <p className="text-muted-foreground mt-4 max-w-2xl">
        Trois exemples réels et supprimables : un Server Component qui récupère des données avec
        cache, un formulaire en Server Action validée par Zod, et un Route Handler{" "}
        <code className="font-mono text-sm">/api/health</code>. Supprimez le dossier{" "}
        <code className="font-mono text-sm">app/exemples</code> quand votre produit démarre.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Données côté serveur</CardTitle>
            <CardDescription>
              Fetch mis en cache avec <code className="font-mono">revalidate: 3600</code>, avec
              secours local si l’API est injoignable.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Badge variant="secondary">{source}</Badge>
            <ul className="mt-4 space-y-2 text-sm">
              {posts.map((post) => (
                <li key={post.id} className="bg-muted rounded-lg px-3 py-2">
                  {post.title}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Formulaire Server Action</CardTitle>
            <CardDescription>
              Validation Zod côté serveur, erreurs accessibles champ par champ, toast de
              confirmation. Rien n’est stocké ni envoyé dans la démo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
