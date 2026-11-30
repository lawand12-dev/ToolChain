#!/usr/bin/env node
/**
 * new-entry.js — scaffold a folder-per-tool catalog entry.
 * Usage: node scripts/new-entry.js <kind> <slug>
 * Creates data/entries/<kind-dir>/<slug>/ with _index.md + sections.
 * Does NOT invent evidence; verification left as 'unknown', unknowns listed.
 */
const fs = require("node:fs");
const path = require("node:path");

const KIND_DIRECTORIES = {
  language: "languages",
  framework: "frameworks",
  library: "libraries",
  mcp_server: "mcp-servers",
  agent_skill: "skills",
  plugin: "plugins",
  developer_tool: "tools",
  repository: "repositories",
  stack_recipe: "stack-recipes",
};

const kind = process.argv[2];
const slug = process.argv[3];
if (!kind || !slug) {
  console.error("usage: node scripts/new-entry.js <kind> <slug>");
  process.exit(1);
}
if (!KIND_DIRECTORIES[kind]) {
  console.error(`unknown kind: ${kind}. valid: ${Object.keys(KIND_DIRECTORIES).join(", ")}`);
  process.exit(1);
}
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error("slug must be kebab-case lowercase");
  process.exit(1);
}

const kindDir = KIND_DIRECTORIES[kind];
const dir = path.join("data/entries", kindDir, slug);
if (fs.existsSync(dir)) {
  console.error(`already exists: ${dir}`);
  process.exit(1);
}

const templateDir = path.join("data/entries", "templates", "folder-template");
const id = `${kind}-${slug}`;

fs.mkdirSync(dir, { recursive: true });

// _index.md from template, replacing placeholders, resetting evidence verification
let index = fs.readFileSync(path.join(templateDir, "_index.md"), "utf8");
index = index
  .replace(/<kind>/g, kind)
  .replace(/<slug>/g, slug)
  .replace(/<Display Name>/g, slug)
  .replace(/<alias-1>/g, slug)
  .replace(/<primary-category>/g, "other")
  .replace(/<additional-category-2>/g, "other")
  .replace(/https:\.\.\.\./g, "https://example.com")
  .replace(/"ev-<slug>-001"/g, `"ev-${slug}-001"`)
  .replace(/<slug>-/g, `${slug}-`)
  .replace(/ev-<slug>-001/g, `ev-${slug}-001`);

fs.writeFileSync(path.join(dir, "_index.md"), index);

// copy section templates, replace placeholders
for (const file of fs.readdirSync(templateDir)) {
  if (!file.endsWith(".md") || file === "_index.md") continue;
  let body = fs.readFileSync(path.join(templateDir, file), "utf8");
  body = body
    .replace(/<Display Name>/g, slug)
    .replace(/<Tool>/g, slug)
    .replace(/<slug>/g, slug)
    .replace(/<kind>/g, kind)
    .replace(/<package-name>/g, slug);
  fs.writeFileSync(path.join(dir, file), body);
}

console.log(`Created ${dir}`);
console.log("Next:");
console.log("  1. Fill _index.md frontmatter + real evidence (never invent verified claims).");
console.log("  2. Edit section markdown.");
console.log(`  3. node scripts/validate-entry.js ${dir}/_index.md`);
console.log("  4. node scripts/build-catalog.js");
console.log(`  id: ${id}`);
