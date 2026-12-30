import { describe, expect, it } from "vitest";

import { parsePublicEnv } from "./env";

describe("parsePublicEnv", () => {
  it("falls back to localhost when the variable is missing or empty", () => {
    expect(parsePublicEnv({}).NEXT_PUBLIC_APP_URL).toBe("http://localhost:3000");
    expect(parsePublicEnv({ NEXT_PUBLIC_APP_URL: "" }).NEXT_PUBLIC_APP_URL).toBe(
      "http://localhost:3000"
    );
    expect(parsePublicEnv({ NEXT_PUBLIC_APP_URL: "   " }).NEXT_PUBLIC_APP_URL).toBe(
      "http://localhost:3000"
    );
  });

  it("accepts a valid public URL", () => {
    expect(parsePublicEnv({ NEXT_PUBLIC_APP_URL: "https://example.com" }).NEXT_PUBLIC_APP_URL).toBe(
      "https://example.com"
    );
  });

  it("rejects an invalid URL with a clear message", () => {
    expect(() => parsePublicEnv({ NEXT_PUBLIC_APP_URL: "not-a-url" })).toThrow(
      /NEXT_PUBLIC_APP_URL/
    );
  });
});
