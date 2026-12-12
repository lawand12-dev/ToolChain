import type { RedirectsRegistry } from "@toolchain-run/catalog-schema";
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
    aliases: ["React Query", "SharedAlias"],
    external_ids: { purl: "pkg:npm/%40tanstack/react-query" },
    links: { official_site: "https://tanstack.com/query/latest" },
  }),
  makeTestRecord({
    id: "tech:tanstack-router",
    name: "TanStack Router",
    aliases: ["TSR", "SharedAlias"],
    external_ids: {
      purl: "pkg:npm/%40tanstack/react-router",
      mcp_registry_name: "io.github.tanstack/router",
    },
    links: { official_site: "https://tanstack.com/router/latest" },
  }),
  makeTestRecord({
    id: "mcp:dup-a",
    name: "Dup A",
    external_ids: { mcp_registry_name: "io.dup/shared" },
    links: { official_site: "https://github.com/org/dup-a" },
  }),
  makeTestRecord({
    id: "mcp:dup-b",
    name: "Dup B",
    external_ids: { mcp_registry_name: "io.dup/shared" },
    links: { official_site: "https://github.com/org/dup-b" },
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
  it("resolves canonical IDs, redirects, external IDs, unique domains, and aliases", () => {
    expect(resolveEntity(records, redirects, "   ").status).toBe("not_found");

    const byId = resolveEntity(records, redirects, "tech:postgresql");
    expect(byId.status).toBe("resolved");
    if (byId.status === "resolved") expect(byId.match_kind).toBe("canonical_id");

    const byRedirect = resolveEntity(records, redirects, "lib-postgresql");
    expect(byRedirect.status).toBe("resolved");
    if (byRedirect.status === "resolved") {
      expect(byRedirect.canonical_id).toBe("tech:postgresql");
      expect(byRedirect.redirected_from).toBe("lib-postgresql");
    }

    const byRepo = resolveEntity(records, redirects, "postgres/postgres");
    expect(byRepo.status).toBe("resolved");
    if (byRepo.status === "resolved") expect(byRepo.match_kind).toBe("external_id");

    const byQid = resolveEntity(records, redirects, "Q192490");
    expect(byQid.status).toBe("resolved");

    const byPurl = resolveEntity(records, redirects, "pkg:npm/%40tanstack/react-query");
    expect(byPurl.status).toBe("resolved");

    const byMcp = resolveEntity(records, redirects, "io.github.tanstack/router");
    expect(byMcp.status).toBe("resolved");

    const byDomain = resolveEntity(records, redirects, "https://www.postgresql.org/docs");
    expect(byDomain.status).toBe("resolved");
    if (byDomain.status === "resolved") expect(byDomain.match_kind).toBe("official_domain");

    const byAlias = resolveEntity(records, redirects, "Postgres");
    expect(byAlias.status).toBe("resolved");
    if (byAlias.status === "resolved") expect(byAlias.canonical_id).toBe("tech:postgresql");
  });

  it("refuses to silently merge ambiguous domains, external IDs, aliases, and partials", () => {
    const bySharedDomain = resolveEntity(records, redirects, "tanstack.com");
    expect(bySharedDomain.status).toBe("ambiguous");
    if (bySharedDomain.status === "ambiguous") {
      expect(bySharedDomain.candidates.map((c) => c.id)).toEqual([
        "tech:tanstack-query",
        "tech:tanstack-router",
      ]);
    }

    const byDupExt = resolveEntity(records, redirects, "io.dup/shared");
    expect(byDupExt.status).toBe("ambiguous");

    const byDupAlias = resolveEntity(records, redirects, "SharedAlias");
    expect(byDupAlias.status).toBe("ambiguous");

    const byPartialMulti = resolveEntity(records, redirects, "tanstack");
    expect(byPartialMulti.status).toBe("ambiguous");
    if (byPartialMulti.status === "ambiguous") {
      expect(byPartialMulti.match_kind).toBe("partial_candidate");
    }

    const singlePartial = resolveEntity(records, null, "postgre");
    expect(singlePartial.status).toBe("not_found");
    if (singlePartial.status === "not_found") {
      expect(singlePartial.suggestions).toHaveLength(1);
    }

    const none = resolveEntity(records, null, "nonexistent-tool-xyz");
    expect(none.status).toBe("not_found");
    if (none.status === "not_found") expect(none.suggestions).toEqual([]);
  });

  it("handles long slash runs in domain queries (ReDoS near-match) linearly", () => {
    const slashes = "/".repeat(10_000);
    const resolved = resolveEntity(records, redirects, `https://www.postgresql.org${slashes}`);
    expect(resolved.status).toBe("resolved");
    if (resolved.status === "resolved") expect(resolved.match_kind).toBe("official_domain");

    expect(resolveEntity(records, null, `example.com${slashes}`).status).toBe("not_found");
    expect(resolveEntity(records, null, `${slashes}.com${slashes}`).status).toBe("not_found");
    expect(resolveEntity(records, null, `https://example.com/${"a/".repeat(5_000)}`).status).toBe(
      "not_found",
    );
  });

  it("detects both shared organization domains and name/alias collisions while ignoring github.com", () => {
    const collisions = detectIdentityCollisions(records);
    expect(
      collisions.some(
        (c) => c.collision_type === "shared_official_domain" && c.key === "tanstack.com",
      ),
    ).toBe(true);
    expect(
      collisions.some((c) => c.collision_type === "name_or_alias" && c.key === "sharedalias"),
    ).toBe(true);
    expect(collisions.some((c) => c.key === "github.com")).toBe(false);
  });
});
