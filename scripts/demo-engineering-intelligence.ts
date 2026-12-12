#!/usr/bin/env node
/**
 * Runs all 8 Engineering Intelligence technical demonstrations (A through H)
 * live against generated/catalog.sqlite and knowledge/brand-icons.json.
 * Outputs verifiable, reproducible JSON evidence (no fabricated results).
 */
import { readFileSync } from "node:fs";
import {
  analyzeChangeImpact,
  checkVersionStatus,
  compareResources,
  detectIdentityCollisions,
  detectStackConflicts,
  findDependencyPath,
  prepareProjectBlueprint,
  resolveEntity,
  traverseCompatibilityGraph,
} from "@toolchain-run/catalog-core";
import type { BrandAssetsRegistry, RedirectsRegistry } from "@toolchain-run/catalog-schema";
import { auditResourceLinks } from "@toolchain-run/catalog-schema";
import {
  allRecords,
  closeCatalog,
  getResource,
  listCollections,
  listPlaybooks,
  listTaxonomy,
  openCatalog,
  searchCatalogWithMeta,
} from "@toolchain-run/catalog-store-sqlite";

const DB_PATH = process.argv[2] ?? "generated/catalog.sqlite";
const catalog = openCatalog(DB_PATH);
const records = allRecords(catalog);
const collections = listCollections(catalog);
const playbooks = listPlaybooks(catalog);
const taxonomy = listTaxonomy(catalog);
const redirects = JSON.parse(readFileSync("knowledge/redirects.json", "utf8")) as RedirectsRegistry;
const brandAssets = JSON.parse(
  readFileSync("knowledge/brand-icons.json", "utf8"),
) as BrandAssetsRegistry;

const approxTokens = (s: string) => Math.ceil(Buffer.byteLength(s, "utf8") / 4);

// Demo A: Resource Identity, Disambiguation, Brand Provenance & Collisions
const demoA = {
  resolved_by_alias: (() => {
    const r = resolveEntity(records, redirects, "Postgres");
    return r.status === "resolved"
      ? {
          canonical_id: r.canonical_id,
          match_kind: r.match_kind,
          official_site: r.record.links.official_site,
          repository: r.record.links.repository,
          documentation: r.record.links.documentation,
          maintainer: r.record.maintainer,
          brand_asset: brandAssets.icons[r.canonical_id] ?? null,
        }
      : r;
  })(),
  resolved_by_legacy_redirect: (() => {
    const r = resolveEntity(records, redirects, "lib-postgresql");
    return r.status === "resolved"
      ? {
          canonical_id: r.canonical_id,
          redirected_from: r.redirected_from,
          match_kind: r.match_kind,
        }
      : r;
  })(),
  resolved_by_purl: (() => {
    const r = resolveEntity(records, redirects, "pkg:npm/next");
    return r.status === "resolved"
      ? {
          canonical_id: r.canonical_id,
          match_kind: r.match_kind,
          brand_asset: brandAssets.icons[r.canonical_id] ?? null,
        }
      : r;
  })(),
  ambiguous_shared_org_domain: resolveEntity(records, redirects, "tanstack.com"),
  ambiguous_partial_name: resolveEntity(records, redirects, "react"),
  catalog_identity_collisions: detectIdentityCollisions(records),
  brand_asset_coverage: {
    total_resources: records.length,
    with_verified_icon: Object.keys(brandAssets.icons).length,
    with_full_context_dev_provenance: Object.values(brandAssets.icons).filter((i) =>
      Boolean(i.context_dev_request_id),
    ).length,
    flagged_upstream_anomalies: Object.entries(brandAssets.icons)
      .filter(([, v]) => (v.anomalies?.length ?? 0) > 0)
      .map(([id, v]) => ({ id, anomalies: v.anomalies })),
  },
  link_audit_warnings_count: records.flatMap((r) => auditResourceLinks(r)).length,
};

