import { TemplateDemo } from "@/components/template-demo";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-muted-foreground text-sm font-medium">Personal starter</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Template Next
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl text-base sm:text-lg">
            A clean Next.js 16 base with React, TypeScript, Tailwind CSS 4, accessible UI
            primitives, dark mode, tests and CI. Start from a working product shell, not a blank
            page.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <div className="mt-10">
        <TemplateDemo />
      </div>

      <footer className="text-muted-foreground mt-auto pt-10 text-sm">
        Built as a reusable front-end starting point. Replace this demo with your product.
      </footer>
    </main>
  );
}
