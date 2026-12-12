#!/usr/bin/env node
/**
 * 7-scenario end-to-end verification & token-efficiency benchmark against generated/catalog.sqlite.
 * Reports actual measured outcomes, byte sizes, and estimated token counts (~4 chars/token).
 */
import { readFileSync } from "node:fs";
import {
  auditProjectManifests,
  buildOnboardingStarterKit,
  checkVersionStatus,
  compareResources,
  formatBlueprintMarkdown,
  prepareProjectBlueprint,
  resolveEntity,
} from "@toolchain-run/catalog-core";
import {
  allRecords,
  getResource,
  listCollections,
  listPlaybooks,
  openCatalog,
  searchCatalog,
} from "@toolchain-run/catalog-store-sqlite";

const DB = process.argv[2] ?? "generated/catalog.sqlite";
const catalog = openCatalog(DB);
const records = allRecords(catalog);
const collections = listCollections(catalog);
const playbooks = listPlaybooks(catalog);

const approxTokens = (text: string) => Math.ceil(Buffer.byteLength(text, "utf8") / 4);

// Scenario 1: Stack selection (multi-tenant SaaS under constraints)
const s1 = prepareProjectBlueprint(records, collections, {
  description:
    "Build a multi-tenant SaaS application with authentication, subscriptions, analytics, and an admin dashboard.",
  languages: ["TypeScript"],
  constraints: ["open-source-only"],
});
const s1Pass =
  s1.layers.some((l) => l.layer === "frontend_fullstack" && l.candidates.length > 0) &&
  s1.layers.some(
    (l) => l.layer === "database_storage" && l.candidates.some((c) => c.id === "tech:postgresql"),
  ) &&
  s1.layers.some(
    (l) => l.layer === "auth_identity" && l.candidates.some((c) => c.id === "tech:better-auth"),
  ) &&
  s1.layers.some(
    (l) => l.layer === "payments_billing" && l.candidates.some((c) => c.id === "tech:stripe-node"),
  ) &&
  s1.unresolved_decisions.length > 0;

// Scenario 2: Database selection (ACID relational + multi-tenant + comparison)
const s2Hits = searchCatalog(catalog, {
  query: "ACID relational SQL",
  kind: ["database_engine"],
  limit: 5,
});
const s2Compare = compareResources(records, ["tech:postgresql", "tech:sqlite"]);
const s2Pass =
  s2Hits.some((h) => h.record.id === "tech:postgresql") &&
  s2Compare.records.length === 2 &&
  s2Compare.records.every((r) => (r.evidence?.length ?? 0) > 0);

// Scenario 3: Version accuracy (React Router v6 EOL vs v8.5.3 + Next.js 15 vs 16.4.6)
const rr = getResource(catalog, "tech:react-router");
const next = getResource(catalog, "tech:nextjs");
const s3Rr = rr ? checkVersionStatus(rr, "6.28.0") : null;
const s3Next = next ? checkVersionStatus(next, "15.1.0") : null;
const s3Pass = Boolean(
  s3Rr &&
    s3Rr.latest_stable === "8.5.3" &&
    s3Rr.installed_status === "eol" &&
    s3Rr.upgrade_recommended &&
    s3Rr.version_snapshot?.applies_to_major === "6" &&
    s3Next &&
    s3Next.latest_stable === "16.4.6" &&
    s3Next.installed_status === "maintenance",
);

// Scenario 4: Skill discovery
const s4Hits = searchCatalog(catalog, { kind: ["agent_skill"], limit: 5 });
const s4Pass =
  s4Hits.length >= 3 &&
  s4Hits.every((h) => (h.record.unknowns?.length ?? 0) >= 0 && h.record.evidence.length > 0);

// Scenario 5: MCP discovery (browser automation & GitHub)
// With 10 MCP servers cataloged, a bare kind listing is alphabetical;
// discovery means intent queries surface the right server.
const s5BrowserHits = searchCatalog(catalog, {
  query: "browser automation",
  kind: ["mcp_server"],
  limit: 5,
});
const s5GithubHits = searchCatalog(catalog, {
  query: "github repositories issues pull requests",
  kind: ["mcp_server"],
  limit: 5,
});
const s5Hits = [...s5BrowserHits, ...s5GithubHits];
const s5Pass =
  s5BrowserHits.some((h) => h.record.id === "mcp:microsoft-playwright") &&
  s5GithubHits.some((h) => h.record.id === "mcp:github-mcp-server") &&
  s5Hits.every((h) => Boolean(h.record.security?.trust_notes));

// Scenario 6: Project preparation Markdown blueprint export
const s6Md = formatBlueprintMarkdown(s1);
const s6Pass =
  s6Md.includes("# Engineering Preparation Blueprint") &&
  s6Md.includes("review before executing") &&
  s6Md.includes("## Primary-source evidence references");

// Scenario 7: Token efficiency (measured progressive retrieval vs full catalog JSON dump)
const fullCatalogRaw = readFileSync("generated/catalog.json", "utf8");
const layer1Cards = JSON.stringify(
  searchCatalog(catalog, { query: "router", limit: 5 }).map((s) => ({
    id: s.record.id,
    name: s.record.name,
    kind: s.record.kind,
    latest_stable: s.record.versions?.latest_stable ?? null,
    license_spdx: s.record.license?.spdx ?? null,
    summary: s.record.summary,
    match_reasons: s.fit.matched,
  })),
);
const layer2Summary = JSON.stringify(
  rr
    ? {
        id: rr.id,
        name: rr.name,
        latest_stable: rr.versions?.latest_stable,
        recommended_version: rr.versions?.recommended_version,
        license: rr.license,
        fit: rr.fit,
        links: rr.links,
        unknowns: rr.unknowns,
      }
    : {},
);
const layer3Section = JSON.stringify(
  (rr?._sections ?? []).find((s) => s.name === "installation-and-setup") ?? {},
);

