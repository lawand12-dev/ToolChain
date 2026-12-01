#!/usr/bin/env node
/**
 * build-llms-txt.js - generates AnswerDotAI llms.txt discovery index for the v2.0.0 catalog.
 */
const fs = require("node:fs");

const CATALOG = "generated/catalog.json";
const COLLECTIONS = "generated/indexes/collections.json";
const PLAYBOOKS = "generated/indexes/playbooks.json";
const OUT = "site-data/llms.txt";

if (!fs.existsSync(CATALOG)) {
  process.stderr.write("Run npx tsx scripts/build-catalog.ts first.\n");
  process.exit(1);
}
const records = JSON.parse(fs.readFileSync(CATALOG, "utf8"));
const collections = fs.existsSync(COLLECTIONS)
  ? JSON.parse(fs.readFileSync(COLLECTIONS, "utf8"))
  : [];
const playbooks = fs.existsSync(PLAYBOOKS) ? JSON.parse(fs.readFileSync(PLAYBOOKS, "utf8")) : [];

const lines = [
  "# ToolChain Engineering Knowledge Catalog",
  "",
  "> Open-source, evidence-first engineering knowledge catalog at https://toolchain.run. Every claim links to primary-source evidence; unknowns are explicit; no aggregate quality scores.",
  "",
  "## Live HTTP & MCP surfaces (toolchain.run)",
  "- Remote Streamable HTTP MCP endpoint: https://toolchain.run/api/mcp",
  "- MCP Server Discovery Card: https://toolchain.run/server.json (and https://toolchain.run/.well-known/mcp/server-card.json)",
  "- Full normalized catalog JSON: https://toolchain.run/catalog.json",
  "- Compact Layer 1 index: https://toolchain.run/indexes/catalog-index.json",
  "- Category taxonomy index: https://toolchain.run/indexes/categories.json",
  "- Curated collections index: https://toolchain.run/indexes/collections.json",
  "- Engineering problem playbooks index: https://toolchain.run/indexes/playbooks.json",
  "- Compatibility graph index: https://toolchain.run/indexes/relationships.json",
  "- Offline SQLite + FTS5 snapshot: https://toolchain.run/downloads/latest/catalog.sqlite",
  "- JSON Schema v2.0.0 base contract: https://toolchain.run/schemas/v2.0.0/resource.base.schema.json",
  "",
  "## Local & repository surfaces",
  "- Read-only MCP server (`apps/mcp-server` and `https://toolchain.run/api/mcp`): 8 tools (`list_taxonomy`, `search_resources`, `get_resource`, `compare_resources`, `get_compatibility`, `get_collection`, `prepare_project_blueprint`, `get_playbook`) + 5 URI templates (`toolchain://taxonomy`, `toolchain://resource/{id}`, `toolchain://resource/{id}/section/{section}`, `toolchain://collection/{slug}`, `toolchain://playbook/{slug}`).",
  "- Compiled local index: `generated/catalog.sqlite` (SQLite + FTS5 + redirects + collections + taxonomy + version snapshots + playbooks).",
  "- Human catalog index: `CATALOG.md` and `knowledge/resources/<category>/README.md`.",
  "",
  "## Engineering problem playbooks",
  ...playbooks.map(
    (pb) =>
      `- [${pb.title}](https://toolchain.run/playbooks#${pb.slug}) (\`${pb.slug}\`, ${pb.domain}): ${pb.summary}`,
  ),
  "",
  "## Curated collections",
  ...collections.map(
    (c) =>
      `- [${c.title}](https://toolchain.run/collections#${c.slug}) (\`${c.slug}\`, ${c.collection_type}): ${c.summary}`,
  ),
  "",
  "## Canonical resources",
  ...records.map(
    (r) =>
      `- [${r.name}](https://toolchain.run/resources/${encodeURIComponent(r.id)}) (\`${r.id}\`, ${r.kind}, ${r.primary_category}/${r.subcategory}, latest ${r.versions?.latest_stable ?? "unknown"}, ${r.license?.spdx ?? "unknown"}): ${r.summary}`,
  ),
  "",
];

fs.mkdirSync("site-data", { recursive: true });
fs.writeFileSync(OUT, lines.join("\n"));
process.stdout.write(
  `Wrote ${OUT} (${records.length} entries, ${collections.length} collections)\n`,
);
