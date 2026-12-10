import { existsSync } from "node:fs";
import { openCatalog } from "@toolchain/catalog-store-sqlite";
import { afterAll, describe, expect, it } from "vitest";
import { catalogMeta } from "./catalog-meta";
import { loadData } from "./http";
import { jsonSource } from "./source";
import { sqliteSource } from "./source-sqlite";
import {
  auditProjectManifestTool,
  compareResourcesTool,
  getCollectionTool,
  getCompatibilityTool,
  getPlaybookTool,
  getResource,
  listTaxonomyTool,
  prepareProjectBlueprintTool,
  resolveEntityTool,
  searchResources,
} from "./tools";

// These tests compare the two real backends. CI builds the artifacts first;
// skip locally when they have not been generated yet.
const hasCatalog = existsSync("generated/catalog.sqlite") && existsSync("generated/catalog.json");

describe.skipIf(!hasCatalog)("stdio / HTTP payload parity", () => {
  const db = openCatalog("generated/catalog.sqlite");
  const stdio = sqliteSource(db);
  const http = jsonSource(loadData());
  afterAll(() => db.db.close());

  it("computes one catalog version for both backends", () => {
    expect(catalogMeta(http).version).toBe(catalogMeta(stdio).version);
    expect(catalogMeta(http).records).toBe(catalogMeta(stdio).records);
  });

  it("lists identical taxonomy", () => {
    expect(JSON.stringify(listTaxonomyTool(http))).toBe(JSON.stringify(listTaxonomyTool(stdio)));
    expect(JSON.stringify(listTaxonomyTool(http, "data-systems"))).toBe(
      JSON.stringify(listTaxonomyTool(stdio, "data-systems")),
    );
  });

  it("returns identical search payloads", () => {
    const queries = ["react", "postgres", "sql", "api", "llm", "go", "rag", "zzznomatch"];
    for (const query of queries) {
      const args = { query, limit: 5 };
      expect(JSON.stringify(searchResources(http, args)), query).toBe(
        JSON.stringify(searchResources(stdio, args)),
      );
    }
  });

  it("returns identical resource summaries, sections, and full records", () => {
    const ids = stdio.records.slice(0, 8).map((record) => record.id);
    for (const id of ids) {
      expect(JSON.stringify(getResource(http, id)), id).toBe(
        JSON.stringify(getResource(stdio, id)),
      );
      expect(JSON.stringify(getResource(http, id, { detail: "full" })), id).toBe(
        JSON.stringify(getResource(stdio, id, { detail: "full" })),
      );
    }
  });

  it("returns identical compatibility edges", () => {
    const ids = stdio.records
      .filter((record) => (record.relationships ?? record.profile?.compatibility ?? []).length > 0)
      .slice(0, 8)
      .map((record) => record.id);
    for (const id of ids) {
      expect(JSON.stringify(getCompatibilityTool(http, id)), id).toBe(
        JSON.stringify(getCompatibilityTool(stdio, id)),
      );
    }
  });

  it("returns identical comparisons, collections, playbooks, and blueprints", () => {
    const pair = stdio.records.slice(0, 2).map((record) => record.id);
    expect(JSON.stringify(compareResourcesTool(http, pair))).toBe(
      JSON.stringify(compareResourcesTool(stdio, pair)),
    );
    expect(JSON.stringify(getCollectionTool(http))).toBe(JSON.stringify(getCollectionTool(stdio)));
    const slug = stdio.collections[0]?.slug;
    if (slug) {
      expect(JSON.stringify(getCollectionTool(http, slug))).toBe(
        JSON.stringify(getCollectionTool(stdio, slug)),
      );
    }
    expect(JSON.stringify(getPlaybookTool(http))).toBe(JSON.stringify(getPlaybookTool(stdio)));
    const playbook = stdio.playbooks[0]?.slug;
    if (playbook) {
      expect(JSON.stringify(getPlaybookTool(http, { slug: playbook }))).toBe(
        JSON.stringify(getPlaybookTool(stdio, { slug: playbook })),
      );
    }
    const request = {
      description: "TypeScript testing and ORM project",
      languages: ["TypeScript"],
    };
    // `generated_at` is a per-call timestamp, not a transport difference.
    const withoutTimestamp = (value: object) => {
      const { generated_at: _ignored, ...rest } = value as { generated_at?: string };
      return JSON.stringify(rest);
    };
    expect(withoutTimestamp(prepareProjectBlueprintTool(http, request))).toBe(
      withoutTimestamp(prepareProjectBlueprintTool(stdio, request)),
    );

    expect(JSON.stringify(resolveEntityTool(http, "tanstack.com"))).toBe(
      JSON.stringify(resolveEntityTool(stdio, "tanstack.com")),
    );
    expect(JSON.stringify(resolveEntityTool(http, "postgresql.org"))).toBe(
      JSON.stringify(resolveEntityTool(stdio, "postgresql.org")),
    );
    const auditInput = [
      {
        filename: "package.json",
        content: '{"dependencies":{"drizzle-orm":"^0.45.0","vitest":"^5.1.0"}}',
      },
    ];
    expect(JSON.stringify(auditProjectManifestTool(http, auditInput))).toBe(
      JSON.stringify(auditProjectManifestTool(stdio, auditInput)),
    );
    expect(
      JSON.stringify(getCompatibilityTool(http, "tech:drizzle-orm", { pathTo: "tech:postgresql" })),
    ).toBe(
      JSON.stringify(
        getCompatibilityTool(stdio, "tech:drizzle-orm", { pathTo: "tech:postgresql" }),
      ),
    );
  });
});
