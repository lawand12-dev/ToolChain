#!/usr/bin/env node
/** Minimal read-only MCP stdio server. stdout = MCP; diagnostics = stderr. */
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { buildServer, openDefaultCatalog } from "./server";

function resolveDbPath(): string {
  if (process.env["CATALOG_DB"]) return process.env["CATALOG_DB"];
  const bundled = join(dirname(fileURLToPath(import.meta.url)), "catalog.sqlite");
  // Never auto-load an arbitrary cwd `generated/catalog.sqlite` when a bundled DB exists
  // unless explicitly opted in for local repo development (`TOOLCHAIN_DEV_DB=1`).
  if (process.env["TOOLCHAIN_DEV_DB"] === "1" && existsSync("generated/catalog.sqlite")) {
    return "generated/catalog.sqlite";
  }
  if (existsSync(bundled)) return bundled;
  if (existsSync("generated/catalog.sqlite")) return "generated/catalog.sqlite";
  return bundled;
}

const DB = resolveDbPath();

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