// Demo B: Deep Resource Profiles (Language, Framework, Library, Database)
const profileIds = ["tech:typescript", "tech:nextjs", "tech:drizzle-orm", "tech:postgresql"];
const demoB = profileIds.map((id) => {
  const r = getResource(catalog, id);
  return r
    ? {
        id: r.id,
        kind: r.kind,
        name: r.name,
        category: `${r.primary_category}/${r.subcategory}`,
        maintainer: r.maintainer ?? null,
        latest_stable: r.versions?.latest_stable ?? null,
        license: r.license?.spdx ?? null,
        evidence_count: r.evidence.length,
        unknowns: r.unknowns ?? [],
        spec_keys: Object.keys(r.spec ?? {}),
        spec: r.spec ?? {},
      }
    : { id, missing: true };
});

// Demo C: Version-Aware Compatibility Graph
const nextjs = getResource(catalog, "tech:nextjs");
const demoC = {
  framework_version_audit: nextjs ? checkVersionStatus(nextjs, "15.1.0") : null,
  two_hop_graph: traverseCompatibilityGraph(records, "tech:nextjs", { maxDepth: 2 }),
  path_nextjs_to_supabase: findDependencyPath(records, "tech:nextjs", "tech:supabase"),
};

// Demo D: Engineering Decision & Stack Conflict Detection
const blueprint = prepareProjectBlueprint(records, collections, {
  description:
    "Multi-tenant B2B SaaS application with strict ACID relational data, authentication, Stripe subscriptions, and TypeScript end-to-end.",
  languages: ["TypeScript"],
  constraints: ["open-source-only"],
  include_mcp: true,
  include_skills: true,
});
const demoD = {
  database_comparison: {
    ids: ["tech:postgresql", "tech:sqlite", "tech:clickhouse"],
    summary: compareResources(records, [
      "tech:postgresql",
      "tech:sqlite",
      "tech:clickhouse",
    ]).records.map((r) => ({
      id: r.id,
      name: r.name,
      license: r.license?.spdx,
      latest_stable: r.versions?.latest_stable,
      data_model: r.spec?.["data_model"],
      acid_support: r.spec?.["acid_support"],
      use_when: (r.fit?.use_when ?? []).map((x) => x.statement),
      avoid_when: (r.fit?.avoid_when ?? []).map((x) => x.statement),
    })),
  },
  blueprint_layers: blueprint.layers.map((l) => ({
    layer: l.layer,
    candidates: l.candidates.map((c) => ({
      id: c.id,
      latest_stable: c.latest_stable,
      why_matched: c.why_matched,
      tradeoffs: c.tradeoffs,
    })),
    unresolved_decision: l.unresolved_decision,
  })),
  conflict_audit_example: detectStackConflicts(records, [
    "tech:nextjs",
    "tech:drizzle-orm",
    "tech:prisma",
    "tech:postgresql",
  ]),
};

// Demo E: MCP Server and Agent Skill Matching
const demoE = {
  matched_mcp_servers: blueprint.mcp_servers.map((m) => {
    const rec = getResource(catalog, m.id);
    return {
      id: m.id,
      name: m.name,
      why_matched: m.why_matched,
      read_only: rec?.spec?.["read_only"] ?? null,
      transports: rec?.spec?.["transports"] ?? [],
      blast_radius: rec?.spec?.["blast_radius"] ?? null,
      permissions_required: m.permissions_required,
      security_notes: m.security_notes,
    };
  }),
  matched_agent_skills: blueprint.agent_skills.map((s) => {
    const rec = getResource(catalog, s.id);
    return {
      id: s.id,
      name: s.name,
      why_matched: s.why_matched,
      spec_standard: rec?.spec?.["spec_standard"] ?? null,
      compatible_agents: rec?.spec?.["compatible_agents"] ?? [],
      has_executable_scripts: rec?.spec?.["has_executable_scripts"] ?? null,
    };
  }),
};

