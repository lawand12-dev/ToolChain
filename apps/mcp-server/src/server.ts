/** MCP server construction (official @modelcontextprotocol/sdk, 6 read-only tools + 4 URI templates). */
import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { CatalogDb } from "@toolchain/catalog-store-sqlite";
import { openCatalog } from "@toolchain/catalog-store-sqlite";
import { z } from "zod";
import {
  compareResourcesTool,
  getCollectionTool,
  getCompatibilityTool,
  getResource,
  listTaxonomyTool,
  searchResources,
} from "./tools";

export const SERVER_INFO = { name: "toolchain-catalog", version: "2.0.0" };

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  idempotentHint: true,
  destructiveHint: false,
  openWorldHint: false,
} as const;

export function openDefaultCatalog(dbPath: string): CatalogDb {
  return openCatalog(dbPath);
}

export function buildServer(c: CatalogDb): McpServer {
  const server = new McpServer(SERVER_INFO, {
    capabilities: { tools: {}, resources: {} },
  });

  server.registerTool(
    "list_taxonomy",
    {
      title: "List taxonomy",
      description:
        "Layer 0 discovery: list the 9 engineering categories, 60 subcategories, resource counts, and 12 canonical resource kinds.",
      inputSchema: {
        category: z.string().optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = listTaxonomyTool(c, args.category);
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
      description:
        "Layer 1 search: hard pre-filters (category, subcategory, kind, tags, license, compatible_with) + FTS5 + deterministic ranking, returning compact discovery cards (default 5, max 20).",
      inputSchema: {
        query: z.string().optional(),
        category: z.string().optional(),
        subcategory: z.string().optional(),
        kind: z.array(z.string()).optional(),
        categories: z.array(z.string()).optional(),
        tags: z.array(z.string()).optional(),
        license_spdx: z.string().optional(),
        compatible_with: z.string().optional(),
        limit: z.number().int().min(1).max(20).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = searchResources(c, {
        query: args.query,
        category: args.category,
        subcategory: args.subcategory,
        kind: args.kind as never,
        categories: args.categories,
        tags: args.tags,
        licenseSpdx: args.license_spdx,
        compatibleWith: args.compatible_with,
        limit: args.limit,
      });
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
        "Layer 2/3/4 progressive fetch: use detail='summary' (default, compact decision card), detail='section' with section name (single H2 block), or detail='full'. Pass software_version (e.g. '14') for tracked major-version deltas. Resolves redirects automatically.",
      inputSchema: {
        id: z.string(),
        detail: z.enum(["summary", "section", "full"]).optional(),
        section: z.string().optional(),
        software_version: z.string().optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = getResource(c, args.id, {
        detail: args.section ? "section" : (args.detail ?? "summary"),
        section: args.section,
        softwareVersion: args.software_version,
      });
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
        isError: out.found === false,
      };
    },
  );

  server.registerTool(
    "compare_resources",
    {
      title: "Compare resources",
      description:
        "Compare 2-5 resources side by side on factual dimensions with explicit unknowns. Never crowns a winner.",
      inputSchema: {
        ids: z.array(z.string()).min(2).max(5),
        dimensions: z.array(z.string()).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = compareResourcesTool(c, args.ids, args.dimensions);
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
      description:
        "Traverse outgoing and incoming versioned compatibility, integration, and alternative edges for a resource ID.",
      inputSchema: {
        id: z.string(),
        target_id: z.string().optional(),
        relation: z.array(z.string()).optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = getCompatibilityTool(c, args.id, {
        targetId: args.target_id,
        relation: args.relation,
      });
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
        isError: out.found === false,
      };
    },
  );

  server.registerTool(
    "get_collection",
    {
      title: "Get curated collection",
      description:
        "List available curated use-case and reference-stack collections, or inspect one collection by slug.",
      inputSchema: {
        slug: z.string().optional(),
      },
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async (args) => {
      const out = getCollectionTool(c, args.slug);
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
        isError: "found" in out && out.found === false,
      };
    },
  );

  // 4 URI Resource Templates for direct cacheable attachment
  server.registerResource(
    "taxonomy",
    "toolchain://taxonomy",
    {
      title: "Engineering Knowledge Taxonomy",
      description: "Complete 9-category / 60-subcategory engineering taxonomy with live counts.",
      mimeType: "application/json",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(listTaxonomyTool(c), null, 2),
        },
      ],
    }),
  );

  server.registerResource(
    "resource-summary",
    new ResourceTemplate("toolchain://resource/{id}", { list: undefined }),
    {
      title: "Canonical Resource Summary",
      description: "Layer 2 decision summary for a canonical resource ID.",
      mimeType: "application/json",
    },
    async (uri, { id }) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(getResource(c, String(id), { detail: "summary" }), null, 2),
        },
      ],
    }),
  );

  server.registerResource(
    "resource-section",
    new ResourceTemplate("toolchain://resource/{id}/section/{section}", { list: undefined }),
    {
      title: "Canonical Resource Section",
      description: "Layer 3 targeted H2 section of a canonical resource.",
      mimeType: "application/json",
    },
    async (uri, { id, section }) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(
            getResource(c, String(id), { detail: "section", section: String(section) }),
            null,
            2,
          ),
        },
      ],
    }),
  );

  server.registerResource(
    "collection",
    new ResourceTemplate("toolchain://collection/{slug}", { list: undefined }),
    {
      title: "Curated Collection",
      description: "Hydrated curated use-case or reference-stack collection.",
      mimeType: "application/json",
    },
    async (uri, { slug }) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(getCollectionTool(c, String(slug)), null, 2),
        },
      ],
    }),
  );

  return server;
}
