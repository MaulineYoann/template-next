import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Home from "./page";

vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light", setTheme: vi.fn() }),
}));

describe("Home", () => {
  it("presents the template clearly", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { name: "Template Next" })).toBeInTheDocument();
    expect(screen.getByText(/base Next.js 16 propre/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Voir les exemples" })).toHaveAttribute(
      "href",
      "/exemples"
    );
  });
});
