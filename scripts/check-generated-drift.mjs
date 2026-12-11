import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const paths = ["generated", "site-data", "apps/catalog-web/public"];
// catalog-index.json exceeds the 1MB execFileSync default buffer at
// ~2000 records; without headroom `git show` dies with ENOBUFS and the
// catch below misreports every large generated file as drift.
const MAX_BUFFER = 64 * 1024 * 1024;
const changed = execFileSync("git", ["diff", "--name-only", "--", ...paths], {
  encoding: "utf8",
  maxBuffer: MAX_BUFFER,
})
  .split(/\r?\n/)
  .filter(Boolean);
const contentChanges = changed.filter((path) => {
  let committed;
  let generated;
  try {
    committed = execFileSync("git", ["show", `HEAD:${path}`], {
      encoding: "utf8",
      maxBuffer: MAX_BUFFER,
    });
    generated = readFileSync(path, "utf8");
  } catch {
    return true;
  }

  return normalizeGeneratedAt(committed) !== normalizeGeneratedAt(generated);
});

if (contentChanges.length > 0) {
  process.stderr.write(`Generated content differs from HEAD:\n${contentChanges.join("\n")}\n`);
  process.exit(1);
}

process.stdout.write(`Generated content matches HEAD (${changed.length} file(s) checked)\n`);

function normalizeGeneratedAt(content) {
  return content.replace(/("generated_at"\s*:\s*)"[^"]*"/g, '$1"<build-time>"');
}
