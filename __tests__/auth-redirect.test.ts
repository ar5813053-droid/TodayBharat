import { describe, expect, it } from "vitest";

/** Mirrors middleware/callback safe path rules */
function safeInternalPath(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//")) {
    return "/admin";
  }
  return next;
}

describe("auth redirect safety", () => {
  it("rejects open redirects", () => {
    expect(safeInternalPath("https://evil.example")).toBe("/admin");
    expect(safeInternalPath("//evil.example")).toBe("/admin");
    expect(safeInternalPath("")).toBe("/admin");
    expect(safeInternalPath(null)).toBe("/admin");
  });

  it("allows internal paths", () => {
    expect(safeInternalPath("/admin")).toBe("/admin");
    expect(safeInternalPath("/admin/news")).toBe("/admin/news");
  });
});
