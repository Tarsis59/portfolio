import { describe, expect, it } from "vitest";
import { parseStats } from "../../scripts/github-stats.mjs";
import { formatContributions } from "@/lib/format";

const ok = {
  data: {
    user: {
      contributionsCollection: { contributionCalendar: { totalContributions: 3329 } },
      repositories: { totalCount: 20 },
    },
  },
};

describe("parseStats", () => {
  it("reads contributions and public repos from a valid payload", () => {
    expect(parseStats(ok)).toEqual({ contributions: 3329, publicRepos: 20 });
  });
  it("returns null when the API reports errors", () => {
    expect(parseStats({ ...ok, errors: [{ message: "rate limited" }] })).toBeNull();
  });
  it("returns null when fields are missing", () => {
    expect(parseStats({ data: { user: null } })).toBeNull();
    expect(parseStats({})).toBeNull();
  });
  it("falls back to floor", () => {
    expect(formatContributions(parseStats({})?.contributions, "pt")).toBe("3.300+");
  });
});
