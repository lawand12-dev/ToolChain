import type { RedirectsRegistry } from "@toolchain/catalog-schema";
import { describe, expect, it } from "vitest";
import { detectIdentityCollisions, resolveEntity } from "./identity.js";
import { makeTestRecord } from "./make-test-record.js";

const records = [
  makeTestRecord({
    id: "tech:postgresql",
    name: "PostgreSQL",
    aliases: ["Postgres", "PG"],
    external_ids: { github_repo: "postgres/postgres", wikidata_qid: "Q192490" },
    links: { official_site: "https://www.postgresql.org" },
  }),
  makeTestRecord({
    id: "tech:tanstack-query",
    name: "TanStack Query",
    aliases: ["React Query"],
    external_ids: { purl: "pkg:npm/%40tanstack/react-query" },
    links: { official_site: "https://tanstack.com/query/latest" },
  }),
  makeTestRecord({
    id: "tech:tanstack-router",
    name: "TanStack Router",
    aliases: ["TSR"],
    external_ids: { purl: "pkg:npm/%40tanstack/react-router" },
    links: { official_site: "https://tanstack.com/router/latest" },
  }),
];

const redirects: RedirectsRegistry = {
  schema_version: "1.0.0",
  redirects: [
    {
      type: "id_alias",
      from_id: "lib-postgresql",
      to_id: "tech:postgresql",
      to_path: "knowledge/resources/data-systems/relational-databases/postgresql.md",
      moved_at: "2026-12-01",
      reason: "v2 migration",
    },
  ],
};

describe("resolveEntity", () => {
  it("resolves canonical IDs, redirects, external IDs, and aliases", () => {
    const byId = resolveEntity(records, redirects, "tech:postgresql");
    expect(byId.status).toBe("resolved");
    if (byId.status === "resolved") expect(byId.match_kind).toBe("canonical_id");

    const byRedirect = resolveEntity(records, redirects, "lib-postgresql");
    expect(byRedirect.status).toBe("resolved");
    if (byRedirect.status === "resolved") {
      expect(byRedirect.canonical_id).toBe("tech:postgresql");
      expect(byRedirect.redirected_from).toBe("lib-postgresql");
    }

    const byExt = resolveEntity(records, redirects, "postgres/postgres");
    expect(byExt.status).toBe("resolved");
    if (byExt.status === "resolved") expect(byExt.match_kind).toBe("external_id");

    const byAlias = resolveEntity(records, redirects, "Postgres");
    expect(byAlias.status).toBe("resolved");
    if (byAlias.status === "resolved") expect(byAlias.canonical_id).toBe("tech:postgresql");
  });

  it("refuses to silently merge multi-product shared domains", () => {
    const res = resolveEntity(records, redirects, "tanstack.com");
    expect(res.status).toBe("ambiguous");
    if (res.status === "ambiguous") {
      expect(res.candidates.map((c) => c.id)).toEqual([
        "tech:tanstack-query",
        "tech:tanstack-router",
      ]);
    }
  });

  it("detects shared organization domains across distinct products", () => {
    const collisions = detectIdentityCollisions(records);
    expect(collisions).toHaveLength(1);
    expect(collisions[0]?.collision_type).toBe("shared_official_domain");
    expect(collisions[0]?.key).toBe("tanstack.com");
    expect(collisions[0]?.safe_multi_product_org).toBe(true);
  });
});
