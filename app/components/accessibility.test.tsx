import { render } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";

import Home from "../page";

vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light", setTheme: vi.fn() }),
}));

describe("accessibility", () => {
  it("home page has no detectable axe violations", async () => {
    const { container } = render(<Home />);
    const results = await axe.run(container, {
      rules: {
        // jsdom has no layout, so contrast cannot be measured here.
        "color-contrast": { enabled: false },
      },
    });
    expect(results.violations).toEqual([]);
  });
});
