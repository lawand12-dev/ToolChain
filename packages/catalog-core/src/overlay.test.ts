import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { describe, expect, it } from "vitest";
import { applyCatalogOverlay, parseCatalogOverlay } from "./overlay.js";

const BASE = [
  {
    id: "tech:moment",
    kind: "library",
    name: "Moment.js",
    summary: "Legacy date library",
    lifecycle: { status: "active", checked_at: "2026-12-01" },
    external_ids: { npm_package: "moment" },
    tags: ["dates"],
  },
  {
    id: "tech:drizzle-orm",
    kind: "library",
    name: "Drizzle ORM",
    summary: "TypeScript SQL ORM",
    lifecycle: { status: "active", checked_at: "2026-12-01" },
    external_ids: { npm_package: "drizzle-orm" },
    tags: ["orm"],
  },
] as unknown as CatalogRecord[];

describe("enterprise catalog overlay", () => {
  it("immutably merges bans, approvals, overrides, and private org records", () => {
    const overlay = parseCatalogOverlay(
      JSON.stringify({
        org: "acme-corp",
        banned_packages: ["moment"],
        approved_packages: ["drizzle-orm"],
        preferred_alternatives: { moment: "date-fns" },
        records: [
          {
            id: "tech:acme-auth",
            kind: "library",
            name: "Acme Internal Auth",
            summary: "Internal SSO SDK",
            lifecycle: { status: "active", checked_at: "2026-12-01" },
            versions: { latest_stable: "3.1.0" },
            external_ids: { npm_package: "@acme/auth" },
          },
        ],
      }),
    );

    const merged = applyCatalogOverlay(BASE, overlay);
    expect(merged).toHaveLength(3);
    expect(BASE[0]?.lifecycle.status).toBe("active");

    const moment = merged.find((r) => r.id === "tech:moment");
    expect(moment?.lifecycle.status).toBe("deprecated");
    expect(moment?.tags).toContain("org-banned");
    expect(moment?.summary).toContain("date-fns");

    const drizzle = merged.find((r) => r.id === "tech:drizzle-orm");
    expect(drizzle?.tags).toContain("org-approved");

    const acme = merged.find((r) => r.id === "tech:acme-auth");
    expect(acme?.tags).toContain("org-private");
  });
});