const progressiveBytes =
  Buffer.byteLength(layer1Cards, "utf8") +
  Buffer.byteLength(layer2Summary, "utf8") +
  Buffer.byteLength(layer3Section, "utf8");
const fullCatalogBytes = Buffer.byteLength(fullCatalogRaw, "utf8");
const reductionPct = Number(
  (((fullCatalogBytes - progressiveBytes) / fullCatalogBytes) * 100).toFixed(2),
);
const s7Pass = progressiveBytes < fullCatalogBytes && reductionPct > 95;

// Scenario 8: Manifest-based repository auditing (EOL + copyleft + playbook + CycloneDX)
const s8Audit = auditProjectManifests(records, playbooks, [
  {
    filename: "package.json",
    content: JSON.stringify({
      dependencies: {
        "react-router": "^6.28.0",
        "drizzle-orm": "^0.45.0",
        pg: "^8.13.0",
        "@mendable/firecrawl-js": "^1.0.0",
      },
    }),
  },
]);
const s8Pass =
  s8Audit.summary.resolved_count === 4 &&
  s8Audit.summary.eol_count >= 1 &&
  s8Audit.summary.license_alert_count >= 1 &&
  s8Audit.cyclonedx_bom.components.length === 4;

// Scenario 9: Deterministic Onboarding Starter Kit (AGENTS.md + .mcp.json + ADR)
const s9Kit = buildOnboardingStarterKit(s1);
let s9McpUrlOk = false;
try {
  const parsed = JSON.parse(s9Kit.mcp_json) as {
    mcpServers?: { toolchain?: { url?: unknown } };
  };
  s9McpUrlOk = parsed?.mcpServers?.toolchain?.url === "https://toolchain.run/api/mcp";
} catch {
  s9McpUrlOk = false;
}
const s9Pass =
  s9Kit.agents_md.includes("# AGENTS.md") && s9McpUrlOk && s9Kit.adr_md.includes("# ADR-001:");

// Scenario 10: Ambiguity-safe entity resolution
const s10Ambig = resolveEntity(records, { schema_version: "1.0.0", redirects: [] }, "tanstack.com");
const s10Exact = resolveEntity(
  records,
  { schema_version: "1.0.0", redirects: [] },
  "postgresql.org",
);
const s10Pass =
  s10Ambig.status === "ambiguous" &&
  s10Exact.status === "resolved" &&
  s10Exact.canonical_id === "tech:postgresql";

const report = {
  catalog_records: records.length,
  collections: collections.length,
  playbooks: playbooks.length,
  scenarios: {
    "1_stack_selection": {
      pass: s1Pass,
      layers_returned: s1.layers.length,
      open_decisions: s1.unresolved_decisions.length,
    },
    "2_database_selection": { pass: s2Pass, matched_ids: s2Hits.map((h) => h.record.id) },
    "3_version_accuracy": {
      pass: s3Pass,
      react_router_v6_status: s3Rr?.installed_status ?? null,
      react_router_latest: s3Rr?.latest_stable ?? null,
      nextjs_v15_status: s3Next?.installed_status ?? null,
      nextjs_latest: s3Next?.latest_stable ?? null,
    },
    "4_skill_discovery": { pass: s4Pass, skills_found: s4Hits.map((h) => h.record.id) },
    "5_mcp_discovery": { pass: s5Pass, mcp_servers_found: s5Hits.map((h) => h.record.id) },
    "6_project_preparation": {
      pass: s6Pass,
      markdown_bytes: Buffer.byteLength(s6Md, "utf8"),
      approx_tokens: approxTokens(s6Md),
    },
    "7_token_efficiency": {
      pass: s7Pass,
      full_catalog_json_bytes: fullCatalogBytes,
      full_catalog_approx_tokens: approxTokens(fullCatalogRaw),
      progressive_l1_l2_l3_bytes: progressiveBytes,
      progressive_l1_l2_l3_approx_tokens: approxTokens(layer1Cards + layer2Summary + layer3Section),
      payload_reduction_percent: reductionPct,
    },
    "8_manifest_audit": {
      pass: s8Pass,
      resolved: s8Audit.summary.resolved_count,
      eol_detected: s8Audit.summary.eol_count,
      license_alerts: s8Audit.summary.license_alert_count,
      sbom_components: s8Audit.cyclonedx_bom.components.length,
    },
    "9_onboarding_starter_kit": {
      pass: s9Pass,
      agents_md_bytes: Buffer.byteLength(s9Kit.agents_md, "utf8"),
      adr_md_bytes: Buffer.byteLength(s9Kit.adr_md, "utf8"),
    },
    "10_entity_resolution": {
      pass: s10Pass,
      tanstack_status: s10Ambig.status,
      postgresql_id: s10Exact.status === "resolved" ? s10Exact.canonical_id : null,
    },
  },
  all_passed:
    s1Pass &&
    s2Pass &&
    s3Pass &&
    s4Pass &&
    s5Pass &&
    s6Pass &&
    s7Pass &&
    s8Pass &&
    s9Pass &&
    s10Pass,
};

catalog.db.close();
process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
if (!report.all_passed) process.exit(1);
