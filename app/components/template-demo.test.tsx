import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { TemplateDemo } from "./template-demo";

describe("TemplateDemo", () => {
  it("shows the included stack and button variants", () => {
    render(<TemplateDemo />);

    expect(screen.getByRole("heading", { name: "What is included" })).toBeInTheDocument();
    expect(screen.getByText("Next.js 16 App Router")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Primary" })).toHaveAttribute("type", "button");
  });

  it("saves the project name from the demo form", async () => {
    const user = userEvent.setup();
    render(<TemplateDemo />);

    await user.type(screen.getByLabelText("Project name"), "Nucleus docs");
    await user.click(screen.getByRole("button", { name: "Save name" }));

    expect(screen.getByRole("status")).toHaveTextContent("Saved locally in the demo: Nucleus docs");
  });

  it("opens and closes the dialog", async () => {
    const user = userEvent.setup();
    render(<TemplateDemo />);

    await user.click(screen.getByRole("button", { name: "Open dialog" }));
    expect(screen.getByRole("dialog", { name: "Dialog primitive" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(screen.queryByRole("dialog", { name: "Dialog primitive" })).not.toBeInTheDocument();
  });
});