// Demo F: Simulated Change Impact Analysis
const simulatedChoices = [
  { id: "billing-api-tech:postgresql", resource_id: "tech:postgresql", project: "billing-api" },
  { id: "web-app-tech:nextjs", resource_id: "tech:nextjs", project: "customer-portal" },
];
const demoF = {
  simulated_nextjs_major_upgrade: analyzeChangeImpact(
    records,
    collections,
    playbooks,
    simulatedChoices,
    {
      resource_id: "tech:nextjs",
      event_kind: "version_upgrade",
      from_version: "15.5.0",
      to_version: "16.4.6",
      summary:
        "Simulated major upgrade from Next.js 15 to 16 removing synchronous request fallbacks.",
    },
  ),
  simulated_postgres_advisory: analyzeChangeImpact(
    records,
    collections,
    playbooks,
    simulatedChoices,
    {
      resource_id: "tech:postgresql",
      event_kind: "security_advisory",
      advisory_id: "SIMULATED-ADVISORY-2026-0001",
      summary:
        "Simulated critical advisory on PostgreSQL 17.x for impact-propagation verification.",
    },
  ),
};

// Demo G: Token-Efficient Progressive Agent Retrieval
const fullCatalogJson = readFileSync("generated/catalog.json", "utf8");
const l0Taxonomy = JSON.stringify({
  total_resources: records.length,
  categories: taxonomy.map((c) => ({ slug: c.slug, subcategories: c.subcategories.length })),
});
const l1Search = JSON.stringify(
  searchCatalogWithMeta(catalog, {
    query: "relational ACID postgres",
    kind: ["database_engine"],
    limit: 3,
  }).items.map((x) => ({
    id: x.record.id,
    name: x.record.name,
    latest_stable: x.record.versions?.latest_stable,
    license: x.record.license?.spdx,
    summary: x.record.summary,
  })),
);
const pg = getResource(catalog, "tech:postgresql");
const l2Summary = JSON.stringify(
  pg
    ? {
        id: pg.id,
        name: pg.name,
        latest_stable: pg.versions?.latest_stable,
        license: pg.license,
        fit: pg.fit,
        security: pg.security,
        unknowns: pg.unknowns,
      }
    : {},
);
const l3Section = JSON.stringify(
  (pg?._sections ?? []).find((s) => s.name === "security-and-trust") ?? null,
);
const progressiveBytes =
  Buffer.byteLength(l0Taxonomy) +
  Buffer.byteLength(l1Search) +
  Buffer.byteLength(l2Summary) +
  Buffer.byteLength(l3Section);
const fullBytes = Buffer.byteLength(fullCatalogJson);
const demoG = {
  full_catalog_bytes: fullBytes,
  full_catalog_approx_tokens: approxTokens(fullCatalogJson),
  l0_taxonomy_bytes: Buffer.byteLength(l0Taxonomy),
  l1_search_bytes: Buffer.byteLength(l1Search),
  l2_summary_bytes: Buffer.byteLength(l2Summary),
  l3_section_bytes: Buffer.byteLength(l3Section),
  progressive_total_bytes: progressiveBytes,
  progressive_approx_tokens: approxTokens(l0Taxonomy + l1Search + l2Summary + l3Section),
  reduction_percent: Number((((fullBytes - progressiveBytes) / fullBytes) * 100).toFixed(2)),
};

// Demo H: Human Exploration Graph from PostgreSQL
const demoH = {
  start_route: "/resources/tech%3Apostgresql",
  outgoing_and_incoming_edges: traverseCompatibilityGraph(records, "tech:postgresql", {
    maxDepth: 1,
  }).hops.map((h) => ({
    direction: h.direction,
    from: h.from_id,
    relation: h.relation,
    to: h.to_id,
    version_range: h.source_version_range ?? h.target_version_range,
    evidence_ids: h.evidence_ids,
  })),
  related_collections: collections
    .filter((c) => c.members.some((m) => m.id === "tech:postgresql"))
    .map((c) => ({ slug: c.slug, title: c.title })),
  related_playbooks: playbooks
    .filter((p) => p.related_resource_ids.includes("tech:postgresql"))
    .map((p) => ({ slug: p.slug, title: p.title })),
  official_links: pg?.links ?? {},
  evidence_count: pg?.evidence.length ?? 0,
  brand_asset: brandAssets.icons["tech:postgresql"] ?? null,
};

closeCatalog(catalog);

process.stdout.write(
  `${JSON.stringify({ demoA, demoB, demoC, demoD, demoE, demoF, demoG, demoH }, null, 2)}\n`,
);
