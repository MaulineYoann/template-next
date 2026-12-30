import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { TemplateDemo } from "./template-demo";

describe("TemplateDemo", () => {
  it("shows the included stack and button variants", () => {
    render(<TemplateDemo />);

    expect(screen.getByRole("heading", { name: "Ce qui est inclus" })).toBeInTheDocument();
    expect(screen.getByText("Next.js 16 App Router")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Principal" })).toHaveAttribute("type", "button");
  });

  it("saves the project name from the demo form", async () => {
    const user = userEvent.setup();
    render(<TemplateDemo />);

    await user.type(screen.getByLabelText("Nom du projet"), "Nucleus docs");
    await user.click(screen.getByRole("button", { name: "Enregistrer le nom" }));

    expect(screen.getByRole("status")).toHaveTextContent(
      "Enregistré localement dans la démo : Nucleus docs"
    );
  });

  it("opens and closes the dialog", async () => {
    const user = userEvent.setup();
    render(<TemplateDemo />);

    await user.click(screen.getByRole("button", { name: "Ouvrir le dialog" }));
    expect(screen.getByRole("dialog", { name: "Primitive Dialog" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Fermer le dialog" }));
    expect(screen.queryByRole("dialog", { name: "Primitive Dialog" })).not.toBeInTheDocument();
  });
});
