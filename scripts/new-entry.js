#!/usr/bin/env node
/**
 * Scaffold a canonical v2.0.0 ToolChain Markdown resource from templates/resource-template.md.
 * Usage:
 *   npm run new-entry -- <namespace:slug> <category> <subcategory> <kind> ["Display Name"]
 * Example:
 *   npm run new-entry -- tech:valkey data-systems caching-kv database_engine "Valkey"
 */
const fs = require("node:fs");
const path = require("node:path");
const yaml = require("js-yaml");

const VALID_NAMESPACES = new Set(["tech", "mcp", "skill", "plugin", "resource"]);
const VALID_KINDS = new Set([
  "language",
  "runtime_toolchain",
  "framework",
  "library",
  "database_engine",
  "cloud_service",
  "developer_tool",
  "ai_model",
  "mcp_server",
  "agent_skill",
  "plugin_extension",
  "engineering_resource",
]);

const [idArg, category, subcategory, kind, displayNameArg] = process.argv.slice(2);
if (!idArg || !category || !subcategory || !kind) {
  process.stderr.write(
    [
      "Usage: npm run new-entry -- <namespace:slug> <category> <subcategory> <kind> [Display Name]",
      'Example: npm run new-entry -- tech:trivy quality-security appsec-scanning developer_tool "Trivy"',
      "",
      "Valid namespaces: tech, mcp, skill, plugin, resource",
      `Valid kinds: ${[...VALID_KINDS].join(", ")}`,
      "See knowledge/taxonomy/categories.yaml for all valid categories and subcategories.",
      "",
    ].join("\n"),
  );
  process.exit(1);
}

const [namespace, slug] = idArg.split(":");
if (
  !namespace ||
  !slug ||
  !VALID_NAMESPACES.has(namespace) ||
  !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
) {
  process.stderr.write(`Invalid canonical ID "${idArg}". Expected <namespace>:<kebab-slug>.\n`);
  process.exit(1);
}
if (!VALID_KINDS.has(kind)) {
  process.stderr.write(`Invalid kind "${kind}". Valid: ${[...VALID_KINDS].join(", ")}\n`);
  process.exit(1);
}

const taxonomy = yaml.load(fs.readFileSync("knowledge/taxonomy/categories.yaml", "utf8"));
const catObj = (taxonomy.categories ?? []).find((c) => c.slug === category);
if (!catObj) {
  process.stderr.write(
    `Unknown category "${category}". Valid: ${(taxonomy.categories ?? []).map((c) => c.slug).join(", ")}\n`,
  );
  process.exit(1);
}
const subObj = (catObj.subcategories ?? []).find((s) => s.slug === subcategory);
if (!subObj) {
  process.stderr.write(
    `Unknown subcategory "${subcategory}" in "${category}". Valid: ${(catObj.subcategories ?? []).map((s) => s.slug).join(", ")}\n`,
  );
  process.exit(1);
}

const outDir = path.join("knowledge/resources", category, subcategory);
const outFile = path.join(outDir, `${slug}.md`);
if (fs.existsSync(outFile)) {
  process.stderr.write(`Record already exists: ${outFile}\n`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const displayName =
  displayNameArg ??
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

let content = fs.readFileSync("templates/resource-template.md", "utf8");
content = content
  .replace('id: "tech:replace-with-slug"', `id: "${idArg}"`)
  .replace('kind: "library"', `kind: "${kind}"`)
  .replace('name: "Resource Name"', `name: "${displayName}"`)
  .replace('primary_category: "data-systems"', `primary_category: "${category}"`)
  .replace('subcategory: "orms-query-builders"', `subcategory: "${subcategory}"`)
  .replace(
    'status: "verified"\n  last_verified_at: "2026-12-01"',
    `status: "unverified"\n  last_verified_at: "${today}"`,
  )
  .replace(/observed_at: "2026-12-01"/g, `observed_at: "${today}"`)
  .replace("# Resource Name", `# ${displayName}`);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, content);

process.stdout.write(
  [
    `Created v2.0.0 scaffold: ${outFile}`,
    "Next steps:",
    "  1. Replace placeholder links, versions, spec fields, and add primary-source evidence URLs.",
    "  2. List anything unverified inside unknowns[] and update verification.status once verified.",
    "  3. Run: npm run validate && npm run lint && npm test && npm run build",
    "",
  ].join("\n"),
);
