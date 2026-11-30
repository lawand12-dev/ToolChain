import { openCatalog } from "@ai-agents/catalog-store-sqlite";
import type { CatalogDb } from "@ai-agents/catalog-store-sqlite";
/** MCP server construction (official @modelcontextprotocol/sdk). */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { compareResourcesTool, getResource, searchResources } from "./tools";

export const SERVER_INFO = { name: "ai-agents-catalog", version: "0.1.0" };

export function openDefaultCatalog(dbPath: string): CatalogDb {
  return openCatalog(dbPath);
}

export function buildServer(c: CatalogDb): McpServer {
  const server = new McpServer(SERVER_INFO, { capabilities: { tools: {} } });

  server.registerTool(
    "search_resources",
    {
      title: "Search resources",
      description:
        "Search the catalog. Hard filters first, FTS5 + deterministic ranking, <=5 results, explainable match_reasons, no unexplained score.",
      inputSchema: {
        query: z.string().optional(),
        kind: z.array(z.string()).optional(),
        categories: z.array(z.string()).optional(),
        limit: z.number().int().min(1).max(20).optional(),
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async (args) => {
      const out = searchResources(c, {
        query: args.query,
        kind: args.kind as never,
        categories: args.categories,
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
      description: "Fetch a full profile for one resource, or one section if `section` is given.",
      inputSchema: { id: z.string(), section: z.string().optional() },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async (args) => {
      const out = getResource(c, args.id, args.section);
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
      description: "Compare 2-5 known candidates side by side. Never crowns a winner.",
      inputSchema: { ids: z.array(z.string()).min(2).max(5) },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async (args) => {
      const out = compareResourcesTool(c, args.ids);
      return {
        content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        structuredContent: out,
      };
    },
  );

  return server;
}
