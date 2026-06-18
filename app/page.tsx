import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center py-10">
      <div className="flex flex-col items-center justify-center gap-10">
        <h1 className="text-center text-3xl font-bold">New project next.js</h1>
        <div>
          <Button variant="outline">principal</Button>
          <Button variant="secondary">Button Secondary</Button>
          <Button variant="destructive">Danger</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </div>
    </main>
  );
}
