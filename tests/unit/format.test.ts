import { describe, expect, it } from "vitest";
import { formatContributions } from "@/lib/format";

describe("formatContributions", () => {
  it("floors to hundreds in Portuguese format", () => {
    expect(formatContributions(3329, "pt")).toBe("3.300+");
  });
  it("floors to hundreds in English format", () => {
    expect(formatContributions(4891, "en")).toBe("4,800+");
  });
  it("uses the 3300 floor when the value is missing", () => {
    expect(formatContributions(undefined, "pt")).toBe("3.300+");
  });
  it("uses the 3300 floor when the value is too low", () => {
    expect(formatContributions(120, "en")).toBe("3,300+");
  });
  it("uses the 3300 floor when the value is NaN", () => {
    expect(formatContributions(Number.NaN, "pt")).toBe("3.300+");
  });
});
