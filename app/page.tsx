import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center py-10">
      <div className="flex flex-col items-center justify-center gap-10">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
        <h1 className="text-center text-3xl font-bold">New project next.js</h1>
        <div className="space-x-5">
          <Button variant="outline">principal</Button>
          <Button variant="secondary">Button Secondary</Button>
          <Button variant="destructive">Danger</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </div>
    </main>
  );
}
