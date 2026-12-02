// Scans tracked source and content files for client data (phones, IDs, IPs, e-mails,
// infra refs) and for names in the local, git-ignored .client-blocklist.txt.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { checkText } from "../lib/guard.ts";

const SCAN = /^(content|app|components|lib|scripts|public|tests)\/|^README\.md$/;
const TEXT_EXT = /\.(ts|tsx|js|mjs|json|md|css|txt|html)$/;
const SKIP = new Set(["tests/unit/guard.test.ts", "lib/guard.ts"]);

const blocklist = existsSync(".client-blocklist.txt")
  ? readFileSync(".client-blocklist.txt", "utf8").split(/\r?\n/).filter((l) => l.trim() && !l.startsWith("#"))
  : [];

const files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { encoding: "utf8" })
  .split("\n")
  .filter((f) => SCAN.test(f) && TEXT_EXT.test(f) && !SKIP.has(f));

let count = 0;
for (const file of files) {
  if (!existsSync(file)) continue;
  for (const v of checkText(readFileSync(file, "utf8"), blocklist)) {
    count++;
    console.error(`${file}: ${v.rule} ${v.rule === "blocklist" ? "[termo bloqueado]" : v.match}`);
  }
}

console.log(`check-content: ${files.length} arquivos, blocklist ${blocklist.length ? "local carregada" : "ausente"}, ${count} problema(s)`);
process.exit(count ? 1 : 0);
