#!/usr/bin/env node
/** Validate schema-shaped ```json examples in docs against resource.schema.json. */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { validateResource } from "@toolchain-run/catalog-schema";

const DOCS = "docs";
let bad = 0;
let validated = 0;
let skipped = 0;
function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith(".md") ? [join(dir, e.name)] : [],
  );
}

for (const file of walk(DOCS)) {
  const md = readFileSync(file, "utf8");
  const blocks = [...md.matchAll(/```json\n([\s\S]*?)```/g)].map((m) => m[1] ?? "");
  for (const b of blocks) {
    let obj: unknown;
    try {
      obj = JSON.parse(b);
    } catch {
      continue;
    }
    // Only check objects that look like full catalog records: schema_version
    // alone is insufficient (e.g. the redirect registry uses it too), so
    // also require resource identity fields id/kind/name as strings.
    if (
      obj &&
      typeof obj === "object" &&
      (obj as Record<string, unknown>)["schema_version"] === "1.0.0"
    ) {
      const record = obj as Record<string, unknown>;
      const isResource =
        typeof record["id"] === "string" &&
        typeof record["kind"] === "string" &&
        typeof record["name"] === "string";
      if (!isResource) {
        skipped++;
        continue;
      }
      validated++;
      const { valid, errors } = validateResource(obj);
      if (!valid) {
        bad++;
        console.error(`✗ ${file}:`, errors.slice(0, 3));
      }
    }
  }
}
if (bad) {
  console.error(`${bad} invalid doc example(s) (${validated} validated, ${skipped} skipped)`);
  process.exit(1);
}
console.log(`✓ doc examples valid (${validated} validated, ${skipped} skipped)`);
