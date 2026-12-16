import type { CollectionManifest, PlaybookRecord } from "@toolchain-run/catalog-schema";
import { describe, expect, it } from "vitest";
import {
  analyzeChangeImpact,
  detectStackConflicts,
  findDependencyPath,
  traverseCompatibilityGraph,
} from "./impact.js";
import { makeTestRecord } from "./make-test-record.js";

const records = [
  makeTestRecord({
    id: "tech:nextjs",
    name: "Next.js",
    subcategory: "fullstack-frameworks",
    license: { spdx: "MIT", status: "verified", evidence_ids: ["ev-001"] },
    relationships: [
      {
        target_id: "tech:drizzle-orm",
        relation: "works_with",
        source_version_range: ">=14",
        target_version_range: ">=0.30",
        status: "verified",
        evidence_ids: ["ev-001"],
      },
      {
        target_id: "tech:agpl-tool",
        relation: "works_with",
        status: "verified",
        evidence_ids: ["ev-001"],
      },
    ],
  }),
  makeTestRecord({
    id: "tech:drizzle-orm",
    name: "Drizzle ORM",
    subcategory: "orms-query-builders",
    license: { spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"] },
    relationships: [
      {
        target_id: "tech:postgresql",
        relation: "requires",
        source_version_range: ">=0.30",
        target_version_range: ">=13",
        status: "verified",
        evidence_ids: ["ev-001"],
      },
    ],
  }),
  makeTestRecord({
    id: "tech:prisma",
    name: "Prisma",
    subcategory: "orms-query-builders",
    license: { spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"] },
    relationships: [
      {
        target_id: "tech:legacy-driver",
        relation: "incompatible_with",
        conditions: "Removed in v7",
        status: "verified",
        evidence_ids: ["ev-001"],
      },
      {
        target_id: "tech:agpl-tool",
        relation: "incompatible_with",
        status: "verified",
        evidence_ids: ["ev-001"],
      },
    ],
  }),
  makeTestRecord({
    id: "tech:postgresql",
    name: "PostgreSQL",
    subcategory: "relational-databases",
    license: { spdx: "PostgreSQL", status: "verified", evidence_ids: ["ev-001"] },
  }),
  makeTestRecord({
    id: "tech:legacy-driver",
    name: "Legacy Driver",
    subcategory: "orms-query-builders",
    software_status: { state: "deprecated" },
  }),
  makeTestRecord({
    id: "tech:agpl-tool",
    name: "AGPL Tool",
    subcategory: "observability-telemetry",
    license: { spdx: "AGPL-3.0-only", status: "verified", evidence_ids: ["ev-001"] },
  }),
  makeTestRecord({
    id: "mcp:isolated",
    kind: "mcp_server",
    name: "Isolated MCP",
    subcategory: "mcp-servers",
  }),
];

const collections: CollectionManifest[] = [
  {
    schema_version: "1.0.0",
    slug: "ts-pg-stack",
    title: "TS + Postgres Stack",
    collection_type: "reference_stack",
    summary: "Sample stack",
    maintained_by: "test",
    last_reviewed_at: "2026-12-01",
    members: [
      { id: "tech:nextjs", role: "Web framework" },
      { id: "tech:drizzle-orm", role: "ORM" },
      { id: "tech:postgresql", role: "Database" },
    ],
  },
];

const playbooks: PlaybookRecord[] = [
  {
    schema_version: "1.0.0",
    slug: "pg-pooling",
    title: "Postgres Pooling",
    domain: "data-architecture",
    summary: "Pooling guide",
    symptoms: ["max_connections"],
    pitfalls: [{ title: "Direct pool", detail: "Exhausts slots" }],
    recommended_patterns: ["Use pooler"],
    related_resource_ids: ["tech:postgresql", "tech:drizzle-orm"],
    verification_checklist: ["Load test"],
    sources: [{ label: "Docs", url: "https://www.postgresql.org/docs/" }],
    last_reviewed_at: "2026-12-01",
    body: "",
    path: "knowledge/problems/pg-pooling.md",
  },
];

describe("graph traversal and path finding", () => {
  it("traverses outgoing, incoming, relation-filtered, and shortest/missing paths", () => {
    const outOnly = traverseCompatibilityGraph(records, "tech:nextjs", {
      maxDepth: 2,
      direction: "outgoing",
      relations: ["works_with", "requires"],
    });
    expect(outOnly.visited_ids).toContain("tech:drizzle-orm");
    expect(outOnly.visited_ids).toContain("tech:postgresql");

    const inOnly = traverseCompatibilityGraph(records, "tech:postgresql", {
      maxDepth: 1,
      direction: "incoming",
    });
    expect(inOnly.hops.every((h) => h.direction === "incoming")).toBe(true);

    expect(findDependencyPath(records, "tech:nextjs", "tech:nextjs")).toEqual([]);
    expect(findDependencyPath(records, "tech:nextjs", "mcp:isolated")).toBeNull();

    const path = findDependencyPath(records, "tech:nextjs", "tech:postgresql");
    expect(path).toHaveLength(2);
    expect(path?.[0]?.to_id).toBe("tech:drizzle-orm");
    expect(path?.[1]?.to_id).toBe("tech:postgresql");
  });
});

describe("detectStackConflicts", () => {
  it("flags incompatibilities, missing requires, deprecated tools, overlap, and copyleft", () => {
    const conflicts = detectStackConflicts(records, [
      "tech:drizzle-orm",
      "tech:prisma",
      "tech:legacy-driver",
      "tech:agpl-tool",
      "mcp:isolated",
    ]);
    const kinds = conflicts.map((c) => c.kind);
    expect(kinds).toContain("explicit_incompatibility");
    expect(kinds).toContain("missing_required_dependency");
    expect(kinds).toContain("deprecated_or_unavailable_resource");
    expect(kinds).toContain("duplicate_subcategory_capability");
    expect(kinds).toContain("copyleft_license_review");
  });

  it("flags ecosystem mismatches, edge/native runtime incompatibilities, and .toolchain.json policy violations", () => {
    const pool = [
      makeTestRecord({
        id: "tech:npm",
        name: "npm",
        target_ecosystems: ["javascript-typescript"],
        runtime_targets: ["node"],
      }),
      makeTestRecord({
        id: "tech:native-addon",
        name: "Native Addon",
        target_ecosystems: ["polyglot"],
        security: { requires_native_build: true },
      }),
      makeTestRecord({
        id: "tech:jira",
        name: "Jira",
        target_ecosystems: ["polyglot"],
      }),
    ];
    const conflicts = detectStackConflicts(
      pool,
      ["tech:npm", "tech:native-addon", "tech:jira"],
      undefined,
      {
        ecosystem: "rust",
        runtimeTarget: "cloudflare-workers",
        policy: {
          decisions: [{ layer: "tracking", chosen_id: "tech:linear", rejected_ids: ["tech:jira"] }],
        },
      },
    );
    const kinds = conflicts.map((c) => c.kind);
    expect(kinds).toContain("ecosystem_mismatch");
    expect(kinds).toContain("runtime_target_incompatibility");
    expect(kinds).toContain("policy_violation");
  });
});

describe("analyzeChangeImpact", () => {
  it("handles missing resources and classifies impact across all change event kinds", () => {
    const missing = analyzeChangeImpact(records, collections, playbooks, [], {
      resource_id: "tech:unknown",
      event_kind: "deprecation",
      summary: "Missing",
    });
    expect(missing.source_resource_found).toBe(false);

    const secReport = analyzeChangeImpact(
      records,
      collections,
      playbooks,
      [{ id: "c1", resource_id: "tech:postgresql", project: "billing-api" }],
      {
        resource_id: "tech:postgresql",
        event_kind: "security_advisory",
        advisory_id: "CVE-2026-DEMO-0001",
        summary: "Simulated security advisory on PostgreSQL",
      },
    );
    expect(secReport.source_resource_found).toBe(true);
    expect(secReport.affected_resources.map((r) => r.id)).toContain("tech:drizzle-orm");
    expect(secReport.affected_collections.map((c) => c.slug)).toEqual(["ts-pg-stack"]);
    expect(secReport.affected_playbooks.map((p) => p.slug)).toEqual(["pg-pooling"]);
    expect(secReport.affected_choices).toHaveLength(1);

    const upgrade = analyzeChangeImpact(records, collections, playbooks, [], {
      resource_id: "tech:drizzle-orm",
      event_kind: "version_upgrade",
      from_version: "0.30",
      to_version: "1.0",
      summary: "Major upgrade",
    });
    expect(upgrade.affected_resources.some((r) => r.invalidation_risk === "high")).toBe(true);
    expect(upgrade.affected_resources.some((r) => r.invalidation_risk === "medium")).toBe(true);

    const mcpPerm = analyzeChangeImpact(records, collections, playbooks, [], {
      resource_id: "tech:nextjs",
      event_kind: "mcp_permission_change",
      summary: "Expanded write permission",
    });
    expect(mcpPerm.affected_resources.every((r) => r.invalidation_risk === "high")).toBe(true);

    const owner = analyzeChangeImpact(records, collections, playbooks, [], {
      resource_id: "tech:nextjs",
      event_kind: "ownership_change",
      summary: "Transfer",
    });
    expect(owner.affected_resources.some((r) => r.invalidation_risk === "medium")).toBe(true);
    expect(owner.affected_resources.some((r) => r.invalidation_risk === "low")).toBe(true);
  });
});
