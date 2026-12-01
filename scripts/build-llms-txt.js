#!/usr/bin/env node
/**
 * build-llms-txt.js - generates AnswerDotAI llms.txt discovery index for the v2.0.0 catalog.
 */
const fs = require("node:fs");

const CATALOG = "generated/catalog.json";
const COLLECTIONS = "generated/indexes/collections.json";
const OUT = "site-data/llms.txt";

if (!fs.existsSync(CATALOG)) {
  process.stderr.write("Run npx tsx scripts/build-catalog.ts first.\n");
  process.exit(1);
}
const records = JSON.parse(fs.readFileSync(CATALOG, "utf8"));
const collections = fs.existsSync(COLLECTIONS)
  ? JSON.parse(fs.readFileSync(COLLECTIONS, "utf8"))
  : [];

const lines = [
  "# ToolChain Engineering Knowledge Catalog",
  "",
  "> Open-source, model-independent engineering knowledge catalog. Every claim links to primary-source evidence; unknowns are explicit; no unexplained scores.",
  "",
  "## Access surfaces",
  "- Read-only MCP server (`apps/mcp-server`): 6 tools (`list_taxonomy`, `search_resources`, `get_resource`, `compare_resources`, `get_compatibility`, `get_collection`) + 4 URI templates (`toolchain://taxonomy`, `toolchain://resource/{id}`, `toolchain://resource/{id}/section/{section}`, `toolchain://collection/{slug}`).",
  "- Compiled local index: `generated/catalog.sqlite` (SQLite + FTS5 + redirects + collections + taxonomy + version snapshots).",
  "- Machine indexes: `generated/indexes/` (`catalog-index.json`, `categories.json`, `types.json`, `tags.json`, `collections.json`, `relationships.json`, `lifecycle.json`).",
  "- Human catalog index: `CATALOG.md` and `knowledge/resources/<category>/README.md`.",
  "",
  "## Curated collections",
  ...collections.map((c) => `- \`${c.slug}\` (${c.collection_type}): ${c.summary}`),
  "",
  "## Canonical resources",
  ...records.map(
    (r) =>
      `- \`${r.id}\` (${r.kind}, ${r.primary_category}/${r.subcategory}, latest ${r.versions?.latest_stable ?? "unknown"}): ${r.name} - ${r.summary}`,
  ),
  "",
];

fs.mkdirSync("site-data", { recursive: true });
fs.writeFileSync(OUT, lines.join("\n"));
process.stdout.write(
  `Wrote ${OUT} (${records.length} entries, ${collections.length} collections)\n`,
);
