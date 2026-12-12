import { makeTestRecord } from "@toolchain-run/catalog-core";
import type { RedirectsRegistry } from "@toolchain-run/catalog-schema";
import { describe, expect, it } from "vitest";
import type { CatalogChoice } from "./choices";
import { alertsFor, resolveChoiceResource } from "./choices";

const pgRecord = makeTestRecord({
  id: "tech:postgresql",
  name: "PostgreSQL",
  aliases: ["Postgres"],
  external_ids: { github_repo: "postgres/postgres" },
  evidence: [
    {
      id: "ev-pg-001",
      claim: "x",
      source_url: "https://www.postgresql.org",
      source_type: "official_documentation",
      scope: {},
      observed_at: "2026-11-30",
      verification: "verified_from_official_source",
      confidence: "high",
    },
  ],
});
const records = [
  pgRecord,
  makeTestRecord({ id: "tech:other", name: "Other", aliases: ["Postgres"] }),
];
const redirects: RedirectsRegistry = {
  schema_version: "1.0.0",
  redirects: [
    {
      type: "id_alias",
      from_id: "lib-postgresql",
      to_id: "tech:postgresql",
      to_path: "knowledge/resources/postgresql.md",
      moved_at: "2026-12-01",
      reason: "v2 migration",
    },
  ],
};

describe("resolveChoiceResource", () => {
  it("resolves a canonical ID and keeps its cited evidence", () => {
    const res = resolveChoiceResource([pgRecord], redirects, "tech:postgresql");
    expect(res.status).toBe("resolved");
    if (res.status === "resolved") {
      expect(res.canonical_id).toBe("tech:postgresql");
      expect(res.record.evidence.map((e) => e.id)).toEqual(["ev-pg-001"]);
    }
  });

  it("resolves alias, redirect, and repo inputs to the canonical ID", () => {
    for (const input of ["Postgres", "lib-postgresql", "postgres/postgres"]) {
      const res = resolveChoiceResource([pgRecord], redirects, input);
      expect(res.status).toBe("resolved");
      if (res.status === "resolved") expect(res.canonical_id).toBe("tech:postgresql");
    }
  });

  it("refuses an unknown resource ID", () => {
    const res = resolveChoiceResource([pgRecord], redirects, "tech:definitely-not-a-resource");
    expect(res.status).toBe("not_found");
    if (res.status === "not_found") expect(res.reason).toContain("tech:definitely-not-a-resource");
  });

  it("refuses an ambiguous alias instead of guessing", () => {
    const res = resolveChoiceResource(records, redirects, "Postgres");
    expect(res.status).toBe("ambiguous");
    if (res.status === "ambiguous") {
      expect(res.candidates).toEqual(["tech:postgresql", "tech:other"]);
    }
  });
});

describe("alertsFor", () => {
  it("flags changed evidence + non-active lifecycle", () => {
    const alerts = alertsFor(
      [
        {
          id: "c",
          resource_id: "r",
          project: "p",
          rationale: "",
          constraints: [],
          alternatives: [],
          saved_at: "now",
          cited_evidence_ids: ["ev-1"],
        },
      ],
      new Map([["r", ["ev-2"]]]),
      new Map([["r", "deprecated"]]),
    );
    expect(alerts.some((a) => a.kind === "evidence_changed")).toBe(true);
    expect(alerts.some((a) => a.kind === "lifecycle")).toBe(true);
  });

  it("does not crash on a pre-existing invalid saved choice", () => {
    const legacy = {
      id: "legacy",
      resource_id: "tech:definitely-not-a-resource",
      project: "demo",
      rationale: "",
      constraints: [],
      alternatives: [],
      saved_at: "now",
      cited_evidence_ids: undefined,
    } as unknown as CatalogChoice;
    expect(() => alertsFor([legacy], new Map(), new Map())).not.toThrow();
    expect(alertsFor([legacy], new Map(), new Map())).toEqual([]);
    expect(alertsFor([{ ...legacy, cited_evidence_ids: [] }], new Map(), new Map())).toEqual([]);
  });
});
