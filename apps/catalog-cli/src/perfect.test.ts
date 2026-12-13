import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { makeTestRecord } from "@toolchain-run/catalog-core";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  buildPerfectPayload,
  formatPerfectHuman,
  loadEvalEntries,
  parsePerfectLimit,
} from "./perfect";

const fitStatement = { statement: "Use it.", evidence_ids: [] as string[] };

function eliteRecord(id: string): CatalogRecord {
  return makeTestRecord({
    id,
    spec: { purpose: "testing" },
    maintainer: { name: "Example Org", type: "company" },
    license: { spdx: "MIT", status: "verified", evidence_ids: [] },
    versions: {
      scheme: "semver",
      latest_stable: "1.2.3",
      tracked_majors: [{ major: "1", status: "current" }],
    },
    pricing: { model: "free", summary: "Free.", status: "verified" },
    links: {
      documentation: "https://example.com/docs",
      repository: "https://github.com/example/tool",
    },
    fit: {
      use_when: [fitStatement],
      avoid_when: [fitStatement],
      tradeoffs: [fitStatement],
    },
    relationships: [
      { target_id: "lib:a", relation: "works_with", status: "verified", evidence_ids: [] },
      { target_id: "lib:b", relation: "works_with", status: "verified", evidence_ids: [] },
      { target_id: "lib:c", relation: "works_with", status: "verified", evidence_ids: [] },
    ],
    evidence: [1, 2, 3].map((n) => ({
      id: `ev-${n}`,
      claim: `Claim ${n}.`,
      source_url: "https://example.com/docs",
      source_type: "official_documentation" as const,
      scope: {},
      observed_at: "2026-12-01",
      verification: "verified_from_official_source" as const,
      confidence: "high" as const,
      source_tier: "tier1_official_primary" as const,
    })),
  });
}

describe("buildPerfectPayload", () => {
  const records = [eliteRecord("lib:elite"), makeTestRecord({ id: "lib:thin" })];
  const collections = [{ members: [{ id: "lib:thin" }] }];
  const playbooks = [{ related_resource_ids: ["lib:elite"] }];
  const evalEntries = [{ expected_ids: ["lib:thin"] }];

  it("returns tier counts over all records plus ranked top targets", () => {
    const payload = buildPerfectPayload({ records, collections, playbooks, evalEntries });
    expect(payload.records).toBe(2);
    expect(payload.tier_counts).toEqual({ thin: 1, core: 0, strict: 0, elite: 1 });
    expect(payload.top_targets.map((t) => t.id)).toEqual(["lib:thin", "lib:elite"]);
    // M10: rank is primary by priority_score desc (thin 4 > elite 2).
    expect(payload.top_targets.map((t) => t.priority_score)).toEqual([4, 2]);
    expect(payload.top_targets[0]).toMatchObject({
      rank: 1,
      tier: "thin",
      priority_score: 4,
      popularity: { collections: 1, playbooks: 0, evals: 1 },
    });
  });

  it("filters targets by tier while keeping overall tier counts", () => {
    const payload = buildPerfectPayload({
      records,
      collections,
      playbooks,
      evalEntries,
      tier: "elite",
    });
    expect(payload.tier_counts).toEqual({ thin: 1, core: 0, strict: 0, elite: 1 });
    expect(payload.top_targets.map((t) => t.tier)).toEqual(["elite"]);
  });

  it("respects the limit", () => {
    const payload = buildPerfectPayload({ records, collections, playbooks, evalEntries, limit: 1 });
    expect(payload.top_targets).toHaveLength(1);
  });

  it("handles empty inputs", () => {
    const payload = buildPerfectPayload({
      records: [],
      collections: [],
      playbooks: [],
      evalEntries: [],
    });
    expect(payload).toEqual({
      records: 0,
      tier_counts: { thin: 0, core: 0, strict: 0, elite: 0 },
      top_targets: [],
    });
  });
});

describe("formatPerfectHuman", () => {
  it("prints tier counts and a target line per entry like the report", () => {
    const payload = buildPerfectPayload({
      records: [makeTestRecord({ id: "lib:thin" })],
      collections: [{ members: [{ id: "lib:thin" }] }],
      playbooks: [],
      evalEntries: [],
    });
    const text = formatPerfectHuman(payload);
    expect(text).toContain("records 1");
    expect(text).toContain("tiers thin 1 core 0 strict 0 elite 0");
    expect(text).toContain("top targets 1");
    expect(text).toContain("#1 lib:thin tier=thin score=3 gaps=");
  });
});

describe("parsePerfectLimit", () => {
  it("defaults, parses, and clamps to the 1-500 range", () => {
    expect(parsePerfectLimit(undefined)).toBe(20);
    expect(parsePerfectLimit("3")).toBe(3);
    expect(parsePerfectLimit("9999")).toBe(500);
  });

  it("rejects non-numeric and non-positive limits", () => {
    expect(() => parsePerfectLimit("abc")).toThrow(/--limit/);
    expect(() => parsePerfectLimit("0")).toThrow(/--limit/);
    expect(() => parsePerfectLimit("-2")).toThrow(/--limit/);
    expect(() => parsePerfectLimit("1.5")).toThrow(/--limit/);
  });
});

describe("loadEvalEntries", () => {
  let dir: string;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "perfect-evals-"));
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it("reads queries/tasks jsonl when present and ignores blank lines", () => {
    mkdirSync(join(dir, "evals"), { recursive: true });
    writeFileSync(
      join(dir, "evals", "queries.jsonl"),
      `${JSON.stringify({ expected_ids: ["lib:a"] })}\n\n${JSON.stringify({ expected_ids: ["lib:b"] })}\n`,
    );
    writeFileSync(
      join(dir, "evals", "tasks.jsonl"),
      `${JSON.stringify({ expected_ids: ["lib:c"] })}\n`,
    );
    expect(loadEvalEntries(dir)).toEqual([
      { expected_ids: ["lib:a"] },
      { expected_ids: ["lib:b"] },
      { expected_ids: ["lib:c"] },
    ]);
  });

  it("returns an empty list when eval files are absent", () => {
    expect(loadEvalEntries(dir)).toEqual([]);
  });
});
