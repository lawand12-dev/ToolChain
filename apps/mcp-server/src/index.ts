#!/usr/bin/env node
import { existsSync } from "node:fs";
/** Minimal read-only MCP stdio server. stdout = MCP; diagnostics = stderr. */
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { buildServer, openDefaultCatalog } from "./server";

const DB = process.env["CATALOG_DB"] ?? "generated/catalog.sqlite";

async function main(): Promise<void> {
  if (!existsSync(DB)) {
    process.stderr.write(`No catalog at ${DB}. Run \`npm run build\` first.\n`);
    process.exit(1);
  }
  const catalog = openDefaultCatalog(DB);
  const server = buildServer(catalog);
  const transport = new StdioServerTransport();
  await server.connect(transport);
  process.stderr.write(`toolchain-catalog MCP ready on stdio (db=${DB})\n`);
}

main().catch((e) => {
  process.stderr.write(`fatal: ${e instanceof Error ? e.message : String(e)}\n`);
  process.exit(1);
});
