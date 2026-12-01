/**
 * Stateless read-only Streamable HTTP MCP endpoint for Vercel (https://toolchain.run/api/mcp).
 * Bundled into api/_mcp-bundle.mjs during `npm run build` so Vercel Functions never fail
 * resolving raw TypeScript workspace packages.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import {
  checkVersionStatus,
  compareResources,
  prepareProjectBlueprint,
  searchResources,
} from "@toolchain/catalog-core";
import { CANONICAL_KINDS_V2, type Kind } from "@toolchain/catalog-schema/kinds";
import type {
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
  RedirectsRegistry,
} from "@toolchain/catalog-schema/types";
import { z } from "zod";

type CategoriesIndex = {
  taxonomy_version: string;
  categories: {
    slug: string;
    label: string;
    description: string;
    count: number;
    subcategories: { slug: string; label: string; count: number; resource_ids: string[] }[];
  }[];
};

type CachedData = {
  records: CatalogRecord[];
  byId: Map<string, CatalogRecord>;
  redirects: Map<string, string>;
  taxonomy: CategoriesIndex;
  collections: CollectionManifest[];
  playbooks: PlaybookRecord[];
};

let cache: CachedData | null = null;

function candidateRoots(): string[] {
  const roots = [process.cwd()];
  try {
    const here = dirname(fileURLToPath(import.meta.url));
    roots.push(resolve(here, ".."), resolve(here, "../.."));
  } catch {
    // ignore if import.meta.url is not a file URL
  }
  roots.push("/var/task");
  return [...new Set(roots)];
}

function readFirstExisting(candidates: string[]): string {
  const roots = candidateRoots();
  for (const root of roots) {
    for (const rel of candidates) {
      const abs = join(root, rel);
      if (existsSync(abs)) return readFileSync(abs, "utf8");
    }
  }
  throw new Error(`Unable to locate catalog artifact in: ${candidates.join(", ")}`);
}

function loadData(): CachedData {
  if (cache) return cache;
  const records = JSON.parse(
    readFirstExisting(["generated/catalog.json", "apps/catalog-web/public/catalog.json"]),
  ) as CatalogRecord[];
  const taxonomy = JSON.parse(
    readFirstExisting([
      "generated/indexes/categories.json",
      "apps/catalog-web/public/indexes/categories.json",
    ]),
  ) as CategoriesIndex;
  const collections = JSON.parse(
    readFirstExisting([
      "generated/indexes/collections.json",
      "apps/catalog-web/public/indexes/collections.json",
    ]),
  ) as CollectionManifest[];
  let playbooks: PlaybookRecord[] = [];
  try {
    playbooks = JSON.parse(
      readFirstExisting([
        "generated/indexes/playbooks.json",
        "apps/catalog-web/public/indexes/playbooks.json",
      ]),
    ) as PlaybookRecord[];
  } catch {
    playbooks = [];
  }
  const redFile = JSON.parse(
    readFirstExisting([
      "knowledge/redirects.json",
      "apps/catalog-web/public/downloads/latest/redirects.json",
    ]),
  ) as RedirectsRegistry;

  const redirects = new Map<string, string>();
  for (const r of redFile.redirects ?? []) {
    if (r.from_id) redirects.set(r.from_id, r.to_id);
  }
  cache = {
    records,
    byId: new Map(records.map((r) => [r.id, r])),
    redirects,
    taxonomy,
    collections,
    playbooks,
  };
  return cache;
}

const READ_ONLY = {
  readOnlyHint: true,
  idempotentHint: true,
  destructiveHint: false,
  openWorldHint: false,
} as const;

function buildHttpMcpServer(): McpServer {
  const data = loadData();
  const resolveId = (raw: string) => ({
    canonicalId: data.redirects.get(raw) ?? raw,
    resolvedFrom: data.redirects.has(raw) ? raw : null,
  });

  const server = new McpServer(
    { name: "toolchain-catalog", version: "2.0.0" },
    { capabilities: { tools: {} } },
  );

  server.registerTool(
    "list_taxonomy",
    {
      title: "List taxonomy",
      description: "List the 9 engineering categories, 60 subcategories, counts, and 12 kinds.",
      inputSchema: { category: z.string().optional() },
      annotations: READ_ONLY,
    },
    async ({ category }) => {
      const cats = category
        ? data.taxonomy.categories.filter((c) => c.slug.toLowerCase() === category.toLowerCase())
        : data.taxonomy.categories;
      const out = {
        total_resources: data.records.length,
        kinds: [...CANONICAL_KINDS_V2],
        categories: cats,
      };
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
      };
    },
  );

  server.registerTool(
    "search_resources",
    {
      title: "Search resources",
      description: "Hard pre-filters + deterministic ranking returning compact Layer 1 cards.",
      inputSchema: {
        query: z.string().optional(),
        category: z.string().optional(),
        subcategory: z.string().optional(),
        kind: z.array(z.string()).optional(),
        tags: z.array(z.string()).optional(),
        license_spdx: z.string().optional(),
        compatible_with: z.string().optional(),
        limit: z.number().int().min(1).max(20).optional(),
      },
      annotations: READ_ONLY,
    },
    async (args) => {
      const hits = searchResources(data.records, {
        query: args.query,
        category: args.category,
        subcategory: args.subcategory,
        kind: args.kind as Kind[] | undefined,
        tags: args.tags,
        licenseSpdx: args.license_spdx,
        compatibleWith: args.compatible_with,
        limit: Math.min(args.limit ?? 5, 20),
      });
      const out = {
        meta: { total: hits.length, returned: hits.length, query: args.query ?? null },
        items: hits.map((s) => ({
          id: s.record.id,
          name: s.record.name,
          kind: s.record.kind,
          primary_category: s.record.primary_category ?? null,
          subcategory: s.record.subcategory ?? null,
          summary: s.record.summary,
          latest_stable: s.record.versions?.latest_stable ?? null,
          license_spdx: s.record.license?.spdx ?? null,
          software_status: s.record.software_status?.state ?? s.record.lifecycle.status,
          verification_status: s.record.verification?.status ?? "unknown",
          match_reasons: s.fit.matched,
        })),
      };
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
      };
    },
  );

  server.registerTool(
    "get_resource",
    {
      title: "Get resource",
      description:
        "Progressive fetch: summary (default), section, or full, with optional software_version or installed_version delta and EOL advisory.",
      inputSchema: {
        id: z.string(),
        detail: z.enum(["summary", "section", "full"]).optional(),
        section: z.string().optional(),
        software_version: z.string().optional(),
        installed_version: z.string().optional(),
      },
      annotations: READ_ONLY,
    },
    async (args) => {
      const { canonicalId, resolvedFrom } = resolveId(args.id);
      const rec = data.byId.get(canonicalId);
      if (!rec) {
        const err = { found: false, id: args.id, error: `not found: ${args.id}` };
        return {
          content: [{ type: "text", text: JSON.stringify(err) }],
          structuredContent: err,
          isError: true,
        };
      }
      const mode = args.section ? "section" : (args.detail ?? "summary");
      const queriedVer = args.installed_version ?? args.software_version;
      const major = queriedVer?.replace(/^v/i, "").split(".")[0];
      const snap = major
        ? ((rec._version_snapshots ?? []).find((s) => s.applies_to_major === major) ?? null)
        : null;
      const versionCheck = args.installed_version
        ? checkVersionStatus(rec, args.installed_version)
        : null;
      const sections = (rec._sections ?? []).map((s) => s.name);

      if (mode === "section") {
        const sec = (rec._sections ?? []).find(
          (s) => s.name.toLowerCase() === (args.section ?? "").toLowerCase(),
        );
        const out = sec
          ? {
              found: true,
              id: rec.id,
              resolved_from: resolvedFrom,
              latest_stable: rec.versions?.latest_stable ?? null,
              recommended_version: rec.versions?.recommended_version ?? null,
              section: sec.name,
              body: sec.body,
              available_sections: sections,
              version_check: versionCheck,
              version_snapshot: snap,
            }
          : {
              found: true,
              id: rec.id,
              error: `no section "${args.section}"`,
              available_sections: sections,
            };
        return {
          content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
          structuredContent: out,
        };
      }

      const out =
        mode === "full"
          ? {
              found: true,
              id: rec.id,
              resolved_from: resolvedFrom,
              version_check: versionCheck,
              version_snapshot: snap,
              resource: rec,
            }
          : {
              found: true,
              id: rec.id,
              resolved_from: resolvedFrom,
              record_revision: rec.record_revision ?? 1,
              name: rec.name,
              kind: rec.kind,
              primary_category: rec.primary_category,
              subcategory: rec.subcategory,
              summary: rec.summary,
              latest_stable: rec.versions?.latest_stable ?? null,
              recommended_version: rec.versions?.recommended_version ?? null,
              minimum_supported: rec.versions?.minimum_supported ?? null,
              lts: rec.versions?.lts ?? null,
              software_status: rec.software_status?.state ?? rec.lifecycle.status,
              verification_status: rec.verification?.status ?? "unknown",
              last_verified_at: rec.verification?.last_verified_at ?? rec.lifecycle.checked_at,
              content_trust: "reviewed_catalog_record" as const,
              license: rec.license ?? null,
              pricing: rec.pricing ?? null,
              platforms: rec.profile?.platforms ?? [],
              languages: rec.profile?.languages ?? [],
              fit: rec.fit ?? null,
              security: rec.security ?? null,
              unknowns: rec.unknowns ?? [],
              available_sections: sections,
              links: rec.links,
              version_check: versionCheck,
              version_snapshot: snap,
            };
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
      };
    },
  );

  server.registerTool(
    "compare_resources",
    {
      title: "Compare resources",
      description:
        "Compare 2-5 resources side by side with explicit unknowns. Never declares a winner.",
      inputSchema: {
        ids: z.array(z.string()).min(2).max(5),
        dimensions: z.array(z.string()).optional(),
      },
      annotations: READ_ONLY,
    },
    async ({ ids, dimensions }) => {
      const resolved = ids.map((i) => resolveId(i).canonicalId);
      const known = resolved.filter((i) => data.byId.has(i));
      const missing = ids.filter((_, idx) => !data.byId.has(resolved[idx] ?? ""));
      const out = {
        ...compareResources(data.records, known, dimensions),
        missing_ids: missing,
        note: "No winner is declared; the caller decides.",
      };
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
      };
    },
  );

  server.registerTool(
    "get_compatibility",
    {
      title: "Get compatibility",
      description: "Traverse outgoing and incoming verified compatibility edges for a resource.",
      inputSchema: {
        id: z.string(),
        target_id: z.string().optional(),
        relation: z.array(z.string()).optional(),
      },
      annotations: READ_ONLY,
    },
    async ({ id, target_id, relation }) => {
      const { canonicalId, resolvedFrom } = resolveId(id);
      const rec = data.byId.get(canonicalId);
      if (!rec) {
        const err = { found: false, id, error: `not found: ${id}` };
        return {
          content: [{ type: "text", text: JSON.stringify(err) }],
          structuredContent: err,
          isError: true,
        };
      }
      const outgoing = (rec.relationships ?? []).map((e) => ({
        direction: "outgoing" as const,
        source_id: rec.id,
        ...e,
      }));
      const incoming = data.records.flatMap((other) =>
        (other.relationships ?? [])
          .filter((e) => e.target_id === rec.id)
          .map((e) => ({ direction: "incoming" as const, source_id: other.id, ...e })),
      );
      let edges = [...outgoing, ...incoming];
      if (target_id) {
        const t = resolveId(target_id).canonicalId;
        edges = edges.filter(
          (e) =>
            (e.direction === "outgoing" && e.target_id === t) ||
            (e.direction === "incoming" && e.source_id === t),
        );
      }
      if (relation?.length) {
        const set = new Set(relation);
        edges = edges.filter((e) => set.has(e.relation));
      }
      const out = { found: true, id: rec.id, resolved_from: resolvedFrom, edges };
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
      };
    },
  );

  server.registerTool(
    "get_collection",
    {
      title: "Get curated collection",
      description: "List curated collections or inspect one collection by slug.",
      inputSchema: { slug: z.string().optional() },
      annotations: READ_ONLY,
    },
    async ({ slug }) => {
      if (!slug) {
        const out = {
          total: data.collections.length,
          collections: data.collections.map((c) => ({
            slug: c.slug,
            title: c.title,
            collection_type: c.collection_type,
            summary: c.summary,
            member_count: c.members.length,
          })),
        };
        return {
          content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
          structuredContent: out,
        };
      }
      const col = data.collections.find((c) => c.slug === slug);
      if (!col) {
        const err = { found: false, slug, error: `collection not found: ${slug}` };
        return {
          content: [{ type: "text", text: JSON.stringify(err) }],
          structuredContent: err,
          isError: true,
        };
      }
      const members = col.members.map((m) => {
        const rec = data.byId.get(m.id);
        return {
          id: m.id,
          role: m.role,
          name: rec?.name ?? null,
          kind: rec?.kind ?? null,
          summary: rec?.summary ?? null,
          latest_stable: rec?.versions?.latest_stable ?? null,
          software_status: rec?.software_status?.state ?? rec?.lifecycle.status ?? "unknown",
        };
      });
      const out = { found: true, collection: { ...col, members } };
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
      };
    },
  );

  server.registerTool(
    "prepare_project_blueprint",
    {
      title: "Prepare project blueprint",
      description:
        "Deterministic, zero-LLM engineering preparation blueprint across candidate stacks, trade-offs, versions, Agent Skills, MCP servers, and unresolved decisions.",
      inputSchema: {
        description: z.string().min(5),
        requirements: z.array(z.string()).optional(),
        languages: z.array(z.string()).optional(),
        deployment: z.string().optional(),
        constraints: z.array(z.string()).optional(),
        existing_stack: z.array(z.string()).optional(),
        include_skills: z.boolean().optional(),
        include_mcp: z.boolean().optional(),
        max_candidates_per_layer: z.number().int().min(1).max(5).optional(),
      },
      annotations: READ_ONLY,
    },
    async (args) => {
      const out = prepareProjectBlueprint(data.records, data.collections, args);
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
      };
    },
  );

  server.registerTool(
    "get_playbook",
    {
      title: "Get engineering problem playbook",
      description:
        "List canonical engineering problem playbooks (pitfalls, patterns, SQL/code templates, and verification checklists) or fetch one by slug or keyword query before selecting libraries.",
      inputSchema: {
        slug: z.string().optional(),
        query: z.string().optional(),
      },
      annotations: READ_ONLY,
    },
    async ({ slug, query }) => {
      if (slug) {
        const pb = data.playbooks.find((p) => p.slug === slug);
        if (!pb) {
          const err = { found: false, slug, error: `playbook not found: ${slug}` };
          return {
            content: [{ type: "text", text: JSON.stringify(err) }],
            structuredContent: err,
            isError: true,
          };
        }
        const related_resources = pb.related_resource_ids.map((rid) => {
          const rec = data.byId.get(rid);
          return {
            id: rid,
            name: rec?.name ?? null,
            kind: rec?.kind ?? null,
            latest_stable: rec?.versions?.latest_stable ?? null,
          };
        });
        const out = { found: true, playbook: { ...pb, related_resources } };
        return {
          content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
          structuredContent: out,
        };
      }
      let list = data.playbooks;
      if (query?.trim()) {
        const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
        list = list.filter((pb) => {
          const hay = [
            pb.slug,
            pb.title,
            pb.domain,
            pb.summary,
            ...pb.symptoms,
            ...pb.pitfalls.map((p) => `${p.title} ${p.detail}`),
            ...pb.related_resource_ids,
          ]
            .join(" ")
            .toLowerCase();
          return tokens.every((t) => hay.includes(t));
        });
      }
      const out = {
        total: list.length,
        playbooks: list.map((pb) => ({
          slug: pb.slug,
          title: pb.title,
          domain: pb.domain,
          summary: pb.summary,
          pitfall_count: pb.pitfalls.length,
          related_resource_ids: pb.related_resource_ids,
          last_reviewed_at: pb.last_reviewed_at,
        })),
      };
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
      };
    },
  );

  return server;
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 204 });
}

export async function GET(): Promise<Response> {
  const data = loadData();
  return Response.json(
    {
      name: "toolchain-catalog",
      version: "2.1.0",
      endpoint: "https://toolchain.run/api/mcp",
      transport: "streamable-http",
      read_only: true,
      total_resources: data.records.length,
      total_playbooks: data.playbooks.length,
      tools: [
        "list_taxonomy",
        "search_resources",
        "get_resource",
        "compare_resources",
        "get_compatibility",
        "get_collection",
        "prepare_project_blueprint",
        "get_playbook",
      ],
    },
    {
      headers: {
        "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600",
      },
    },
  );
}

export async function POST(request: Request): Promise<Response> {
  const transport = new WebStandardStreamableHTTPServerTransport({
    enableJsonResponse: true,
  });
  const server = buildHttpMcpServer();
  await server.connect(transport);
  try {
    return await transport.handleRequest(request);
  } finally {
    await server.close();
  }
}
