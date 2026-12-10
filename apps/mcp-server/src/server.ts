/** MCP server construction (official @modelcontextprotocol/sdk, 14 read-only tools + 7 URI resources + 3 prompts). */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { CatalogDb } from "@toolchain/catalog-store-sqlite";
import { openCatalog } from "@toolchain/catalog-store-sqlite";
import { registerTools } from "./register";
import { sqliteSource } from "./source-sqlite";
import { SERVER_NAME, SERVER_VERSION } from "./version";

export const SERVER_INFO = { name: SERVER_NAME, version: SERVER_VERSION };

export function openDefaultCatalog(dbPath: string): CatalogDb {
  return openCatalog(dbPath);
}

export function buildServer(c: CatalogDb): McpServer {
  const server = new McpServer(SERVER_INFO, {
    capabilities: { tools: {}, resources: {}, prompts: {}, completions: {} },
  });
  registerTools(server, sqliteSource(c));
  return server;
}
