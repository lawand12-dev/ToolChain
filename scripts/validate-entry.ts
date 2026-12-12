#!/usr/bin/env node
/**
 * Validate one catalog entry Markdown file against the JSON schema (frontmatter).
 * Usage: npx tsx scripts/validate-entry.ts <path-to-entry.md>
 */
import { existsSync, readFileSync } from "node:fs";
import { validateResource, validateResourceV2 } from "@toolchain-run/catalog-schema";
import yaml from "js-yaml";

const filePath = process.argv[2];
if (!filePath) {
  console.error("Usage: npx tsx scripts/validate-entry.ts <path-to-entry.md>");
  process.exit(1);
}
if (!existsSync(filePath)) {
  console.error(`✗ File not found: ${filePath}`);
  process.exit(1);
}

const content = readFileSync(filePath, "utf8");
const m = content.match(/^---\n([\s\S]*?)\n---/);
if (!m) {
  console.error(`✗ No YAML frontmatter found in ${filePath}`);
  process.exit(1);
}

let frontmatter: unknown;
try {
  frontmatter = yaml.load(m[1] ?? "");
} catch (e) {
  console.error(`✗ Failed to parse YAML in ${filePath}:\n  ${(e as Error).message}`);
  process.exit(1);
}

const isV2 =
  typeof frontmatter === "object" &&
  frontmatter !== null &&
  (frontmatter as Record<string, unknown>)["schema_version"] === "2.0.0";
const { valid, errors } = isV2 ? validateResourceV2(frontmatter) : validateResource(frontmatter);
if (valid) {
  console.log(`✓ ${filePath} is valid against the schema`);
  process.exit(0);
}
console.error(`✗ ${filePath} is INVALID against the schema:`);
for (const e of errors) console.error(`  - ${e.path}: ${e.message}`);
process.exit(1);
