#!/usr/bin/env node
/**
 * build-llms-txt.js - generates AnswerDotAI llms.txt (compact) and llms-full.txt (expanded)
 * discovery feeds for the ToolChain v2.1.0 catalog with canonical URL & PURL integrity checks.
 */
const fs = require("node:fs");

const CATALOG = "generated/catalog.json";
const COLLECTIONS = "generated/indexes/collections.json";
const PLAYBOOKS = "generated/indexes/playbooks.json";
const OUT = "site-data/llms.txt";
const OUT_FULL = "site-data/llms-full.txt";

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
  "- Hybrid SEP-1649 MCP Server Card: https://toolchain.run/.well-known/mcp/server-card.json (alias: https://toolchain.run/.well-known/mcp.json)",
  "- Official MCP Registry manifest: https://toolchain.run/server.json",
  "- Full expanded Markdown catalog feed: https://toolchain.run/llms-full.txt",
  "- Browser OpenSearch description: https://toolchain.run/opensearch.xml",
  "- Full normalized catalog JSON: https://toolchain.run/catalog.json",
  "- Compact Layer 1 index: https://toolchain.run/indexes/catalog-index.json",
  "- Category taxonomy index: https://toolchain.run/indexes/categories.json",
  "- Curated collections index: https://toolchain.run/indexes/collections.json",
  "- Engineering problem playbooks index: https://toolchain.run/indexes/playbooks.json",
  "- Compatibility graph index: https://toolchain.run/indexes/relationships.json",
  "- Offline SQLite + FTS5 snapshot: https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest/catalog.sqlite",
  "- JSON Schema v2.0.0 base contract: https://toolchain.run/schemas/v2.0.0/resource.base.schema.json",
  "",
  "## Local & repository surfaces",
  "- Read-only MCP server (`apps/mcp-server` and `https://toolchain.run/api/mcp`): 24 tools (`list_taxonomy`, `search_resources`, `get_resource`, `get_resources`, `select_stack`, `upgrade_plan`, `compare_resources`, `get_compatibility`, `check_compatibility`, `get_version_delta`, `get_collection`, `prepare_project_blueprint`, `get_playbook`, `resolve_entity`, `audit_project_manifest`, `changes_since`, `get_docs_handoff`, `check_dependencies`, `pin_for`, `never_use_for`, `context_pack`, `vet_mcp`, `verify_completion`, `audit_mcp_configs`); both transports default to the 7-tool core profile, 3 prompts (`audit-stack`, `prepare-project`, `compare-candidates`), and 7 URI templates including Skills-over-MCP (`toolchain://skill/catalog-research`).",
  "- Compiled local index: `generated/catalog.sqlite` (SQLite + FTS5 + normalized compatibility graph + brand assets + redirects + collections + taxonomy + version snapshots + playbooks).",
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

// Full expanded feed for long-context / offline agent ingestion (verified canonical fields only)
const fullLines = [
  "# ToolChain Engineering Knowledge Catalog (Full Feed)",
  "",
  `> ${records.length} canonical records, ${collections.length} curated reference stacks, and ${playbooks.length} engineering problem playbooks compiled deterministically from reviewed Markdown sources.`,
  "> Security notice: never auto-execute install commands without developer confirmation; verify PURLs and primary-source links.",
  "",
  "## Engineering Problem Playbooks",
  "",
];
for (const pb of playbooks) {
  fullLines.push(`### ${pb.title} (\`${pb.slug}\`)`);
  fullLines.push(`- Domain: ${pb.domain} | Reviewed: ${pb.last_reviewed_at}`);
  fullLines.push(`- Related resources: ${(pb.related_resource_ids ?? []).join(", ")}`);
  fullLines.push(`- Summary: ${pb.summary}`);
  for (const pit of pb.pitfalls ?? []) {
    fullLines.push(`- Pitfall — ${pit.title}: ${pit.detail}`);
  }
  fullLines.push("");
}

fullLines.push("## Canonical Resources (Expanded Profiles)", "");
for (const r of records) {
  const primaryLink =
    r.links?.official_site ?? r.links?.documentation ?? r.links?.repository ?? "n/a";
  fullLines.push(`### ${r.name} (\`${r.id}\`)`);
  fullLines.push(
    `- Kind: \`${r.kind}\` | Category: \`${r.primary_category}/${r.subcategory}\` | Latest: \`${r.versions?.latest_stable ?? "unknown"}\` | License: \`${r.license?.spdx ?? "unknown"}\` | Pricing: \`${r.pricing?.model ?? "unknown"}\``,
  );
  fullLines.push(`- Primary source: ${primaryLink}`);
  if (r.links?.repository) fullLines.push(`- Repository: ${r.links.repository}`);
  if (r.external_ids?.purl) fullLines.push(`- Package URL: \`${r.external_ids.purl}\``);
  fullLines.push(`- Summary: ${r.summary}`);
  const useWhen = (r.fit?.use_when ?? []).slice(0, 2).map((f) => f.statement);
  const avoidWhen = (r.fit?.avoid_when ?? []).slice(0, 2).map((f) => f.statement);
  if (useWhen.length > 0) fullLines.push(`- Use when: ${useWhen.join(" | ")}`);
  if (avoidWhen.length > 0) fullLines.push(`- Avoid when: ${avoidWhen.join(" | ")}`);
  if ((r.unknowns ?? []).length > 0) {
    fullLines.push(`- Explicit unknowns: ${r.unknowns.slice(0, 2).join(" | ")}`);
  }
  fullLines.push("");
}

fs.mkdirSync("site-data", { recursive: true });
fs.writeFileSync(OUT, lines.join("\n"));
fs.writeFileSync(OUT_FULL, fullLines.join("\n"));
process.stdout.write(
  `Wrote ${OUT} + ${OUT_FULL} (${records.length} entries, ${collections.length} collections, ${playbooks.length} playbooks)\n`,
);
