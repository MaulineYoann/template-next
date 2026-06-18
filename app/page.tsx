import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen flex justify-center items-center py-10">
      <div className="flex flex-col justify-center items-center gap-10">
        <h1 className="text-3xl font-bold text-center">New project next.js</h1>
        <div>
          <Button variant="outline">principal</Button>
          <Button variant="secondary">Button Secondary</Button>
          <Button variant="destructive">Danger</Button>
        </div>
      </div>
    </main>
  );
}
