import { existsSync, readFileSync } from "node:fs";
import type { CatalogRecord, CollectionManifest } from "@toolchain-run/catalog-schema";
import { describe, expect, it } from "vitest";
import { buildUpgradePlan, revisitTriggersFor, selectStack } from "./decide";
import { makeTestRecord } from "./make-test-record";

const hasCatalog = existsSync("generated/catalog.json");
const catalog: CatalogRecord[] = hasCatalog
  ? JSON.parse(readFileSync("generated/catalog.json", "utf8"))
  : [];
const collections: CollectionManifest[] = existsSync("generated/indexes/collections.json")
  ? JSON.parse(readFileSync("generated/indexes/collections.json", "utf8"))
  : [];

describe.skipIf(!hasCatalog)("selectStack", () => {
  it("returns one deterministic candidate per layer with rejections", () => {
    const result = selectStack(catalog, collections, {
      description: "Build a TypeScript SaaS with Postgres, authentication, and billing",
      languages: ["TypeScript"],
      constraints: ["open-source-only"],
    });
    expect(result.selected.length).toBeGreaterThan(0);
    expect(new Set(result.selected.map((item) => item.layer)).size).toBe(result.selected.length);
    for (const item of result.selected) {
      expect(item.latest_stable === null || typeof item.latest_stable === "string").toBe(true);
      expect(item.why_matched.length).toBeGreaterThan(0);
    }
    expect(result.note).toContain("not a universal winner");
    expect(result.unknowns.length).toBeGreaterThan(0);
  });

  it("flags selected records that have no comparable alternative", () => {
    const result = selectStack(catalog, collections, {
      description: "Build a TypeScript SaaS with Postgres, authentication, and billing",
      languages: ["TypeScript"],
      constraints: ["open-source-only"],
    });
    for (const hit of result.thin_coverage ?? []) {
      expect(hit.records_in_subcategory).toBe(1);
      expect(result.selected.some((item) => item.id === hit.id)).toBe(true);
    }
    const counts = new Map<string, number>();
    for (const record of catalog) {
      if (record.subcategory)
        counts.set(record.subcategory, (counts.get(record.subcategory) ?? 0) + 1);
    }
    const expected = result.selected.filter((item) => {
      const record = catalog.find((candidate) => candidate.id === item.id);
      return record?.subcategory ? counts.get(record.subcategory) === 1 : false;
    });
    expect((result.thin_coverage ?? []).length).toBe(expected.length);
  });

  it("defaults to a brief answer and expands on request", () => {
    const request = {
      description: "Build a TypeScript SaaS with Postgres, authentication, and billing",
      languages: ["TypeScript"],
      constraints: ["open-source-only"],
    };
    const brief = selectStack(catalog, collections, request);
    const full = selectStack(catalog, collections, request, { detail: "full" });
    expect(brief.rejected.length).toBeLessThanOrEqual(full.rejected.length);
    expect(brief.unknowns.length).toBeLessThanOrEqual(5);
    expect(brief.security.length).toBeLessThanOrEqual(full.security.length);
    expect(brief.selected.map((item) => item.id)).toEqual(full.selected.map((item) => item.id));
    expect(brief.selected[0]?.label).toBeUndefined();
    expect(full.selected[0]?.label).toBeTruthy();
    expect(JSON.stringify(brief).length).toBeLessThan(JSON.stringify(full).length);
  });
});

describe.skipIf(!hasCatalog)("buildUpgradePlan", () => {
  it("plans an EOL major upgrade with a tracked snapshot", () => {
    const plan = buildUpgradePlan(catalog, "tech:react-router", { from: "6.28.0" });
    expect(plan).not.toBeNull();
    expect(plan?.installed_status).toBe("eol");
    expect(plan?.upgrade_recommended).toBe(true);
    expect(plan?.steps.length).toBeGreaterThanOrEqual(3);
    expect(plan?.steps.map((step) => step.order)).toEqual(plan?.steps.map((_, index) => index + 1));
    expect(plan?.breaking_changes[0]?.applies_to_major).toBe("6");
  });

  it("returns null for an unknown resource", () => {
    expect(buildUpgradePlan(catalog, "tech:nope", { from: "1.0.0" })).toBeNull();
  });
});

describe("revisitTriggersFor", () => {
  it("derives triggers from EOL majors, lifecycle, verification, and missing pricing", () => {
    const rec = makeTestRecord({
      id: "tech:old",
      name: "Old Tool",
      lifecycle: { status: "deprecated", checked_at: "2026-12-01" },
      verification: { status: "stale", last_verified_at: "2025-01-01", review_interval_days: 90 },
      pricing: { summary: null, model: "paid", status: "verified", tiers: [] },
      versions: {
        scheme: "semver",
        latest_stable: "2.0.0",
        tracked_majors: [
          { major: "1", status: "eol" },
          { major: "2", status: "current" },
        ],
      },
    });
    const triggers = revisitTriggersFor([rec]);
    expect(triggers.join("\n")).toContain("deprecated");
    expect(triggers.join("\n")).toContain("EOL major(s) 1");
    expect(triggers.join("\n")).toContain("Verification");
    expect(triggers.join("\n")).toContain("Pricing tiers unknown");
  });
});
