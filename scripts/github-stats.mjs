// Fetches public GitHub stats for the profile and writes content/github-stats.json.
// Runs daily in GitHub Actions with the built-in GITHUB_TOKEN; never writes on failure.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const LOGIN = "Tarsis59";
const OUT = "content/github-stats.json";

export function parseStats(json) {
  if (!json || typeof json !== "object" || json.errors) return null;
  const user = json.data?.user;
  const contributions = user?.contributionsCollection?.contributionCalendar?.totalContributions;
  const publicRepos = user?.repositories?.totalCount;
  if (!Number.isFinite(contributions) || !Number.isFinite(publicRepos)) return null;
  return { contributions, publicRepos };
}

async function main() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is required");
  const query = `{ user(login: "${LOGIN}") { contributionsCollection { contributionCalendar { totalContributions } } repositories(privacy: PUBLIC, ownerAffiliations: OWNER) { totalCount } } }`;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "portfolio-stats" },
    body: JSON.stringify({ query }),
  });
  const stats = parseStats(await res.json());
  if (!stats) {
    console.error("GitHub stats unavailable; keeping the previous file");
    return;
  }
  const previous = JSON.parse(readFileSync(OUT, "utf8"));
  if (previous.contributions === stats.contributions && previous.publicRepos === stats.publicRepos) {
    console.log("no change");
    return;
  }
  const next = { ...stats, updatedAt: new Date().toISOString().slice(0, 10) };
  writeFileSync(OUT, `${JSON.stringify(next)}\n`);
  console.log("updated", next);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
