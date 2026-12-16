#!/usr/bin/env node
/**
 * Verify every user-facing route and static export after a deploy or local build.
 *
 * Usage:
 *   node scripts/verify-web-routes.mjs
 *   node scripts/verify-web-routes.mjs --base http://127.0.0.1:4173
 *   node scripts/verify-web-routes.mjs --base http://127.0.0.1:4173 --skip-api
 *   node scripts/verify-web-routes.mjs --base https://toolchain.run
 *
 * `--skip-api` omits `/api/mcp`, which is a Vercel serverless function. The
 * local static server does not host it; local MCP is the stdio transport.
 */
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const DEFAULT_BASE = "https://toolchain.run";

export const HTML_ROUTES = [
  "/",
  "/browse",
  "/prepare",
  "/compare",
  "/collections",
  "/playbooks",
  "/choices",
  "/docs",
  "/resources/tech:react",
];

export const STATIC_ROUTES = [
  "/catalog.json",
  "/server.json",
  "/install.sh",
  "/llms.txt",
  "/llms-full.txt",
  "/opensearch.xml",
  "/sitemap.xml",
  "/.well-known/mcp/server-card.json",
  "/badges/tech--react.svg",
];

// Big downloads moved off Vercel to GitHub Releases (catalog-latest);
// nothing binary is served from the deployment anymore.
export const BINARY_ROUTES = [];

export const API_ROUTES = ["/api/mcp", "/api/mcp/full", "/api/v1/search"];

function stripTrailingSlashes(value) {
  let end = value.length;
  while (end > 0 && value.charCodeAt(end - 1) === 47) end -= 1;
  return value.slice(0, end);
}

export function readBase(args = [], env = process.env) {
  const inline = args.find((arg) => arg.startsWith("--base="));
  if (inline) return stripTrailingSlashes(inline.slice("--base=".length));
  const index = args.indexOf("--base");
  if (index >= 0 && args[index + 1]) return stripTrailingSlashes(args[index + 1]);
  return stripTrailingSlashes(env?.["WEB_BASE_URL"] ?? DEFAULT_BASE);
}

export function buildRouteChecks({ skipApi = false } = {}) {
  // /api/mcp is verified separately with a real POST tools/list below: a GET
  // check cannot catch handler failures that only surface on POST (the
  // production 500 that shipped unnoticed behind a GET-only smoke).
  void skipApi;
  void API_ROUTES;
  return [
    ...HTML_ROUTES.map((path) => ({ path, method: "GET", expect: "text/html" })),
    ...STATIC_ROUTES.map((path) => ({ path, method: "GET", expect: undefined })),
    ...BINARY_ROUTES.map((path) => ({ path, method: "HEAD", expect: undefined })),
  ];
}

async function checkMcpToolsList(base, path, requiredTools) {
  const url = `${base}${path}`;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) {
      return `POST ${path} tools/list -> ${response.status} ${response.statusText}`;
    }
    const payload = await response.json();
    const toolNames = (payload.result?.tools ?? []).map((tool) => tool?.name);
    for (const required of requiredTools) {
      if (!toolNames.includes(required)) {
        return `POST ${path} tools/list missing tool ${required} (got ${toolNames.length})`;
      }
    }
    process.stdout.write(`ok  POST ${path} tools/list (${toolNames.length} tools)\n`);
    return null;
  } catch (error) {
    return `POST ${path} tools/list -> ${error instanceof Error ? error.message : String(error)}`;
  }
}

async function checkRestSearch(base) {
  const path = "/api/v1/search?q=postgres&limit=1";
  try {
    const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(20_000) });
    if (!response.ok) {
      return `GET  ${path} -> ${response.status} ${response.statusText}`;
    }
    const payload = await response.json();
    if (!Array.isArray(payload.items) || payload.items.length === 0) {
      return `GET  ${path} -> expected non-empty items array`;
    }
    process.stdout.write(`ok  GET  ${path} (${response.status})\n`);
    return null;
  } catch (error) {
    return `GET  ${path} -> ${error instanceof Error ? error.message : String(error)}`;
  }
}

const isMain =
  process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const args = process.argv.slice(2);
  const base = readBase(args, process.env);
  const skipApi = args.includes("--skip-api");
  const routeChecks = buildRouteChecks({ skipApi });

  const failures = [];

  async function check(path, method, expect) {
    const url = `${base}${path}`;
    try {
      const response = await fetch(url, {
        method,
        redirect: "follow",
        signal: AbortSignal.timeout(20_000),
      });
      const contentType = response.headers.get("content-type") ?? "";
      if (!response.ok) {
        failures.push(`${method} ${path} -> ${response.status} ${response.statusText}`);
        return;
      }
      if (expect && !contentType.includes(expect)) {
        failures.push(`${method} ${path} -> unexpected content-type "${contentType}"`);
        return;
      }
      process.stdout.write(`ok  ${method.padEnd(4)} ${path} (${response.status})\n`);
    } catch (error) {
      failures.push(
        `${method} ${path} -> ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  for (const routeCheck of routeChecks) {
    await check(routeCheck.path, routeCheck.method, routeCheck.expect);
  }

  if (!skipApi) {
    const apiFailures = await Promise.all([
      checkMcpToolsList(base, "/api/mcp", ["search_resources", "preflight", "pin_for"]),
      checkMcpToolsList(base, "/api/mcp/full", [
        "search_resources",
        "check_dependencies",
        "vet_mcp",
      ]),
      checkRestSearch(base),
    ]);
    for (const failure of apiFailures) {
      if (failure) failures.push(failure);
    }
  }

  if (failures.length > 0) {
    process.stderr.write(`\n${failures.length} route check(s) failed against ${base}:\n`);
    for (const failure of failures) process.stderr.write(`- ${failure}\n`);
    process.exit(1);
  }

  const totalChecks = routeChecks.length + (skipApi ? 0 : 3);
  process.stdout.write(
    `\nAll ${totalChecks} route checks passed against ${base}${skipApi ? " (API check skipped)" : ""}.\n`,
  );
}
