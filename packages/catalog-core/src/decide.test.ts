import { existsSync, readFileSync } from "node:fs";
import type { CatalogRecord, CollectionManifest } from "@toolchain/catalog-schema";
import { describe, expect, it } from "vitest";
import { buildUpgradePlan, selectStack } from "./decide";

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
