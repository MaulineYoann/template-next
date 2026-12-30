"use client";

import * as React from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";

const features = [
  "Next.js 16 App Router",
  "React 19 et TypeScript strict",
  "Tailwind CSS 4, tokens CSS",
  "Primitives shadcn/ui sur Radix",
  "Thèmes clair, sombre et système",
  "Vitest, Testing Library et CI",
];

export function TemplateDemo() {
  const [projectName, setProjectName] = React.useState("");
  const [savedName, setSavedName] = React.useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = projectName.trim();
    setSavedName(name);
    if (name) toast.success(`Nom enregistré dans la démo : ${name}`);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <Card>
        <CardHeader>
          <CardTitle>Ce qui est inclus</CardTitle>
          <CardDescription>Le socle, sans surcharge.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature} className="bg-muted rounded-xl px-4 py-3 text-sm">
                {feature}
              </li>
            ))}
          </ul>
          <Separator className="my-6" />
          <div className="flex flex-wrap items-center gap-3">
            <Button type="button">Principal</Button>
            <Button type="button" variant="secondary">
              Secondaire
            </Button>
            <Button type="button" variant="outline">
              Contour
            </Button>
            <Button type="button" variant="ghost">
              Fantôme
            </Button>
            <Button type="button" variant="destructive">
              Destructif
            </Button>
            <Badge>Badge</Badge>
            <Badge variant="outline">Contour</Badge>
          </div>
          <div className="mt-6 space-y-2" aria-hidden="true">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Essayer les primitives</CardTitle>
          <CardDescription>
            Formulaire et dialog, labels accessibles et types de boutons explicites.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="project-name">Nom du projet</Label>
              <Input
                id="project-name"
                name="projectName"
                placeholder="Mon prochain produit"
                value={projectName}
                onChange={(event) => setProjectName(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-type">Type de projet</Label>
              <Select name="projectType" defaultValue="saas">
                <SelectTrigger id="project-type">
                  <SelectValue placeholder="Choisir un type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="saas">SaaS</SelectItem>
                  <SelectItem value="site">Site vitrine</SelectItem>
                  <SelectItem value="dashboard">Dashboard</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-notes">Notes</Label>
              <Textarea
                id="project-notes"
                name="notes"
                placeholder="Objectif, public, contraintes…"
              />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="project-ready" name="ready" />
              <Label htmlFor="project-ready">Prêt à démarrer</Label>
            </div>
            <Button type="submit" className="w-full sm:w-auto">
              Enregistrer le nom
            </Button>
            {savedName ? (
              <p role="status" className="text-muted-foreground text-sm">
                Enregistré localement dans la démo : {savedName}
              </p>
            ) : null}
          </form>

          <Dialog>
            <DialogTrigger asChild>
              <Button type="button" variant="outline" className="mt-5">
                Ouvrir le dialog
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Primitive Dialog</DialogTitle>
                <DialogDescription>
                  Radix gère le focus, Échap et l’overlay. Vous gardez le design.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button">Fermer le dialog</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  );
}
