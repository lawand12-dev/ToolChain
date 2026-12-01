import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const paths = ["generated", "site-data", "apps/catalog-web/public"];
const changed = execFileSync("git", ["diff", "--name-only", "--", ...paths], {
  encoding: "utf8",
})
  .split(/\r?\n/)
  .filter(Boolean);
const contentChanges = changed.filter((path) => {
  let committed;
  let generated;
  try {
    committed = execFileSync("git", ["show", `HEAD:${path}`], { encoding: "utf8" });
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
