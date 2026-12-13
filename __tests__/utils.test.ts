import { describe, expect, it } from "vitest";
import { estimateReadingTime, slugify } from "@/lib/utils";

describe("slugify", () => {
  it("creates URL-safe slugs", () => {
    expect(slugify("Hello World!")).toBe("hello-world");
    expect(slugify("  India — Policy Brief  ")).toBe("india-policy-brief");
  });
});

describe("estimateReadingTime", () => {
  it("returns at least one minute", () => {
    expect(estimateReadingTime("short")).toBe(1);
  });

  it("estimates from word count", () => {
    const words = Array.from({ length: 400 }, () => "word").join(" ");
    expect(estimateReadingTime(words)).toBe(2);
  });
});
