"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Indiquez un nom d’au moins 2 caractères."),
  email: z.string().trim().email("Indiquez une adresse email valide."),
  message: z.string().trim().min(10, "Votre message doit faire au moins 10 caractères."),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: { name: string; email: string; message: string };
};

/** Example Server Action with Zod validation. Replace the body with your real logic. */
export async function submitContact(
  _previous: ContactState,
  formData: FormData
): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof NonNullable<ContactState["errors"]>;
      errors[field] ??= issue.message;
    }
    return { status: "error", message: "Corrigez les champs indiqués.", errors, values };
  }
  // Demo only: nothing is stored or sent.
  return { status: "success", message: `Merci ${parsed.data.name}, message reçu (démo).` };
}
