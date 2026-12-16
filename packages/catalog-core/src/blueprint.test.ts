import { readFileSync } from "node:fs";
import type { CatalogRecord, CollectionManifest } from "@toolchain-run/catalog-schema";
import { describe, expect, it } from "vitest";
import { formatBlueprintMarkdown, prepareProjectBlueprint } from "./blueprint";
import { checkVersionStatus } from "./version";

const catalog: CatalogRecord[] = JSON.parse(readFileSync("generated/catalog.json", "utf8"));
const collections: CollectionManifest[] = JSON.parse(
  readFileSync("generated/indexes/collections.json", "utf8"),
);

describe("checkVersionStatus", () => {
  it("flags React Router v6 as EOL and links migration guidance + snapshot", () => {
    const rr = catalog.find((r) => r.id === "tech:react-router");
    expect(rr).toBeDefined();
    const report = checkVersionStatus(rr!, "6.28.0");
    expect(report.latest_stable).toBe("8.5.3");
    expect(report.installed_major).toBe("6");
    expect(report.installed_status).toBe("eol");
    expect(report.upgrade_recommended).toBe(true);
    expect(report.migration_url).toContain("reactrouter.com");
    expect(report.version_snapshot?.applies_to_major).toBe("6");
  });

  it("distinguishes Next.js 15 maintenance LTS from Next.js 16 current", () => {
    const next = catalog.find((r) => r.id === "tech:nextjs");
    expect(next).toBeDefined();
    const v15 = checkVersionStatus(next!, "15.1.0");
    expect(v15.installed_status).toBe("maintenance");
    expect(v15.latest_stable).toBe("16.5.1");
    expect(v15.version_snapshot?.applies_to_major).toBe("15");

    const v16 = checkVersionStatus(next!, "16.5.1");
    expect(v16.installed_status).toBe("current");
    expect(v16.upgrade_recommended).toBe(false);
  });
});

describe("prepareProjectBlueprint", () => {
  it("prepares a multi-tenant SaaS blueprint with auth, billing, ACID database, skills, and MCP servers", () => {
    const bp = prepareProjectBlueprint(catalog, collections, {
      description:
        "Build a multi-tenant SaaS application with authentication, subscriptions, analytics, and an admin dashboard.",
      languages: ["TypeScript"],
      constraints: ["open-source-only"],
    });

    const layerKeys = bp.layers.map((l) => l.layer);
    expect(layerKeys).toContain("frontend_fullstack");
    expect(layerKeys).toContain("database_storage");
    expect(layerKeys).toContain("auth_identity");
    expect(layerKeys).toContain("payments_billing");
    expect(layerKeys).toContain("testing_quality");

    const dbLayer = bp.layers.find((l) => l.layer === "database_storage");
    expect(dbLayer?.candidates.some((c) => c.id === "tech:postgresql")).toBe(true);
    const pgCandidate = dbLayer?.candidates.find((c) => c.id === "tech:postgresql");
    expect(pgCandidate?.evidence_ids.length).toBeGreaterThan(0);
    expect(bp.mcp_servers.every((c) => Array.isArray(c.evidence_ids))).toBe(true);
    expect(bp.agent_skills.every((c) => Array.isArray(c.evidence_ids))).toBe(true);
    expect(bp.mcp_servers.length).toBeGreaterThan(0);
    expect(bp.agent_skills.length).toBeGreaterThan(0);
    expect(bp.unresolved_decisions.length).toBeGreaterThan(0);
    expect(bp.suggested_setup_commands.every((c) => c.requires_user_review)).toBe(true);

    const md = formatBlueprintMarkdown(bp);
    expect(md).toContain("# Engineering Preparation Blueprint");
    expect(md).toContain("tech:postgresql");
    expect(md).toContain("review before executing");
  });

  it("respects permissive-license constraint (filters AGPL Redis in favor of permissive caches)", () => {
    const bp = prepareProjectBlueprint(catalog, collections, {
      description: "High-throughput API caching and rate limiting layer",
      constraints: ["permissive-license"],
    });
    const cacheLayer = bp.layers.find((l) => l.layer === "caching_search_pipelines");
    const ids = (cacheLayer?.candidates ?? []).map((c) => c.id);
    // Catalog growth added Garnet/KeyDB; any permissive cache pick satisfies
    // the constraint, but AGPL-licensed Redis must stay filtered out.
    expect(ids.some((id) => ["tech:valkey", "tech:garnet", "tech:keydb"].includes(id))).toBe(true);
    expect(ids).not.toContain("tech:redis");
  });
});
