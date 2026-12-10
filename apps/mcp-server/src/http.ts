/**
 * Stateless read-only Streamable HTTP MCP endpoint for Vercel (https://toolchain.run/api/mcp).
 * Bundled into api/_mcp-bundle.mjs during `npm run build` so Vercel Functions never fail
 * resolving raw TypeScript workspace packages.
 *
 * Tool, prompt, completion, and resource registration is shared with the stdio server via
 * `registerTools`; this file loads the generated JSON artifacts and serves the Web-standard transport.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import type {
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
  RedirectsRegistry,
} from "@toolchain/catalog-schema/types";
import { registerTools } from "./register";
import { SERVER_INFO, SERVER_INSTRUCTIONS } from "./server";
import { loadSkillMarkdown } from "./skill";
import type { JsonCatalogData } from "./source";
import { jsonSource } from "./source";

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

let cache: JsonCatalogData | null = null;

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

export function loadData(): JsonCatalogData {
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
    taxonomy: taxonomy.categories.map((cat) => ({
      slug: cat.slug,
      label: cat.label,
      description: cat.description,
      subcategories: cat.subcategories.map((sub) => ({ slug: sub.slug, label: sub.label })),
    })),
    collections,
    playbooks,
    redirects,
    redirectsRegistry: redFile,
    skillMarkdown: loadSkillMarkdown(),
  };
  return cache;
}

function buildHttpMcpServer(): McpServer {
  const server = new McpServer(SERVER_INFO, {
    capabilities: { tools: {}, resources: {}, prompts: {}, completions: {} },
    instructions: SERVER_INSTRUCTIONS,
  });
  registerTools(server, jsonSource(loadData()));
  return server;
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 204 });
}

/**
 * Streamable HTTP reserves GET for a server-to-client SSE stream, which this
 * stateless server does not offer. Refuse explicitly instead of returning
 * JSON that a client would try to parse as a stream.
 */
export async function GET(): Promise<Response> {
  return new Response(
    JSON.stringify({
      error: "method_not_allowed",
      message: "This stateless MCP endpoint does not open an SSE stream. Use POST for JSON-RPC.",
      server_card: "https://toolchain.run/.well-known/mcp/server-card.json",
    }),
    {
      status: 405,
      headers: { Allow: "POST, OPTIONS", "Content-Type": "application/json" },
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
