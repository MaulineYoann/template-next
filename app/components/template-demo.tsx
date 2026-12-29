"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

const features = [
  "Next.js 16 App Router",
  "React 19 and strict TypeScript",
  "Tailwind CSS 4 design tokens",
  "shadcn/ui primitives on Radix",
  "Light, dark and system themes",
  "Vitest, Testing Library and CI",
];

export function TemplateDemo() {
  const [projectName, setProjectName] = React.useState("");
  const [savedName, setSavedName] = React.useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavedName(projectName.trim());
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <section
        aria-labelledby="features-title"
        className="bg-card text-card-foreground rounded-2xl border p-6 shadow-sm"
      >
        <h2 id="features-title" className="text-xl font-semibold">
          What is included
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {features.map((feature) => (
            <li key={feature} className="bg-muted rounded-xl px-4 py-3 text-sm">
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="button">Primary</Button>
          <Button type="button" variant="secondary">
            Secondary
          </Button>
          <Button type="button" variant="outline">
            Outline
          </Button>
          <Button type="button" variant="ghost">
            Ghost
          </Button>
          <Button type="button" variant="destructive">
            Destructive
          </Button>
        </div>
      </section>

      <section
        aria-labelledby="demo-title"
        className="bg-card text-card-foreground rounded-2xl border p-6 shadow-sm"
      >
        <h2 id="demo-title" className="text-xl font-semibold">
          Try the primitives
        </h2>
        <p className="text-muted-foreground mt-2 text-sm">
          A small form and dialog, wired with accessible labels and explicit button types.
        </p>
        <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium" htmlFor="project-name">
            Project name
          </label>
          <Input
            id="project-name"
            name="projectName"
            placeholder="My next product"
            value={projectName}
            onChange={(event) => setProjectName(event.target.value)}
          />
          <Button type="submit" className="w-full sm:w-auto">
            Save name
          </Button>
          {savedName ? (
            <p role="status" className="text-muted-foreground text-sm">
              Saved locally in the demo: {savedName}
            </p>
          ) : null}
        </form>

        <Dialog>
          <DialogTrigger asChild>
            <Button type="button" variant="outline" className="mt-5">
              Open dialog
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Dialog primitive</DialogTitle>
              <DialogDescription>
                Radix handles focus, Escape and overlay behavior. You keep the design.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button">Close dialog</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>
    </div>
  );
}
