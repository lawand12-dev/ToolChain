import type { CollectionManifest, PlaybookRecord } from "@toolchain/catalog-schema";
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
  it("traverses multi-hop compatibility edges and finds shortest dependency path", () => {
    const graph = traverseCompatibilityGraph(records, "tech:nextjs", { maxDepth: 2 });
    expect(graph.visited_ids).toContain("tech:drizzle-orm");
    expect(graph.visited_ids).toContain("tech:postgresql");

    const path = findDependencyPath(records, "tech:nextjs", "tech:postgresql");
    expect(path).toHaveLength(2);
    expect(path?.[0]?.to_id).toBe("tech:drizzle-orm");
    expect(path?.[1]?.to_id).toBe("tech:postgresql");
  });
});

describe("detectStackConflicts", () => {
  it("flags explicit incompatibilities, missing requires, deprecated tools, and overlap", () => {
    const conflicts = detectStackConflicts(records, [
      "tech:drizzle-orm",
      "tech:prisma",
      "tech:legacy-driver",
    ]);
    const kinds = conflicts.map((c) => c.kind);
    expect(kinds).toContain("explicit_incompatibility");
    expect(kinds).toContain("missing_required_dependency");
    expect(kinds).toContain("deprecated_or_unavailable_resource");
    expect(kinds).toContain("duplicate_subcategory_capability");
  });
});

describe("analyzeChangeImpact", () => {
  it("identifies affected resources, collections, playbooks, and saved choices", () => {
    const report = analyzeChangeImpact(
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

    expect(report.source_resource_found).toBe(true);
    expect(report.affected_resources.map((r) => r.id)).toContain("tech:drizzle-orm");
    expect(report.affected_collections.map((c) => c.slug)).toEqual(["ts-pg-stack"]);
    expect(report.affected_playbooks.map((p) => p.slug)).toEqual(["pg-pooling"]);
    expect(report.affected_choices).toHaveLength(1);
    expect(report.recommended_actions.length).toBeGreaterThanOrEqual(4);
  });
});
